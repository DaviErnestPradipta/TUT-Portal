import json, requests, sqlite3, time

from bs4                    import BeautifulSoup
from playwright.sync_api    import sync_playwright
from urllib.parse           import parse_qs, urlparse

BASE_URL            = "https://kyomu.office.tut.ac.jp/portal/public/syllabus/"
DB_PATH             = "syllabus.db"
TARGET_YEARS        = ["2024", "2025", "2026", "2027"]
TARGET_FACULTIES    = ["10", "20", "30"]

DETAIL_SECTIONS = [
    "outline",
    "schedule",
    "study",
    "note3",
    "requirements",
    "text_book",
    "reference_book",
    "target",
    "grading",
    "syl_exam_name",
    "syl_exam_detail",
    "note1",
    "url",
    "office_hours",
    "jabee",
    "keyword",
]

def init_db(db_path: str) -> sqlite3.Connection:
    conn = sqlite3.connect(db_path)

    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS courses (
            lct_year TEXT,
            lct_cd TEXT,
            url TEXT PRIMARY KEY,
            title_ja TEXT,
            title_en TEXT,
            category TEXT,
            required_type TEXT,
            term TEXT,
            day_period TEXT,
            credits TEXT,
            faculty TEXT,
            departments TEXT,
            grade_min TEXT,
            grade_max TEXT,
            offered_grade TEXT,
            staff_ja TEXT,
            staff_en TEXT,
            numbering_cd TEXT,
            l1_class TEXT,
            l2_class TEXT,
            m_class TEXT,
            level_name TEXT,
            t1_class TEXT,
            t2_class TEXT,
            textbooks_html TEXT,
            reference_books_html TEXT,
            sections_ja_json TEXT,
            sections_en_json TEXT,
            scraped_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """
    )

    conn.commit()
    return conn

def already_scraped(conn: sqlite3.Connection, url: str) -> bool:
    return conn.execute("SELECT 1 FROM courses WHERE url = ?", (url,)).fetchone() is not None

def get_available_options(page, selector: str) -> list[str]:
    return page.locator(f"{selector} option").evaluate_all("opts => opts.map(o => o.value).filter(v => v && v !== 'NULL')")

def select_and_postback(page, selector: str, value: str) -> bool:
    if value not in get_available_options(page, selector): return False
    locator = page.locator(selector)

    if locator.input_value() != value:
        with page.expect_navigation(wait_until = "networkidle"): locator.select_option(value)

    return True

def collect_all_course_urls() -> tuple[list[str], list[dict]]:
    urls = set()

    with sync_playwright() as p:
        browser = p.chromium.launch     (headless   = True)
        context = browser.new_context   (locale     = "ja-JP")
        page    = context.new_page      ()

        for year in TARGET_YEARS:
            page.goto(BASE_URL, wait_until = "networkidle")

            if not select_and_postback(page, "#ctl00_phContents_ddl_year", year):
                print(f"[Note] Skipping {year}; not in dropdown")
                continue

            available_facs = get_available_options(page, "#ctl00_phContents_ddl_fac")
            facs_to_scrape = [f for f in TARGET_FACULTIES if f in available_facs] if TARGET_FACULTIES else available_facs

            if not facs_to_scrape:
                print(f"[Note] Skipping {year}; no matching faculties available")
                continue

            for idx, fac in enumerate(facs_to_scrape):
                print(f"Searching {year}-{fac}")

                if idx > 0:
                    page.goto(BASE_URL, wait_until = "networkidle")
                    select_and_postback(page, "#ctl00_phContents_ddl_year", year)

                if not select_and_postback(page, "#ctl00_phContents_ddl_fac", fac):
                    print(f"[Note] Skipping {year}-{fac}; option unavailable")
                    continue

                with page.expect_navigation(wait_until = "networkidle"): page.click("#ctl00_phContents_ctl06_btnSearch")
                ddl_lines = page.locator("#ctl00_phContents_ucGrid_ddlLines")

                if ddl_lines.count() == 0:
                    print(f"[Note] No results for {year}-{fac}")
                    continue

                select_and_postback(page, "#ctl00_phContents_ucGrid_ddlLines", "0")

                links       = page.locator("#ctl00_phContents_ucGrid_grv a[href*='DetailMain.aspx']").all()
                found_here  = 0

                for link in links:
                    href = link.get_attribute("href")

                    if href:
                        urls.add(href)
                        found_here += 1

                print(f"[Done] Collected {found_here} course links")

        cookies = context.cookies()
        browser.close()

    return sorted(urls), cookies

def get_text(soup: BeautifulSoup, elem_id: str, sep: str = " ") -> str:
    el = soup.find(id=elem_id)
    if not el: return ""
    return el.get_text(sep, strip = True)

def parse_course_page(url: str, html: str) -> dict:
    soup        = BeautifulSoup(html, "html.parser")
    qs          = parse_qs(urlparse(url).query)
    prefix      = "ctl00_phContents_Detail_"
    sections_ja = {}
    sections_en = {}

    for sec in DETAIL_SECTIONS:
        sections_ja[sec] = get_text(soup, f"{prefix}txt_{sec}_referTxt",    sep = "\n")
        sections_en[sec] = get_text(soup, f"{prefix}txt_{sec}_referTxt_e",  sep = "\n")

    return {
        "lct_year"              : qs.get("lct_year", [""])[0],
        "lct_cd"                : get_text(soup, f"{prefix}lbl_lct_cd") or qs.get("lct_cd", [""])[0],
        "url"                   : url,
        "title_ja"              : get_text(soup, f"{prefix}lbl_sbj_name"),
        "title_en"              : get_text(soup, f"{prefix}lbl_sbj_name_e").strip("[] "),
        "category"              : get_text(soup, f"{prefix}lbl_sbj_area_name"),
        "required_type"         : get_text(soup, f"{prefix}lbl_req_name"),
        "term"                  : get_text(soup, f"{prefix}lbl_term_name"),
        "day_period"            : get_text(soup, f"{prefix}lbl_day_period"),
        "credits"               : get_text(soup, f"{prefix}lbl_credits"),
        "faculty"               : get_text(soup, f"{prefix}lbl_fac_name"),
        "departments"           : get_text(soup, f"{prefix}lbl_open_dpt_name"),
        "grade_min"             : get_text(soup, f"{prefix}lbl_grad_min"),
        "grade_max"             : get_text(soup, f"{prefix}lbl_grad_max"),
        "offered_grade"         : get_text(soup, f"{prefix}lbl_open_grad_name"),
        "staff_ja"              : get_text(soup, f"{prefix}lbl_staff_name"),
        "staff_en"              : get_text(soup, f"{prefix}lbl_staff_name_e"),
        "numbering_cd"          : get_text(soup, f"{prefix}lbl_numbering_cd"),
        "l1_class"              : get_text(soup, f"{prefix}lbl_l1_class_name"),
        "l2_class"              : get_text(soup, f"{prefix}lbl_l2_class_name"),
        "m_class"               : get_text(soup, f"{prefix}lbl_m_class_name"),
        "level_name"            : get_text(soup, f"{prefix}lbl_level_name"),
        "t1_class"              : get_text(soup, f"{prefix}lbl_t1_class_name"),
        "t2_class"              : get_text(soup, f"{prefix}lbl_t2_class_name"),
        "textbooks_html"        : get_text(soup, f"{prefix}ItemSyllabusTextBook_tdTextBooks",       sep = "\n"),
        "reference_books_html"  : get_text(soup, f"{prefix}ItemSyllabusReferenceBook_tdTextBooks",  sep = "\n"),
        "sections_ja_json"      : json.dumps(sections_ja, ensure_ascii = False),
        "sections_en_json"      : json.dumps(sections_en, ensure_ascii = False),
    }

def main():
    conn                    = init_db(DB_PATH)
    course_urls, cookies    = collect_all_course_urls()
    print(f"\n[Note] Total unique courses to fetch: {len(course_urls)}")

    session = requests.Session()
    session.headers.update({"User-Agent": "Mozilla/5.0 (compatible; TUT-Syllabus-Mirror/1.0)"})
    for c in cookies: session.cookies.set(c["name"], c["value"], domain = c["domain"])

    for idx, url in enumerate(course_urls, start = 1):
        if already_scraped(conn, url): continue

        try:
            resp = session.get(url, timeout = 20)
            resp.raise_for_status()

            resp.encoding   = resp.apparent_encoding
            record          = parse_course_page(url, resp.text)
            cols            = ", ".join(record.keys())
            placeholders    = ", ".join(["?"] * len(record))

            conn.execute    (f"INSERT OR REPLACE INTO courses ({cols}) VALUES ({placeholders})", tuple(record.values()))
            conn.commit     ()

            print(f"[{idx}/{len(course_urls)}] Saved {record['lct_cd']}-{record['title_ja']}")
        except Exception as e: print(f"[Error] Failed {url}: {e}")

    conn.close()
    print("[Done]")

if __name__ == "__main__": main()
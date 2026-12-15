import json, re, shutil, sqlite3
from pathlib import Path

SRC_DB = Path("syllabus.db")
OUT_DB = Path("clean.db")

GRADE_ORDER     = ["B1", "B2", "B3", "B4", "M1", "M2", "D1", "D2", "D3"]
GRADE_TO_NUM    = {g: idx + 1 for idx, g in enumerate(GRADE_ORDER)}

DAY_TO_CODE = {
    "月": "MO",
    "火": "TU",
    "水": "WE",
    "木": "TH",
    "金": "FR",
    "土": "SA",
    "日": "SU",
}

UNICODE_ROMAN_MAP       = {"Ⅰ": "1", "Ⅱ": "2", "Ⅲ": "3", "Ⅳ": "4", "Ⅴ": "5", "ⅰ": "1", "ⅱ": "2", "ⅲ": "3", "ⅳ": "4", "ⅴ": "5"}
ASCII_ROMAN_MAP         = {"I": "1", "II": "2", "III": "3", "IV": "4", "V": "5"}
FULLWIDTH_DIGITS        = str.maketrans("０１２３４５６７８９", "0123456789")
FULLWIDTH_ROMAN_LETTERS = str.maketrans("ＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚ", "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz")

FULLWIDTH_TO_HALFWIDTH = str.maketrans({
    "０": "0", "１": "1", "２": "2", "３": "3", "４": "4", "５": "5", "６": "6", "７": "7", "８": "8", "９": "9",
    "／": "/", "－": "-", "〜": "~", "～": "~", "ー": "-", "（": "(", "）": ")", "，": ",", " ": " "
})

def blank_if_none(val):
    if val is None: return ""
    return str(val).strip()

def normalize_fw(text):
    if not text: return ""
    return text.translate(FULLWIDTH_DIGITS).strip()

def parse_int(val):
    if val is None                                          : return None
    if isinstance(val, int) and not isinstance(val, bool)   : return val

    m = re.search(r"-?\d+", str(val).translate(FULLWIDTH_TO_HALFWIDTH))
    return int(m.group(0)) if m else None

def parse_credits(val):
    if val is None                                                  : return None
    if isinstance(val, (int, float)) and not isinstance(val, bool)  : return float(val)

    m = re.search(r"\d+(?:\.\d+)?", str(val).translate(FULLWIDTH_TO_HALFWIDTH))
    return float(m.group(0)) if m else None

def roman_to_arabic(text, pad_after_ascii: bool = True):
    cleaned = blank_if_none(text)
    if not cleaned: return ""

    roman_chars = "".join(UNICODE_ROMAN_MAP.keys())
    spaced      = re.sub(rf"(?<=[A-Za-z0-9])([{roman_chars}])", r" \1", cleaned)

    if pad_after_ascii: spaced  = re.sub(rf"([{roman_chars}])(?=[0-9])", r"\1 ", spaced)

    out     = "".join(UNICODE_ROMAN_MAP.get(ch, ch) for ch in spaced)
    pattern = r"\b(?:" + "|".join(ASCII_ROMAN_MAP.keys()) + r")\b"
    out     = re.sub(pattern, lambda m: ASCII_ROMAN_MAP[m.group(0)], out)

    return re.sub(r"\s{2,}", " ", out).strip()

def clean_title(text, is_ja: bool = False):
    cleaned = blank_if_none(text)
    if not cleaned: return ""

    if is_ja: cleaned = cleaned.translate(FULLWIDTH_DIGITS).translate(FULLWIDTH_ROMAN_LETTERS)

    out = roman_to_arabic(cleaned, pad_after_ascii = not is_ja)
    if not out: return ""

    out = re.sub(r"(?<=\S)\(", " (", out)
    out = re.sub(r"\bR\s*&\s*D\b", "R&D", out)
    out = out.replace(" & ", " and ")

    return re.sub(r"\s{2,}", " ", out).strip()

def parse_day_period(day_period):
    raw = blank_if_none(day_period).translate(FULLWIDTH_TO_HALFWIDTH)
    if not raw: return json.dumps([], ensure_ascii = False)

    if "集中" in raw: return json.dumps(["FOC"], ensure_ascii = False)

    slots   = []
    seen    = set()

    for m in re.finditer(r"([月火水木金土日])\s*([0-9]+(?:\s*(?:[-~〜ー]|to)\s*[0-9]+)?)", raw, re.I):
        code = DAY_TO_CODE.get(m.group(1))
        if not code: continue

        span_str    = m.group(2)
        range_match = re.match(r"^\s*([0-9]+)\s*(?:[-~〜ー]|to)\s*([0-9]+)\s*$", span_str, re.I)

        if range_match:
            start_p     = int(range_match.group(1))
            end_p       = int(range_match.group(2))
            periods     = range(start_p, end_p + 1) if start_p <= end_p else [start_p, end_p]
        else: periods   = [int(x) for x in re.findall(r"[0-9]+", span_str)]

        for p in periods:
            slot = f"{code}{p}"

            if slot not in seen:
                seen.add        (slot)
                slots.append    (slot)

    return json.dumps(slots, ensure_ascii = False)

def parse_term_quarters(term):
    raw = normalize_fw(term)
    if not raw: return (None, None)

    s = raw.replace("＋", "+").replace("・", ",").replace("、", ",")
    if "通年" in s: return (1, 4)

    quarters: set[int] = set()

    for m in re.finditer(r"(?:第?\s*([1-4])\s*(?:Q|クォーター)|([1-4])\s*Q)", s, re.I):
        q = int(m.group(1) or m.group(2))
        quarters.add(q)

    parts = re.split(r"[+,～~・]+", s)

    for part in parts:
        p = part.strip()
        if not p: continue

        m_num       = re.search(r"([1-4])", p)
        has_pre     = ("前" in p) or ("春" in p)
        has_post    = ("後" in p) or ("秋" in p)

        if has_pre and m_num:
            n = int(m_num.group(1))
            quarters.add(n if n in (1, 2) else 1)
        elif has_post and m_num:
            n = int(m_num.group(1))

            if      n in (3, 4) : quarters.add(n)
            elif    n == 1      : quarters.add(3)
            elif    n == 2      : quarters.add(4)
            elif    has_pre     : quarters.update([1, 2])
            elif    has_post    : quarters.update([3, 4])

    if not quarters: return (None, None)
    return (min(quarters), max(quarters))

def clean_departments(dept_str):
    raw = normalize_fw(dept_str)
    if not raw: return json.dumps([], ensure_ascii = False)

    items = [d.strip() for d in re.split(r"[,、]", raw) if d.strip()]
    return json.dumps(items, ensure_ascii = False)

def clean_credit_bounds_and_years(grade_min, grade_max, offered_grade):
    c_min = parse_int(grade_min)
    c_max = parse_int(grade_max)

    if      c_min is not None and c_max is None: c_max = c_min
    elif    c_max is not None and c_min is None: c_min = c_max

    found   = re.findall(r"\b[BMD][1-4]\b", normalize_fw(offered_grade).upper())
    nums    = sorted(GRADE_TO_NUM[g] for g in found if g in GRADE_TO_NUM)

    if nums : year_start, year_end = nums[0], nums[-1]
    else    : year_start, year_end = None, None

    return c_min, c_max, year_start, year_end

def split_m_class(m_class_val):
    raw = blank_if_none(m_class_val).translate(FULLWIDTH_TO_HALFWIDTH).strip()
    if not raw: return "", ""

    parts   = [p.strip() for p in raw.split("/")]
    level_3 = parts[0] if parts             else ""
    level_4 = parts[1] if len(parts) > 1    else ""

    return level_3, level_4

def clean_language(t2_val):
    raw = blank_if_none(t2_val)
    if not raw: return ""

    cleaned = raw.translate(FULLWIDTH_TO_HALFWIDTH).strip()
    if cleaned.startswith("バイリンガル"): return "バイリンガル"

    if raw == "英語（国際プログラム）" or cleaned == "英語(国際プログラム)": return "英語"
    return raw

def is_japanese_text(text): return bool(re.search(r"[\u3040-\u30ff\u3400-\u9fff]", text))

def _format_staff_name(name: str, is_ja: bool) -> str:
    if is_ja and is_japanese_text(name): return re.sub(r"\s+", "", name)
    return re.sub(r"\s+", " ", name).title()

def clean_staff(staff_ja, staff_en):
    ja_raw      = normalize_fw(staff_ja)
    en_raw      = normalize_fw(staff_en)
    ja_parts    = [p.strip() for p in re.split(r"[,、/／・]+", ja_raw) if p.strip()]
    en_parts    = [p.strip() for p in re.split(r"[,、/／・]+", en_raw) if p.strip()]
    ja_list     = [_format_staff_name(p, is_ja = True)  for p in ja_parts]
    en_list     = [_format_staff_name(p, is_ja = False) for p in en_parts]

    if len(ja_list) > 1: ja_list = ["複数名"]
    if len(en_list) > 1 or any(re.search(r"kyou?mu", p, re.I) for p in en_list): en_list = ["Various"]

    return json.dumps(ja_list, ensure_ascii = False), json.dumps(en_list, ensure_ascii = False)

def build_cleaned_schema(conn: sqlite3.Connection) -> None: conn.execute("""CREATE TABLE clean (
    id INTEGER PRIMARY KEY, course_year INTEGER, course_code TEXT, url TEXT,
    title_ja TEXT, title_en TEXT, staff_ja TEXT, staff_en TEXT,
    quarter_start INTEGER, quarter_end INTEGER, day_period TEXT, credits REAL,
    faculty TEXT, departments TEXT,
    year_start INTEGER, year_end INTEGER, credit_min INTEGER, credit_max INTEGER,
    required_type TEXT, language TEXT,
    level_0 TEXT, level_1 TEXT, level_2 TEXT, level_3 TEXT, level_4 TEXT
)""")

def clean(src_db: Path = SRC_DB, out_db: Path = OUT_DB) -> None:
    if not src_db.exists(): raise FileNotFoundError(f"[Error] Source database not found: {src_db}")
    working_db = out_db

    if out_db == src_db:
        backup_path = src_db.with_suffix(".bak.db")
        shutil.copy2(src_db, backup_path)
        working_db = src_db.with_suffix(".tmp.db")
    elif out_db.exists(): out_db.unlink()

    src_conn = sqlite3.connect(src_db)
    src_conn.row_factory = sqlite3.Row

    dst_conn = sqlite3.connect(working_db)
    build_cleaned_schema(dst_conn)

    rows = src_conn.execute("SELECT * FROM courses").fetchall()

    insert_cols = [
        "course_year", "course_code", "url",
        "title_ja", "title_en", "staff_ja", "staff_en",
        "quarter_start", "quarter_end", "day_period", "credits",
        "faculty", "departments",
        "year_start", "year_end", "credit_min", "credit_max",
        "required_type", "language",
        "level_0", "level_1", "level_2", "level_3", "level_4"
    ]

    placeholders        = ", ".join(["?"] * len(insert_cols))
    col_sql             = ", ".join(insert_cols)
    records_to_insert   = []

    for row in rows:
        course_year                                     = parse_int                     (row["lct_year"])
        title_ja                                        = clean_title                   (row["title_ja"], is_ja = True)
        title_en                                        = clean_title                   (row["title_en"], is_ja = False)
        staff_ja, staff_en                              = clean_staff                   (row["staff_ja"], row["staff_en"])
        q_start, q_end                                  = parse_term_quarters           (row["term"])
        day_period                                      = parse_day_period              (row["day_period"])
        credits                                         = parse_credits                 (row["credits"])
        departments                                     = clean_departments             (row["departments"])
        credit_min, credit_max, year_start, year_end    = clean_credit_bounds_and_years (row["grade_min"], row["grade_max"], row["offered_grade"])
        language                                        = clean_language                (row["t2_class"])
        level_3, level_4                                = split_m_class                 (row["m_class"])

        records_to_insert.append((
            course_year,
            blank_if_none(row["lct_cd"]),
            blank_if_none(row["url"]),
            title_ja, title_en, staff_ja, staff_en, q_start, q_end, day_period, credits,
            blank_if_none(row["faculty"]),
            departments, year_start, year_end, credit_min, credit_max,
            blank_if_none(row["required_type"]),
            language,
            blank_if_none(row["category"]),
            blank_if_none(row["l1_class"]),
            blank_if_none(row["l2_class"]),
            level_3, level_4
        ))

    with dst_conn:
        dst_conn.executemany    (f"INSERT INTO clean ({col_sql}) VALUES ({placeholders})", records_to_insert)
        dst_conn.execute        ("ALTER TABLE clean RENAME TO courses")

    src_conn.close()
    dst_conn.close()

    if out_db == src_db: working_db.replace(src_db)
    print(f"[Done] Cleaned {len(records_to_insert)} courses into '{out_db}'")

if __name__ == "__main__": clean()
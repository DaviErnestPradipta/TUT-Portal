const DB_PATH       = "database/clean.db";
const SQL_WASM_BASE = "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/";
const PAGE_SIZE     = 30;
const GRADE_LABELS  = ["B1", "B2", "B3", "B4", "M1", "M2", "D1", "D2", "D3"];

const SYLLABUS_TRANSLATIONS = {
    JP: {
        syl_search_placeholder  : "科目名・科目コード・担当教員で検索",
        syl_filters             : "詳細フィルタ",
        syl_reset               : "リセット",
        syl_year                : "開講年度",
        syl_faculty             : "学部・研究科",
        syl_required            : "必選区分",
        syl_language            : "開講言語",
        syl_department          : "課程・専攻",
        syl_quarter             : "開講期",
        syl_day                 : "曜日",
        syl_period              : "時限",
        syl_grade               : "対象学年",
        syl_sort                : "並び替え",
        syl_all                 : "すべて",
        syl_loading             : "データベースを読み込み中",
        syl_load_error          : "clean.db の読み込みに失敗しました",
        syl_fallback_hint       : "ローカルファイルとして開いている場合は、clean.db を選択して読み込むこともできます。",
        syl_select_db           : "clean.db を選択",
        syl_no_results          : "条件に一致する科目が見つかりませんでした。",
        syl_results_count       : "{total} 件（{from}〜{to} 件を表示）",
        syl_results_zero        : "0 件",
        syl_prev                : "前へ",
        syl_next                : "次へ",
        syl_page_info           : "{page} / {pages} ページ",
        syl_sort_code           : "科目コード",
        syl_sort_title          : "科目名",
        syl_sort_year           : "開講年度",
        syl_sort_credits        : "単位数",
        syl_sort_asc            : "昇順",
        syl_sort_desc           : "降順",
        syl_credits_unit        : "単位",
        syl_open_official       : "公式シラバスを開く",
        syl_q_full              : "通年",
        syl_q_none              : "未設定",
        syl_day_MO              : "月曜",
        syl_day_TU              : "火曜",
        syl_day_WE              : "水曜",
        syl_day_TH              : "木曜",
        syl_day_FR              : "金曜",
        syl_day_SA              : "土曜",
        syl_day_SU              : "日曜",
        syl_day_FOC             : "集中",
        syl_day_short_MO        : "月",
        syl_day_short_TU        : "火",
        syl_day_short_WE        : "水",
        syl_day_short_TH        : "木",
        syl_day_short_FR        : "金",
        syl_day_short_SA        : "土",
        syl_day_short_SU        : "日",
        syl_period_suffix       : "限",
        syl_detail_staff        : "担当教員",
        syl_detail_schedule     : "曜日・時限",
        syl_detail_quarter      : "開講期",
        syl_detail_credits      : "単位数",
        syl_detail_faculty      : "学部・研究科",
        syl_detail_departments  : "課程・専攻",
        syl_detail_grade        : "対象学年",
        syl_detail_credit_range : "履修可能年次",
        syl_detail_category     : "科目区分",
        syl_unspecified         : "—",
        syl_fac_undergrad       : "工学部",
        syl_fac_master          : "博士前期課程",
        syl_fac_doctor          : "博士後期課程",
        syl_req_required        : "必修",
        syl_req_elective        : "選択",
        syl_req_req_elec        : "選必修",
        syl_lang_ja             : "日本語",
        syl_lang_en             : "英語",
        syl_lang_bi             : "バイリンガル"
    },

    EN: {
        syl_search_placeholder  : "Search by course title, code, or instructor",
        syl_filters             : "Filters",
        syl_reset               : "Reset",
        syl_year                : "Year",
        syl_faculty             : "Faculty",
        syl_required            : "Requirement",
        syl_language            : "Language",
        syl_department          : "Department",
        syl_quarter             : "Quarter",
        syl_day                 : "Day",
        syl_period              : "Period",
        syl_grade               : "Target Grade",
        syl_sort                : "Sort",
        syl_all                 : "All",
        syl_loading             : "Loading course database",
        syl_load_error          : "Failed to load clean.db",
        syl_fallback_hint       : "If opened directly as a local file, you can manually select clean.db below.",
        syl_select_db           : "Select clean.db",
        syl_no_results          : "No courses matched your search criteria.",
        syl_results_count       : "{total} courses (showing {from}–{to})",
        syl_results_zero        : "0 courses",
        syl_prev                : "Prev",
        syl_next                : "Next",
        syl_page_info           : "Page {page} of {pages}",
        syl_sort_code           : "Course Code",
        syl_sort_title          : "Course Title",
        syl_sort_year           : "Year",
        syl_sort_credits        : "Credits",
        syl_sort_asc            : "Ascending",
        syl_sort_desc           : "Descending",
        syl_credit_singular     : "credit",
        syl_credits_unit        : "credits",
        syl_open_official       : "Open Official Syllabus",
        syl_q_full              : "Full Year",
        syl_q_none              : "Unspecified",
        syl_day_MO              : "Monday",
        syl_day_TU              : "Tuesday",
        syl_day_WE              : "Wednesday",
        syl_day_TH              : "Thursday",
        syl_day_FR              : "Friday",
        syl_day_SA              : "Saturday",
        syl_day_SU              : "Sunday",
        syl_day_FOC             : "Intensive",
        syl_day_short_MO        : "Mon ",
        syl_day_short_TU        : "Tue ",
        syl_day_short_WE        : "Wed ",
        syl_day_short_TH        : "Thu ",
        syl_day_short_FR        : "Fri ",
        syl_day_short_SA        : "Sat ",
        syl_day_short_SU        : "Sun ",
        syl_period_suffix       : "",
        syl_detail_staff        : "Instructor",
        syl_detail_schedule     : "Schedule",
        syl_detail_quarter      : "Quarter",
        syl_detail_credits      : "Credits",
        syl_detail_faculty      : "Faculty",
        syl_detail_departments  : "Departments",
        syl_detail_grade        : "Target Grade",
        syl_detail_credit_range : "Eligible Year",
        syl_detail_category     : "Category",
        syl_unspecified         : "—",
        syl_fac_undergrad       : "Undergraduate (Engineering)",
        syl_fac_master          : "Master's Program",
        syl_fac_doctor          : "Doctoral Program",
        syl_req_required        : "Required",
        syl_req_elective        : "Elective",
        syl_req_req_elec        : "Req. Elective",
        syl_lang_ja             : "Japanese",
        syl_lang_en             : "English",
        syl_lang_bi             : "Bilingual"
    }
};

registerTranslations(SYLLABUS_TRANSLATIONS);

const FACULTY_MAP = {
    "工学部": "syl_fac_undergrad",
    "大学院工学研究科博士前期課程": "syl_fac_master",
    "大学院工学研究科博士後期課程": "syl_fac_doctor"
};

const REQUIRED_MAP = {
    "必修": {key: "syl_req_required", cls: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-800"},
    "選必修": {key: "syl_req_req_elec", cls: "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800"},
    "選択": {key: "syl_req_elective", cls: "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-800"}
};

const LANGUAGE_MAP = {
    "日本語": {key: "syl_lang_ja", cls: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-700 dark:text-slate-200 dark:border-slate-600"},
    "英語": {key: "syl_lang_en", cls: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800"},
    "バイリンガル": {key: "syl_lang_bi", cls: "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-200 dark:border-violet-800"}
};

let db              = null;
let sqlModule       = null;
let currentPage     = 1;
let totalPages      = 1;
let sortDir         = "ASC";
let lastCourses     = [];
let activeCourse    = null;
let filterOptions   = {years: [], faculties: [], requiredTypes: [], languages: [], departments: []};
let searchTimer     = null;

function parseJsonArray(raw) {
    if (!raw) return [];

    try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {return []}
}

function queryAll(sql, params = []) {
    const stmt = db.prepare(sql);
    const rows = [];

    try {
        stmt.bind(params);
        while (stmt.step()) rows.push(stmt.getAsObject());
    } finally {stmt.free()}

    return rows;
}

function queryScalar(sql, params = []) {
    const stmt = db.prepare(sql);

    try {
        stmt.bind(params);
        return stmt.step() ? stmt.get()[0] : 0;
    } finally {stmt.free()}
}

function labelFaculty(val) {
    const key = FACULTY_MAP[val];
    return key ? t(key) : (val || t("syl_unspecified"));
}

function labelRequired(val) {
    const info = REQUIRED_MAP[val];
    return info ? t(info.key) : (val || t("syl_unspecified"));
}

function labelLanguage(val) {
    const info = LANGUAGE_MAP[val];
    return info ? t(info.key) : (val || t("syl_unspecified"));
}

function formatQuarter(start, end) {
    if (start ==    null    && end ==   null)   return t("syl_unspecified");
    if (start ===   1       && end ===  4)      return t("syl_q_full");
    if (start ===   end)                        return `Q${start}`;

    return `Q${start}–Q${end}`;
}

function formatGradeRange(start, end) {
    if (start == null && end == null) return t("syl_unspecified");

    const s = GRADE_LABELS[start    - 1];
    const e = GRADE_LABELS[end      - 1];

    if (!s && !e)       return t("syl_unspecified");
    if (!e || s === e)  return s || e;

    return `${s}–${e}`;
}

function formatSlot(slot) {
    if (slot === "FOC") return t("syl_day_FOC");

    const m = /^([A-Z]{2})(\d+)$/.exec(slot);
    if (!m) return slot;

    const dayStr = t(`syl_day_short_${m[1]}`);
    return `${dayStr}${m[2]}${t("syl_period_suffix")}`;
}

function formatSchedule(dayPeriodRaw) {
    const slots = parseJsonArray(dayPeriodRaw);
    if (!slots.length) return t("syl_unspecified");

    return slots.map(formatSlot).join(", ");
}

function formatCredits(credits) {
    if (credits == null) return t("syl_unspecified");
    const num = Number.isInteger(credits) ? String(credits) : String(credits);

    if (currentLang === "EN") {
        const unit = credits === 1 ? t("syl_credit_singular") : t("syl_credits_unit");
        return `${num} ${unit}`;
    }

    return `${num}${t("syl_credits_unit")}`;
}

function formatStaff(course) {
    const list      = parseJsonArray(currentLang === "EN" ? course.staff_en : course.staff_ja);
    const fallback  = parseJsonArray(currentLang === "EN" ? course.staff_ja : course.staff_en);
    const items     = list.length ? list : fallback;

    return items.length ? items.join(", ") : t("syl_unspecified");
}

function getCourseTitles(course) {
    const ja = course.title_ja || "";
    const en = course.title_en || "";

    if (currentLang === "EN") return    {primary: en || ja, secondary: (en && ja && en !== ja) ? ja : ""};
    return                              {primary: ja || en, secondary: (ja && en && ja !== en) ? en : ""};
}

function populateSelect(el, items, currentValue) {
    const html      = items.map(item => `<option value="${esc(item.value)}">${esc(item.label)}</option>`).join("");
    el.innerHTML    = html;

    if      (items.some(item => item.value === currentValue))   el.value = currentValue;
    else if (items.length)                                      el.value = items[0].value;
}

function refreshFilterDropdowns(preserveSelection = true) {
    const yearEl        = document.getElementById("filterYear");
    const facEl         = document.getElementById("filterFaculty");
    const reqEl         = document.getElementById("filterRequired");
    const langEl        = document.getElementById("filterLanguage");
    const deptEl        = document.getElementById("filterDepartment");
    const qEl           = document.getElementById("filterQuarter");
    const dayEl         = document.getElementById("filterDay");
    const perEl         = document.getElementById("filterPeriod");
    const gradeEl       = document.getElementById("filterGrade");
    const sortEl        = document.getElementById("sortSelect");
    const allOpt        = {value: "", label: t("syl_all")};
    const defaultYear   = filterOptions.years.includes(2026) ? "2026" : "";

    populateSelect(
        yearEl,
        [allOpt, ...filterOptions.years.map(y => ({value: String(y), label: String(y)}))],
        preserveSelection ? yearEl.value : defaultYear
    );

    populateSelect(
        facEl,
        [allOpt, ...filterOptions.faculties.map(f => ({value: f, label: labelFaculty(f)}))],
        preserveSelection ? facEl.value : ""
    );

    populateSelect(
        reqEl,
        [allOpt, ...filterOptions.requiredTypes.map(r => ({value: r, label: labelRequired(r)}))],
        preserveSelection ? reqEl.value : ""
    );

    populateSelect(
        langEl,
        [allOpt, ...filterOptions.languages.map(l => ({value: l, label: labelLanguage(l)}))],
        preserveSelection ? langEl.value : ""
    );

    populateSelect(
        deptEl,
        [allOpt, ...filterOptions.departments.map(d => ({value: d, label: d}))],
        preserveSelection ? deptEl.value : ""
    );

    populateSelect(
        qEl,
        [
            allOpt,
            {value: "1",    label: "Q1"},
            {value: "2",    label: "Q2"},
            {value: "3",    label: "Q3"},
            {value: "4",    label: "Q4"},
            {value: "full", label: t("syl_q_full")},
            {value: "none", label: t("syl_q_none")}
        ],
        preserveSelection ? qEl.value : ""
    );

    populateSelect(
        dayEl,
        [
            allOpt,
            {value: "MO",   label: t("syl_day_MO")},
            {value: "TU",   label: t("syl_day_TU")},
            {value: "WE",   label: t("syl_day_WE")},
            {value: "TH",   label: t("syl_day_TH")},
            {value: "FR",   label: t("syl_day_FR")},
            {value: "FOC",  label: t("syl_day_FOC")}
        ],
        preserveSelection ? dayEl.value : ""
    );

    populateSelect(
        perEl,
        [allOpt, ...[1, 2, 3, 4, 5, 6].map(p => ({value: String(p), label: `${p}${t("syl_period_suffix")}`}))],
        preserveSelection ? perEl.value : ""
    );

    populateSelect(
        gradeEl,
        [allOpt, ...GRADE_LABELS.map((g, idx) => ({value: String(idx + 1), label: g}))],
        preserveSelection ? gradeEl.value : ""
    );

    populateSelect(
        sortEl,
        [
            {value: "code",     label: t("syl_sort_code")},
            {value: "title",    label: t("syl_sort_title")},
            {value: "year",     label: t("syl_sort_year")},
            {value: "credits",  label: t("syl_sort_credits")}
        ],
        preserveSelection ? sortEl.value : "code"
    );

    document.getElementById("searchInput").placeholder = t("syl_search_placeholder");

    const resetBtn = document.getElementById("resetFiltersBtn");
    resetBtn.title = t("syl_reset");

    resetBtn.setAttribute   ("aria-label", t("syl_reset"));
    updateSortDirButton     ();
}

function updateSortDirButton() {
    const btn       = document.getElementById("sortDirBtn");
    const label     = sortDir === "ASC" ? t("syl_sort_asc") : t("syl_sort_desc");
    btn.textContent = sortDir === "ASC" ? "▲"               : "▼";
    btn.title       = label;

    btn.setAttribute("aria-label", label);
}

function loadFilterMetadata() {
    filterOptions.years         = queryAll("SELECT DISTINCT course_year FROM courses WHERE course_year IS NOT NULL ORDER BY course_year DESC")  .map(r => r.course_year);
    filterOptions.faculties     = queryAll("SELECT DISTINCT faculty FROM courses WHERE faculty != '' ORDER BY faculty")                         .map(r => r.faculty);
    filterOptions.requiredTypes = queryAll("SELECT DISTINCT required_type FROM courses WHERE required_type != '' ORDER BY required_type")       .map(r => r.required_type);
    filterOptions.languages     = queryAll("SELECT DISTINCT language FROM courses WHERE language != '' ORDER BY language")                      .map(r => r.language);

    const deptSet = new Set();
    queryAll("SELECT DISTINCT departments FROM courses WHERE departments != ''").forEach(r => {parseJsonArray(r.departments).forEach(d => deptSet.add(d))});
    filterOptions.departments = [...deptSet].sort((a, b) => a.localeCompare(b, "ja"));

    refreshFilterDropdowns(false);
}

function buildWhereClause() {
    const where     = [];
    const params    = [];
    const rawQuery  = document.getElementById("searchInput").value.trim();

    if (rawQuery) {
        const terms = rawQuery.split(/\s+/).filter(Boolean);

        terms.forEach(term => {
            const like = `%${term.toLowerCase()}%`;

            where.push(`(
                LOWER(title_ja) LIKE ? OR
                LOWER(title_en) LIKE ? OR
                LOWER(course_code) LIKE ? OR
                LOWER(staff_ja) LIKE ? OR
                LOWER(staff_en) LIKE ? OR
                LOWER(departments) LIKE ? OR
                LOWER(level_0) LIKE ?
            )`);

            params.push(like, like, like, like, like, like, like);
        });
    }

    const year = document.getElementById("filterYear").value;

    if (year) {
        where   .push("course_year = ?");
        params  .push(Number(year));
    }

    const faculty = document.getElementById("filterFaculty").value;

    if (faculty) {
        where   .push("faculty = ?");
        params  .push(faculty);
    }

    const required = document.getElementById("filterRequired").value;

    if (required) {
        where   .push("required_type = ?");
        params  .push(required);
    }

    const language = document.getElementById("filterLanguage").value;

    if (language) {
        where   .push("language = ?");
        params  .push(language);
    }

    const department = document.getElementById("filterDepartment").value;

    if (department) {
        where   .push("departments LIKE ?");
        params  .push(`%"${department}"%`);
    }

    const quarter = document.getElementById("filterQuarter").value;

    if      (quarter === "full") where.push("quarter_start = 1 AND quarter_end = 4");
    else if (quarter === "none") where.push("quarter_start IS NULL");
    else if (quarter) {
        const qNum = Number(quarter);

        where   .push("quarter_start <= ? AND quarter_end >= ?");
        params  .push(qNum, qNum);
    }

    const day       = document.getElementById("filterDay")      .value;
    const period    = document.getElementById("filterPeriod")   .value;

    if (day === "FOC") where.push(`day_period LIKE '%"FOC"%'`);
    else if (day && period) {
        where   .push("day_period LIKE ?");
        params  .push(`%"${day}${period}"%`);
    } else if (day) {
        where   .push("day_period LIKE ?");
        params  .push(`%"${day}%`);
    } else if (period) {
        where   .push("day_period LIKE ?");
        params  .push(`%${period}"%`);
    }

    const grade = document.getElementById("filterGrade").value;

    if (grade) {
        const gNum = Number(grade);

        where   .push("year_start <= ? AND year_end >= ?");
        params  .push(gNum, gNum);
    }

    return {clause: where.length ? `WHERE ${where.join(" AND ")}` : "", params};
}

function getOrderByClause() {
    const sort  = document.getElementById("sortSelect").value;
    const dir   = sortDir === "DESC" ? "DESC" : "ASC";

    if (sort === "title") return currentLang === "EN"
        ? `ORDER BY COALESCE(NULLIF(title_en, ''), title_ja) ${dir}, course_year DESC`
        : `ORDER BY COALESCE(NULLIF(title_ja, ''), title_en) ${dir}, course_year DESC`;

    if (sort === "year")    return `ORDER BY course_year ${dir}, course_code ASC`;
    if (sort === "credits") return `ORDER BY credits ${dir}, course_code ASC`;

    return `ORDER BY course_code ${dir}, course_year DESC`;
}

function runSearch(resetPage = true) {
    if (!db)        return;
    if (resetPage)  currentPage = 1;

    const searchVal = document.getElementById("searchInput").value;
    document.getElementById("clearSearchBtn").classList.toggle("hidden", !searchVal);

    const {clause, params}  = buildWhereClause();
    const total             = queryScalar(`SELECT COUNT(*) FROM courses ${clause}`, params);
    totalPages              = Math.max(1, Math.ceil(total / PAGE_SIZE));

    if (currentPage > totalPages) currentPage = totalPages;

    const offset    = (currentPage - 1) * PAGE_SIZE;
    const orderBy   = getOrderByClause();
    lastCourses     = queryAll(`SELECT * FROM courses ${clause} ${orderBy} LIMIT ? OFFSET ?`, [...params, PAGE_SIZE, offset]);

    renderResults(total, totalPages);
}

function renderCourseCard(course, idx) {
    const {primary, secondary} = getCourseTitles(course);

    const reqInfo   = REQUIRED_MAP      [course.required_type];
    const langInfo  = LANGUAGE_MAP      [course.language];
    const staff     = formatStaff       (course);
    const schedule  = formatSchedule    (course.day_period);
    const quarter   = formatQuarter     (course.quarter_start,  course.quarter_end);
    const grade     = formatGradeRange  (course.year_start,     course.year_end);

    return `
        <button type="button" data-course-idx="${idx}"
                class="course-result-card text-left w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/50 hover:bg-tut-50/60 dark:hover:bg-slate-700/50 hover:border-tut-500/60 dark:hover:border-cyan-400/60 transition flex flex-col justify-between gap-2 shadow-xs">
            <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-1 text-[11px] font-semibold">
                    <span class="px-1.5 py-0.5 rounded bg-tut-600 text-white font-mono">${esc(course.course_code)}</span>
                    <span class="px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-slate-700 text-slate-700 dark:text-slate-200 tabular-nums">${esc(course.course_year)}</span>
                    ${course.required_type ? `<span class="px-1.5 py-0.5 rounded border ${reqInfo ? reqInfo.cls : 'bg-slate-100 text-slate-700 border-slate-200'}">${esc(labelRequired(course.required_type))}</span>` : ""}
                    ${course.language ? `<span class="px-1.5 py-0.5 rounded border ${langInfo ? langInfo.cls : 'bg-slate-100 text-slate-700 border-slate-200'}">${esc(labelLanguage(course.language))}</span>` : ""}
                    <span class="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 tabular-nums">${esc(formatCredits(course.credits))}</span>
                </div>
                <div class="font-bold text-sm text-slate-900 dark:text-white leading-snug">${esc(primary)}</div>
                ${secondary ? `<div class="text-xs text-slate-500 dark:text-slate-400 leading-tight truncate">${esc(secondary)}</div>` : ""}
            </div>
            <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600 dark:text-slate-300 pt-1 border-t border-slate-200/70 dark:border-slate-700/70">
                <span class="inline-flex items-center gap-1 min-w-0 truncate">
                    <i class="ph ph-user text-slate-400 shrink-0"></i>
                    <span class="truncate">${esc(staff)}</span>
                </span>
                <span class="inline-flex items-center gap-1 shrink-0">
                    <i class="ph ph-clock text-slate-400"></i>
                    <span>${esc(schedule)}</span>
                </span>
                <span class="inline-flex items-center gap-1 shrink-0">
                    <i class="ph ph-calendar-blank text-slate-400"></i>
                    <span>${esc(quarter)}</span>
                </span>
                <span class="inline-flex items-center gap-1 shrink-0">
                    <i class="ph ph-graduation-cap text-slate-400"></i>
                    <span>${esc(grade)}</span>
                </span>
            </div>
        </button>
    `;
}

function renderPaginationHTML(pages) {
    const isFirst   = currentPage <= 1;
    const isLast    = currentPage >= pages;
    const btnCls    = "h-8 min-w-8 px-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-40 disabled:pointer-events-none font-bold flex items-center justify-center transition";
    const pageTitle = t("syl_page_info").replace("{page}", String(currentPage)).replace("{pages}", String(pages));

    return `
        <button type="button" data-page-action="first" ${isFirst ? "disabled" : ""} class="${btnCls}" aria-label="First page">◀◀</button>
        <button type="button" data-page-action="prev" ${isFirst ? "disabled" : ""} class="${btnCls}" aria-label="Previous page">◀</button>
        <span class="h-8 min-w-8 px-2.5 rounded-lg border border-tut-600 bg-tut-600 text-white font-bold flex items-center justify-center tabular-nums" title="${esc(pageTitle)}">${currentPage}</span>
        <button type="button" data-page-action="next" ${isLast ? "disabled" : ""} class="${btnCls}" aria-label="Next page">▶</button>
        <button type="button" data-page-action="last" ${isLast ? "disabled" : ""} class="${btnCls}" aria-label="Last page">▶▶</button>
    `;
}

function renderResults(total, pages) {
    const container         = document.getElementById("resultsContainer");
    const statusBanner      = document.getElementById("statusBanner");
    const paginationTop     = document.getElementById("paginationTop");
    const paginationBottom  = document.getElementById("paginationBottom");

    if (total === 0) {
        container           .classList.add      ("hidden");
        paginationTop       .classList.add      ("hidden");
        paginationBottom    .classList.add      ("hidden");
        statusBanner        .classList.remove   ("hidden");

        statusBanner.innerHTML = `
            <i class="ph ph-magnifying-glass text-3xl text-slate-400"></i>
            <p class="mt-2 font-medium">${esc(t("syl_no_results"))}</p>
        `;

        return;
    }

    statusBanner.classList.add("hidden");
    container.classList.remove("hidden");

    container.innerHTML         = lastCourses.map((c, idx) => renderCourseCard(c, idx)).join("");
    const navHtml               = renderPaginationHTML(pages);
    paginationTop.innerHTML     = navHtml;
    paginationBottom.innerHTML  = navHtml;

    paginationTop       .classList.remove("hidden");
    paginationBottom    .classList.remove("hidden");
}

function openCourseModal(course) {
    activeCourse                = course;
    const modal                 = document.getElementById("courseModal");
    const {primary, secondary}  = getCourseTitles(course);
    const reqInfo               = REQUIRED_MAP[course.required_type];
    const langInfo              = LANGUAGE_MAP[course.language];

    document.getElementById("courseModalMeta").innerHTML = `
        <span class="px-2 py-0.5 rounded bg-tut-600 text-white font-mono text-xs font-bold">${esc(course.course_code)}</span>
        <span class="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold tabular-nums">${esc(course.course_year)}</span>
        ${course.required_type ? `<span class="px-2 py-0.5 rounded border text-xs font-semibold ${reqInfo ? reqInfo.cls : ''}">${esc(labelRequired(course.required_type))}</span>` : ""}
        ${course.language ? `<span class="px-2 py-0.5 rounded border text-xs font-semibold ${langInfo ? langInfo.cls : ''}">${esc(labelLanguage(course.language))}</span>` : ""}
    `;

    document.getElementById("courseModalTitle").textContent = primary;

    const subEl         = document.getElementById("courseModalSubtitle");
    subEl.textContent   = secondary;

    subEl.classList.toggle("hidden", !secondary);

    const departments   = parseJsonArray(course.departments);
    const categories    = [course.level_0, course.level_1, course.level_2, course.level_3, course.level_4].filter(Boolean);

    const creditRange = (course.credit_min != null || course.credit_max != null)
        ? (course.credit_min === course.credit_max ? `${course.credit_min}` : `${course.credit_min ?? ""}–${course.credit_max ?? ""}`)
        : t("syl_unspecified");

    const rows = [
        [t("syl_detail_staff"),         formatStaff         (course)],
        [t("syl_detail_schedule"),      formatSchedule      (course.day_period)],
        [t("syl_detail_quarter"),       formatQuarter       (course.quarter_start, course.quarter_end)],
        [t("syl_detail_credits"),       formatCredits       (course.credits)],
        [t("syl_detail_faculty"),       labelFaculty        (course.faculty)],
        [t("syl_detail_departments"),   departments.length  ? departments.join(" / ")   : t("syl_unspecified")],
        [t("syl_detail_grade"),         formatGradeRange    (course.year_start, course.year_end)],
        [t("syl_detail_credit_range"),  creditRange],
        [t("syl_detail_category"),      categories.length   ? categories.join(" › ")    : t("syl_unspecified")]
    ];

    document.getElementById("courseModalBody").innerHTML = `
        <dl class="divide-y divide-slate-200 dark:divide-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
            ${rows.map(([label, val]) => `
                <div class="grid grid-cols-3 gap-2 px-3 py-2 bg-slate-50/50 dark:bg-slate-900/40">
                    <dt class="font-semibold text-slate-500 dark:text-slate-400">${esc(label)}</dt>
                    <dd class="col-span-2 text-slate-800 dark:text-slate-100 break-words">${esc(val)}</dd>
                </div>
            `).join("")}
        </dl>
    `;

    const urlBtn = document.getElementById("courseModalUrl");

    if (course.url) {
        const targetUrl = currentLang === "EN" ? course.url.replace(/je_cd=\d+/, "je_cd=2") : course.url.replace(/je_cd=\d+/, "je_cd=1");
        urlBtn.href     = targetUrl;

        urlBtn.classList.remove("hidden");
    } else urlBtn.classList.add("hidden");

    modal.classList.remove("hidden");
}

function closeCourseModal() {
    activeCourse = null;
    document.getElementById("courseModal")?.classList.add("hidden");
}

function initDatabaseFromBuffer(arrayBuffer) {
    if (db) db.close();

    db = new sqlModule.Database(new Uint8Array(arrayBuffer));
    document.getElementById("dbFallbackPicker").classList.add("hidden");

    loadFilterMetadata  ();
    runSearch           (true);
}

async function initSyllabus() {
    try {
        sqlModule = await initSqlJs({locateFile: file => `${SQL_WASM_BASE}${file}`});

        const response = await fetch(DB_PATH);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const buffer = await response.arrayBuffer();
        initDatabaseFromBuffer(buffer);
    } catch (err) {
        console.error("Failed to load clean.db:", err);

        document.getElementById("statusBanner")     .classList.add("hidden");
        document.getElementById("dbErrorText")      .textContent = `${t("syl_load_error")} (${err.message})`;
        document.getElementById("dbFallbackPicker") .classList.remove("hidden");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("searchInput");

    searchInput.addEventListener("input", () => {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => runSearch(true), 250);
    });

    document.getElementById("clearSearchBtn").addEventListener("click", () => {
        searchInput.value = "";
        searchInput.focus();
        runSearch(true);
    });

    document.getElementById("sortDirBtn").addEventListener("click", () => {
        sortDir = sortDir === "ASC" ? "DESC" : "ASC";
        updateSortDirButton();
        runSearch(true);
    });

    document.getElementById("resetFiltersBtn").addEventListener("click", () => {
        searchInput.value = "";

        document.getElementById("filterYear")       .value = "";
        document.getElementById("filterFaculty")    .value = "";
        document.getElementById("filterRequired")   .value = "";
        document.getElementById("filterLanguage")   .value = "";
        document.getElementById("filterDepartment") .value = "";
        document.getElementById("filterQuarter")    .value = "";
        document.getElementById("filterDay")        .value = "";
        document.getElementById("filterPeriod")     .value = "";
        document.getElementById("filterGrade")      .value = "";
        document.getElementById("sortSelect")       .value = "code";

        sortDir = "ASC";

        updateSortDirButton ();
        runSearch           (true);
    });

    [
        "filterYear", "filterFaculty", "filterRequired", "filterLanguage",
        "filterDepartment", "filterQuarter", "filterDay", "filterPeriod",
        "filterGrade", "sortSelect"
    ].forEach(id => {document.getElementById(id).addEventListener("change", () => runSearch(true))});

    const handlePaginationClick = (scrollTop) => (e) => {
        const btn = e.target.closest("[data-page-action]");
        if (!btn || btn.disabled) return;

        const action    = btn.getAttribute("data-page-action");
        let next        = currentPage;

        if      (action === "first")    next = 1;
        else if (action === "prev")     next = Math.max(1, currentPage - 1);
        else if (action === "next")     next = Math.min(totalPages, currentPage + 1);
        else if (action === "last")     next = totalPages;

        if (next === currentPage) return;
        currentPage = next;
        runSearch(false);

        if (scrollTop) window.scrollTo({top: 0, behavior: "smooth"});
    };

    document.getElementById("paginationTop")    .addEventListener("click", handlePaginationClick(false));
    document.getElementById("paginationBottom") .addEventListener("click", handlePaginationClick(true));

    document.getElementById("resultsContainer").addEventListener("click", (e) => {
        const card = e.target.closest("[data-course-idx]");
        if (!card) return;

        const idx = Number(card.getAttribute("data-course-idx"));
        if (lastCourses[idx]) openCourseModal(lastCourses[idx]);
    });

    document.getElementById("closeCourseModalBtn")  .addEventListener("click", closeCourseModal);
    document.getElementById("courseModal")          .addEventListener("click", (e) => {if (e.target.id === "courseModal") closeCourseModal()});

    document.addEventListener("keydown", (e) => {if (e.key === "Escape") closeCourseModal()});

    document.getElementById("dbFileInput").addEventListener("change", async (e) => {
        const file = e.target.files?.[0];
        if (!file || !sqlModule) return;

        const buf = await file.arrayBuffer();
        initDatabaseFromBuffer(buf);
    });

    document.addEventListener("langchange", () => {
        if (!db) return;

        refreshFilterDropdowns  (true);
        runSearch               (false);

        if (activeCourse) openCourseModal(activeCourse);
    });

    initSyllabus();
});
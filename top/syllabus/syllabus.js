const DB_PATH           = "database/clean.db";
const SQL_WASM_BASE     = "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/";
const PAGE_SIZE_DESKTOP = 30;
const PAGE_SIZE_MOBILE  = 10;
const GRADE_LABELS      = ["B1", "B2", "B3", "B4", "M1", "M2", "D1", "D2", "D3"];

const mobileQuery = window.matchMedia("(max-width: 639px)");
function getPageSize() {return mobileQuery.matches ? PAGE_SIZE_MOBILE : PAGE_SIZE_DESKTOP}

const SYLLABUS_TRANSLATIONS = {
    JP: {
        syl_search_placeholder  : "科目名・科目コード・担当教員で検索",
        syl_year                : "開講年度",
        syl_faculty             : "学部・研究科",
        syl_required            : "必選区分",
        syl_language            : "開講言語",
        syl_department          : "課程・専攻",
        syl_quarter             : "開講期",
        syl_day                 : "曜日",
        syl_period              : "時限",
        syl_grade               : "学年",
        syl_all                 : "すべて",
        syl_loading             : "データベース読み込み中",
        syl_load_error          : "データベース読み込みに失敗した",
        syl_fallback_hint       : "ローカルファイルとして開いている場合、clean.dbを選択して読み込むこともできる",
        syl_select_db           : "clean.dbを選択",
        syl_no_results          : "条件に一致する科目が見つからなかった",
        syl_sort_code           : "コード",
        syl_sort_title          : "名前",
        syl_sort_year           : "年度",
        syl_sort_credits        : "単位",
        syl_sort_asc            : "昇順",
        syl_sort_desc           : "降順",
        syl_open_official       : "公式シラバス",
        syl_q_full              : "通年",
        syl_q_none              : "未設定",
        syl_day_MO              : "月曜日",
        syl_day_TU              : "火曜日",
        syl_day_WE              : "水曜日",
        syl_day_TH              : "木曜日",
        syl_day_FR              : "金曜日",
        syl_day_FOC             : "集中",
        syl_day_short_MO        : "月",
        syl_day_short_TU        : "火",
        syl_day_short_WE        : "水",
        syl_day_short_TH        : "木",
        syl_day_short_FR        : "金",
        syl_detail_code         : "コード",
        syl_detail_year         : "年度",
        syl_detail_required     : "必選区分",
        syl_detail_language     : "言語",
        syl_detail_staff        : "教員",
        syl_detail_schedule     : "日限",
        syl_detail_quarter      : "講期",
        syl_detail_credits      : "単位",
        syl_detail_faculty      : "所属",
        syl_detail_departments  : "専攻",
        syl_detail_grade        : "学年",
        syl_detail_category     : "科目区分",
        syl_unspecified         : "未設定",
        syl_fac_undergrad       : "学部",
        syl_fac_master          : "修士",
        syl_fac_doctor          : "博士",
        syl_req_required        : "必修",
        syl_req_elective        : "選択",
        syl_req_req_elec        : "選必修",
        syl_lang_ja             : "日本語",
        syl_lang_en             : "英語",
        syl_lang_bi             : "両語",
        syl_dept_me_u           : "機械課程",
        syl_dept_me_g           : "機械専攻",
        syl_dept_ee_u           : "電気課程",
        syl_dept_ee_g           : "電気専攻",
        syl_dept_cs_u           : "情報課程",
        syl_dept_cs_g           : "情報専攻",
        syl_dept_ac_u           : "化学課程",
        syl_dept_ac_g           : "化学専攻",
        syl_dept_ace_u          : "建築課程",
        syl_dept_ace_g          : "建築専攻",
        syl_dept_els_g          : "環境専攻",
        syl_dept_aft            : "先端融合"
    },

    EN: {
        syl_search_placeholder  : "Search by course title, code, or instructor",
        syl_year                : "Year",
        syl_faculty             : "Faculty",
        syl_required            : "Requirement",
        syl_language            : "Language",
        syl_department          : "Department",
        syl_quarter             : "Quarter",
        syl_day                 : "Day",
        syl_period              : "Period",
        syl_grade               : "Grade",
        syl_all                 : "All",
        syl_loading             : "Loading database",
        syl_load_error          : "Failed to load database",
        syl_fallback_hint       : "If opened directly as a local file, you can manually select clean.db below",
        syl_select_db           : "Select clean.db",
        syl_no_results          : "No courses matched your criteria",
        syl_sort_code           : "Code",
        syl_sort_title          : "Title",
        syl_sort_year           : "Year",
        syl_sort_credits        : "Credits",
        syl_sort_asc            : "Ascending",
        syl_sort_desc           : "Descending",
        syl_open_official       : "Official Syllabus",
        syl_q_full              : "Full Year",
        syl_q_none              : "Unspecified",
        syl_day_MO              : "Monday",
        syl_day_TU              : "Tuesday",
        syl_day_WE              : "Wednesday",
        syl_day_TH              : "Thursday",
        syl_day_FR              : "Friday",
        syl_day_FOC             : "Intensive",
        syl_day_short_MO        : "MO",
        syl_day_short_TU        : "TU",
        syl_day_short_WE        : "WE",
        syl_day_short_TH        : "TH",
        syl_day_short_FR        : "FR",
        syl_detail_code         : "Code",
        syl_detail_year         : "Year",
        syl_detail_required     : "Requirement",
        syl_detail_language     : "Language",
        syl_detail_staff        : "Instructor",
        syl_detail_schedule     : "Schedule",
        syl_detail_quarter      : "Quarter",
        syl_detail_credits      : "Credits",
        syl_detail_faculty      : "Faculty",
        syl_detail_departments  : "Departments",
        syl_detail_grade        : "Grade",
        syl_detail_category     : "Category",
        syl_unspecified         : "Unspecified",
        syl_fac_undergrad       : "Undergraduate",
        syl_fac_master          : "Master",
        syl_fac_doctor          : "Doctoral",
        syl_req_required        : "Required",
        syl_req_elective        : "Elective",
        syl_req_req_elec        : "Required Elective",
        syl_lang_ja             : "JP",
        syl_lang_en             : "EN",
        syl_lang_bi             : "EN/JP",
        syl_dept_me_u           : "UG Mechanics",
        syl_dept_me_g           : "GR Mechanics",
        syl_dept_ee_u           : "UG Electrics",
        syl_dept_ee_g           : "GR Electrics",
        syl_dept_cs_u           : "UG Computer Science",
        syl_dept_cs_g           : "GR Computer Science",
        syl_dept_ac_u           : "UG Chemistry",
        syl_dept_ac_g           : "GR Chemistry",
        syl_dept_ace_u          : "UG Architecture",
        syl_dept_ace_g          : "GR Architecture",
        syl_dept_els_g          : "GR Life Science",
        syl_dept_aft            : "KOSEN Collaborative"
    }
};

registerTranslations(SYLLABUS_TRANSLATIONS);

const FACULTY_MAP = {
    "工学部": "syl_fac_undergrad",
    "大学院工学研究科博士前期課程": "syl_fac_master",
    "大学院工学研究科博士後期課程": "syl_fac_doctor"
};

const REQUIRED_MAP = {
    "必修": "syl_req_required",
    "選必修": "syl_req_req_elec",
    "選択": "syl_req_elective"
};

const LANGUAGE_MAP = {
    "日本語": "syl_lang_ja",
    "英語": "syl_lang_en",
    "バイリンガル": "syl_lang_bi"
};

const DEPARTMENT_MAP = {
    "機械工学課程": "syl_dept_me_u",
    "機械工学専攻": "syl_dept_me_g",
    "電気・電子情報工学課程": "syl_dept_ee_u",
    "電気・電子情報工学専攻": "syl_dept_ee_g",
    "情報・知能工学課程": "syl_dept_cs_u",
    "情報・知能工学専攻": "syl_dept_cs_g",
    "応用化学・生命工学課程": "syl_dept_ac_u",
    "応用化学・生命工学専攻": "syl_dept_ac_g",
    "建築・都市システム学課程": "syl_dept_ace_u",
    "建築・都市システム学専攻": "syl_dept_ace_g",
    "環境・生命工学専攻": "syl_dept_els_g",
    "先端融合テクノロジー連携教育プログラム": "syl_dept_aft"
};

const CARD_CHIP_CLS         = "px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300";
const CARD_UNHELPFUL_VALUES = new Set(["未設定", "Unspecified", "複数名", "Various", "未定", "To Be Assigned"]);
const CUSTOM_SELECT_IDS     = ["sortSelect", "filterYear", "filterQuarter", "filterDay", "filterPeriod", "filterFaculty", "filterDepartment", "filterGrade", "filterRequired", "filterLanguage"];
const customSelects         = new Map();

let db                      = null;
let sqlModule               = null;
let currentPage             = 1;
let totalPages              = 1;
let sortDir                 = "ASC";
let lastCourses             = [];
let activeCourse            = null;
let filterOptions           = {years: [], faculties: [], requiredTypes: [], languages: [], departments: []};
let searchTimer             = null;
let handledInitialParams    = false;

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
    const key = REQUIRED_MAP[val];
    return key ? t(key) : (val || t("syl_unspecified"));
}

function labelLanguage(val) {
    const key = LANGUAGE_MAP[val];
    return key ? t(key) : (val || t("syl_unspecified"));
}

function labelDepartment(val) {
    const key = DEPARTMENT_MAP[val];
    return key ? t(key) : (val || t("syl_unspecified"));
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
    if (s[0] === e[0])  return `${s}–${e.slice(1)}`;

    return `${s}–${e}`;
}

const DAY_ORDER = ["MO", "TU", "WE", "TH", "FR"];

function formatNumberRanges(nums, sep) {
    const sorted    = [...nums].sort((a, b) => a - b);
    const parts     = [];
    let start       = sorted[0];
    let prev        = sorted[0];

    for (let i = 1; i <= sorted.length; i++) {
        if (i < sorted.length && sorted[i] === prev + 1) prev = sorted[i];
        else {
            parts.push(start === prev ? `${start}` : `${start}~${prev}`);
            if (i < sorted.length) start = prev = sorted[i];
        }
    }

    return parts.join(sep);
}

function formatDayRuns(indices, sep) {
    const sorted    = [...indices].sort((a, b) => a - b);
    const parts     = [];
    let start       = sorted[0];
    let prev        = sorted[0];

    for (let i = 1; i <= sorted.length; i++) {
        if (i < sorted.length && sorted[i] === prev + 1) prev = sorted[i];
        else {
            const sLabel = t(`syl_day_short_${DAY_ORDER[start]}`);
            const eLabel = t(`syl_day_short_${DAY_ORDER[prev]}`);

            parts.push(start === prev ? sLabel : `${sLabel}~${eLabel}`);
            if (i < sorted.length) start = prev = sorted[i];
        }
    }

    return parts.join(sep);
}

function formatSchedule(dayPeriodRaw) {
    const slots = parseJsonArray(dayPeriodRaw);
    if (!slots.length) return t("syl_unspecified");

    const dayPeriods    = new Map();
    const extras        = [];

    for (const slot of slots) {
        if (slot === "FOC") {
            const label = t("syl_day_FOC");
            if (!extras.includes(label)) extras.push(label);
            continue;
        }

        const m         = /^([A-Z]{2})(\d+)$/.exec(slot);
        const dayIdx    = m ? DAY_ORDER.indexOf(m[1]) : -1;

        if (!m || dayIdx === -1) {
            if (!extras.includes(slot)) extras.push(slot);
            continue;
        }

        if (!dayPeriods.has(dayIdx)) dayPeriods.set(dayIdx, new Set());
        dayPeriods.get(dayIdx).add(Number(m[2]));
    }

    const innerSep  = currentLang === "EN" ? "·" : "・";
    const byPeriods = new Map();

    for (const dayIdx of [...dayPeriods.keys()].sort((a, b) => a - b)) {
        const periodStr = formatNumberRanges(dayPeriods.get(dayIdx), innerSep);
        if (!byPeriods.has(periodStr)) byPeriods.set(periodStr, []);
        byPeriods.get(periodStr).push(dayIdx);
    }

    const groups = [];

    for (const [periodStr, dayIndices] of byPeriods) {
        const dayStr = formatDayRuns(dayIndices, innerSep);
        groups.push(dayIndices.length > 1 ? `${dayStr}/${periodStr}` : `${dayStr}${periodStr}`);
    }

    return [...groups, ...extras].join(", ");
}

function formatCredits(credits) {
    if (credits == null) return t("syl_unspecified");
    const num = Number.isInteger(credits) ? String(credits) : String(credits);
    return `${num}`;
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

function closeAllCustomSelects(exceptId = null) {
    let closedAny = false;

    for (const [id, ctrl] of customSelects) {
        if (id === exceptId) continue;

        if (!ctrl.menu.classList.contains("hidden")) {
            ctrl.menu   .classList.add      ("hidden");
            ctrl.btn    .setAttribute       ("aria-expanded", "false");
            ctrl.caret  .classList.remove   ("rotate-180");

            closedAny = true;
        }
    }

    return closedAny;
}

function syncCustomSelect(selectEl) {
    const ctrl = customSelects.get(selectEl.id);
    if (!ctrl) return;

    const selectedOpt       = selectEl.options[selectEl.selectedIndex] || selectEl.options[0];
    ctrl.label.textContent  = selectedOpt ? selectedOpt.textContent : "";

    ctrl.menu.innerHTML = Array.from(selectEl.options).map(opt => {
        const isSelected = opt.value === selectEl.value;

        const itemCls = isSelected
            ? "bg-tut-50 dark:bg-tut-700/40 text-tut-600 dark:text-cyan-300 font-semibold"
            : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/70";

        return `
            <button type="button" role="option" aria-selected="${isSelected}" data-value="${esc(opt.value)}"
                    class="w-full text-left px-2.5 py-1.5 rounded-lg flex items-center justify-between gap-2 transition-colors ${itemCls}">
                <span class="truncate">${esc(opt.textContent)}</span>
                ${isSelected ? '<i class="ph ph-check text-xs shrink-0"></i>' : ""}
            </button>
        `;
    }).join("");
}

function initCustomSelect(selectEl) {
    if (!selectEl || customSelects.has(selectEl.id)) return;

    const wrap      = selectEl.parentElement;
    const isSort    = selectEl.id === "sortSelect";

    const staticCaret = wrap.querySelector("i.ph-caret-down");
    if (staticCaret) staticCaret.remove();

    selectEl.classList.add("hidden");
    selectEl.tabIndex = -1;
    selectEl.setAttribute("aria-hidden", "true");

    const btn   = document.createElement("button");
    btn.type    = "button";

    btn.setAttribute("aria-haspopup", "listbox");
    btn.setAttribute("aria-expanded", "false");

    if (selectEl.getAttribute("aria-label")) btn.setAttribute("aria-label", selectEl.getAttribute("aria-label"));

    btn.className = isSort
        ? "w-full h-10 pl-3 pr-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-500 hover:bg-white dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-semibold shadow-sm focus:outline-none focus:ring-2 focus:ring-tut-500/40 focus:border-tut-500 dark:focus:border-cyan-400 transition cursor-pointer flex items-center justify-between gap-2 text-left"
        : "w-full h-9 pl-3 pr-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-500 hover:bg-white dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-tut-500/40 focus:border-tut-500 dark:focus:border-cyan-400 transition cursor-pointer flex items-center justify-between gap-2 text-left";

    const label     = document.createElement("span");
    label.className = "truncate";

    const caret     = document.createElement("i");
    caret.className = "ph ph-caret-down text-slate-400 text-xs shrink-0 transition-transform duration-150";

    btn.append(label, caret);

    const menu = document.createElement("div");
    menu.setAttribute("role", "listbox");
    menu.className = "hidden no-scrollbar absolute left-0 top-full mt-1 z-40 min-w-full w-max max-w-[min(28rem,calc(100vw-2rem))] max-h-60 overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-lg p-1 text-xs space-y-0.5";

    wrap.append(btn, menu);

    btn.addEventListener("click", () => {
        const isOpen = !menu.classList.contains("hidden");
        closeAllCustomSelects();

        if (!isOpen) {
            menu.classList.remove   ("hidden", "right-0");
            menu.classList.add      ("left-0");

            const rect = menu.getBoundingClientRect();

            if (rect.right > window.innerWidth - 8) {
                menu.classList.remove   ("left-0");
                menu.classList.add      ("right-0");
            }

            btn.setAttribute("aria-expanded", "true");
            caret.classList.add("rotate-180");

            const active = menu.querySelector('[aria-selected="true"]');
            if (active) active.scrollIntoView({block: "nearest"});
        }
    });

    btn.addEventListener("keydown", (e) => {if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (menu.classList.contains("hidden")) btn.click();

        const opts = Array.from(menu.querySelectorAll('[role="option"]'));
        if (opts.length) (e.key === "ArrowDown" ? opts[0] : opts[opts.length - 1]).focus();
    }});

    menu.addEventListener("keydown", (e) => {
        const opts  = Array.from(menu.querySelectorAll('[role="option"]'));
        const idx   = opts.indexOf(document.activeElement);

        if (e.key === "ArrowDown" && opts.length) {
            e.preventDefault();
            opts[(idx + 1) % opts.length].focus();
        } else if (e.key === "ArrowUp" && opts.length) {
            e.preventDefault();
            opts[(idx - 1 + opts.length) % opts.length].focus();
        }
    });

    menu.addEventListener("click", (e) => {
        const optBtn = e.target.closest('[role="option"]');
        if (!optBtn) return;

        const val       = optBtn.getAttribute("data-value");
        const changed   = selectEl.value !== val;
        selectEl.value  = val;

        syncCustomSelect        (selectEl);
        closeAllCustomSelects   ();
        btn.focus               ();

        if (changed) selectEl.dispatchEvent(new Event("change"));
    });

    customSelects.set(selectEl.id, {selectEl, wrap, btn, label, caret, menu});
}

function populateSelect(el, items, currentValue) {
    const html      = items.map(item => `<option value="${esc(item.value)}">${esc(item.label)}</option>`).join("");
    el.innerHTML    = html;

    if      (items.some(item => item.value === currentValue))   el.value = currentValue;
    else if (items.length)                                      el.value = items[0].value;

    syncCustomSelect(el);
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

    const deptOpts = filterOptions.departments
        .map    (d      => ({value: d, label: labelDepartment(d)}))
        .sort   ((a, b) => a.label.localeCompare(b.label, currentLang === "EN" ? "en" : "ja"));

    populateSelect(
        deptEl,
        [allOpt, ...deptOpts],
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
        [allOpt, ...[1, 2, 3, 4, 5, 6].map(p => ({value: String(p), label: String(p)}))],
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
    updateSortDirButton();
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

    const pageSize          = getPageSize();
    const {clause, params}  = buildWhereClause();
    const total             = queryScalar(`SELECT COUNT(*) FROM courses ${clause}`, params);
    totalPages              = Math.max(1, Math.ceil(total / pageSize));

    if (currentPage > totalPages) currentPage = totalPages;

    const offset    = (currentPage - 1) * pageSize;
    const orderBy   = getOrderByClause();
    lastCourses     = queryAll(`SELECT * FROM courses ${clause} ${orderBy} LIMIT ? OFFSET ?`, [...params, pageSize, offset]);

    renderResults(total, totalPages);
}

function isHelpfulChip(val) {return Boolean(val) && !CARD_UNHELPFUL_VALUES.has(val) && val !== t("syl_unspecified")}

function renderCourseCard(course, idx) {
    const {primary, secondary} = getCourseTitles(course);

    const chips = [
        {text: formatQuarter                        (course.quarter_start,  course.quarter_end)},
        {text: formatSchedule                       (course.day_period)},
        {text: formatGradeRange                     (course.year_start,     course.year_end)},
        {text: course.required_type ? labelRequired (course.required_type)   : ""},
        {text: course.language      ? labelLanguage (course.language)        : ""},
        {text: formatCredits                        (course.credits)},
        {text: formatStaff                          (course), extraCls: "max-w-full truncate"}
    ].filter(c => isHelpfulChip(c.text));

    return `
        <button type="button" data-course-idx="${idx}"
                class="course-result-card text-left w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/50 hover:bg-tut-50/60 dark:hover:bg-slate-700/50 hover:border-tut-500/60 dark:hover:border-cyan-400/60 transition flex flex-col gap-1 shadow-xs">
            ${chips.length ? `
                <div class="w-full flex flex-wrap items-center gap-1 text-[11px] font-medium pb-1.5 border-b border-slate-200 dark:border-slate-700">
                    ${chips.map(c => `<span class="${CARD_CHIP_CLS}${c.extraCls ? ` ${c.extraCls}` : ""}">${esc(c.text)}</span>`).join("")}
                </div>
            ` : ""}
            <div class="font-bold text-sm text-slate-900 dark:text-white leading-snug pt-0.5">${esc(primary)}</div>
            ${secondary ? `<div class="text-xs text-slate-500 dark:text-slate-400 leading-tight truncate">${esc(secondary)}</div>` : ""}
        </button>
    `;
}

function renderPaginationHTML(pages) {
    const isFirst   = currentPage <= 1;
    const isLast    = currentPage >= pages;
    const btnCls    = "h-8 min-w-8 px-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-40 disabled:pointer-events-none font-bold flex items-center justify-center transition";
    const pageTitle = `${currentPage} / ${pages}`;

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

    document.getElementById("courseModalTitle").textContent = primary;

    const subEl         = document.getElementById("courseModalSubtitle");
    subEl.textContent   = secondary;

    subEl.classList.toggle("hidden", !secondary);

    const departments   = parseJsonArray(course.departments);
    const categories    = [course.level_0, course.level_1, course.level_2, course.level_3, course.level_4].filter(Boolean);

    const departmentsHtml = departments.length
        ? `<div class="space-y-0.5">${departments.map(d => `<div>${esc(labelDepartment(d))}</div>`).join("")}</div>`
        : esc(t("syl_unspecified"));

    const categoriesHtml = categories.length
        ? `<div class="space-y-0.5">${categories.map((cat, i) => `<div${i > 0 ? ` style="padding-left: ${i}rem"` : ""}>${esc(cat)}</div>`).join("")}</div>`
        : esc(t("syl_unspecified"));

    const rows = [
        [t("syl_detail_code"),          esc(course.course_code || t("syl_unspecified"))],
        [t("syl_detail_staff"),         esc(formatStaff         (course))],
        [t("syl_detail_year"),          esc(course.course_year ?? t("syl_unspecified"))],
        [t("syl_detail_quarter"),       esc(formatQuarter       (course.quarter_start, course.quarter_end))],
        [t("syl_detail_schedule"),      esc(formatSchedule      (course.day_period))],
        [t("syl_detail_credits"),       esc(formatCredits       (course.credits))],
        [t("syl_detail_required"),      esc(labelRequired       (course.required_type))],
        [t("syl_detail_language"),      esc(labelLanguage       (course.language))],
        [t("syl_detail_faculty"),       esc(labelFaculty        (course.faculty))],
        [t("syl_detail_departments"),   departmentsHtml],
        [t("syl_detail_grade"),         esc(formatGradeRange    (course.year_start, course.year_end))],
        [t("syl_detail_category"),      categoriesHtml]
    ];

    document.getElementById("courseModalBody").innerHTML = `
        <div class="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
            <table class="w-full border-collapse">
                <tbody class="divide-y divide-slate-200 dark:divide-slate-700">
                    ${rows.map(([label, html]) => `
                        <tr class="bg-slate-50/50 dark:bg-slate-900/40">
                            <th scope="row" class="w-px whitespace-nowrap align-top text-left font-semibold text-slate-500 dark:text-slate-400 pl-3 pr-2 py-2">${esc(label)}</th>
                            <td class="align-top text-slate-800 dark:text-slate-100 break-words pl-2 pr-3 py-2">${html}</td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>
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

function applyInitialUrlParams() {
    if (handledInitialParams) return;
    handledInitialParams = true;

    const params    = new URLSearchParams(window.location.search);
    const code      = params.get("code")?.trim();
    const year      = params.get("year")?.trim();

    if (!code) {
        runSearch(true);
        return;
    }

    const searchInput   = document.getElementById("searchInput");
    const yearEl        = document.getElementById("filterYear");
    const targetYear    = year && /^\d{4}$/.test(year) ? Number(year) : 2026;
    const exact         = queryAll("SELECT * FROM courses WHERE LOWER(course_code) = LOWER(?) ORDER BY (course_year = ?) DESC, course_year DESC LIMIT 1", [code, targetYear])[0];
    searchInput.value   = exact ? exact.course_code : code;
    const desiredYear   = exact?.course_year != null ? String(exact.course_year) : (year || "");

    if (desiredYear && filterOptions.years.map(String).includes(desiredYear)) {
        yearEl.value = desiredYear;
        syncCustomSelect(yearEl);
    }

    runSearch(true);
    if (exact) openCourseModal(exact);
}

function initDatabaseFromBuffer(arrayBuffer) {
    if (db) db.close();

    db = new sqlModule.Database(new Uint8Array(arrayBuffer));
    document.getElementById("dbFallbackPicker").classList.add("hidden");

    loadFilterMetadata      ();
    applyInitialUrlParams   ();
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
    CUSTOM_SELECT_IDS.forEach(id => initCustomSelect(document.getElementById(id)));

    document.addEventListener("click", (e) => {
        for (const ctrl of customSelects.values()) if (ctrl.wrap.contains(e.target)) return;
        closeAllCustomSelects();
    });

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
        CUSTOM_SELECT_IDS.forEach(id => syncCustomSelect(document.getElementById(id)));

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

    document.addEventListener("keydown", (e) => {if (e.key === "Escape" && !closeAllCustomSelects()) closeCourseModal()});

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

    mobileQuery.addEventListener("change", () => {if (db) runSearch(false)});
    initSyllabus();
});
const SITE_ROOT                 = document.currentScript ? new URL('./', document.currentScript.src).href : new URL('./', window.location.href).href;
const SYLLABUS_SQL_WASM_BASE    = "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/";
const SYLLABUS_DB_URL           = new URL("top/syllabus/database/clean.db", SITE_ROOT).href;
const TIMETABLE_YEAR            = 2026;

const DAYS = [
    {key: "mon", labelKey: "day_mon", attDay: 1},
    {key: "tue", labelKey: "day_tue", attDay: 2},
    {key: "wed", labelKey: "day_wed", attDay: 3},
    {key: "thu", labelKey: "day_thu", attDay: 4},
    {key: "fri", labelKey: "day_fri", attDay: 5}
];

const PERIODS = [
    {period: 1, start: "08:50", end: "10:20"},
    {period: 2, start: "10:30", end: "12:00"},
    {period: 3, start: "13:00", end: "14:30"},
    {period: 4, start: "14:40", end: "16:10"},
    {period: 5, start: "16:20", end: "17:50"}
];

const CATEGORIES = {
    com: {
        labelKey        : "cat_com",
        cardClasses     : "bg-rose-50 dark:bg-rose-950 border-rose-200 dark:border-rose-800 text-sky-900 dark:text-sky-200",
        badgeClasses    : "bg-rose-50 dark:bg-rose-950 border-rose-200 dark:border-rose-800"
    },

    maj: {
        labelKey        : "cat_maj",
        cardClasses     : "bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200",
        badgeClasses    : "bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-800"
    },

    cou: {
        labelKey        : "cat_cou",
        cardClasses     : "bg-sky-50 dark:bg-sky-950 border-sky-200 dark:border-sky-800 text-violet-900 dark:text-violet-200",
        badgeClasses    : "bg-sky-50 dark:bg-sky-950 border-sky-200 dark:border-sky-800"
    }
};

const DAY_CODE_TO_KEY = {MO: "mon", TU: "tue", WE: "wed", TH: "thu", FR: "fri"};

const TIMETABLE_COURSES = [
    {id: "M23620100", room: "F1-103"},
    {id: "M20330580", room: "A-207"},
    {id: "M23622140", room: "A-108"},
    {id: "M20230260", room: "A1-201"},
    {id: "M23630360", room: "A1-301"},
    {id: "M23630450", room: "A2-101"},
    {id: "M23620090", room: "A1-201"},
    {id: "S23630010"},
    {id: "S23630020"},
    {id: "M23610030"}
];

let COURSES         = [];
let EXTRA_COURSES   = [];
let syllabusDbReady = null;

const TRANSLATIONS = {
    JP: {
        page_title              : "豊橋技術科学大学教務情報システム",
        top_page                : "トップ",
        grades                  : "成績",
        cat_com                 : "共通",
        cat_maj                 : "専攻",
        cat_cou                 : "コース",
        cat_elec                : "選択",
        messages                : "メッセージ",
        others                  : "その他",
        btn_event               : "イベント",
        btn_syllabus            : "シラバス",
        btn_curriculum          : "カリキュラム ↗",
        period                  : "時限",
        time                    : "時間",
        demo_badge              : "デモ",
        day_mon                 : "月",
        day_tue                 : "火",
        day_wed                 : "水",
        day_thu                 : "木",
        day_fri                 : "金",
        demo_unavailable        : "この機能はデモでは利用できません",
        logout_title            : "アカウントからログアウト",
        register_class_title    : "{day}曜日{period}時限の授業登録"
    },

    EN: {
        page_title              : "TUT Academic Affairs Information System",
        top_page                : "Home",
        grades                  : "Grades",
        cat_com                 : "Common",
        cat_maj                 : "Major",
        cat_cou                 : "Course",
        cat_elec                : "Elec",
        messages                : "Messages",
        others                  : "Others",
        btn_event               : "Events",
        btn_syllabus            : "Syllabus",
        btn_curriculum          : "Curriculum ↗",
        timetable_title         : "Timetable",
        period                  : "Period",
        time                    : "Time",
        demo_badge              : "Demo",
        day_mon                 : "Mon",
        day_tue                 : "Tue",
        day_wed                 : "Wed",
        day_thu                 : "Thu",
        day_fri                 : "Fri",
        demo_unavailable        : "This feature is not available in the demo",
        logout_title            : "Log out from your account",
        register_class_title    : "Register class for {day}-{period}"
    }
};

let currentLang = 'JP';

function registerTranslations(dict) {
    if (dict.JP) Object.assign(TRANSLATIONS.JP, dict.JP);
    if (dict.EN) Object.assign(TRANSLATIONS.EN, dict.EN);
}

function t(key) {return TRANSLATIONS[currentLang]?.[key] ?? TRANSLATIONS.JP[key] ?? key}
function esc(s) {return String(s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]))}

function getSyllabusEntryUrl(courseCode, courseYear = null) {
    const url = new URL("top/syllabus/syllabus.html", SITE_ROOT);
    url.searchParams.set("code", courseCode);

    if (courseYear != null) url.searchParams.set("year", String(courseYear));
    return url.href;
}

function getCourseTitle(course) {
    if (!course) return "";

    const ja = course.title_ja || "";
    const en = course.title_en || "";

    return currentLang === "EN" ? (en || ja || course.id || "") : (ja || en || course.id || "");
}

function inferCourseCategory(course) {
    if (!course) return "maj";
    if (course.level_1 === "一般基礎") return "com";
    if (course.level_2 === "学部") return "cou";
    if (/^[A-Z]\d{3}2/.test(course.course_code || "")) return "cou";

    return "maj";
}

function loadSyllabusDb() {
    if (syllabusDbReady) return syllabusDbReady;

    syllabusDbReady = (async () => {
        if (typeof initSqlJs !== "function") throw new Error("sql.js is not loaded");
        const SQL = await initSqlJs({locateFile: file => `${SYLLABUS_SQL_WASM_BASE}${file}`});

        const response = await fetch(SYLLABUS_DB_URL);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const buffer = await response.arrayBuffer();
        return new SQL.Database(new Uint8Array(buffer));
    })();

    return syllabusDbReady;
}

async function fetchCoursesByCodes(entries) {
    const codes = [...new Set(entries.map(e => String(typeof e === "string" ? e : e.id).toLowerCase()))];
    const byKey = new Map();

    if (!codes.length) return byKey;

    const database      = await loadSyllabusDb();
    const placeholders  = codes.map(() => "?").join(", ");
    const stmt          = database.prepare(`SELECT * FROM courses WHERE LOWER(course_code) IN (${placeholders}) ORDER BY course_year DESC`);

    try {
        stmt.bind(codes);

        while (stmt.step()) {
            const row   = stmt.getAsObject();
            const code  = String(row.course_code || "").toLowerCase();

            if (!byKey.has(code))           byKey.set(code, row);
            if (row.course_year != null)    byKey.set(`${code}@${row.course_year}`, row);
        }
    } finally {stmt.free()}

    return byKey;
}

function lookupCourseRow(courseMap, code, year = null) {
    const key = String(code || "").toLowerCase();
    return (year != null ? courseMap.get(`${key}@${year}`) : null) || courseMap.get(key) || null;
}

function parseTimetableSlots(dayPeriodRaw) {
    if (!dayPeriodRaw) return [];
    let rawSlots = [];

    try {
        const parsed = JSON.parse(dayPeriodRaw);
        if (Array.isArray(parsed)) rawSlots = parsed;
    } catch {return []}

    const byDay = new Map();

    for (const slot of rawSlots) {
        const m = /^(MO|TU|WE|TH|FR)(\d+)$/.exec(slot);
        if (!m) continue;

        const dayKey = DAY_CODE_TO_KEY[m[1]];
        const period = Number(m[2]);

        if (period < 1 || period > PERIODS.length)  continue;
        if (!byDay.has(dayKey))                     byDay.set(dayKey, new Set());

        byDay.get(dayKey).add(period);
    }

    const result = [];

    for (const [day, periodSet] of byDay) {
        const sorted    = [...periodSet].sort((a, b) => a - b);
        let start       = sorted[0];
        let prev        = sorted[0];

        for (let i = 1; i <= sorted.length; i++) {
            if (i < sorted.length && sorted[i] === prev + 1) prev = sorted[i];
            else {
                result.push({day, period: start, span: prev - start + 1});
                if (i < sorted.length) start = prev = sorted[i];
            }
        }
    }

    return result;
}

function timeToMinutes(hhmm) {
    const [h, m] = hhmm.split(':').map(Number);
    return h * 60 + m;
}

async function initTimetableCourses() {
    if (!document.getElementById('timetableBody')) return;

    try {
        const courseMap     = await fetchCoursesByCodes(TIMETABLE_COURSES);
        const scheduled     = [];
        const extras        = [];

        for (const entry of TIMETABLE_COURSES) {
            const targetYear    = entry.year ?? TIMETABLE_YEAR;
            const row           = lookupCourseRow(courseMap, entry.id, targetYear);
            const category      = entry.category    || inferCourseCategory(row);
            const year          = row?.course_year ?? targetYear;
            const title_ja      = row?.title_ja     || entry.id;
            const title_en      = row?.title_en     || "";
            const slots         = parseTimetableSlots(row?.day_period);

            if (slots.length) {
                for (const slot of slots) {
                    const startP    = PERIODS[slot.period - 1];
                    const endP      = PERIODS[Math.min(slot.period - 1 + slot.span - 1, PERIODS.length - 1)];

                    scheduled.push({
                        id          : entry.id,
                        year, title_ja, title_en,
                        room        : entry.room || "",
                        category,
                        day         : slot.day,
                        period      : slot.period,
                        span        : slot.span,
                        attStart    : timeToMinutes(startP.start),
                        attEnd      : timeToMinutes(endP.end)
                    });
                }
            } else extras.push({id: entry.id, year, title_ja, title_en, category});
        }

        COURSES         = scheduled;
        EXTRA_COURSES   = extras;

        renderDesktopTimetable  ();
        renderMobileTimetable   ();
        renderExtraCourses      ();
        updateAttendance        ();
    } catch (err) {console.error("Failed to build timetable from clean.db:", err)}
}

function getFileIconClass(filename) {
    const ext = filename.split('.').pop().toLowerCase();

    if (ext === 'pdf')                      return 'ph-file-pdf text-red-600';
    if (ext === 'doc' || ext === 'docx')    return 'ph-file-doc text-blue-600 dark:text-blue-400';
    if (ext === 'xls' || ext === 'xlsx')    return 'ph-file-xls text-emerald-600 dark:text-emerald-400';

    return 'ph-file text-slate-500';
}

function getTime() {
    const timeParam = new URLSearchParams(window.location.search).get('time');

    if (timeParam && /^\d{10}$/.test(timeParam)) return new Date(
        parseInt(timeParam.slice(0, 2),     10) + 2000,
        parseInt(timeParam.slice(2, 4),     10) - 1,
        parseInt(timeParam.slice(4, 6),     10),
        parseInt(timeParam.slice(6, 8),     10),
        parseInt(timeParam.slice(8, 10),    10)
    );

    return new Date();
}

function getCurrentPeriodIndex(now = getTime()) {
    const currentMin = now.getHours() * 60 + now.getMinutes();

    return PERIODS.findIndex(pt => {
        const [sh, sm] = pt.start   .split(':').map(Number);
        const [eh, em] = pt.end     .split(':').map(Number);

        return currentMin >= (sh * 60 + sm) && currentMin <= (eh * 60 + em);
    });
}

function attendanceWidgetHTML(course, isMobile = false) {
    const dayObj = DAYS.find(d => d.key === course.day);

    const layoutClass   = isMobile ? "col-start-3 row-start-1 row-span-2 flex flex-col items-center justify-center space-y-1 text-xs"   : "flex items-center justify-center space-x-1";
    const btnWidth      = isMobile ? "w-12"                                                                                             : "w-6";

    return `
        <div class="homepage-attendance-widget hidden ${layoutClass}" 
             data-course-id="${course.id}" 
             data-day="${dayObj ? dayObj.attDay : ''}" 
             data-start="${course.attStart}" 
             data-end="${course.attEnd}">
            <input type="text" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" placeholder="0000" 
                   class="attendance-code-input w-12 h-6 px-1 text-center border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-tut-500 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" />
            <button type="button" class="attendance-start ${btnWidth} h-6 flex items-center justify-center bg-tut-600 hover:bg-tut-700 text-white rounded font-bold transition-colors focus:outline-none shrink-0" aria-label="送信">
                <i class="ph ph-arrow-right"></i>
            </button>
        </div>
    `;
}

function renderLegend() {
    const container = document.getElementById('categoryLegend');
    if (!container) return;

    container.innerHTML = Object.values(CATEGORIES).map(cat => `
        <span class="px-2 py-1 rounded border ${cat.badgeClasses} text-slate-700 dark:text-slate-200 font-semibold" data-translate="${cat.labelKey}">
            ${TRANSLATIONS[currentLang][cat.labelKey]}
        </span>
    `).join('');
}

function renderDesktopTimetable() {
    const thead = document.getElementById('timetableHead');
    const tbody = document.getElementById('timetableBody');

    if (!thead || !tbody) return;

    const now               = getTime();
    const todayIdx          = now.getDay() - 1;
    const activePeriodIdx   = getCurrentPeriodIndex(now);

    thead.innerHTML = `
        <tr class="text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">
            <th class="px-6 py-2 whitespace-nowrap border-r border-slate-200 dark:border-slate-700 font-bold text-[16px]"></th>
            ${DAYS.map((day, idx) => {
                const isToday = idx === todayIdx;

                const activeClass = isToday                 ? 'bg-tut-600 text-white'                           : 'text-slate-600 dark:text-slate-300';
                const borderClass = idx < DAYS.length - 1   ? 'border-r border-slate-200 dark:border-slate-700' : '';

                return `
                    <th class="p-2 w-36 whitespace-nowrap ${borderClass} font-bold bg-slate-50 dark:bg-slate-900 text-[16px]">
                        <span id="date-th-${idx}" class="px-2 py-1 rounded-md ${activeClass}" data-translate="${day.labelKey}">
                            ${TRANSLATIONS[currentLang][day.labelKey]}
                        </span>
                    </th>
                `;
            }).join('')}
        </tr>
    `;

    const occupied = Array.from({ length: PERIODS.length }, () => Array(DAYS.length).fill(false));

    tbody.innerHTML = PERIODS.map((tp, pIdx) => {
        const isCurrentPeriod   = (todayIdx >= 0 && todayIdx <= 4 && pIdx === activePeriodIdx);
        const periodBadgeClass  = isCurrentPeriod ? 'bg-tut-600 text-white px-2 py-0.5 rounded-md' : 'text-slate-700 dark:text-slate-200';

        const dayCells = DAYS.map((day, dIdx) => {
            if (occupied[pIdx][dIdx]) return '';

            const course        = COURSES.find(c => c.day === day.key && c.period === tp.period);
            const borderClass   = dIdx < DAYS.length - 1 ? 'border-r border-slate-200 dark:border-slate-700' : '';

            if (course) {
                const span = course.span || 1;
                for (let s = 0; s < span; s++) {if (pIdx + s < PERIODS.length) occupied[pIdx + s][dIdx] = true}

                const isActiveCourse    = dIdx === todayIdx && activePeriodIdx >= pIdx && activePeriodIdx < pIdx + span;
                const borderWeight      = isActiveCourse ? 'border-4' : 'border';
                const catStyle          = CATEGORIES[course.category]?.cardClasses || '';

                return `
                    <td class="${borderClass} p-1 relative h-20 w-36 max-w-[10rem]" ${span > 1 ? `rowspan="${span}"` : ''}>
                        <div class="course-card h-full w-full ${catStyle} ${borderWeight} rounded-lg p-1.5 shadow-xs flex flex-col items-center justify-center text-center text-xs space-y-1">
                            <a href="${esc(getSyllabusEntryUrl(course.id, course.year))}" class="text-slate-700 dark:text-slate-200 font-bold text-[12px] hover:underline leading-tight break-words line-clamp-3">
                                ${esc(getCourseTitle(course))}
                            </a>
                            ${course.room ? `<div class="font-semibold text-slate-700 dark:text-slate-200">${esc(course.room)}</div>` : ''}
                            ${attendanceWidgetHTML(course, false)}
                        </div>
                    </td>
                `;
            }

            return `
                <td class="${borderClass} p-1 relative h-20">
                    <button type="button" data-register-day="${day.key}" data-register-period="${tp.period}" class="h-full w-full whitespace-nowrap rounded-lg border border-dashed border-transparent hover:border-tut-500 dark:hover:border-cyan-400 text-transparent hover:text-tut-500 dark:hover:text-cyan-300 flex items-center justify-center transition">
                        <i class="ph ph-plus text-3xl"></i>
                    </button>
                </td>
            `;
        }).join('');

        return `
            <tr class="h-20">
                <td class="p-0 bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-700 align-middle">
                    <div class="flex flex-col h-full items-center justify-center text-slate-700 dark:text-slate-200 py-1">
                        <div class="text-[16px] font-bold leading-tight ${periodBadgeClass}">${tp.period}</div>
                        <div class="text-[12px] text-slate-500 dark:text-slate-400 font-normal mt-0.5">${tp.start}</div>
                        <div class="text-[12px] text-slate-500 dark:text-slate-400 font-normal mt-0.5">${tp.end}</div>
                    </div>
                </td>
                ${dayCells}
            </tr>
        `;
    }).join('');
}

function renderMobileTimetable() {
    const container = document.getElementById('mobileTimetable');
    if (!container) return;

    const todayIdx = getTime().getDay() - 1;

    const sortedCourses = [...COURSES].sort((a, b) => {
        const aDayIdx   = DAYS.findIndex(d => d.key === a.day);
        const bDayIdx   = DAYS.findIndex(d => d.key === b.day);
        const aOrder    = (todayIdx >= 0 && todayIdx <= 4) ? (aDayIdx - todayIdx + 5) % 5 : aDayIdx;
        const bOrder    = (todayIdx >= 0 && todayIdx <= 4) ? (bDayIdx - todayIdx + 5) % 5 : bDayIdx;

        return aOrder - bOrder || a.period - b.period;
    });

    container.innerHTML = sortedCourses.map(c => {
        const dayObj        = DAYS.find(d => d.key === c.day);
        const startPeriod   = PERIODS[c.period - 1];
        const endPeriod     = PERIODS[c.period - 1 + (c.span || 1) - 1];
        const catStyle      = CATEGORIES[c.category]?.cardClasses || '';

        return `
            <div class="${catStyle} border rounded-xl p-2 shadow-xs grid grid-cols-[2rem_1fr_auto] gap-x-3 grid-rows-2 items-center text-center">
                <div class="col-start-1 row-start-1 font-bold text-sm text-slate-900 dark:text-white leading-tight">
                    ${TRANSLATIONS[currentLang][dayObj.labelKey]}
                </div>
                <div class="col-start-1 row-start-2 text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-tight">
                    <div>${startPeriod.start}</div>
                    <div>${endPeriod.end}</div>
                </div>
                <div class="col-start-2 row-start-1 row-span-2 min-w-0 flex flex-col justify-center space-y-1">
                    <a href="${esc(getSyllabusEntryUrl(c.id, c.year))}" class="font-bold text-xs text-slate-800 dark:text-slate-100 hover:underline leading-tight line-clamp-2">
                        ${esc(getCourseTitle(c))}
                    </a>
                    ${c.room ? `<div class="text-xs font-semibold text-slate-600 dark:text-slate-300 leading-tight truncate">${esc(c.room)}</div>` : ''}
                </div>
                ${attendanceWidgetHTML(c, true)}
            </div>
        `;
    }).join('');
}

function renderExtraCourses() {
    const container = document.getElementById('extraCoursesContainer');
    if (!container) return;

    container.innerHTML = EXTRA_COURSES.map(c => {
        const catStyle = CATEGORIES[c.category]?.cardClasses || '';

        return `
            <div class="${catStyle} border rounded-lg p-2 shadow-xs flex flex-col items-center justify-center text-center text-xs space-y-1 max-w-[14rem]">
                <a href="${esc(getSyllabusEntryUrl(c.id, c.year))}" class="text-slate-700 dark:text-slate-200 font-bold text-[12px] hover:underline leading-tight break-words">
                    ${esc(getCourseTitle(c))}
                </a>
                <div class="font-semibold text-slate-700 dark:text-slate-200">${esc(c.id)}</div>
            </div>
        `;
    }).join('');
}

function updateAttendance() {
    const now           = getTime       ();
    const currentDay    = now.getDay    ();
    const currentMin    = now.getHours  () * 60 + now.getMinutes();

    document.querySelectorAll('.homepage-attendance-widget').forEach(widget => {
        const day       = parseInt(widget.getAttribute('data-day'),     10);
        const startMin  = parseInt(widget.getAttribute('data-start'),   10);
        const endMin    = parseInt(widget.getAttribute('data-end'),     10);
        const row       = widget.closest('tr');

        const isVisible = (currentDay === day && currentMin >= startMin && currentMin <= endMin);
        widget.classList.toggle('hidden', !isVisible);

        if (row) {
            row.classList.toggle('h-28', isVisible);
            row.classList.toggle('h-20', !isVisible);
        }
    });
}

function openModal(title, body) {
    const modal = document.getElementById('demoModal');
    if (!modal) return;

    document.getElementById('demoModalTitle')   .textContent = title;
    document.getElementById('demoModalBody')    .textContent = body;

    modal.classList.remove('hidden');
}

function closeModal() {document.getElementById('demoModal')?.classList.add('hidden')}

function openRegisterModal(dayKey, period) {
    const dayLabel  = TRANSLATIONS[currentLang][`day_${dayKey}`];
    const title     = TRANSLATIONS[currentLang].register_class_title.replace('{day}', dayLabel).replace('{period}', period);

    openModal(title, TRANSLATIONS[currentLang].demo_unavailable);
}

function applyTranslations() {
    document.documentElement.lang = currentLang === 'EN' ? 'en' : 'ja';
    document.title = TRANSLATIONS[currentLang].page_title;

    document.querySelectorAll('[data-translate]').forEach(el => {
        const key           = el.getAttribute('data-translate');
        const translation   = TRANSLATIONS[currentLang][key];

        if (translation !== undefined) el.textContent = translation;
    });
}

function toggleLang() {
    currentLang = currentLang === 'JP' ? 'EN' : 'JP';
    document.getElementById('langLabel').textContent = currentLang;

    applyTranslations       ();
    renderDesktopTimetable  ();
    renderMobileTimetable   ();
    renderExtraCourses      ();
    updateAttendance        ();
    document.dispatchEvent  (new CustomEvent('langchange', {detail: {lang: currentLang}}));
}

document.addEventListener('DOMContentLoaded', () => {
    renderLegend            ();
    renderDesktopTimetable  ();
    renderMobileTimetable   ();
    renderExtraCourses      ();
    updateAttendance        ();
    initTimetableCourses    ();
    setInterval             (updateAttendance, 1000);

    document.getElementById('langToggle')       ?.addEventListener  ('click',   toggleLang);
    document.getElementById('themeToggle')      ?.addEventListener  ('click',   ()  => document.documentElement.classList.toggle('dark'));
    document.getElementById('mobileMenuBtn')    ?.addEventListener  ('click',   ()  => document.getElementById('mobileUtilityDrawer')?.classList.toggle('hidden'));
    document.getElementById('logoutButton')     ?.addEventListener  ('click',   ()  => {openModal(TRANSLATIONS[currentLang].logout_title, TRANSLATIONS[currentLang].demo_unavailable)});
    document.getElementById('closeModalBtn')    ?.addEventListener  ('click',   closeModal);
    document.getElementById('demoModal')        ?.addEventListener  ('click',   (e) => {if (e.target.id === 'demoModal')    closeModal()});
    document.addEventListener                                       ('keydown', (e) => {if (e.key       === 'Escape')       closeModal()});

    document.addEventListener('click', (e) => {
        const regBtn = e.target.closest('[data-register-day]');

        if (regBtn) openRegisterModal(
            regBtn.getAttribute('data-register-day'),
            regBtn.getAttribute('data-register-period')
        );
    });

    const submitAttendance = (widget) => {
        const input = widget.querySelector('.attendance-code-input');
        const btn   = widget.querySelector('.attendance-start');

        if (!input || !btn) return;

        if (!/^[0-9]{4}$/.test(input.value)) {
            input.focus();
            input.classList.add('ring-2', 'ring-red-500');
            setTimeout(() => input.classList.remove('ring-2', 'ring-red-500'), 1000);
            return;
        }

        const now           = getTime();
        const timeStr       = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        const infoBox       = document.createElement('div');
        infoBox.className   = 'w-12 h-6 px-1 flex items-center justify-center text-xs border border-slate-300 dark:border-slate-600 rounded bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium shrink-0';
        infoBox.textContent = timeStr;

        input.replaceWith(infoBox);
        btn.disabled = true;

        btn.classList.remove    ('bg-tut-600',      'hover:bg-tut-700');
        btn.classList.add       ('bg-green-600',    'text-white');

        btn.innerHTML = '<i class="ph ph-check text-xs"></i>';
    };

    document.addEventListener('wheel', (e) => {if (e.target.classList.contains('attendance-code-input')) e.preventDefault()}, {passive: false});
    document.addEventListener('input', (e) => {if (e.target.classList.contains('attendance-code-input')) {e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 4)}});

    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.attendance-start');
        if (btn) submitAttendance(btn.closest('.homepage-attendance-widget'));
    });

    document.addEventListener('keydown', (e) => {if (e.key === 'Enter' && e.target.classList.contains('attendance-code-input')) {
        e.preventDefault();
        submitAttendance(e.target.closest('.homepage-attendance-widget'));
    }});
});
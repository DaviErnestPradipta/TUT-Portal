const BASE_URL = "https://kyomu.office.tut.ac.jp/Portal/Public/Syllabus/DetailMain.aspx?lct_year=2026&lct_cd=";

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

const COURSES = [
    {
        id          : "M23620100",
        title       : "計算知能<br>システム",
        room        : "F1-103",
        category    : "cou",
        day         : "wed",
        period      : 1,
        span        : 1,
        attStart    : 530,
        attEnd      : 620
    }, {
        id          : "M20330580",
        title       : "Culture and <br>Communication I",
        room        : "A-207",
        category    : "com",
        day         : "thu",
        period      : 1,
        span        : 1,
        attStart    : 490,
        attEnd      : 650
    }, {
        id          : "M23622140",
        title       : "Data Science <br>and Analysis I",
        room        : "A-108",
        category    : "cou",
        day         : "mon",
        period      : 2,
        span        : 1,
        attStart    : 600,
        attEnd      : 750
    }, {
        id          : "M20230260",
        title       : "マーケティング論",
        room        : "A1-201",
        category    : "com",
        day         : "wed",
        period      : 2,
        span        : 1,
        attStart    : 630,
        attEnd      : 720
    }, {
        id          : "M23630360",
        title       : "X Reality and <br>Psychology",
        room        : "A1-301",
        category    : "maj",
        day         : "thu",
        period      : 2,
        span        : 1,
        attStart    : 600,
        attEnd      : 750
    }, {
        id          : "S23630020",
        title       : "情報・知能工学<br>大学院特別講義II",
        room        : "A2-201",
        category    : "maj",
        day         : "wed",
        period      : 3,
        span        : 3,
        attStart    : 750,
        attEnd      : 1100
    }, {
        id          : "M23630450",
        title       : "高度専門人材育成<br>訓練演習開発演習型",
        room        : "A2-101",
        category    : "maj",
        day         : "mon",
        period      : 4,
        span        : 2,
        attStart    : 850,
        attEnd      : 1100
    }, {
        id          : "M23620090",
        title       : "Human Sensation <br>and Perception I",
        room        : "A1-201",
        category    : "cou",
        day         : "tue",
        period      : 4,
        span        : 1,
        attStart    : 880,
        attEnd      : 970
    }
];

const EXTRA_COURSES = [
    {
        id          : "S23630010",
        title       : "情報・知能工学<br>大学院特別講義I",
        category    : "maj"
    }, {
        id          : "M23610030",
        title       : "情報・知能工学<br>特別研究",
        category    : "maj"
    }
];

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
        btn_syllabus            : "シラバス ↗",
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
        btn_syllabus            : "Syllabus ↗",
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
                    <th class="p-2 whitespace-nowrap ${borderClass} font-bold bg-slate-50 dark:bg-slate-900 text-[16px]">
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
                    <td class="${borderClass} p-1 relative h-20" ${span > 1 ? `rowspan="${span}"` : ''}>
                        <div class="course-card h-full w-full whitespace-nowrap ${catStyle} ${borderWeight} rounded-lg p-1 shadow-xs flex flex-col items-center justify-center text-center text-xs space-y-1">
                            <a href="${BASE_URL}${course.id}" target="_blank" rel="noopener noreferrer" class="text-slate-700 dark:text-slate-200 font-bold text-[12px] hover:underline leading-tight">
                                ${course.title}
                            </a>
                            <div class="font-semibold text-slate-700 dark:text-slate-200">${course.room}</div>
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
                    <a href="${BASE_URL}${c.id}" target="_blank" rel="noopener noreferrer" class="font-bold text-xs text-slate-800 dark:text-slate-100 hover:underline leading-tight truncate">
                        ${c.title}
                    </a>
                    <div class="text-xs font-semibold text-slate-600 dark:text-slate-300 leading-tight truncate">${c.room}</div>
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
            <div class="${catStyle} border rounded-lg p-2 shadow-xs flex flex-col items-center justify-center text-center text-xs space-y-1">
                <a href="${BASE_URL}${c.id}" target="_blank" rel="noopener noreferrer" class="text-slate-700 dark:text-slate-200 font-bold text-[12px] hover:underline leading-tight">
                    ${c.title}
                </a>
                <div class="font-semibold text-slate-700 dark:text-slate-200">${c.id}</div>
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
    updateAttendance        ();
    document.dispatchEvent  (new CustomEvent('langchange', {detail: {lang: currentLang}}));
}

document.addEventListener('DOMContentLoaded', () => {
    renderLegend            ();
    renderDesktopTimetable  ();
    renderMobileTimetable   ();
    renderExtraCourses      ();
    updateAttendance        ();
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
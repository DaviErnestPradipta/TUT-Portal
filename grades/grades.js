const GRADE_STYLES = {
    'S': 'bg-emerald-100 text-emerald-700 border border-emerald-300 dark:bg-emerald-900/60 dark:text-emerald-200 dark:border-emerald-700',
    'A': 'bg-sky-100 text-sky-700 border border-sky-300 dark:bg-sky-900/60 dark:text-sky-200 dark:border-sky-700',
    'B': 'bg-indigo-100 text-indigo-700 border border-indigo-300 dark:bg-indigo-900/60 dark:text-indigo-200 dark:border-indigo-700',
    'C': 'bg-amber-100 text-amber-800 border border-amber-300 dark:bg-amber-900/60 dark:text-amber-200 dark:border-amber-700',
    'F': 'bg-rose-100 text-rose-700 border border-rose-300 dark:bg-rose-900/60 dark:text-rose-200 dark:border-rose-700',
    'P': 'bg-violet-100 text-violet-700 border border-violet-300 dark:bg-violet-900/60 dark:text-violet-200 dark:border-violet-700',
    'N': 'bg-slate-100 text-slate-700 border border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-600'
};

const GRADE_RECORDS = [
    {id: 'B1042503b', term: '26H1', grade: 'S'},
    {id: 'M20230260', term: '26H2', grade: 'P'},
    {id: 'B1033038b', term: '26H1', grade: 'B'},
    {id: 'M20230240', term: '26H1', grade: 'C'},
    {id: 'M20330580', term: '26H2', grade: 'P'},
    {id: 'S23630010', term: '26AY', grade: 'N'},
    {id: 'S23630020', term: '26AY', grade: 'N'},
    {id: 'M23610030', term: '26AY', grade: 'N'},
    {id: 'M23630340', term: '26H1', grade: 'A'},
    {id: 'M23630450', term: '26H2', grade: 'N'},
    {id: 'M23630360', term: '26Q3', grade: 'P'},
    {id: 'B13630310', term: '26H1', grade: 'S'},
    {id: 'B13630150', term: '26H1', grade: 'A'},
    {id: 'M23620090', term: '26H2', grade: 'P'},
    {id: 'M23620100', term: '26H2', grade: 'P'},
    {id: 'M23622140', term: '26Q3', grade: 'P'}
];

let GRADES = [];

const REQUIRED_BY_CATEGORY  = {com: 6, maj: 12, cou: 4};
const GRADE_POINTS          = {'S': 4, 'A': 3, 'B': 2, 'C': 1, 'F': 0};

const GRADES_TRANSLATIONS = {
    JP: {
        stat_earned         : '修得',
        stat_pending        : '履修',
        stat_required       : '必修',
        stat_earned_tip     : '',
        stat_pending_tip    : '',
        stat_required_tip   : '',
        common_note         : '技術者倫理が必修',
        combined_note       : '専攻 + コース ≥ 24'
    },

    EN: {
        stat_earned         : 'ERN',
        stat_pending        : 'PRG',
        stat_required       : 'REQ',
        stat_earned_tip     : 'Earned',
        stat_pending_tip    : 'In Progress',
        stat_required_tip   : 'Required',
        common_note         : '技術者倫理 is required',
        combined_note       : 'Major + Course ≥ 24'
    }
};

registerTranslations(GRADES_TRANSLATIONS)
function sum(list) {return list.reduce((total, c) => total + c.credits, 0)}

function categoryTotals() {return Object.keys(CATEGORIES).map(cat => {
    const list = GRADES.filter(g => g.category === cat);
    return {cat, earned: sum(list.filter(g => g.grade !== 'P' && g.grade !== 'F')), pending: sum(list.filter(g => g.grade === 'P')), required: REQUIRED_BY_CATEGORY[cat] ?? 0};
})}

function gpaCard(gpa) {return `<div class="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 px-2 py-1 shadow-xs flex items-center justify-between">
    <div class="text-xl font-bold text-slate-900 dark:text-white">GPA</div>
    <div class="text-xl font-bold text-slate-900 dark:text-white tracking-tight tabular-nums">${esc(gpa)}</div>
</div>`}

function categoryCard(item, subtitle) {
    const catInfo   = CATEGORIES[item.cat];
    const cardStyle = catInfo?.badgeClasses || 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700';
    const catLabel  = t(catInfo?.labelKey || item.cat);

    return `<div class="${cardStyle} rounded-xl border px-2 py-1 shadow-xs grid grid-cols-[1fr_repeat(3,minmax(1.5rem,auto))] items-center gap-x-1.5">
        <div class="min-w-0">
            <div class="text-[16px] font-bold text-slate-900 dark:text-white leading-tight truncate">${esc(catLabel)}</div>
            ${subtitle ? `<div class="text-[10px] text-slate-900 dark:text-white leading-tight truncate" title="${esc(subtitle)}">${esc(subtitle)}</div>` : ''}
        </div>
        <div class="text-center">
            <div class="text-[10px] font-medium text-slate-900 dark:text-white leading-tight" title="${esc(t('stat_earned_tip'))}">${esc(t('stat_earned'))}</div>
            <div class="text-[16px] font-bold text-slate-900 dark:text-white tabular-nums leading-tight">${item.earned}</div>
        </div>
        <div class="text-center">
            <div class="text-[10px] font-medium text-slate-900 dark:text-white leading-tight" title="${esc(t('stat_pending_tip'))}">${esc(t('stat_pending'))}</div>
            <div class="text-[16px] font-bold text-slate-700 dark:text-slate-200 tabular-nums leading-tight">${item.pending}</div>
        </div>
        <div class="text-center">
            <div class="text-[10px] font-medium text-slate-900 dark:text-white leading-tight" title="${esc(t('stat_required_tip'))}">${esc(t('stat_required'))}</div>
            <div class="text-[16px] font-bold text-slate-900 dark:text-white tabular-nums leading-tight">${item.required}</div>
        </div>
    </div>`;
}

function renderGradeStats() {
    const graded    = GRADES.filter(g => g.grade in GRADE_POINTS);
    const points    = graded.reduce((total, g) => total + GRADE_POINTS[g.grade] * g.credits, 0);
    const gpa       = graded.length ? (points / sum(graded)).toFixed(2) : '—';
    const totals    = categoryTotals();
    const byCat     = Object.fromEntries(totals.map(x => [x.cat, x]));

    document.getElementById('gradeStats').innerHTML = [
        gpaCard(gpa),
        categoryCard(byCat['com'], t('common_note')),
        categoryCard(byCat['maj'], t('combined_note')),
        categoryCard(byCat['cou'], t('combined_note')),
    ].join('');
}

function renderGradeTable() {
    const container = document.getElementById('gradeTable');
    if (!container) return;

    container.innerHTML = GRADES.map(g => {
        const cardStyle     = CATEGORIES[g.category]?.badgeClasses || 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700';
        const pillStyle     = GRADE_STYLES[g.grade];
        const pillText      = `${g.grade}${g.credits}`;
        const formattedName = esc(getCourseTitle(g));
        const syllabusUrl   = getSyllabusEntryUrl(g.id, g.year);

        return `
            <div class="${cardStyle} border rounded-xl pl-2 pr-1 py-1 shadow-xs grid grid-cols-[auto_1fr_auto] gap-x-2 items-center text-left">
                <div class="text-[12px] font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap">${esc(g.term)}</div>
                <div class="min-w-0 font-bold text-[12px] text-slate-800 dark:text-slate-100 leading-snug">
                    <a href="${esc(syllabusUrl)}" class="hover:underline">${formattedName}</a>
                </div>
                <div class="text-right whitespace-nowrap">
                    <span class="inline-flex items-center justify-center w-8 h-6 rounded-full text-[12px] font-bold tabular-nums ml-2 ${pillStyle}">${esc(pillText)}</span>
                </div>
            </div>
        `;
    }).join('');
}

function renderAll() {
    renderGradeStats    ();
    renderGradeTable    ();
}

function termToYear(term) {
    const m = /^(\d{2})/.exec(String(term || ''));
    return m ? 2000 + Number(m[1]) : TIMETABLE_YEAR;
}

async function init() {
    document.addEventListener('langchange', renderAll);

    try {
        const courseMap = await fetchCoursesByCodes(GRADE_RECORDS);

        GRADES = GRADE_RECORDS.map(rec => {
            const targetYear    = rec.year ?? termToYear(rec.term);
            const row           = lookupCourseRow(courseMap, rec.id, targetYear);

            return {
                id          : rec.id,
                term        : rec.term,
                year        : row?.course_year  ?? targetYear,
                grade       : rec.grade,
                credits     : row?.credits      ?? 0,
                category    : rec.category  || inferCourseCategory(row),
                title_ja    : row?.title_ja || rec.id,
                title_en    : row?.title_en || ''
            };
        });
    } catch (err) {
        console.error('Failed to build grades from clean.db:', err);

        GRADES = GRADE_RECORDS.map(rec => ({
            id          : rec.id,
            term        : rec.term,
            year        : rec.year ?? termToYear(rec.term),
            grade       : rec.grade,
            credits     : 0,
            category    : rec.category || 'maj',
            title_ja    : rec.id,
            title_en    : ''
        }));
    }

    renderAll();
}

init();
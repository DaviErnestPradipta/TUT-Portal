const GRADE_STYLES = {
    'S': 'bg-emerald-100 text-emerald-700 border border-emerald-300 dark:bg-emerald-900/60 dark:text-emerald-200 dark:border-emerald-700',
    'A': 'bg-sky-100 text-sky-700 border border-sky-300 dark:bg-sky-900/60 dark:text-sky-200 dark:border-sky-700',
    'B': 'bg-indigo-100 text-indigo-700 border border-indigo-300 dark:bg-indigo-900/60 dark:text-indigo-200 dark:border-indigo-700',
    'C': 'bg-amber-100 text-amber-800 border border-amber-300 dark:bg-amber-900/60 dark:text-amber-200 dark:border-amber-700',
    'F': 'bg-rose-100 text-rose-700 border border-rose-300 dark:bg-rose-900/60 dark:text-rose-200 dark:border-rose-700',
    'P': 'bg-violet-100 text-violet-700 border border-violet-300 dark:bg-violet-900/60 dark:text-violet-200 dark:border-violet-700',
    'N': 'bg-slate-100 text-slate-700 border border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-600'
};

const GRADES = [
    {id: 'B1042503b', term: '26H1', credits: 1, grade: 'S', category: 'com', name: '技術者倫理'},
    {id: 'M20230260', term: '26H2', credits: 2, grade: 'P', category: 'com', name: 'マーケティング論'},
    {id: 'B1033038b', term: '26H1', credits: 1, grade: 'B', category: 'com', name: 'English Presentation II'},
    {id: 'M20230240', term: '26H1', credits: 2, grade: 'C', category: 'com', name: '経営戦略論'},
    {id: 'M20330580', term: '26H2', credits: 2, grade: 'P', category: 'com', name: 'Culture and Communication I'},
    {id: 'S23630010', term: '26AY', credits: 1, grade: 'N', category: 'maj', name: '情報・知能工学大学院特別講義I'},
    {id: 'S23630020', term: '26AY', credits: 1, grade: 'N', category: 'maj', name: '情報・知能工学大学院特別講義II'},
    {id: 'M23610030', term: '26AY', credits: 6, grade: 'N', category: 'maj', name: '情報・知能工学特別研究'},
    {id: 'M23630340', term: '26H1', credits: 2, grade: 'A', category: 'maj', name: '知能情報処理特論'},
    {id: 'M23630450', term: '26H2', credits: 2, grade: 'N', category: 'maj', name: '高度専門人材育成訓練演習開発演習型'},
    {id: 'M23630360', term: '26Q3', credits: 1, grade: 'P', category: 'maj', name: 'X Reality and Psychology I'},
    {id: 'B13630310', term: '26H1', credits: 2, grade: 'S', category: 'cou', name: 'ヒューマン情報処理'},
    {id: 'B13630150', term: '26H1', credits: 2, grade: 'A', category: 'cou', name: '機械学習・パターン認識論'},
    {id: 'M23620090', term: '26H2', credits: 1, grade: 'P', category: 'cou', name: 'Human Sensation and Perception I'},
    {id: 'M23620100', term: '26H2', credits: 1, grade: 'P', category: 'cou', name: '計算知能システム'},
    {id: 'M23622140', term: '26Q3', credits: 1, grade: 'P', category: 'cou', name: 'Data Science and Analysis I'}
];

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
        const formattedName = esc(g.name).replace(/\n/g, '<br class="sm:hidden">');
        const syllabusUrl   = `${BASE_URL}${encodeURIComponent(g.id)}`;

        return `
            <div class="${cardStyle} border rounded-xl pl-2 pr-1 py-1 shadow-xs grid grid-cols-[auto_1fr_auto] gap-x-2 items-center text-left">
                <div class="text-[12px] font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap">${esc(g.term)}</div>
                <div class="min-w-0 font-bold text-[12px] text-slate-800 dark:text-slate-100 leading-snug">
                    <a href="${syllabusUrl}" target="_blank" rel="noopener noreferrer" class="hover:underline">${formattedName}</a>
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

function init() {
    renderAll();
    document.addEventListener('langchange', renderAll);
}

init();
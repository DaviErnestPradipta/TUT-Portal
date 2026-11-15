const DOWNLOAD_URL = "https://kyomu.office.tut.ac.jp/portal/CommonControls/FileDownload.aspx?param=";

const FAQ_TRANSLATIONS = {
    JP: {
        no_items            : "公開されている項目は無し",
        sec_1               : "重要事項",
        sec_2               : "教務",
        sec_3               : "履修",
        sub_3_1             : "時間割・カレンダー",
        sub_3_2             : "履修・予備登録",
        sub_3_3             : "履修取消",
        sub_3_4             : "新旧対応表",
        sub_3_5             : "授業予備日",
        sub_3_6             : "成績閲覧・確認",
        sub_3_7             : "GPA制度",
        sub_3_8             : "実務訓練",
        sub_3_9             : "Classroomコード",
        sec_4               : "集中講義",
        sec_5               : "学内講演会・セミナー",
        sec_6               : "学外講演会・セミナー",
        sec_7               : "学位申請",
        sub_7_1             : "博士前期課程学位申請（2026年9月修了）",
        sub_7_2             : "博士前期課程学位申請（2027年3月修了）",
        sub_7_3             : "申請書様式（修士）",
        sub_7_4             : "申請書様式（博士）",
        sub_7_5             : "申請書等様式（課程博士）",
        sub_7_6             : "添付書類様式（課程博士）",
        sub_7_7             : "申請書等様式（論文博士）",
        sub_7_8             : "添付書類様式（論文博士）",
        sec_8               : "学生生活",
        sec_9               : "奨学金",
        sec_10              : "入学料免除・授業料免除",
        sec_11              : "留学生・留学",
        sec_12              : "就職",
        sec_13              : "図書館",
        sec_14              : "その他 一般",
        registration_desc   : "各学期初めの登録期間内に希望科目を全て登録してください（日時未定の集中講義は決定後の申請可）。",
        reg_rule_1          : "期間外の追加・変更は不可。",
        reg_rule_2          : "受講・受験のない場合は履修放棄となります。",
        reg_rule_3          : "修得済科目の再登録は不可。",
        reg_rule_4          : "同一時間の重複登録は不可（両方無効。再履修・集中講義を除く）。",
        cancellation_desc   : "単位修得が困難な場合は期間内に取消申請をしてください。対象は選択・選択必修科目（集中講義除く）です。期間内は取消のみ可能で追加登録はできません。未手続きでの欠席や未受験は履修放棄となります。手続きに不都合がある場合は期間内に教務係へ連絡してください。期間外の申請は不可です（期間はカレンダー参照）。",
        spare_days_desc     : "天災等による全学休校時の振替日です。直近に休校がなければ補講日として使用される場合もあります（予約後に休校が生じた場合は予備日優先）。",
        grades_view_desc    : "カレンダーで開始日を確認のうえ閲覧し、異議申し立て等は添付資料を参照してください。",
        internship_desc     : "イベントや課題のお知らせ、ClassroomコードはClassroomにて順次告知します。"
    },

    EN: {
        no_items            : "No items available",
        sec_1               : "Important Notices",
        sec_2               : "Academic Affairs",
        sec_3               : "Course Registration",
        sub_3_1             : "Timetable and Calendar",
        sub_3_2             : "Preliminary and Course Registration",
        sub_3_3             : "Course Cancellation",
        sub_3_4             : "Correspondence Table",
        sub_3_5             : "Spare Class Days",
        sub_3_6             : "Grade Viewing and Verification",
        sub_3_7             : "GPA System",
        sub_3_8             : "Practical Training",
        sub_3_9             : "Classroom Codes",
        sec_4               : "Intensive Courses",
        sec_5               : "On-Campus Lectures and Seminars",
        sec_6               : "Off-Campus Lectures and Seminars",
        sec_7               : "Degree Application",
        sub_7_1             : "Master's Degree Application (Sep-26)",
        sub_7_2             : "Master's Degree Application (Mar-27)",
        sub_7_3             : "Application Forms (Master's)",
        sub_7_4             : "Application Forms (Doctoral)",
        sub_7_5             : "Application Forms (Doctoral Coursework)",
        sub_7_6             : "Attachments (Doctoral Coursework)",
        sub_7_7             : "Application Forms (Doctoral Dissertation)",
        sub_7_8             : "Attachments (Doctoral Dissertation)",
        sec_8               : "Student Life",
        sec_9               : "Scholarships",
        sec_10              : "Admission and Tuition Fee Exemption",
        sec_11              : "International Students and Study Abroad",
        sec_12              : "Career and Employment",
        sec_13              : "Library",
        sec_14              : "Others",
        registration_desc   : "Please register all desired subjects during the registration period at the beginning of each semester (Intensive Courses with unscheduled dates can be applied for once confirmed).",
        reg_rule_1          : "No additions or changes can be made outside the registration period.",
        reg_rule_2          : "Absence from classes or exams without proper procedure will result in forfeiture of course registration.",
        reg_rule_3          : "Re-registration of completed subjects is not allowed.",
        reg_rule_4          : "Duplicate registration for the same time slot is not allowed (both will be invalid, except for retakes/Intensive Courses).",
        cancellation_desc   : "If it is difficult to earn credits, please submit a cancellation request within the specified period. This applies to elective and required elective subjects (excluding intensive courses). Only cancellation is allowed during the period; additional registration is not permitted. Absence or missing exams without procedure will be treated as forfeiture. If you encounter issues with procedures, please contact the Academic Affairs Section within the period. Requests outside the period will not be accepted (refer to the calendar for dates).",
        spare_days_desc     : "These are backup makeup days in case of university-wide closures due to natural disasters, etc. If no closure occurs recently, they may be used for supplementary classes (if a closure occurs after booking, reserve days take priority).",
        grades_view_desc    : "Please check the start date in the calendar before viewing. Refer to the attachment for inquiries or grade appeals.",
        internship_desc     : "Announcements regarding events, assignments, and Google Classroom codes will be posted sequentially in Classroom."
    }
};

const FAQ_DATA = [
    {id: 1, key: "sec_1"},
    {id: 2, key: "sec_2"},
    {id: 3, key: "sec_3", subSections: [{
        key     : "sub_3_1",
        files   : [
            {name: "2026calendar_J_0318.pdf",                               param: "3hIW7F9cZorvTh6NeNtOCmI3C1JPZ%2bW3DjUKqLchZQQ%3d"},
            {name: "2026calendar_E_0318.pdf",                               param: "3hIW7F9cZorvTh6NeNtOCkk3QEsaBsU%2fReysqFHznQw%3d"},
            {name: "2026 Course Timetable_0902ver.pdf",                     param: "ejHjCgZHp%2fMa%2bvaCWdgSVQUOutmIMdbrc3jlt8nXP5I%3d"},
            {name: "2026-2027time schedule for international program.pdf",  param: "nAYUOZwNSwDtZ%2fD8UsRbVyM2R3XKWbKrk5KVWiFOuTw%3d"}
    ]}, {
        key     : "sub_3_2",
        descKey : "registration_desc",
        rules   : ["reg_rule_1", "reg_rule_2", "reg_rule_3", "reg_rule_4"],
        files   : [{name: "yobitoroku.pdf", param: "a3I0pcSM1P29%2f227CmqqF2yApk2t4R9hK2Df%2fLd1E2U%3d"}]
    }, {
        key     : "sub_3_3",
        descKey : "cancellation_desc"
    }, {
        key     : "sub_3_4",
        files   : [
            {name: "2023taiou.pdf",     param: "3hIW7F9cZorvTh6NeNtOCtq46sLp1cnb%2fzHNeYeL60o%3d"},
            {name: "2023taiouE.pdf",    param: "3hIW7F9cZorvTh6NeNtOCvbKIFDiXLF3OIv0%2fvjCWxc%3d"},
            {name: "2024taiou.pdf",     param: "3hIW7F9cZorvTh6NeNtOCjMTm1dpBWj7c0rmy38c5I4%3d"},
            {name: "2024taiouE.pdf",    param: "3hIW7F9cZorvTh6NeNtOCsC69Ke1ZXLgfKmWd889%2b%2bk%3d"},
            {name: "2025taiou.pdf",     param: "3hIW7F9cZorvTh6NeNtOCg8kNleanj3andHwUdLeCsg%3d"},
            {name: "2025taiouE.pdf",    param: "3hIW7F9cZorvTh6NeNtOCtYHi7rTj2cAt3g5ZKZPpr0%3d"},
            {name: "2026taiou.pdf",     param: "3hIW7F9cZorvTh6NeNtOCuyqzEHHgRg2FfKhyLDTXA8%3d"},
            {name: "2026taiouE.pdf",    param: "%2fmSCAia5gLLLP8wUp%2bW6xlnb8xFi5tlSKYhM4y7XCIM%3d"}
    ]}, {
        key     : "sub_3_5",
        descKey : "spare_days_desc"
    }, {
        key     : "sub_3_6",
        descKey : "grades_view_desc",
        files   : [{name: "g_mousitate_2026.pdf", param: "ybUESKGGR0O9QwBr0igXC2%2bV1g3S4mMPZziC5FJvE3k%3d"}]
    }, {
        key     : "sub_3_7",
        files   : [{name: "GPA制度に関するQ&A.pdf", param: "P4ZI0Q%2fAC%2fU3W4NPMUF%2fqQ%3d%3d"}]
    }, {
        key     : "sub_3_8",
        descKey : "internship_desc"
    }, {
        key     : "sub_3_9",
        files   : [
            {name: "1後期_【gakubu-ippann-classcode】学部一般 -2026.pdf",        param: "uj1J8MunBpO%2fjyUBHQih92GJ5jooFnz4h43UUMFypr0%3d"},
            {name: "2後期_【gakubu-senmon-classcode】学部専門 -2026.pdf",        param: "uj1J8MunBpO%2fjyUBHQih91%2fAiKz5WqGCdwJC%2b30WIV0%3d"},
            {name: "3後期_【daigakuin-kyotu-classcode】修士課程共通 -2026.pdf",  param: "nAYUOZwNSwDtZ%2fD8UsRbVyN5p58kLuu8RTkmBDPt1sA%3d"},
            {name: "4後期_【daigakuin-senmon-classcode】修士課程専門 -2026.pdf", param: "nAYUOZwNSwDtZ%2fD8UsRbV1ugoYAosZvtQP3MHdlWwHk%3d"},
            {name: "5後期_【Dclasscode】博士課程-2026.pdf",                      param: "nAYUOZwNSwDtZ%2fD8UsRbV%2bqNF34ZBR4HF%2fasyXFdoV8%3d"}
        ]
    }]},
    {id: 4, key: "sec_4"},
    {id: 5, key: "sec_5"},
    {id: 6, key: "sec_6"},
    {id: 7, key: "sec_7", subSections: [{
        key     : "sub_7_1",
        files   : [
            {name: "Master's Completion Schedule2026.pdf",          param: "ziNUGfYFeokX41IHk57zV0aT%2bli0uhENhPA7%2bpYmTlQ%3d"},
            {name: "Notes for submitting 2026.pdf",                param: "ziNUGfYFeokX41IHk57zV1vbftRzH6B06pgUKEiShQ0%3d"},
            {name: "修士論文の提出について（学生用）（2026_09）.pdf", param: "ziNUGfYFeokX41IHk57zV98HZo8n%2bT%2fpsLpvoYuedZE%3d"}
        ]
    }, {
        key     : "sub_7_2",
        files   : [
            {name: "2026年度（通知）学位申請手続き（博士前期（修士））.pdf", param: "u5PIUd%2b79wigzxTDmXoUmsbC%2bQNp%2fazzdxEghb44q1U%3d"},
            {name: "修士論文の提出について（2027_03）.pdf",                param: "u5PIUd%2b79wigzxTDmXoUmhq4MHTniImW2XxIggleLc0%3d"}
        ]
    }, {
        key     : "sub_7_3",
        files   : [
            {name: "１.学位論文申請書様式.doc",         param: "Xgj3BQS0QUIAcJYXm68dEOT3odpLCcpq3XHUdEY%2bo4c%3d"},
            {name: "２.表紙（和文）作成例.doc",         param: "Xgj3BQS0QUIAcJYXm68dEISOW2qvEKT3sVzE3njQnIM%3d"},
            {name: "３.論文要旨（修士）様式.doc",       param: "Xgj3BQS0QUIAcJYXm68dEJCIyd1yHtWSlFm38hIM%2bk0%3d"},
            {name: "○論文要旨（修士）様式記入例.doc",   param: "Xgj3BQS0QUIAcJYXm68dECqTo4t57Q%2fs3Ish1RiVJhQ%3d"},
            {name: "１.Application for Degree.xls",   param: "Xgj3BQS0QUIAcJYXm68dENGz%2bbUQSdrTC3GYwIf%2foVI%3d"},
            {name: "２.title.doc",                    param: "Xgj3BQS0QUIAcJYXm68dEH5ET%2bmp9XuIfN9h7ZmN538%3d"},
            {name: "３.Abstract.doc",                 param: "Xgj3BQS0QUIAcJYXm68dEOwgFki6DqSSWNLIySs%2b3iA%3d"},
            {name: "1.学位論文申請書様式 (記入例).pdf", param: "uO1K5uymsEsfRM9qSwUmIO2gUoNk0umj9cB2ndrW6vQ%3d"}
        ]
    }, {
        key     : "sub_7_4",
        files   : [
            {name: "博士学位論文審査等手続要領(Outline of doctoral degree application).pdf",                             param: "R1qtdBKfukCUmXCSs9pmZ4c9tIYVf035QCcSi%2fIRvBQ%3d"},
            {name: "学位申請について_Procedures for Doctoral Degree Application.pdf",                                   param: "R1qtdBKfukCUmXCSs9pmZ1ti5Rcs4%2bSNyphPgDWeOa0%3d"},
            {name: "チェックリスト学位申請者用(Self-Check Checklist for Doctoral Thesis).docx",                          param: "R1qtdBKfukCUmXCSs9pmZ2okjI3ln%2biSiEvHvCle4Hs%3d"},
            {name: "2026年度学位審査委員会名簿(Member of doctoral degree application).pdf",                              param: "KYsu41mydZumzjQ%2bpJUIZvWp%2b7XT1mrl0JWKnTSnvbs%3d"},
            {name: "2026年度博士後期課程学位審査等日程表(Schedule for doctoral degree application).pdf",                  param: "KYsu41mydZumzjQ%2bpJUIZqJD68m9zE%2f%2f1csjo6QHiZk%3d"},
            {name: "博士論文執筆に際しての図面の引用について(Guidelines for Using Figures in Doctoral Dissertations).pdf", param: "ZCdlKrBkiJvB7FfBtodWVxG60NVDoSzRhJHrCI0d4z4%3d"}
        ]
    }, {
        key     : "sub_7_5",
        files   : [
            {name: "博士学位申請予定通知（課博）.doc",                       param: "nlAACk86M6uXPTpVNZU%2foVs%2bEVdtByfg966W8Mv7InM%3d"},
            {name: "博士学位予備審査報告（課博）.docx",                      param: "nlAACk86M6uXPTpVNZU%2foaMmJBWYzqta88A5SA%2ba%2fMQ%3d"},
            {name: "様式16：チェックリスト_予備審査報告用.docx",              param: "R1qtdBKfukCUmXCSs9pmZwNKesUX1N4aoTn6wKkqE%2fE%3d"},
            {name: "学位申請書（課博）(Application for degree).docx",       param: "R1qtdBKfukCUmXCSs9pmZ9caO0n951LOTpN3wmWh%2bCA%3d"},
            {name: "論文審査及び最終試験の結果報告（課博）.docx",             param: "R1qtdBKfukCUmXCSs9pmZ7kZpA%2b1iH5HACd9CLxn4s4%3d"},
            {name: "様式17：チェックリスト_論文審査・最終試験結果報告用.docx", param: "R1qtdBKfukCUmXCSs9pmZ1XySdi29sanBorRR2xVWiM%3d"}
        ]
    }, {
        key     : "sub_7_6",
        files   : [
            {name: "別紙３：論文目録(Publication list).doc",                          param: "R1qtdBKfukCUmXCSs9pmZ1ZxXSe4KfKr%2fcOo8jNhoBQ%3d"},
            {name: "別紙４-１：論文内容の要旨（英文・課博）Abstract(English).doc",      param: "R1qtdBKfukCUmXCSs9pmZ8%2bARAwpbcGdhXgzZK3bX%2f0%3d"},
            {name: "別紙４-２：論文内容の要旨（和文・課博）Abstract(Japanese).doc",     param: "R1qtdBKfukCUmXCSs9pmZ5ez0cGpCCW6psuXlXJ0F%2bU%3d"},
            {name: "別紙６：履歴書(Curriculum vitae).doc",                            param: "R1qtdBKfukCUmXCSs9pmZw8uAnvstw2kEnuLAQUMAJA%3d"},
            {name: "別紙８：修業年限短縮説明書.doc",                                   param: "R1qtdBKfukCUmXCSs9pmZ%2bXk%2f2mGdlesLLNKivFZ2uU%3d"},
            {name: "別紙９：学外審査委員推薦理由書.doc",                               param: "UJuG4a2qI5H2l252N07jI%2fu7Ta7%2feN2HNzoov9unSmM%3d"},
            {name: "別紙10：学外審査委員候補者履歴書.doc",                             param: "UJuG4a2qI5H2l252N07jI2QFjRzUAJ%2f1eHdZEtJtT%2f4%3d"},
            {name: "別紙13：第一著者相当の理由書.doc",                                 param: "UJuG4a2qI5H2l252N07jIze3j07r%2bPrCbmG9z6OqNGU%3d"},
            {name: "様式14：共著者論文使用承諾書.docx",                                param: "UJuG4a2qI5H2l252N07jI75JgUViGo5sELPOqs7Gw2k%3d"},
            {name: "リポジトリ登録許諾書(Institutional repository consent form).doc", param: "UJuG4a2qI5H2l252N07jI2J6WyHd0TonsrU3pTOCbls%3d"}
        ]
    }, {
        key     : "sub_7_7",
        files   : [
            {name: "博士学位申請予定通知（論博）.doc",                        param: "q8puDGCSthJGMWmNH%2bXueOO9dcZpwdyAYf5A%2bMeMmQE%3d"},
            {name: "博士学位予備審査報告（論博）.doc",                        param: "q8puDGCSthJGMWmNH%2bXueD0%2bFBKW8NHue2xDAe0%2fmNQ%3d"},
            {name: "様式16：チェックリスト_予備審査報告用.docx",              param: "UJuG4a2qI5H2l252N07jI5pFAhb6F2ckkB442zjJulU%3d"},
            {name: "学位申請書（論博）.doc",                                 param: "UJuG4a2qI5H2l252N07jI2mPM0XQLIfvHtl8L4%2flOeY%3d"},
            {name: "論文審査及び最終試験の結果報告（論博）.doc",              param: "UJuG4a2qI5H2l252N07jI%2bUSgS1Ujvi82oPNx0ad2WY%3d"},
            {name: "様式17：チェックリスト_論文審査・最終試験結果報告用.docx", param: "UJuG4a2qI5H2l252N07jI%2bbHH0CuhEjgNbddtTWClr8%3d"}
        ]
    }, {
        key     : "sub_7_8",
        files   : [
            {name: "別紙３：論文目録(Publication list).doc",                      param: "UJuG4a2qI5H2l252N07jI%2ftDyLL%2fyN6%2bkh%2f03GPEpGU%3d"},
            {name: "別紙５-１：論文内容の要旨（英文・論博）Abstract(English).doc",  param: "UJuG4a2qI5H2l252N07jI1RUgDR7ECqKijp%2fwo2ypTA%3d"},
            {name: "別紙５-２：論文内容の要旨（和文・論博）Abstract(Japanese).doc", param: "UJuG4a2qI5H2l252N07jIwocxli7gFlcpzd13rFyhKM%3d"},
            {name: "別紙６：履歴書(Curriculum vitae).doc",                        param: "UJuG4a2qI5H2l252N07jIzVybrvp3nXe%2bHckClExdSo%3d"},
            {name: "別紙７：業績報告書（論博）.doc",                               param: "UJuG4a2qI5H2l252N07jIwYLHQAT63ivxox7sbwa6PY%3d"},
            {name: "別紙９：学外審査委員推薦理由書.doc",                            param: "UJuG4a2qI5H2l252N07jIy8%2bY2aCLqzTUu3lWixswkE%3d"},
            {name: "別紙10：学外審査委員候補者履歴書.doc",                          param: "UJuG4a2qI5H2l252N07jI1U5opXIe6sVmJTiOzRnYKQ%3d"},
            {name: "別紙13：第一著者相当の理由書.doc",                              param: "UJuG4a2qI5H2l252N07jI87ylbG0fT7CARZRkCtEb3A%3d"},
            {name: "様式14：共著者論文使用承諾書.docx",                             param: "UJuG4a2qI5H2l252N07jI%2bnNuDraL%2bujE0XblA%2fQWHE%3d"},
            {name: "様式15：共著者論文使用承諾書未提出理由書.docx",                  param: "UJuG4a2qI5H2l252N07jI%2fTg7cObfUfcTkqQDIZcphw%3d"}
        ]
    }]},
    {id: 8,     key: "sec_8"},
    {id: 9,     key: "sec_9"},
    {id: 10,    key: "sec_10"},
    {id: 11,    key: "sec_11"},
    {id: 12,    key: "sec_12"},
    {id: 13,    key: "sec_13"},
    {id: 14,    key: "sec_14"}
];

registerTranslations(FAQ_TRANSLATIONS)

function renderSubSection(sub) {
    let innerHtml = '';

    if (sub.descKey) {
        const rulesHtml = sub.rules
            ? `<ol class="list-decimal list-inside pl-1 space-y-1">${sub.rules.map(ruleKey => `<li data-translate="${ruleKey}">${TRANSLATIONS[currentLang][ruleKey]}</li>`).join('')}</ol>`
            : '';

        innerHtml += `<div class="space-y-2 text-slate-600 dark:text-slate-300 leading-relaxed">
            <p data-translate="${sub.descKey}">${TRANSLATIONS[currentLang][sub.descKey]}</p>
            ${rulesHtml}
        </div>`;
    }

    if (sub.files && sub.files.length > 0) {
        const filesHtml = sub.files.map(file => {
            const iconClass = getFileIconClass(file.name);
            const href      = `${DOWNLOAD_URL}${file.param}`;

            return `<li><a href="${href}" download="${esc(file.name)}" class="text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1.5 break-all"><i class="ph ${iconClass} shrink-0"></i>${esc(file.name)}</a></li>`;
        }).join('');

        innerHtml += `<ul class="space-y-1.5">${filesHtml}</ul>`;
    }

    return `<details class="group/sub border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
        <summary class="p-2 font-medium text-blue-600 dark:text-blue-400 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/40 flex items-center justify-between">
            <span data-translate="${sub.key}">${TRANSLATIONS[currentLang][sub.key]}</span>
            <i class="ph ph-caret-down text-xs transition-transform group-open/sub:rotate-180 shrink-0"></i>
        </summary>
        <div class="p-2 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 space-y-3 text-slate-700 dark:text-slate-300 text-sm">
            ${innerHtml}
        </div>
    </details>`;
}

function renderFAQ() {
    const container = document.getElementById('faqContainer');
    if (!container) return;

    container.innerHTML = FAQ_DATA.map(section => {
        const hasSubs   = Array.isArray(section.subSections) && section.subSections.length > 0;
        const badgeHtml = hasSubs
            ? `<span class="w-5 h-5 bg-tut-600 text-white rounded-full text-[10px] font-bold flex items-center justify-center shrink-0 shadow-xs">${section.subSections.length}</span>`
            : '';

        const bodyHtml = hasSubs
            ? `<div class="p-2 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 space-y-2">${section.subSections.map(renderSubSection).join('')}</div>`
            : `<div class="p-2 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 space-y-2 text-slate-500 dark:text-slate-400" data-translate="no_items">${TRANSLATIONS[currentLang].no_items}</div>`;

        return `<details class="group border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden bg-slate-50/50 dark:bg-slate-900/50">
            <summary class="p-2 font-semibold text-slate-800 dark:text-slate-200 cursor-pointer select-none flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                <span class="flex items-center gap-2">
                    <span class="text-slate-400 font-normal">${section.id}.</span>
                    <span data-translate="${section.key}">${TRANSLATIONS[currentLang][section.key]}</span>
                    ${badgeHtml}
                </span>
                <i class="ph ph-caret-down transition-transform group-open:rotate-180 shrink-0"></i>
            </summary>
            ${bodyHtml}
        </details>`;
    }).join('');
}

renderFAQ();
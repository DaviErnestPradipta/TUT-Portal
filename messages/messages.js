const messagesList  = document.getElementById('msg-list');
const detailModal   = document.getElementById('detailModal');
const composeModal  = document.getElementById('composeModal');

const MESSAGES_TRANSLATIONS = {
    JP: {
        tab_inbox               : '受信',
        tab_sent                : '送信',
        compose                 : '新規',
        compose_title           : '新規メッセージ',
        recipient               : '宛先',
        subject                 : '件名',
        body                    : '本文',
        send                    : '送信',
        reply                   : '返信',
        delete                  : '削除',
        attachment_available    : '添付あり',
        no_messages             : 'メッセージはありません',
        error_fields            : '宛先・件名・本文を入力してください'
    },

    EN: {
        tab_inbox               : 'Inbox',
        tab_sent                : 'Outbox',
        compose                 : 'New',
        compose_title           : 'New Message',
        recipient               : 'To',
        subject                 : 'Subject',
        body                    : 'Message',
        send                    : 'Send',
        reply                   : 'Reply',
        delete                  : 'Delete',
        attachment_available    : 'Attachment',
        no_messages             : 'No messages',
        error_fields            : 'Please enter a recipient, subject, and message'
    },
};

registerTranslations(MESSAGES_TRANSLATIONS)

const createInitialMessages = () => {
    const now       = Date.now();
    const daysAgo   = (days) => new Date(now - days * 24 * 60 * 60 * 1000).toISOString();

    return [
        {
            id          : 'in-1',
            folder      : 'inbox',
            sender      : '教務課教務係',
            subject     : '11月の授業曜日振替について',
            body        : `11月に授業の曜日振替があります。間違いのないよう気をつけてください。

11月25日 (水) : 木曜日の授業を実施 (水曜日授業は実施しない)
11月26日 (木) : 休講日 (B1入試のため)

その他の授業日については年間カレンダーを参照してください。`,
            date        : daysAgo(1),
            unread      : true
        }, {
            id          : 'in-2',
            folder      : 'inbox',
            sender      : '教務課教務係',
            subject     : '	大学非公式のウエブサイトに関する注意事項',
            body        : `授業・履修・研究室等に関する情報を確認する際、必ず本学が提供する公式サイトをご利用ください。外部のサービスの情報は本学が確認・保障しているものではありません。時間割や履修状況等については、教務情報システムで確認してください。`,
            date        : daysAgo(3),
            unread      : true
        }, {
            id          : 'in-3',
            folder      : 'inbox',
            sender      : '学生課学生係',
            subject     : '名鉄各種ウエブサービスについて',
            body        : `名古屋鉄道から、各種ウエブサービスについての案内の周知依頼がありましたのでお知らせ致します。

1. 定期券WEB予約サービスについて : 
通学定期券をWEB上で予約できるものです。

2. 遅延証明書の各駅での配付終了について : 
2026年3月31日で、各駅で発行していた紙の遅延証明書発行が終了します。
今後は名鉄HPからの確認となります。

3. 団体乗車におけるWEBでの申込みについて : 
26名以上での団体利用には事前申込が必要ですが、
名鉄HPからも申込可能となります。

いずれも詳しい内容は添付ファイルおよび以下の名鉄HPをご確認ください。`,
            date        : daysAgo(10),
            unread      : true,
            attachments : [{name: 'Attachment.pdf', url: 'Attachment.pdf'}]
        }, {
            id          : 'sent-1',
            folder      : 'sent',
            recipient   : '網走教授',
            subject     : '第9回講義の内容に関する質問',
            body        : `いつも大変お世話になっております。
本日の「経済学概論」の講義について質問があり、ご連絡いたしました。

講義内でご説明いただいた「インフレターゲット政策の効果」について、短期的な景気刺激には有効である一方、長期的な期待インフレ率の固定には中央銀行の信認が不可欠であるという解釈で合っておりますでしょうか。自分なりに参考文献（『現代マクロ経済学入門』）も確認いたしましたが、流動性の罠の局面における波及経路について理解が及ばず、ご教示いただけますと幸いです。

お忙しいところ大変恐縮ですが、
お手すきの際にご返信いただけますと幸いです。
何卒よろしくお願い申し上げます。`,
            date        : daysAgo(2),
            unread      : false
        }, {
            id          : 'sent-2',
            folder      : 'sent',
            recipient   : '釧路教授',
            subject     : '【欠席連絡】11月16日「国際関係論演習」',
            body        : `いつもお世話になっております。

本日の授業につきまして、体調不良のため欠席させていただきたく、ご連絡いたしました。現在、病院を受診し自宅で療養しております。次回の講義までには体調を整え、出席する予定です。本日の講義の配布資料や課題等がございましたら、次回登校時に受け取りに伺うか、ご指示いただけますと幸いです。

当日のご連絡となり大変申し訳ございません。
何卒よろしくお願い申し上げます。`,
            date        : daysAgo(5),
            unread      : false
        }
    ];
};

let currentTab          = 'inbox';
let currentMessageId    = null;
let messages            = createInitialMessages();

function switchTab(tab) {
    if (tab !== 'inbox' && tab !== 'sent') return;
    currentTab = tab;
    renderMessages();
}

function visibleMessages() {return messages.filter((msg) => msg.folder === currentTab).sort((a, b) => new Date(b.date) - new Date(a.date))}

function partyLabel(msg) {
    if (msg.folder === 'sent') return msg.recipient || '';
    return msg.sender || '';
}

function formatDate(isoString) {return new Intl.DateTimeFormat(currentLang === 'JP' ? 'ja-JP' : 'en-US', {month: 'numeric', day: 'numeric'}).format(new Date(isoString))}

function updateUnreadCount() {
    const count = messages.filter((m) => m.folder === 'inbox' && m.unread).length;

    document.querySelectorAll('.unread-badge').forEach((badge) => {
        badge.textContent = String(count);
        badge.classList.toggle('hidden', count === 0);
    });
}

function createMessageCard(msg) {
    const isUnread          = msg.folder === 'inbox' && msg.unread;
    const hasAttachments    = Array.isArray(msg.attachments) && msg.attachments.length > 0;
    const card              = document.createElement('div');
    card.role               = 'button';
    card.tabIndex           = 0;
    card.className          = [
        'group rounded-xl border overflow-hidden transition-colors cursor-pointer flex items-stretch text-left',
        isUnread
            ? 'bg-tut-50/80 dark:bg-tut-800/40 border-tut-200 dark:border-tut-700'
            : 'bg-slate-50/70 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700 hover:bg-slate-100/80 dark:hover:bg-slate-700/40'
    ].join(' ');

    card.addEventListener('click',      ()  => openDetail(msg.id));
    card.addEventListener('keydown',    (e) => {if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault    ();
        openDetail          (msg.id);
    }});

    const content       = document.createElement('div');
    content.className   = 'min-w-0 flex-1 p-2.5 space-y-1';

    const metaRow       = document.createElement('div');
    metaRow.className   = 'flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 min-w-0';

    if (isUnread) {
        const dot       = document.createElement('span');
        dot.className   = 'w-2 h-2 rounded-full bg-tut-600 dark:bg-cyan-400 shrink-0';

        metaRow.append(dot);
    }

    const dateEl        = document.createElement('span');
    dateEl.className    = 'whitespace-nowrap shrink-0 tabular-nums';
    dateEl.textContent  = formatDate(msg.date);

    metaRow.append(dateEl);

    const party         = document.createElement('span');
    party.className     = 'truncate';
    party.textContent   = partyLabel(msg);

    metaRow.append(party);

    if (hasAttachments) {
        const clip      = document.createElement('i');
        clip.className  = 'ph ph-paperclip text-xs shrink-0';

        metaRow.append(clip);
    }

    const subjectEl         = document.createElement('div');
    subjectEl.className     = `text-xs sm:text-sm truncate ${isUnread ? 'font-bold text-tut-600 dark:text-cyan-400' : 'font-semibold text-slate-800 dark:text-slate-100'}`;
    subjectEl.textContent   = msg.subject;

    const previewEl         = document.createElement('div');
    previewEl.className     = 'text-xs text-slate-500 dark:text-slate-400 truncate';
    previewEl.textContent   = msg.body;

    content.append(metaRow, subjectEl, previewEl);

    const delBtn        = document.createElement('button');
    delBtn.type         = 'button';
    delBtn.className    = 'px-3 flex items-center justify-center border-l border-slate-200/80 dark:border-slate-700/80 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:text-red-400 dark:hover:bg-red-950/50 transition-colors shrink-0';

    delBtn.setAttribute('aria-label', t('delete'));
    delBtn.innerHTML = '<i class="ph ph-trash text-base"></i>';

    delBtn.addEventListener('click', (e) => {
        e.stopPropagation   ();
        deleteMessage       (msg.id);
    });

    card.append(content, delBtn);
    return card;
}

function renderMessages() {
    ['inbox', 'sent'].forEach((tab) => {
        const btn       = document.getElementById(`tab-${tab}`);
        const active    = tab === currentTab;

        btn.classList.toggle('bg-tut-600',              active);
        btn.classList.toggle('text-white',              active);
        btn.classList.toggle('shadow-xs',               active);
        btn.classList.toggle('border-transparent',      active);
        btn.classList.toggle('bg-slate-100',            !active);
        btn.classList.toggle('dark:bg-slate-700',       !active);
        btn.classList.toggle('text-slate-700',          !active);
        btn.classList.toggle('dark:text-slate-200',     !active);
        btn.classList.toggle('border-slate-200',        !active);
        btn.classList.toggle('dark:border-slate-600',   !active);
        btn.classList.toggle('hover:bg-slate-200',      !active);
        btn.classList.toggle('dark:hover:bg-slate-600', !active);

        btn.setAttribute('aria-selected', String(active));
    });

    const composeBtn = document.getElementById('composeButton');

    if (composeBtn) {
        composeBtn.setAttribute('aria-label', t('compose_title'));
        composeBtn.title = t('compose_title');
    }

    messagesList.replaceChildren();
    const rows = visibleMessages();

    if (rows.length === 0) {
        const empty         = document.createElement('div');
        empty.className     = 'py-8 text-center text-xs sm:text-sm text-slate-500 dark:text-slate-400';
        empty.textContent   = t('no_messages');

        messagesList.append(empty);
    } else rows.forEach((msg) => messagesList.append(createMessageCard(msg)));

    updateUnreadCount();
}

function renderDetail(msg) {
    const attachments       = Array.isArray(msg.attachments) ? msg.attachments : [];
    const hasAttachments    = attachments.length > 0;

    document.getElementById('detailDate')   .textContent = formatDate(msg.date);
    document.getElementById('detailParty')  .textContent = partyLabel(msg);

    document.getElementById('detailAttach').classList.toggle('hidden', !hasAttachments);

    document.getElementById('detailSubject')    .textContent = msg.subject;
    document.getElementById('detailBody')       .textContent = msg.body;

    document.getElementById('detailFooter').classList.toggle('hidden', msg.folder !== 'inbox');

    const attachList = document.getElementById('detailAttachments');
    attachList.replaceChildren();

    if (hasAttachments) {
        attachments.forEach((file) => {
            const li        = document.createElement('li');
            const link      = document.createElement('a');
            link.href       = file.url;
            link.target     = '_blank';
            link.rel        = 'noopener noreferrer';
            link.className  = 'text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1.5 break-all';
            const icon      = document.createElement('i');
            icon.className  = `ph ${getFileIconClass(file.name)} shrink-0`;

            link        .append(icon, document.createTextNode(file.name));
            li          .append(link);
            attachList  .append(li);
        });

        attachList.classList.remove('hidden');
    } else attachList.classList.add('hidden');
}

function openDetail(id) {
    const msg = messages.find((item) => item.id === id);
    if (!msg) return;

    currentMessageId    = id;
    msg.unread          = false;

    renderDetail(msg);
    detailModal.classList.remove('hidden');
    renderMessages();
}

function closeDetailModal() {detailModal.classList.add('hidden')}

function openCompose(recipient = '', subject = '') {
    document.getElementById('composeForm').reset();

    document.getElementById('composeRecipient') .value = recipient;
    document.getElementById('composeSubject')   .value = subject;

    document.getElementById('composeError').classList.add('hidden');
    composeModal.classList.remove('hidden');
    document.getElementById('composeRecipient').focus();
}

function closeCompose() {composeModal.classList.add('hidden')}

function deleteMessage(id) {
    messages = messages.filter((item) => item.id !== id);
    renderMessages();
}

function renderAll() {
    renderMessages();
    const openMsg = messages.find((m) => m.id === currentMessageId);
    if (openMsg && !detailModal.classList.contains('hidden')) renderDetail(openMsg);
}

function init() {
    renderAll();
    document.addEventListener('langchange', renderAll);

    document.querySelectorAll('[data-tab]')     .forEach            ((btn) => {btn.addEventListener('click', () => switchTab(btn.dataset.tab))});
    document.getElementById('composeButton')    ?.addEventListener  ('click', () => openCompose());
    document.getElementById('closeCompose')     ?.addEventListener  ('click', closeCompose);
    document.getElementById('closeDetailBtn')   ?.addEventListener  ('click', closeDetailModal);

    document.getElementById('btnReply')?.addEventListener('click', () => {
        const msg = messages.find((item) => item.id === currentMessageId);
        if (!msg) return;

        closeDetailModal    ();
        openCompose         (msg.sender, `Re: ${msg.subject}`);
    });

    document.getElementById('composeForm')?.addEventListener('submit', (event) => {
        event.preventDefault();

        const recipient = document.getElementById('composeRecipient')   .value.trim();
        const subject   = document.getElementById('composeSubject')     .value.trim();
        const body      = document.getElementById('composeBody')        .value.trim();
        const error     = document.getElementById('composeError');

        if (!recipient || !subject || !body) {
            error.textContent = t('error_fields');
            error.classList.remove('hidden');
            return;
        }

        messages.push({id: `sent-${Date.now()}`, folder: 'sent', recipient, subject, body, date: new Date().toISOString(), unread: false});
        currentTab = 'sent';

        closeCompose    ();
        renderMessages  ();
    });

    detailModal     ?.addEventListener('click', (e) => {if (e.target === e.currentTarget) closeDetailModal  ()});
    composeModal    ?.addEventListener('click', (e) => {if (e.target === e.currentTarget) closeCompose      ()});

    document.addEventListener('keydown', (e) => {if (e.key === 'Escape') {
        closeDetailModal    ();
        closeCompose        ();
    }});
}

init();
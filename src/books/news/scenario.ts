import type {
  NewsStageId,
  NewsStatKey,
  SceneData,
  StatMeta,
  StatsState,
} from '../../types';

export const NEWS_GAME_TITLE = 'ニュースづくりゲームブック';
export const NEWS_GAME_INTRO =
  'きみはニュースをつくる側。集める → 話し合う → 取材する → 確かめる → 選ぶ → 編集する → 放送する。';

export const NEWS_STAT_INITIAL = 3;

export const NEWS_STAT_ORDER: NewsStatKey[] = [
  'accuracy',
  'evidence',
  'clarity',
  'speed',
  'care',
];

export const NEWS_STAT_META: Record<NewsStatKey, StatMeta> = {
  accuracy: {
    key: 'accuracy',
    label: '正確さ',
    shortLabel: '正確さ',
    icon: '🎯',
    color: '#0284c7',
    bgColor: '#e0f2fe',
  },
  evidence: {
    key: 'evidence',
    label: '根拠',
    shortLabel: '根拠',
    icon: '🔎',
    color: '#4f46e5',
    bgColor: '#e0e7ff',
  },
  clarity: {
    key: 'clarity',
    label: '伝わりやすさ',
    shortLabel: '伝わりやすさ',
    icon: '📢',
    color: '#ea580c',
    bgColor: '#ffedd5',
  },
  speed: {
    key: 'speed',
    label: '速さ',
    shortLabel: '速さ',
    icon: '⚡',
    color: '#ca8a04',
    bgColor: '#fef9c3',
  },
  care: {
    key: 'care',
    label: '配慮',
    shortLabel: '配慮',
    icon: '💛',
    color: '#db2777',
    bgColor: '#fce7f3',
  },
};

export const NEWS_STAGE_LABELS: Record<NewsStageId, string> = {
  gathering: '情報収集',
  meeting: '編集会議',
  reporting: '取材',
  checking: '確認',
  selecting: '選ぶ',
  editing: '編集',
  broadcasting: '発信',
};

export const NEWS_STAGE_ICONS: Record<NewsStageId, string> = {
  gathering: '📡',
  meeting: '🗣️',
  reporting: '🎤',
  checking: '🔎',
  selecting: '✂️',
  editing: '✍️',
  broadcasting: '📺',
};

export const NEWS_STAGE_SUBTITLES: Record<NewsStageId, string> = {
  gathering: '社会で起きているニュースの種を集めよう！',
  meeting: 'どのニュースを、どんな順番で伝えるか話し合おう！',
  reporting: '現場へ行って、映像やインタビューで事実を集めよう！',
  checking: '情報の出どころや別の情報と比べて確かめよう！',
  selecting: '集めた情報から、ニュースの中心に必要なものを選ぼう！',
  editing: '原稿や見出しを整えて、伝わりやすく編集しよう！',
  broadcasting: '映像を合わせて放送し、発信のあとまで責任をもとう！',
};

export function createInitialNewsStats(): StatsState {
  return {
    accuracy: NEWS_STAT_INITIAL,
    evidence: NEWS_STAT_INITIAL,
    clarity: NEWS_STAT_INITIAL,
    speed: NEWS_STAT_INITIAL,
    care: NEWS_STAT_INITIAL,
  };
}

export function formatNewsEndingText(
  _experiencedCount: number,
  randomEventCount = 0
): string {
  return `あなたは取材から発信まで、ニュースづくりの流れを体験しました。今回は ${randomEventCount} 件の予定外のできごとにも対応しました。ついかー！`;
}

export const NEWS_MAIN_SCENES: SceneData[] = [
  // === 情報収集 ===
  {
    id: 'news_gather_seed',
    season: 'gathering',
    seasonLabel: '情報収集',
    title: 'ニュースの種を見つける',
    body: '朝、ニュースセンターにいくつかの情報が入ってきました。地域の花壇整備、駅前のイベント、学校近くの道路工事。まず、どんな情報に注目しますか？',
    image: 'assets/books/news/news_gather_seed.webp',
    choices: [
      {
        id: 1,
        label: '社会で起きていることや、人々が関心をもちそうなことを調べる',
        result: 'ニュースの種を集めました。',
        point:
          '記者は日ごろからさまざまな情報を集め、何を伝えるかを考えています。',
        trivia:
          '放送局には、役所の発表や視聴者からの連絡など、毎日たくさんの情報が届きます。',
        deltas: { accuracy: 1 },
      },
      {
        id: 2,
        label: '自分が一番おもしろいと思った話だけを選ぶ',
        result: '自分の興味だけにかたよってしまいました。',
        point:
          'ニュースは自分がおもしろいと思うだけでなく、社会で起きていることや人々の関心も考えます。',
        deltas: { accuracy: -1 },
      },
      {
        id: 3,
        label: '何も調べず、届いた情報をすべて記事にする',
        result: '情報は多いものの、ニュースとして整理できません。',
        point:
          '集まった情報をそのまま発信するのではなく、必要な情報を見極めます。',
        deltas: { accuracy: -2 },
      },
    ],
  },
  {
    id: 'news_gather_source',
    season: 'gathering',
    seasonLabel: '情報収集',
    title: '情報の入口を広げる',
    body: '情報は、市役所などの機関だけでなく、地域の人からの連絡やSNS、写真などからも入ってきます。どうしますか？',
    image: 'assets/books/news/news_gather_source.webp',
    choices: [
      {
        id: 1,
        label: '情報源を記録し、あとで確かめられるようにする',
        result: 'どこから来た情報なのかがわかるようになりました。',
        point: '情報源を記録しておくと、あとで事実を確かめやすくなります。',
        trivia:
          'SNSの情報は速い反面、間違いも混ざりやすいので、裏づけの取材が欠かせません。',
        deltas: { evidence: 1, accuracy: 1 },
      },
      {
        id: 2,
        label: 'SNSならすぐ使えるので、出どころは記録しない',
        result: 'あとから確かめるのが難しくなりました。',
        point: 'ネット上の情報も、誰から、いつ、どのように得たかを確認します。',
        deltas: { evidence: -2, accuracy: -1 },
      },
      {
        id: 3,
        label: '公式情報だけ集めて、ほかは見ない',
        result: '一つの種類の情報にかたよりました。',
        point:
          '公式情報だけでなく、現場の声や目撃情報なども手がかりになります。ただし、確かめることが必要です。',
        deltas: { evidence: 0, accuracy: -1 },
      },
    ],
  },

  // === 編集会議 ===
  {
    id: 'news_meeting_select',
    season: 'meeting',
    seasonLabel: '編集会議',
    title: '編集会議',
    body: '集めた情報を持って編集会議へ。花壇整備、駅前イベント、道路工事の3つがあります。限られた時間で、どれを取材するか決めます。何を考えますか？',
    image: 'assets/books/news/news_meeting_select.webp',
    choices: [
      {
        id: 1,
        label: '今問題になっていることや、これから問題になりそうなこと、人々の関心を考える',
        result: '取材するニュースを理由をもって選べました。',
        point:
          '編集会議では、社会で問題になっていることや人々の関心などを考えて取材するニュースを決めます。',
        trivia:
          '夕方のニュースで放送されるのは数本だけ。集まった情報の多くは、放送されません。',
        deltas: { accuracy: 1 },
      },
      {
        id: 2,
        label: '一番派手な映像が撮れそうなものだけを選ぶ',
        result:
          '映像は目立ちそうですが、ニュースとして大切な視点が抜けています。',
        point: '映像の派手さだけでなく、何を伝える必要があるかを考えます。',
        deltas: { clarity: -1, accuracy: -1 },
      },
      {
        id: 3,
        label: '先着順で決める',
        result: '早く決まりましたが、ニュースの重要性を考えていません。',
        point: '限られた時間の中でも、何を伝えるべきかを考えることが大切です。',
        deltas: { accuracy: -1 },
      },
    ],
  },
  {
    id: 'news_meeting_order',
    season: 'meeting',
    seasonLabel: '編集会議',
    title: 'ニュースの順番',
    body: '今日は3本のニュースを放送します。どの順番で伝えるかも考えます。どうしますか？',
    image: 'assets/books/news/news_meeting_order.webp',
    choices: [
      {
        id: 1,
        label: '重要性や緊急性、視聴者に伝わりやすい流れを考える',
        result: '番組全体の流れを考えて順番を決めました。',
        point:
          'ニュースは一つの記事だけでなく、番組全体の順番も考えて編集されます。',
        trivia:
          'ニュースの順番は、重要さや新しさ、人々への影響の大きさを考えて決められます。',
        deltas: { clarity: 1, accuracy: 1 },
      },
      {
        id: 2,
        label: '全部ジャンケンで決める',
        result: '順番は決まりましたが、伝え方の理由がありません。',
        point: 'ニュースの順番にも、伝えるための考えがあります。',
        deltas: { clarity: -1 },
      },
      {
        id: 3,
        label: '長いニュースから順番にする',
        result: '長さだけで順番を決めてしまいました。',
        point: 'ニュースの長さだけでなく、内容や重要性も考えます。',
        deltas: { clarity: -1 },
      },
    ],
  },

  // === 取材 ===
  {
    id: 'news_report_video',
    season: 'reporting',
    seasonLabel: '取材',
    title: '映像も取材する',
    body: '現場に着きました。テレビニュースでは、記者のメモだけでなく、現場の様子を伝える映像やインタビューも大切です。何を集めますか？',
    image: 'assets/books/news/news_report_video.webp',
    choices: [
      {
        id: 1,
        label: '現場の様子、必要な映像、関係する人へのインタビューを集める',
        result: '文章だけでは伝わらない現場の様子も集まりました。',
        point:
          'テレビニュースでは、映像やインタビューを組み合わせて出来事を伝えます。',
        deltas: { accuracy: 1, clarity: 1 },
      },
      {
        id: 2,
        label: '映像は目立てば何でもよいので、内容とは関係なく撮る',
        result: '目立つ映像ですが、ニュースの内容と合いません。',
        point: '映像もニュースの内容を伝えるために選びます。',
        deltas: { clarity: -1, accuracy: -1 },
      },
      {
        id: 3,
        label: '映像だけ撮って、事実確認はしない',
        result: '映像は残りましたが、何が起きたのかの確認が不足しています。',
        point: '映像があっても、事実を確認する取材は必要です。',
        deltas: { accuracy: -2 },
      },
    ],
  },
  {
    id: 'news_report_site',
    season: 'reporting',
    seasonLabel: '取材',
    title: 'まず現場へ',
    body: '学校の近くの公園で、地域の人たちが花壇を整備しています。あなたは地域ニュースの担当記者。まず、どんな情報を集めますか？',
    image: 'assets/books/news/news_report_site.webp',
    choices: [
      {
        id: 1,
        label: 'いつ・どこで・だれが・何をしているかを確認する',
        result: '基本的な事実を整理できました。',
        point:
          '取材では、いつ・どこで・だれが・何をしたのかなど、事実を具体的に集めます。',
        trivia:
          '取材の基本は「5W1H」。いつ・どこで・だれが・何を・なぜ・どのように、を確認します。',
        deltas: { accuracy: 1 },
      },
      {
        id: 2,
        label: '一番目立つ場面だけ写真に撮って帰る',
        result: '早く記事にできそうですが、背景の情報が足りません。',
        point:
          '目立つ場面だけでなく、ニュース全体を理解するための取材が必要です。',
        deltas: { speed: 1, accuracy: -1 },
      },
      {
        id: 3,
        label: '近くの人に『大変だった？』だけ聞いて終える',
        result: '感想は聞けましたが、具体的な事実が不足しています。',
        point: '感想だけでなく、具体的に何が起きたのかを確認することが大切です。',
        deltas: { accuracy: -1 },
      },
    ],
  },
  {
    id: 'news_report_interview',
    season: 'reporting',
    seasonLabel: '取材',
    title: '話を聞く',
    body: '花壇を整備している人に話を聞くことにしました。どんな質問から始めますか？',
    image: 'assets/books/news/news_report_interview.webp',
    choices: [
      {
        id: 1,
        label: '活動を始めた理由と、今日したことを聞く',
        result: '活動の目的と具体的な作業がわかりました。',
        point: '理由と事実の両方を聞くと、ニュースの背景が見えてきます。',
        trivia: 'インタビューでは、相手が話しやすい質問から始めるのがコツです。',
        deltas: { accuracy: 1 },
      },
      {
        id: 2,
        label: '『地域で一番すごい活動ですよね？』と聞く',
        result: '相手は答えてくれましたが、質問に記者の見方が入りました。',
        point: '質問は、答えを誘導しすぎないようにすることも大切です。',
        deltas: { accuracy: 0, care: -1 },
      },
      {
        id: 3,
        label: '名前や個人的な事情を先に詳しく聞く',
        result: '必要な情報よりも個人的な情報が多くなりました。',
        point:
          'ニュースに必要かどうかを考えながら、相手に配慮して取材します。',
        deltas: { care: -1 },
      },
    ],
  },

  // === 確認 ===
  {
    id: 'news_check_source',
    season: 'checking',
    seasonLabel: '確認',
    title: '情報の出どころ',
    body: '取材中、『来週から公園が大きく変わるらしい』という話を聞きました。でも、その人は『誰かから聞いた』と言っています。どうしますか？',
    image: 'assets/books/news/news_check_source.webp',
    choices: [
      {
        id: 1,
        label: '元の情報がどこから来たのかをたどって確認する',
        result: '時間はかかりましたが、情報の出どころを確認できました。',
        point:
          '誰かから聞いた話は、そのまま事実とは限りません。出どころを確かめることが重要です。',
        trivia:
          '「〜らしい」という伝聞は、そのまま伝えず、元の情報源を確かめるのが記者の約束です。',
        deltas: { accuracy: 1, evidence: 1, speed: -1 },
      },
      {
        id: 2,
        label: '『らしい』と書けば、記事に入れてよいことにする',
        result: '早く記事に入れられますが、根拠が弱い情報です。',
        point:
          '表現を弱めても、根拠が確認できていない情報を事実のように扱うのは注意が必要です。',
        deltas: { speed: 1, accuracy: -1 },
      },
      {
        id: 3,
        label: '面白そうなので、見出しに大きく入れる',
        result:
          '目を引く見出しになりましたが、確かめていない情報が広がることになります。',
        point: '目を引くことより、まず情報が確かなものかを確認します。',
        deltas: { speed: 1, accuracy: -2 },
      },
    ],
  },
  {
    id: 'news_check_compare',
    season: 'checking',
    seasonLabel: '確認',
    title: '別の情報と比べる',
    body: '市役所の発表と、地域の人から聞いた話で数字が少し違っています。どうしますか？',
    image: 'assets/books/news/news_check_compare.webp',
    material: {
      heading: '［資料］2つの情報：',
      diagramType: 'news_compare',
    },
    choices: [
      {
        id: 1,
        label: '両方の情報を確認し、数字が違う理由を調べる',
        result: '情報を比べることで、数字の違いがわかりました。',
        point: '複数の情報を比べると、事実をより確かに捉えられます。',
        trivia:
          '大切な情報ほど、2つ以上の情報源で確かめる「ダブルチェック」をします。元の情報を確かめ、別の立場からの情報とも比べることが大切です。',
        deltas: { accuracy: 1, evidence: 1, speed: -1 },
      },
      {
        id: 2,
        label: '公式発表だけを見て、地域の話は無視する',
        result: '公式情報は確認できましたが、地域の人の話を生かせませんでした。',
        point:
          '公式情報は重要ですが、現場の声も手がかりになります。役割の違う情報を比べることができます。',
        deltas: { accuracy: 0, evidence: 1 },
      },
      {
        id: 3,
        label: '数字が大きいほうを採用する',
        result: '数字は決まりましたが、選んだ根拠がありません。',
        point: '数字の大きさではなく、情報の根拠を確かめて選びます。',
        deltas: { speed: 1, accuracy: -2 },
      },
    ],
  },

  // === 選ぶ ===
  {
    id: 'news_select_info',
    season: 'selecting',
    seasonLabel: '選ぶ',
    title: '何を記事にする？',
    body: '取材メモには、活動の目的、参加人数、作業内容、参加者の感想、関係のない雑談までたくさんあります。記事に必要な情報をどう選びますか？',
    image: 'assets/books/news/news_select_info.webp',
    material: {
      heading: '［資料］取材メモ：',
      diagramType: 'news_memo',
    },
    choices: [
      {
        id: 1,
        label: 'ニュースの中心に関係する事実を優先する',
        result: '中心がはっきりした材料になりました。',
        point:
          '集めた情報を全部入れるのではなく、ニュースの中心に必要な情報を選びます。',
        trivia:
          '限られた放送時間に収めるため、中心の事実を残し、枝葉を削る判断が必要です。',
        deltas: { accuracy: 1 },
      },
      {
        id: 2,
        label: '面白そうな話をできるだけたくさん入れる',
        result: '情報量は増えましたが、何が大切なのかわかりにくくなりました。',
        point: '情報が多すぎると、伝えたいことがぼやけることがあります。',
        deltas: { clarity: -1 },
      },
      {
        id: 3,
        label: '自分が一番おもしろいと思った感想だけで記事を作る',
        result: '一人の見方にかたよった記事になりました。',
        point: '一人の感想だけでなく、事実や複数の声を組み合わせます。',
        deltas: { accuracy: -1, care: -1 },
      },
    ],
  },

  // === 編集 ===
  {
    id: 'news_edit_script',
    season: 'editing',
    seasonLabel: '編集',
    title: 'ニュース原稿を書く',
    body: '取材メモと資料がそろいました。記者として原稿を書きます。まず何を大切にしますか？',
    image: 'assets/books/news/news_edit_script.webp',
    choices: [
      {
        id: 1,
        label: '確認した事実を中心に、短くわかりやすく整理する',
        result: '放送する原稿の形に近づきました。',
        point:
          'ニュース原稿は取材したメモや資料をもとに、事実をわかりやすく整理します。',
        trivia: 'アナウンサーが1分間に読む原稿は、およそ300字ほどという目安の一つがあります（内容や読み方で変わります）。',
        deltas: { accuracy: 1, clarity: 1 },
      },
      {
        id: 2,
        label: '記者の感想をたくさん入れる',
        result: '感想が多く、ニュースの事実が見えにくくなりました。',
        point: 'ニュース原稿では、確認した事実を中心に伝えます。',
        deltas: { accuracy: -1, clarity: -1 },
      },
      {
        id: 3,
        label: 'できるだけ長く書いて情報を全部入れる',
        result: '情報が多すぎて、放送時間に収まりません。',
        point: 'ニュース原稿は決められた時間も考えて整理します。',
        deltas: { clarity: -2 },
      },
    ],
  },
  {
    id: 'news_edit_desk',
    season: 'editing',
    seasonLabel: '編集',
    title: 'デスクのチェック',
    body: '原稿ができました。デスクが確認します。どこをチェックしますか？',
    image: 'assets/books/news/news_edit_desk.webp',
    choices: [
      {
        id: 1,
        label: '事実に間違いがないか、時間に収まるか、見出しは適切かを確認する',
        result: '原稿を放送に向けて整えられました。',
        point:
          '原稿は事実確認だけでなく、時間やタイトル、番組全体とのバランスも確認します。',
        trivia:
          '「デスク」は記者の原稿をチェックする役割で、間違いを防ぐ最後の関門です。',
        deltas: { accuracy: 1, evidence: 1, clarity: 1 },
      },
      {
        id: 2,
        label: '誤りがあっても時間優先でそのままにする',
        result: '速く進みましたが、誤りを残す可能性があります。',
        point: '速さが必要な場面でも、確認すべきところを確認します。',
        deltas: { speed: 1, accuracy: -2 },
      },
      {
        id: 3,
        label: '見出しだけ派手にして本文は見ない',
        result: 'タイトルは目立ちましたが、本文の確認が不足しています。',
        point: 'タイトルだけでなく、本文の事実も確認します。',
        deltas: { clarity: -1, accuracy: -2 },
      },
    ],
  },
  {
    id: 'news_edit_read',
    season: 'editing',
    seasonLabel: '編集',
    title: 'アナウンサーの下読み',
    body: '原稿を読む人が、実際に声に出して確認します。なぜ下読みをするのでしょう？',
    image: 'assets/books/news/news_edit_read.webp',
    choices: [
      {
        id: 1,
        label: '読み間違いや読みにくい部分、時間を確認する',
        result: '読み方と時間が確認できました。',
        point:
          '下読みでは読み方やアクセント、読み間違いなどを確認し、映像編集にもつなげます。',
        deltas: { clarity: 1, speed: 1 },
      },
      {
        id: 2,
        label: '本番まで一度も読まない',
        result: '本番で読みにくいところが見つかるかもしれません。',
        point: '事前に声に出して確認することで、本番のミスを減らせます。',
        deltas: { clarity: -2, accuracy: -1 },
      },
      {
        id: 3,
        label: '速く読む練習だけする',
        result: '速さは出ましたが、聞き取りやすさの確認が不足しました。',
        point: '速さだけでなく、聞き取りやすさや内容とのつながりも大切です。',
        deltas: { speed: 1, clarity: -1 },
      },
    ],
  },
  {
    id: 'news_edit_headline',
    season: 'editing',
    seasonLabel: '編集',
    title: '見出しを考える',
    body: '記事の中心は『地域の人たちが公園の花壇を整備した』ことです。どの見出しが、内容を正確に伝えやすいでしょう？',
    image: 'assets/books/news/news_edit_headline.webp',
    choices: [
      {
        id: 1,
        label: '地域の人たち、公園の花壇を整備',
        result: '誰が何をしたのかが伝わる見出しになりました。',
        point: '見出しは短くても、記事の中心となる事実が伝わるようにします。',
        trivia:
          '見出しは内容を正確に短く伝えるもの。おどかすような表現は、信頼を下げてしまいます。',
        deltas: { accuracy: 1, clarity: 1 },
      },
      {
        id: 2,
        label: '公園が大変なことに！',
        result: '目を引きますが、何が起きたのか正確にはわかりません。',
        point:
          '刺激の強い言葉だけで、事実がわからなくなる見出しには注意します。',
        deltas: { speed: 1, accuracy: -2, clarity: -1 },
      },
      {
        id: 3,
        label: '地域史上最大級！？すごすぎる花壇！',
        result: '強い印象はありますが、根拠のない表現が含まれています。',
        point: '根拠のない誇張表現は避け、事実を正確に伝えます。',
        deltas: { clarity: -1, accuracy: -2 },
      },
    ],
  },
  {
    id: 'news_edit_shorten',
    season: 'editing',
    seasonLabel: '編集',
    title: '短くまとめる',
    body: '本文を短くすることになりました。『いつ・どこで・だれが・何をした』が伝わるようにするには、どうしますか？',
    image: 'assets/books/news/news_edit_shorten.webp',
    choices: [
      {
        id: 1,
        label: '中心となる事実を残し、重複する説明を削る',
        result: '短くなっても、中心となる事実は残りました。',
        point: '文章を短くするときも、大切な事実を残し、重複を整理します。',
        deltas: { clarity: 1 },
      },
      {
        id: 2,
        label: '数字や場所を全部削って、感想だけ残す',
        result: '読みやすくなりましたが、何が起きたかがわかりにくくなりました。',
        point:
          '事実を伝えるためには、いつ・どこで・何が起きたかなどの情報が必要です。',
        deltas: { clarity: 1, accuracy: -2 },
      },
      {
        id: 3,
        label: '一文をできるだけ長くして全部入れる',
        result: '情報は残りましたが、読み取りにくい文章になりました。',
        point: '情報を整理し、短く区切ることも伝わりやすさにつながります。',
        deltas: { clarity: -2 },
      },
    ],
  },

  // === 発信 ===
  {
    id: 'news_cast_video',
    season: 'broadcasting',
    seasonLabel: '発信',
    title: '映像を合わせる',
    body: '原稿の下読み時間がわかりました。編集担当として、撮影した映像を原稿に合わせてつなぎます。どうしますか？',
    image: 'assets/books/news/news_cast_video.webp',
    choices: [
      {
        id: 1,
        label: '原稿の内容に合う映像を選び、読む時間に合わせてつなぐ',
        result: '原稿と映像がつながり、ニュースらしい形になりました。',
        point:
          'ニュース映像は、原稿の内容や時間に合わせて必要な映像を選び、つなぎます。',
        trivia:
          '映像は原稿の内容を助けるものです。関係のない映像は、誤解のもとになります。',
        deltas: { clarity: 1, accuracy: 1 },
      },
      {
        id: 2,
        label: '一番きれいな映像だけを長く使う',
        result: '映像はきれいですが、原稿と合わない部分があります。',
        point: '映像の美しさだけでなく、ニュースの内容を伝えられるかを考えます。',
        deltas: { clarity: -1 },
      },
      {
        id: 3,
        label: '原稿と関係なく映像を順番につなぐ',
        result: '映像と原稿の関係がわかりにくくなりました。',
        point: '映像と原稿が一緒に情報を伝えられるように編集します。',
        deltas: { accuracy: -1, clarity: -1 },
      },
    ],
  },
  {
    id: 'news_cast_breaking',
    season: 'broadcasting',
    seasonLabel: '発信',
    title: '放送直前の速報',
    body: 'まもなく放送です。ところが、新しい情報が入りました。番組は生放送です。どうしますか？',
    image: 'assets/books/news/news_cast_breaking.webp',
    choices: [
      {
        id: 1,
        label: '新しい情報を確認し、必要なら順番や原稿を調整する',
        result: '新しい情報を確認して番組を調整しました。',
        point:
          'ニュースは放送直前や放送中にも新しい情報が入るため、確認しながら対応することがあります。',
        deltas: { accuracy: 1, clarity: 1, speed: -1 },
      },
      {
        id: 2,
        label: '確認せず、予定どおり必ず放送する',
        result: '予定どおり進みましたが、新しい情報を反映できませんでした。',
        point:
          '新しい情報が入ったときは、事実を確認して必要な対応を考えます。',
        deltas: { speed: 1, accuracy: -2 },
      },
      {
        id: 3,
        label: '新情報なら何でもすぐ読み上げる',
        result:
          '速く伝えられますが、確認されていない情報まで広がる可能性があります。',
        point: '速報でも、まず情報の確かさを確認します。',
        deltas: { speed: 1, accuracy: -2, evidence: -1 },
      },
    ],
  },
  {
    id: 'news_cast_before',
    season: 'broadcasting',
    seasonLabel: '発信',
    title: '発信する前に',
    body: '記事が完成しました。公開ボタンを押す前に、最後にどんな確認をしますか？',
    image: 'assets/books/news/news_cast_before.webp',
    choices: [
      {
        id: 1,
        label: '事実、出どころ、表現、相手への配慮を最後に確認する',
        result: '最後の確認まで行い、安心して発信できる記事に近づきました。',
        point:
          '発信前には、事実確認だけでなく、表現や相手への配慮も見直します。',
        trivia:
          'ニュースには速さと正確さの両方が必要です。確認を急ぎすぎないことも、記者の仕事です。',
        deltas: { accuracy: 1, evidence: 1, care: 1 },
      },
      {
        id: 2,
        label: '早く伝えるため、確認はタイトルだけにする',
        result: '早く公開できますが、本文の間違いを見落とす可能性があります。',
        point:
          '速さは大切な場合がありますが、確認を省きすぎないことも重要です。',
        deltas: { speed: 1, accuracy: -2, care: -1 },
      },
      {
        id: 3,
        label: '友達に面白いかだけ見てもらって公開する',
        result: '読みやすさは確認できましたが、事実確認は十分ではありません。',
        point: '読みやすさだけでなく、情報が確かなものかを確認します。',
        deltas: { clarity: 1, accuracy: -1 },
      },
    ],
  },
  {
    id: 'news_cast_after',
    season: 'broadcasting',
    seasonLabel: '発信',
    title: '放送のあと',
    body: '放送が終わりました。すると、視聴者から電話がありました。「さっきの地名の読み方、ちがうのではないですか」。確認すると、たしかに読み間違えていました。どうしますか。',
    image: 'assets/books/news/news_cast_after.webp',
    choices: [
      {
        id: 1,
        label: '次のニュースで訂正し、おわびする',
        result:
          '訂正を伝えることで、間違いが広がるのを防ぎ、信頼を守ることにつながります。',
        point: '間違いに気づいたら、訂正して伝えることも報道の大切な仕事です。',
        trivia:
          '放送局には、視聴者からの意見や指摘を受け付ける窓口があります。',
        deltas: { accuracy: 1, care: 1 },
      },
      {
        id: 2,
        label: '小さな間違いなので、そのままにしておく',
        result: '間違った情報が、そのまま残ってしまいました。',
        point: '小さな間違いでも、気づいたら直すのが報道の約束です。',
        deltas: { accuracy: -1, care: -1 },
      },
      {
        id: 3,
        label: '電話をくれた人にお礼を言い、記録に残す',
        result:
          '指摘を記録することで、同じ間違いを防ぐ手がかりになります。合わせて訂正も必要です。',
        point: '視聴者からの声は、放送をよくするための大切な情報源です。',
        deltas: { care: 1, accuracy: 0 },
      },
    ],
  },
];

export const NEWS_RANDOM_EVENTS: SceneData[] = [
  {
    id: 'news_event_sns',
    season: 'checking',
    seasonLabel: '確認',
    allowedSeasons: ['checking', 'selecting', 'broadcasting'],
    isRandomEvent: true,
    title: 'SNSで見つけた情報',
    body: 'SNSに『公園で大きなイベントが始まるらしい』という投稿を見つけました。写真もあります。',
    image: 'assets/books/news/news_event_sns.webp',
    choices: [
      {
        id: 1,
        label: '投稿者と元の情報を確認し、公式情報などとも比べる',
        result: '写真だけで判断せず、情報の出どころを確認しました。',
        point:
          'ネット上の情報も、誰がいつ発信したのかを確かめることが大切です。',
        deltas: { accuracy: 1, evidence: 1, speed: -1 },
      },
      {
        id: 2,
        label: '写真があるので本当だと判断する',
        result: '写真はありましたが、いつ・どこで撮られたものかは確認できませんでした。',
        point: '写真があることだけでは、情報全体が正しいとは限りません。',
        deltas: { speed: 1, accuracy: -2 },
      },
      {
        id: 3,
        label: '面白いので、そのまま記事に入れる',
        result: '早く記事にできましたが、未確認の情報を広げることになります。',
        point: '面白さより、情報が確かかどうかを優先します。',
        deltas: { speed: 1, accuracy: -2, care: -1 },
      },
    ],
  },
  {
    id: 'news_event_breaking',
    season: 'reporting',
    seasonLabel: '取材',
    allowedSeasons: ['reporting', 'checking', 'broadcasting'],
    isRandomEvent: true,
    title: '速報をどうする？',
    body: '別の記者から『大きな変化が起きた』と連絡が入りました。まだ詳しい確認はできていません。',
    image: 'assets/books/news/news_event_breaking.webp',
    choices: [
      {
        id: 1,
        label: 'まず連絡の出どころと事実を確認する',
        result: '少し時間はかかりましたが、確認した事実をもとに判断できました。',
        point: '速報でも、情報源を確認し、事実を確かめることが重要です。',
        deltas: { accuracy: 1, evidence: 1, speed: -1 },
      },
      {
        id: 2,
        label: '『情報が入りました』として未確認のまま発信する',
        result: '早く伝えられましたが、事実かどうかはまだ確認できていません。',
        point:
          '未確認の情報を伝えるときは、事実として断定しないなど慎重な扱いが必要です。',
        deltas: { speed: 1, accuracy: -1 },
      },
      {
        id: 3,
        label: '連絡を無視して、翌日まで何もしない',
        result: '確認はできましたが、伝える機会を逃す可能性もあります。',
        point:
          '正確さだけでなく、必要な情報を適切なタイミングで伝えることも考えます。',
        deltas: { accuracy: 1, speed: -1 },
      },
    ],
  },
  {
    id: 'news_event_privacy',
    season: 'editing',
    seasonLabel: '編集',
    allowedSeasons: ['reporting', 'editing', 'broadcasting'],
    isRandomEvent: true,
    title: '掲載してほしくない情報',
    body: '取材相手から『この個人的な話は記事に載せないでほしい』と言われました。その話はニュースの中心ではありません。',
    image: 'assets/books/news/news_event_privacy.webp',
    choices: [
      {
        id: 1,
        label: 'ニュースの中心に必要ない個人的な情報は載せない',
        result: '必要な情報にしぼって記事をまとめました。',
        point:
          '取材で得た情報を何でも公開するのではなく、必要性と相手への配慮を考えます。',
        deltas: { care: 1 },
      },
      {
        id: 2,
        label: '面白いので、名前を出さなければ載せる',
        result: '名前を隠しても、本人が特定される可能性があります。',
        point: '名前を隠せば必ず安全とは限りません。個人が特定されないかも考えます。',
        deltas: { clarity: 1, care: -2 },
      },
      {
        id: 3,
        label: '記事を目立たせるため、詳しく書く',
        result: '記事は目立ちましたが、相手への配慮が不足しました。',
        point:
          'ニュースのために必要かどうかを考え、相手の立場にも配慮します。',
        deltas: { speed: 1, care: -2 },
      },
    ],
  },
];

export const ALL_NEWS_SCENES_MAP: Record<string, SceneData> = {};
for (const s of [...NEWS_MAIN_SCENES, ...NEWS_RANDOM_EVENTS]) {
  ALL_NEWS_SCENES_MAP[s.id] = s;
}

const VALID_NEWS_STAGES: NewsStageId[] = [
  'gathering',
  'meeting',
  'reporting',
  'checking',
  'selecting',
  'editing',
  'broadcasting',
];

/**
 * Build a full news-production queue consisting of all 19 main scenes in order
 * (情報収集→編集会議→取材→確認→選ぶ→編集→発信) plus 2–3 non-duplicate
 * stage-appropriate random events woven into the run.
 */
export function buildNewsQueue(): string[] {
  const usedEvents = new Set<string>();

  const pickEventForStages = (
    stages: NewsStageId[]
  ): { event: SceneData; stage: NewsStageId } | null => {
    const shuffledStages = [...stages].sort(() => Math.random() - 0.5);
    for (const stage of shuffledStages) {
      const candidates = NEWS_RANDOM_EVENTS.filter(
        (ev) =>
          !usedEvents.has(ev.id) &&
          ev.allowedSeasons &&
          ev.allowedSeasons.includes(stage)
      );
      if (candidates.length > 0) {
        const chosen =
          candidates[Math.floor(Math.random() * candidates.length)];
        usedEvents.add(chosen.id);
        return { event: chosen, stage };
      }
    }
    return null;
  };

  const slot1 = pickEventForStages(['reporting', 'checking']);
  const slot2 = pickEventForStages(['selecting', 'editing']);
  const slot3 = pickEventForStages(['broadcasting']);

  const insertsByStage: Partial<Record<NewsStageId, string>> = {};
  for (const pick of [slot1, slot2, slot3]) {
    if (pick && !insertsByStage[pick.stage]) {
      insertsByStage[pick.stage] = `${pick.event.id}@${pick.stage}`;
    }
  }

  const queue: string[] = [];
  for (const stage of VALID_NEWS_STAGES) {
    const stageScenes = NEWS_MAIN_SCENES.filter((s) => s.season === stage);
    const eventEntry = insertsByStage[stage];
    // For broadcasting, place any random event before the final 「放送のあと」 scene
    const maxInsertIdx =
      stage === 'broadcasting'
        ? Math.max(1, stageScenes.length - 1)
        : stageScenes.length;
    const insertAfter =
      maxInsertIdx >= 2
        ? 1 + Math.floor(Math.random() * (maxInsertIdx - 1))
        : 1;

    stageScenes.forEach((s, idx) => {
      queue.push(s.id);
      if (eventEntry && idx + 1 === insertAfter) {
        queue.push(eventEntry);
      }
    });
  }

  return queue;
}

export function resolveNewsQueueEntry(entry: string): SceneData {
  const [rawId, stageOverride] = entry.split('@');
  const base = ALL_NEWS_SCENES_MAP[rawId];
  if (!base) {
    throw new Error(`Unknown news scene id: ${entry}`);
  }
  if (
    stageOverride &&
    (VALID_NEWS_STAGES as string[]).includes(stageOverride)
  ) {
    const st = stageOverride as NewsStageId;
    return {
      ...base,
      season: st,
      seasonLabel: NEWS_STAGE_LABELS[st],
    };
  }
  return base;
}

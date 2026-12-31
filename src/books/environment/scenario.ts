import type {
  EnvironmentStageId,
  EnvironmentStatKey,
  SceneData,
  StatMeta,
  StatsState,
} from '../../types';

export const ENVIRONMENT_GAME_TITLE = '環境を守るゲームブック';
export const ENVIRONMENT_GAME_INTRO =
  'きみは、工場と自然が両方ある町で、環境を守る仕事をしています。産業を発展させることと、空気や水、生き物を守ること。その両方を考えながら、町のこれからを体験しよう。';

export const ENVIRONMENT_STAT_INITIAL = 3;

export const ENVIRONMENT_STAT_ORDER: EnvironmentStatKey[] = [
  'airWater',
  'wildlife',
  'convenience',
  'jobs',
  'community',
];

export const ENVIRONMENT_STAT_META: Record<EnvironmentStatKey, StatMeta> = {
  airWater: {
    key: 'airWater',
    label: '空気と水',
    shortLabel: '空気と水',
    icon: '💧',
    color: '#0284c7',
    bgColor: '#e0f2fe',
  },
  wildlife: {
    key: 'wildlife',
    label: '生き物',
    shortLabel: '生き物',
    icon: '🦋',
    color: '#16a34a',
    bgColor: '#dcfce7',
  },
  convenience: {
    key: 'convenience',
    label: '暮らしの便利さ',
    shortLabel: '便利さ',
    icon: '🏙️',
    color: '#6366f1',
    bgColor: '#e0e7ff',
  },
  jobs: {
    key: 'jobs',
    label: '仕事',
    shortLabel: '仕事',
    icon: '🏭',
    color: '#d97706',
    bgColor: '#fef3c7',
  },
  community: {
    key: 'community',
    label: '地域の協力',
    shortLabel: '地域の協力',
    icon: '🤝',
    color: '#0d9488',
    bgColor: '#ccfbf1',
  },
};

export const ENVIRONMENT_STAGE_LABELS: Record<EnvironmentStageId, string> = {
  env_pollution: '公害を知る',
  env_protect: '守る取組',
  env_daily: '暮らしの中で',
  env_future: 'これから',
};

export const ENVIRONMENT_STAGE_ICONS: Record<EnvironmentStageId, string> = {
  env_pollution: '📖',
  env_protect: '🛡️',
  env_daily: '♻️',
  env_future: '🌱',
};

export const ENVIRONMENT_STAGE_SUBTITLES: Record<EnvironmentStageId, string> = {
  env_pollution: '日本の公害の歴史を知り、産業と環境のつながりを考えよう！',
  env_protect: '工場の浄化技術やルールづくりで、水・空気・生き物を守ろう！',
  env_daily: '3Rや省エネなど、毎日の暮らしの中でできる工夫を考えよう！',
  env_future: '産業の発展と豊かな自然を両立する町の未来をみんなでつくろう！',
};

export function createInitialEnvironmentStats(): StatsState {
  return {
    airWater: ENVIRONMENT_STAT_INITIAL,
    wildlife: ENVIRONMENT_STAT_INITIAL,
    convenience: ENVIRONMENT_STAT_INITIAL,
    jobs: ENVIRONMENT_STAT_INITIAL,
    community: ENVIRONMENT_STAT_INITIAL,
  };
}

export function formatEnvironmentEndingText(): string {
  return '公害の教訓を生かし、工場の技術やルール、暮らしの中の3Rや省エネ、地域の協力を組み合わせることで、産業の発展と豊かな自然を両立する未来をつくることができます。';
}

export const ENVIRONMENT_MAIN_SCENES: SceneData[] = [
  // === 公害を知る ===
  {
    id: 'env_pol_history',
    season: 'env_pollution',
    seasonLabel: '公害を知る',
    title: '公害の歴史から学ぶ',
    body: 'この町には大きな工場と豊かな川の両方があります。町の環境を守る仕事を始めるにあたり、まず昔の日本で起きた公害の歴史からどんなことを生かしますか。',
    image: 'assets/books/environment/env_pol_history.webp',
    material: {
      heading: '［資料］四大公害病：',
      text: '高度経済成長期に工場の排水やけむりなどが原因で起きた深刻な公害病（水俣病・新潟水俣病・イタイイタイ病・四日市ぜんそく）を「四大公害病」といいます。',
      diagramType: 'env_four_diseases',
    },
    choices: [
      {
        id: 1,
        label: '過去の公害の原因や教訓を調べ、人の健康と自然を最優先にするルールをつくる',
        result: '工場と住民が話し合い、環境基準を守る仕組みづくりが始まりました。',
        point: '日本の公害の経験から、国や自治体・企業には厳しい環境基準や監視の仕組みが作られました。',
        trivia: '公害の反省から、1967年に「公害対策基本法」が制定され、のちに「環境基本法」へと発展しました。',
        deltas: { airWater: 1, community: 1 },
      },
      {
        id: 2,
        label: '昔のことなので調べず、今の工場の生産をふやすことだけを考える',
        result: '排水や排気のチェックが甘くなり、川や空気への心配が出てきました。',
        point: '歴史から学ぶことで、同じあやまちをくり返さない対策を立てることができます。',
        deltas: { jobs: 1, airWater: -1, community: -1 },
      },
      {
        id: 3,
        label: '公害がこわいので、町の工場をすべて止める提案をする',
        result: '自然は静かになりましたが、働く場所や暮らしに必要な品物が不足しました。',
        point: '産業を止めるのではなく、環境を守りながら産業を続ける工夫が求められます。',
        deltas: { jobs: -1, convenience: -1 },
      },
    ],
  },
  {
    id: 'env_pol_factory',
    season: 'env_pollution',
    seasonLabel: '公害を知る',
    title: '工場と町のバランス',
    body: '町の工場が新しい製品をつくるため、設備を広げる計画を出しました。仕事が増える一方、空気や水への影響も気になります。どう対応しますか。',
    image: 'assets/books/environment/env_pol_factory.webp',
    choices: [
      {
        id: 1,
        label: '工場の排水・排気の対策を事前に確認し、住民にも説明会を開いてもらう',
        result: '最新の浄化設備を取り入れる約束ができ、町のみんなも安心しました。',
        point: '工場・自治体・住民が情報を共有して話し合うことで、信頼と環境保護を両立できます。',
        trivia: '工場と住宅地のあいだに木を植える「緩衝緑地（かんしょうりょくち）」は、音やけむりをやわらげる工夫です。',
        deltas: { jobs: 1, airWater: 1, community: 1 },
      },
      {
        id: 2,
        label: '仕事が増えることを優先し、環境への影響はあとで調べることにする',
        result: 'あとから排水のにごりが見つかり、対策に大きな手間がかかりました。',
        point: '環境への影響は、問題が起きる前に調べて対策しておく「予防」が大切です。',
        deltas: { jobs: 1, airWater: -1, wildlife: -1 },
      },
      {
        id: 3,
        label: '住民への説明を省いて、役場だけで計画を決める',
        result: '住民から不安の声が上がり、町の協力が得にくくなりました。',
        point: '町の環境を守るには、住民の声を聞き、納得して進めることが大切です。',
        deltas: { community: -1 },
      },
    ],
  },

  // === 守る取組 ===
  {
    id: 'env_pro_clean',
    season: 'env_protect',
    seasonLabel: '守る取組',
    title: 'きれいな水と空気を守る工夫',
    body: '工場から出る水やけむりをきれいにするため、新しい浄化装置（じょうかそうち）を入れるかどうか話し合っています。費用もかかりますが、どう考えますか。',
    image: 'assets/books/environment/env_pro_clean.webp',
    choices: [
      {
        id: 1,
        label: '国や町の補助も活用して浄化装置を導入し、水質や空気を毎日記録する',
        result: '工場の排水がきれいになり、川の透明度がぐんと上がりました。',
        point: '日本の工場では、有害物質を取りのぞく技術や、データを常時観測する仕組みが発達しています。',
        trivia: '工場で使った水をきれいにして何度も再利用すると、使う水の量も減らすことができます。',
        deltas: { airWater: 1, wildlife: 1 },
      },
      {
        id: 2,
        label: '費用をおさえるため、古い装置のまま使い続ける',
        result: '少しずつ川や空気の汚れがたまり、生き物が減ってきました。',
        point: '環境を守る設備への投資は、長い目で見ると町と産業の信頼を守ります。',
        deltas: { airWater: -1, wildlife: -1 },
      },
      {
        id: 3,
        label: '装置を入れる代わりに、工場の運転を半分に減らす',
        result: '空気はきれいになりましたが、町の仕事や収入が減ってしまいました。',
        point: '技術と支援を組み合わせて、仕事と環境保護を両立する道を探ります。',
        deltas: { airWater: 1, jobs: -1 },
      },
    ],
  },
  {
    id: 'env_pro_nature',
    season: 'env_protect',
    seasonLabel: '守る取組',
    title: '川や干潟の生き物を守る',
    body: '町を流れる川の河口には、渡り鳥やカニ、小魚がくらす干潟（ひがた）があります。川の護岸工事をするとき、どんな工夫を提案しますか。',
    image: 'assets/books/environment/env_pro_nature.webp',
    choices: [
      {
        id: 1,
        label: '自然の石や草を残す「多自然川づくり」を取り入れ、生き物のすみかを守る',
        result: '川の安全を保ちながら、魚や鳥が戻ってくる豊かな川になりました。',
        point: '川や海辺の自然は、生き物のすみかであると同時に、水をきれいにする力も持っています。',
        trivia: '干潟にすむアサリやゴカイなどの生き物は、水中の有機物などを取り込み、干潟の水質浄化に役立っています。',
        deltas: { wildlife: 1, airWater: 1 },
      },
      {
        id: 2,
        label: '工事を早く終わらせるため、川岸をすべてコンクリートで固める',
        result: '工事は早く終わりましたが、水草や小魚がすみにくくなりました。',
        point: '工事の速さだけでなく、生き物がくらせる環境を残す工夫が大切です。',
        deltas: { convenience: 1, wildlife: -1 },
      },
      {
        id: 3,
        label: '川岸の観察をせず、図面だけで工事を進める',
        result: '珍しい生き物のすみかをうっかり壊してしまいました。',
        point: '現場の自然や生き物を調べてから計画を立てることが大切です。',
        deltas: { wildlife: -1, community: -1 },
      },
    ],
  },

  // === 暮らしの中で ===
  {
    id: 'env_day_3r',
    season: 'env_daily',
    seasonLabel: '暮らしの中で',
    title: 'ごみを減らす3Rの工夫',
    body: '町の家庭やお店から出るごみの量が増え、ごみ処理場の負担が大きくなっています。暮らしの便利さも考えながら、どんな取組を進めますか。',
    image: 'assets/books/environment/env_day_3r.webp',
    choices: [
      {
        id: 1,
        label: 'マイバッグや分別回収、リサイクルなど「3R」を町全体で楽しく広める',
        result: 'ごみの量が減り、資源として生まれ変わるペットボトルや紙が増えました。',
        point: 'ごみを減らす「リデュース」、くり返し使う「リユース」、資源として活かす「リサイクル」の3Rが大切です。',
        trivia: '3Rの中でも、まずごみそのものを出さない「リデュース（発生抑制）」がいちばん効果的とされています。',
        deltas: { community: 1, airWater: 1 },
      },
      {
        id: 2,
        label: '分別をなくして、すべて燃やすごみとして回収する',
        result: '出す手間は減りましたが、燃やす量が増えて空気や処理場に負担がかかりました。',
        point: '少しの手間で分別することが、資源を守り環境への負担を減らします。',
        deltas: { convenience: 1, airWater: -1, wildlife: -1 },
      },
      {
        id: 3,
        label: 'ごみの回収回数を急に減らして、各家庭にまかせる',
        result: '暮らしが不便になり、町の中に不法投棄が増えてしまいました。',
        point: '暮らしやすさを保ちながら、みんなで続けられる仕組みをつくることが大切です。',
        deltas: { convenience: -1, community: -1 },
      },
    ],
  },
  {
    id: 'env_day_energy',
    season: 'env_daily',
    seasonLabel: '暮らしの中で',
    title: '省エネと再生可能エネルギー',
    body: '電気や燃料をたくさん使うと、地球温暖化につながる二酸化炭素が増えます。町のエネルギーの使い方について、どんな工夫を進めますか。',
    image: 'assets/books/environment/env_day_energy.webp',
    choices: [
      {
        id: 1,
        label: 'LED照明などの省エネと、太陽光・風力などの再生可能エネルギーを組み合わせる',
        result: '暮らしの便利さを保ちながら、発電時の二酸化炭素排出を抑えやすくなりました。',
        point: '省エネと再生可能エネルギーを組み合わせることで、地球温暖化を防ぎながら快適な暮らしを守れます。',
        trivia: '太陽光・風力・水力・地熱・バイオマスなど、自然の力を活かしてくり返し使えるエネルギーを「再生可能エネルギー」と呼びます。',
        deltas: { airWater: 1, convenience: 1, jobs: 1 },
      },
      {
        id: 2,
        label: '今までどおり電気をたっぷり使い、対策は考えない',
        result: 'エネルギーのむだが増え、地球の環境への負担が大きくなりました。',
        point: '一人ひとりの小さな省エネの積み重ねが、大きな変化につながります。',
        deltas: { airWater: -1, wildlife: -1 },
      },
      {
        id: 3,
        label: '町の街灯や冷暖房をすべて止めて節電する',
        result: '夜道が暗く夏や冬も過ごしにくくなり、暮らしの便利さと安全が落ちました。',
        point: '無理な我慢ではなく、効率のよい機器や自然エネルギーを活かす工夫が大切です。',
        deltas: { convenience: -1, community: -1 },
      },
    ],
  },

  // === これから ===
  {
    id: 'env_fut_town',
    season: 'env_future',
    seasonLabel: 'これから',
    title: '産業と自然が共存する町づくり',
    body: '町に新しいエコ関連の工場や研究施設を誘致する話が出ています。産業の発展と自然保護の両方をかなえるため、どんな計画にしますか。',
    image: 'assets/books/environment/env_fut_town.webp',
    choices: [
      {
        id: 1,
        label: '環境技術にすぐれた企業を迎え、緑の公園や川辺の道も一緒に整備する',
        result: '新しい仕事が生まれ、子どもたちも自然で遊べる元気なエコタウンになりました。',
        point: '環境を守る技術そのものが、新しい産業や仕事を生み出す力にもなります。',
        trivia: '日本のすぐれた公害防止技術や省エネ技術は、世界中の国々の環境づくりにも役立てられています。',
        deltas: { jobs: 1, wildlife: 1, convenience: 1 },
      },
      {
        id: 2,
        label: '環境のルールをゆるくして、どんな工場でもすぐ建てられるようにする',
        result: '工場は増えましたが、空気や川の環境が悪化して住民が困ってしまいました。',
        point: '長い目で町を発展させるには、しっかりした環境ルールを守ることが欠かせません。',
        deltas: { jobs: 1, airWater: -1, community: -1 },
      },
      {
        id: 3,
        label: '新しい産業はすべて断り、今ある仕組みだけを守る',
        result: '働く場が減って若い人が町を離れ、町の活気が弱まってしまいました。',
        point: '自然を守りながら、時代に合った新しい仕事や技術を育てるバランスが大切です。',
        deltas: { jobs: -1, convenience: -1 },
      },
    ],
  },
  {
    id: 'env_fut_world',
    season: 'env_future',
    seasonLabel: 'これから',
    title: 'みんなでつくる持続可能な未来',
    body: '環境を守る仕事は、役場や工場だけでは続けられません。これからも美しい空気・水・生き物と豊かな暮らしを守るため、どう取り組みますか。',
    image: 'assets/books/environment/env_fut_world.webp',
    choices: [
      {
        id: 1,
        label: '住民・学校・工場・自治体が一緒に川の清掃や環境学習を続ける仕組みをつくる',
        result: '世代をこえて町を大切にする輪が広がり、持続可能な未来へつながりました。',
        point: '環境を守ることは、行政・企業・住民一人ひとりがそれぞれの立場で協力してこそ続きます。',
        trivia: '世界中のみんなで環境や暮らしを守る目標として、国連の「SDGs（持続可能な開発目標）」が掲げられています。',
        deltas: { community: 1, airWater: 1, wildlife: 1 },
      },
      {
        id: 2,
        label: '環境のことは専門の担当者だけにまかせ、住民には知らせない',
        result: 'みんなの関心がうすれ、暮らしの中の取組が広がりませんでした。',
        point: 'みんなが関心を持ち、できることから参加することが環境保護の力になります。',
        deltas: { community: -1 },
      },
      {
        id: 3,
        label: 'イベントだけ派手に開き、ふだんの対策はおろそかにする',
        result: '一時的には盛り上がりましたが、川や空気の状態は良くなりませんでした。',
        point: '毎日の地道な点検や暮らしの工夫を続けることが何より大切です。',
        deltas: { airWater: -1, wildlife: -1 },
      },
    ],
  },
];

export const ENVIRONMENT_RANDOM_EVENTS: SceneData[] = [
  {
    id: 'env_event_river',
    season: 'env_protect',
    seasonLabel: '守る取組',
    allowedSeasons: ['env_pollution', 'env_protect'],
    isRandomEvent: true,
    title: '川の水がにごっている',
    body: '朝のパトロールで、川の一部が白くにごっているのを見つけました。原因はまだ分かりません。どう行動しますか。',
    image: 'assets/books/environment/env_event_river.webp',
    choices: [
      {
        id: 1,
        label: '関係機関に連絡し、専門家と協力して水質や上流の排水状況を調べ、原因に応じて対応する',
        result: '早めに原因を見つけて対処でき、川の魚たちを守れました。',
        point: '異常に気づいたらすぐ科学的に調べ、協力して原因を突き止めることが大切です。',
        deltas: { airWater: 1, wildlife: 1 },
      },
      {
        id: 2,
        label: 'そのうち流れてきれいになるだろうと様子を見る',
        result: 'にごりが下流まで広がり、川の生き物に大きな影響が出ました。',
        point: '水の異常を放置すると、広い範囲の自然や暮らしに影響が広がります。',
        deltas: { airWater: -1, wildlife: -1 },
      },
      {
        id: 3,
        label: '原因を調べずに、近くの工場のせいと決めつけて発表する',
        result: '実は別の場所からの排水だったことが分かり、地域の信頼をそこねました。',
        point: '事実とデータをもとに冷静に確認してから対応することが大切です。',
        deltas: { community: -1, jobs: -1 },
      },
    ],
  },
  {
    id: 'env_event_smog',
    season: 'env_protect',
    seasonLabel: '守る取組',
    allowedSeasons: ['env_pollution', 'env_protect'],
    isRandomEvent: true,
    title: '工場のけむりが気になった',
    body: '住民から「最近、工場のえんとつのけむりが少し濃い気がする」と連絡がありました。どう対応しますか。',
    image: 'assets/books/environment/env_event_smog.webp',
    choices: [
      {
        id: 1,
        label: '工場と一緒に大気の測定データを確かめ、フィルターの点検を行って結果を知らせる',
        result: 'フィルターの早めの交換ができ、住民にも安心してもらえました。',
        point: '住民の気づきを大切にし、データを確認してすぐ対策を共有することが信頼につながります。',
        deltas: { airWater: 1, community: 1 },
      },
      {
        id: 2,
        label: '基準以内だろうと思いこんで、点検せずにそのままにする',
        result: 'フィルターの故障に気づくのが遅れ、空気が汚れてしまいました。',
        point: '小さな変化を見逃さず、こまめに点検することが公害を防ぎます。',
        deltas: { airWater: -1, community: -1 },
      },
      {
        id: 3,
        label: '点検のため説明もなく工場のラインを長期間止める',
        result: '安全は確かめられましたが、工場の仕事に大きな遅れが出ました。',
        point: '工場と連携して、計画的に点検と運転を両立する工夫が大切です。',
        deltas: { jobs: -1 },
      },
    ],
  },
  {
    id: 'env_event_garbage',
    season: 'env_daily',
    seasonLabel: '暮らしの中で',
    allowedSeasons: ['env_daily', 'env_future'],
    isRandomEvent: true,
    title: '地域のごみが増えている',
    body: 'お祭りの季節や引っ越しシーズンが重なり、町のごみ集積所に分別されていないごみがあふれています。どうしますか。',
    image: 'assets/books/environment/env_event_garbage.webp',
    choices: [
      {
        id: 1,
        label: '分かりやすい分別イラスト表示を作り、町内会と協力して案内する',
        result: 'だれでも迷わず分別できるようになり、集積所がすっきりきれいになりました。',
        point: '分かりやすい工夫と地域の協力で、ごみの分別とリサイクルが進みます。',
        deltas: { community: 1, convenience: 1 },
      },
      {
        id: 2,
        label: '分別されていないごみは回収せず、そのまま放置する',
        result: 'ごみが散らかって川へ流れ出す心配が出てきました。',
        point: '問題を放置せず、出しやすい仕組みづくりを一緒に考えることが大切です。',
        deltas: { airWater: -1, community: -1 },
      },
      {
        id: 3,
        label: 'お祭りや地域行事をすべて禁止する',
        result: 'ごみは減りましたが、町の楽しみや地域のつながりが減ってしまいました。',
        point: 'リユース食器を使うなど、楽しさと環境保護を両立する工夫があります。',
        deltas: { community: -1, convenience: -1 },
      },
    ],
  },
  {
    id: 'env_event_heat',
    season: 'env_future',
    seasonLabel: 'これから',
    allowedSeasons: ['env_daily', 'env_future'],
    isRandomEvent: true,
    title: '夏の暑さがきびしくなってきた',
    body: '近年の地球温暖化やヒートアイランド現象で、町の夏の暑さがとてもきびしくなっています。どんな対策を進めますか。',
    image: 'assets/books/environment/env_event_heat.webp',
    choices: [
      {
        id: 1,
        label: '学校や駅に緑のカーテンや街路樹を増やし、うち水やクールスポットも整える',
        result: '木かげが増えて体感温度が下がり、町のみんなが過ごしやすくなりました。',
        point: '植物の力を活かした緑化は、暑さをやわらげ、生き物も増やす一石二鳥の工夫です。',
        deltas: { wildlife: 1, convenience: 1, community: 1 },
      },
      {
        id: 2,
        label: '暑さ対策は考えず、冷房をさらに強くするだけにたよる',
        result: '室外機の熱と電気の使用量が増え、町の暑さがよけいに厳しくなりました。',
        point: '冷房を上手に使いながら、緑化や省エネなど根本の工夫も組み合わせます。',
        deltas: { airWater: -1 },
      },
      {
        id: 3,
        label: '公園の木を切って駐車場を広げる',
        result: '日かげが減って地面が熱くなり、鳥や虫のすみかも減ってしまいました。',
        point: '町の緑は、暑さをやわらげ暮らしを守る大切な財産です。',
        deltas: { wildlife: -1, airWater: -1 },
      },
    ],
  },
];

export const ALL_ENVIRONMENT_SCENES_MAP: Record<string, SceneData> = {};
for (const s of [...ENVIRONMENT_MAIN_SCENES, ...ENVIRONMENT_RANDOM_EVENTS]) {
  ALL_ENVIRONMENT_SCENES_MAP[s.id] = s;
}

const VALID_ENVIRONMENT_STAGES: EnvironmentStageId[] = [
  'env_pollution',
  'env_protect',
  'env_daily',
  'env_future',
];

/**
 * Build a full environment queue consisting of all 8 main scenes in order
 * (公害を知る→守る取組→暮らしの中で→これから) plus 3 non-duplicate
 * stage-appropriate random events woven into the run.
 */
export function buildEnvironmentQueue(): string[] {
  const usedEvents = new Set<string>();

  const pickEventForStages = (
    stages: EnvironmentStageId[]
  ): { event: SceneData; stage: EnvironmentStageId } | null => {
    const shuffledStages = [...stages].sort(() => Math.random() - 0.5);
    for (const stage of shuffledStages) {
      const candidates = ENVIRONMENT_RANDOM_EVENTS.filter(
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

  const slot1 = pickEventForStages(['env_protect']);
  const slot2 = pickEventForStages(['env_daily']);
  const slot3 = pickEventForStages(['env_future']);

  const insertsByStage: Partial<Record<EnvironmentStageId, string>> = {};
  for (const pick of [slot1, slot2, slot3]) {
    if (pick && !insertsByStage[pick.stage]) {
      insertsByStage[pick.stage] = `${pick.event.id}@${pick.stage}`;
    }
  }

  const queue: string[] = [];
  for (const stage of VALID_ENVIRONMENT_STAGES) {
    const stageScenes = ENVIRONMENT_MAIN_SCENES.filter((s) => s.season === stage);
    const eventEntry = insertsByStage[stage];
    const insertAfter = 1;

    stageScenes.forEach((s, idx) => {
      queue.push(s.id);
      if (eventEntry && idx + 1 === insertAfter) {
        queue.push(eventEntry);
      }
    });
  }

  return queue;
}

export function resolveEnvironmentQueueEntry(entry: string): SceneData {
  const [rawId, stageOverride] = entry.split('@');
  const base = ALL_ENVIRONMENT_SCENES_MAP[rawId];
  if (!base) {
    throw new Error(`Unknown environment scene id: ${rawId}`);
  }
  if (
    stageOverride &&
    (VALID_ENVIRONMENT_STAGES as string[]).includes(stageOverride)
  ) {
    const st = stageOverride as EnvironmentStageId;
    return {
      ...base,
      season: st,
      seasonLabel: ENVIRONMENT_STAGE_LABELS[st],
    };
  }
  return base;
}

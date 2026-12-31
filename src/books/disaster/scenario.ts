import type {
  DisasterStageId,
  DisasterStatKey,
  SceneData,
  StatMeta,
  StatsState,
} from '../../types';

export const DISASTER_GAME_TITLE = '防災ゲームブック';
export const DISASTER_GAME_INTRO =
  '災害を知り、備え、災害が起きたときの行動を考えよう。';

export const DISASTER_STAT_INITIAL = 3;

export const DISASTER_STAT_ORDER: DisasterStatKey[] = [
  'preparedness',
  'info',
  'action',
  'mutualHelp',
  'safety',
];

export const DISASTER_STAT_META: Record<DisasterStatKey, StatMeta> = {
  preparedness: {
    key: 'preparedness',
    label: '備え',
    shortLabel: '備え',
    icon: '🎒',
    color: '#7c3aed',
    bgColor: '#ede9fe',
  },
  info: {
    key: 'info',
    label: '情報',
    shortLabel: '情報',
    icon: '📻',
    color: '#0284c7',
    bgColor: '#e0f2fe',
  },
  action: {
    key: 'action',
    label: '行動',
    shortLabel: '行動',
    icon: '🏃',
    color: '#ea580c',
    bgColor: '#ffedd5',
  },
  mutualHelp: {
    key: 'mutualHelp',
    label: '助け合い',
    shortLabel: '助け合い',
    icon: '🤝',
    color: '#db2777',
    bgColor: '#fce7f3',
  },
  safety: {
    key: 'safety',
    label: '安全',
    shortLabel: '安全',
    icon: '🛡️',
    color: '#16a34a',
    bgColor: '#dcfce7',
  },
};

export const DISASTER_STAGE_LABELS: Record<DisasterStageId, string> = {
  dis_know: '知る',
  dis_prepare: '備える',
  dis_act: '行動する',
  dis_help: '助け合う',
};

export const DISASTER_STAGE_ICONS: Record<DisasterStageId, string> = {
  dis_know: '🗺️',
  dis_prepare: '🎒',
  dis_act: '🚨',
  dis_help: '🤝',
};

export const DISASTER_STAGE_SUBTITLES: Record<DisasterStageId, string> = {
  dis_know: '自然のようすと災害が起こるしくみ・土地の特徴を知ろう！',
  dis_prepare: 'ハザードマップや避難場所を確認して、普段から備えよう！',
  dis_act: '選んだ災害が起きた！情報を確かめて安全に行動しよう！',
  dis_help: '避難したあと、みんなで協力して助け合おう！',
};

export function createInitialDisasterStats(): StatsState {
  return {
    preparedness: DISASTER_STAT_INITIAL,
    info: DISASTER_STAT_INITIAL,
    action: DISASTER_STAT_INITIAL,
    mutualHelp: DISASTER_STAT_INITIAL,
    safety: DISASTER_STAT_INITIAL,
  };
}

export function formatDisasterEndingText(): string {
  return '災害の種類によって、必要な行動は変わります。でも、地域の危険を知り、普段から備え、情報を確かめ、安全に行動し、みんなで助け合うことは共通しています。';
}

export const DISASTER_SCENES: SceneData[] = [
  // === 知る ===
  {
    id: 'dis_know_why',
    season: 'dis_know',
    seasonLabel: '知る',
    title: '災害はどうして起こる？',
    body: '日本では、地震や津波、大雨による洪水、火山の噴火、大雪など、さまざまな自然災害が起こります。まず、災害についてどんなことを知っておきたいですか。',
    image: 'assets/books/disaster/dis_know_why.webp',
    choices: [
      {
        id: 1,
        label: '自然のようすと、災害が起こるしくみを知る',
        result: '自然の条件と災害の関係に目を向けました。',
        point:
          '災害は、地震や火山活動、雨、雪などの自然の働きと関係しています。',
        trivia:
          '日本は、地震のもとになるプレート（岩盤）が4つ集まる場所にあり、地震が多い国です。',
        deltas: { info: 1, preparedness: 1 },
      },
      {
        id: 2,
        label: '災害は起きてから考えればよい',
        result: '起こる前に考えることの大切さを見落としました。',
        point:
          '災害はいつ起こるかわからないので、普段から知っておくことが大切です。',
        deltas: { preparedness: -1 },
      },
      {
        id: 3,
        label: 'どの災害も同じだと考える',
        result: '災害による違いを見落としました。',
        point: '災害の種類によって、危険な場所や必要な行動は変わります。',
        deltas: { info: -1 },
      },
    ],
  },
  {
    id: 'dis_know_land',
    season: 'dis_know',
    seasonLabel: '知る',
    title: '土地と災害',
    body: '同じ町の中でも、川の近く、低い土地、山の近くなど、場所によって危険が違うことがあります。何を見て考えますか。',
    image: 'assets/books/disaster/dis_know_land.webp',
    choices: [
      {
        id: 1,
        label: '土地の高さや川・山との位置などを見る',
        result: '地域の自然のようすから、災害の危険を考えました。',
        point: '地域の土地の特徴を知ることは、防災を考える手がかりになります。',
        trivia:
          'ハザードマップでは、洪水や土砂災害などの危険が、場所ごとに色分けして示されています。',
        deltas: { info: 1, preparedness: 1 },
      },
      {
        id: 2,
        label: '建物が多い場所なら安全だと考える',
        result: '建物の数だけでは危険を判断できませんでした。',
        point: '土地の特徴や災害の種類などを見て考えます。',
        deltas: { preparedness: -1 },
      },
      {
        id: 3,
        label: '町のどこでも危険は同じだと考える',
        result: '場所による違いを見落としました。',
        point: '同じ地域でも、場所によって災害の危険が違うことがあります。',
        deltas: { info: -1, preparedness: -1 },
      },
    ],
  },

  // === 備える ===
  {
    id: 'dis_prepare_before',
    season: 'dis_prepare',
    seasonLabel: '備える',
    title: '災害が起こる前に',
    body: '地域で防災について考えることになりました。災害が起きてから慌てないために、何をしておきますか。',
    image: 'assets/books/disaster/dis_prepare_before.webp',
    choices: [
      {
        id: 1,
        label: '地域の危険、避難場所、安全な道などを確認する',
        result: '地域の危険と避難について、前もって確認しました。',
        point:
          'ハザードマップなどを使い、普段から地域の危険や避難場所を知っておくことができます。',
        trivia:
          '「避難場所」はまず逃げる場所、「避難所」は避難生活を送る場所で、役割がちがいます。',
        deltas: { preparedness: 1, info: 1 },
      },
      {
        id: 2,
        label: '災害が起きたら、そのときに探す',
        result: 'いざというときに迷う可能性があります。',
        point: '避難場所や安全な道は、災害が起こる前に確認しておくことが大切です。',
        deltas: { preparedness: -1, action: -1 },
      },
      {
        id: 3,
        label: '施設があるから、自分では何も準備しない',
        result: '施設だけでは対応できないことがあります。',
        point: '地域の施設と一人一人の備えを組み合わせて考えます。',
        deltas: { preparedness: -1 },
      },
    ],
  },
  {
    id: 'dis_prepare_town',
    season: 'dis_prepare',
    seasonLabel: '備える',
    title: 'まちを守る仕組み',
    body: '私たちのまちは、国や自治体の仕組みにも守られています。川の堤防やダム、土砂災害を防ぐ砂防えん堤、危険な場所を知らせるハザードマップなどです。どんなことを知っておきますか。',
    image: 'assets/books/disaster/dis_prepare_town.webp',
    material: {
      heading: '［資料］警戒レベルの意味：',
      text: '3＝高齢の人などは、避難を始める／4＝危険な場所にいる人は、全員避難／5＝命の危険が迫っている。直ちに安全な場所へ（警戒レベル1・2は気象庁などが発表し、レベル3・4・5は市町村が発令します。レベル4までに危険な場所から避難することが大切です。レベル5は、すでに安全な避難が難しくなっている場合もあります。）',
      diagramType: 'dis_alert_levels',
    },
    choices: [
      {
        id: 1,
        label: 'ハザードマップで、自分のまちの危険な場所と避難場所を確認する',
        result:
          'まちの仕組みと自分の備えがつながりました。いざというときの判断に役立ちます。',
        point:
          'ハザードマップは自治体が作り、危険な場所や避難場所を知らせています。',
        trivia:
          'ダムには、大雨のときに水を一時的にためて、下流に流れる水の量を調整し、洪水の被害を小さくする働きがあります。ただし、ダムにもためられる水の量には限りがあります。',
        deltas: { preparedness: 1, info: 1 },
      },
      {
        id: 2,
        label: '施設があるから、自分は何もしなくてよいと考える',
        result: '施設だけでは守りきれない場合もあります。自分の備えも必要です。',
        point: '国や自治体の備えと、一人ひとりの備えの両方が大切です。',
        deltas: { preparedness: -1, info: 0 },
      },
      {
        id: 3,
        label: '気象庁の警報や注意報の意味を調べる',
        result: '警報の意味が分かると、災害のときに早く行動できます。',
        point: '気象庁は、天気の観測をもとに、警報や注意報を発表しています。',
        deltas: { info: 1, preparedness: 0 },
      },
    ],
  },
  {
    id: 'dis_prepare_which',
    season: 'dis_prepare',
    seasonLabel: '備える',
    title: 'どの災害に備える？',
    body: 'ここからは、実際の災害を一つ選んで考えてみます。災害によって、必要な情報や行動は変わります。どれを体験しますか。',
    image: 'assets/books/disaster/dis_prepare_which.webp',
    choices: [
      {
        id: 1,
        label: '大雨・洪水',
        result: '大雨・洪水について考えます。',
        point: '雨の量や川、土地のようすを見ながら行動を考えます。',
        deltas: { preparedness: 1 },
        replaceAfterQueue: [
          'dis_act_rain_1',
          'dis_act_rain_2',
          'dis_help_together',
        ],
      },
      {
        id: 2,
        label: '地震・津波',
        result: '地震・津波について考えます。',
        point: '揺れや津波など、その災害に応じた情報と行動を考えます。',
        deltas: { preparedness: 1 },
        replaceAfterQueue: [
          'dis_act_quake_1',
          'dis_act_quake_2',
          'dis_help_together',
        ],
      },
      {
        id: 3,
        label: '火山',
        result: '火山について考えます。',
        point: '火山の活動や避難情報など、その地域に合わせて考えます。',
        deltas: { preparedness: 1 },
        replaceAfterQueue: [
          'dis_act_volcano_1',
          'dis_act_volcano_2',
          'dis_help_together',
        ],
      },
      {
        id: 4,
        label: '大雪',
        result: '大雪について考えます。',
        point: '雪による危険や交通への影響などを考えます。',
        deltas: { preparedness: 1 },
        replaceAfterQueue: [
          'dis_act_snow_1',
          'dis_act_snow_2',
          'dis_help_together',
        ],
      },
    ],
  },

  // === 行動する（大雨・洪水） ===
  {
    id: 'dis_act_rain_1',
    season: 'dis_act',
    seasonLabel: '行動する',
    title: '大雨・洪水：雨が強くなった',
    body: '雨が強くなり、川の水位も上がってきました。避難を考えるため、まず何をしますか。',
    image: 'assets/books/disaster/dis_act_rain_1.webp',
    material: {
      heading: '［資料］雨と川の様子：',
      diagramType: 'dis_rain_river',
    },
    choices: [
      {
        id: 1,
        label: '雨・川・避難情報などを確認し、状況を見ながら判断する',
        result: '複数の情報を確認して、次の行動を考えました。',
        point:
          '雨や川の情報、自治体からの避難情報などを確認し、状況に合わせて判断します。',
        trivia:
          '避難の情報は「警戒レベル」で伝えられます。レベル4では、対象地域の危険な場所にいる人は、全員避難が目安です。',
        deltas: { info: 1, action: 1 },
      },
      {
        id: 2,
        label: '雨がやむまで何も確認せず待つ',
        result: '状況の変化を見逃す可能性があります。',
        point: '災害時は新しい情報を確認しながら行動を考えます。',
        deltas: { info: -1, action: -1 },
      },
      {
        id: 3,
        label: '近所の人が動くまで待つ',
        result: '自分で情報を確認するのが遅れました。',
        point: '周りの様子だけでなく、自分でも情報を確認します。',
        deltas: { info: -1, action: -1 },
      },
    ],
  },
  {
    id: 'dis_act_rain_2',
    season: 'dis_act',
    seasonLabel: '行動する',
    title: '大雨・洪水：避難する',
    body: '雨が強くなり、避難することになりました。安全に避難するために、何を考えますか。',
    image: 'assets/books/disaster/dis_act_rain_2.webp',
    choices: [
      {
        id: 1,
        label: '危険な場所を避け、安全な場所へ向かう',
        result: '安全を優先して避難しました。',
        point:
          '大雨や洪水では、川や低い土地などの危険を避けて、安全な場所へ向かいます。',
        deltas: { safety: 1, action: 1 },
      },
      {
        id: 2,
        label: '川の近くを通って、できるだけ早く向かう',
        result: '危険な場所を通ることになりました。',
        point: '早く着くことだけでなく、危険な場所を避けることが大切です。',
        deltas: { safety: -2, action: -1 },
      },
      {
        id: 3,
        label: '周りの人が行くまで待つ',
        result: '避難が遅れる可能性があります。',
        point: '自分でも情報を確認し、安全な行動を考えることが大切です。',
        deltas: { action: -1, safety: -1 },
      },
    ],
  },

  // === 行動する（地震・津波） ===
  {
    id: 'dis_act_quake_1',
    season: 'dis_act',
    seasonLabel: '行動する',
    title: '地震・津波：強い揺れ',
    body: '強い地震が起きました。海に近い地域では、津波への注意も必要です。まず、どうしますか。',
    image: 'assets/books/disaster/dis_act_quake_1.webp',
    choices: [
      {
        id: 1,
        label: '身の安全を確保し、津波などの情報を確認する',
        result: 'まず安全を確保し、その後の情報を確認しました。',
        point:
          '地震の後は、その地域に津波の危険があるかなど、最新の情報を確認します。',
        trivia:
          '津波は、川をさかのぼってくることもあります。海から離れていても注意が必要です。',
        deltas: { safety: 1, info: 1 },
      },
      {
        id: 2,
        label: '揺れている間に外へ急いで出る',
        result: '周りの落下物などを確認できませんでした。',
        point: '強い揺れのときは、まず身の安全を確保します。',
        deltas: { safety: -1, action: -1 },
      },
      {
        id: 3,
        label: '揺れがおさまったので、津波の情報は見ない',
        result: '必要な情報を確認できませんでした。',
        point: '地震の後は、津波など二次的な危険についても情報を確認します。',
        deltas: { info: -1, action: -1 },
      },
    ],
  },
  {
    id: 'dis_act_quake_2',
    season: 'dis_act',
    seasonLabel: '行動する',
    title: '地震・津波：避難する',
    body: '強い揺れがおさまり、津波の情報が出ています。あなたはどうしますか。',
    image: 'assets/books/disaster/dis_act_quake_2.webp',
    choices: [
      {
        id: 1,
        label: '情報を確認し、安全な高い場所へ向かう',
        result: '情報を確認し、安全な場所へ向かいました。',
        point:
          '津波の危険があるときは、情報を確認し、できるだけ安全な場所へ避難します。',
        deltas: { info: 1, action: 1, safety: 1 },
      },
      {
        id: 2,
        label: '荷物を取りに家へ戻る',
        result: '危険な場所へ戻ってしまいました。',
        point: '津波から身を守るため、荷物よりも命を守る行動を優先します。',
        deltas: { action: -2, safety: -2 },
      },
      {
        id: 3,
        label: '海の様子を見に行く',
        result: '危険な場所へ近づいてしまいました。',
        point: '津波の様子を見に行かず、安全な場所から情報を確認します。',
        deltas: { action: -2, safety: -2 },
      },
    ],
  },

  // === 行動する（火山） ===
  {
    id: 'dis_act_volcano_1',
    season: 'dis_act',
    seasonLabel: '行動する',
    title: '火山：情報を確認する',
    body: '火山の活動が活発になり、避難についての情報が出ました。どうしますか。',
    image: 'assets/books/disaster/dis_act_volcano_1.webp',
    choices: [
      {
        id: 1,
        label: '火山の状況と避難情報を確認し、地域で決められた行動を考える',
        result: '火山の状況と避難情報を確認しました。',
        point:
          '火山災害では、火山活動の状況や避難に関する情報を確認して行動します。',
        trivia:
          '火山の災害には、噴石や火山灰、火砕流など、いくつかの種類があります。',
        deltas: { info: 1, action: 1 },
      },
      {
        id: 2,
        label: 'いつもの道なら安全だと考えて動く',
        result: '火山の状況によって危険が変わることを見落としました。',
        point: '災害時は最新の情報をもとに安全を考えます。',
        deltas: { action: -1, safety: -1 },
      },
      {
        id: 3,
        label: '情報は見ずに様子を見る',
        result: '避難の判断が遅れる可能性があります。',
        point: '状況が変化する災害では、情報を確認して行動することが大切です。',
        deltas: { info: -1, action: -1 },
      },
    ],
  },
  {
    id: 'dis_act_volcano_2',
    season: 'dis_act',
    seasonLabel: '行動する',
    title: '火山：避難する',
    body: '避難の呼びかけが出ました。あなたはどう行動しますか。',
    image: 'assets/books/disaster/dis_act_volcano_2.webp',
    choices: [
      {
        id: 1,
        label: '避難情報を確認し、決められた安全な場所へ向かう',
        result: '情報を確認して、安全な場所へ向かいました。',
        point:
          '火山災害では、火山の状況や避難情報を確認して行動します。',
        deltas: { info: 1, action: 1, safety: 1 },
      },
      {
        id: 2,
        label: '噴火の様子を近くで見てから決める',
        result: '危険な場所に近づいてしまいました。',
        point: '災害の様子を見に行くのではなく、情報を確認して安全を優先します。',
        deltas: { action: -2, safety: -2 },
      },
      {
        id: 3,
        label: 'いつもの道をそのまま進む',
        result: '状況に合った避難を考えられませんでした。',
        point: '災害時は、最新の情報をもとに安全な行動を選びます。',
        deltas: { action: -1, safety: -1 },
      },
    ],
  },

  // === 行動する（大雪） ===
  {
    id: 'dis_act_snow_1',
    season: 'dis_act',
    seasonLabel: '行動する',
    title: '大雪：安全を確かめる',
    body: '大雪が続き、道路や交通にも影響が出ています。どうしますか。',
    image: 'assets/books/disaster/dis_act_snow_1.webp',
    choices: [
      {
        id: 1,
        label: '雪の状況や交通情報を確認し、安全を優先して行動する',
        result: '雪と交通の状況を確認し、安全を優先しました。',
        point:
          '大雪では、道路や交通の状況を確認し、無理な外出を避けるなど安全を考えます。',
        trivia: '大雪では、屋根の雪下ろしの事故や、車の立ち往生などが起こります。',
        deltas: { info: 1, action: 1, safety: 1 },
      },
      {
        id: 2,
        label: 'いつも通り出かける',
        result: '道路や交通の状況を十分に考えませんでした。',
        point: '大雪のときは、普段と状況が変わっていることを考えます。',
        deltas: { action: -1, safety: -1 },
      },
      {
        id: 3,
        label: '雪が降っているだけなので気にしない',
        result: '交通などへの影響を見落としました。',
        point: '雪の量や道路の状況によって、くらしへの影響は変わります。',
        deltas: { info: -1, safety: -1 },
      },
    ],
  },
  {
    id: 'dis_act_snow_2',
    season: 'dis_act',
    seasonLabel: '行動する',
    title: '大雪：安全を守る',
    body: '大雪が続き、道路や交通への影響が大きくなっています。どうしますか。',
    image: 'assets/books/disaster/dis_act_snow_2.webp',
    choices: [
      {
        id: 1,
        label: '最新の情報を確認し、無理な外出を避ける',
        result: '雪と交通の状況を確認し、安全を優先しました。',
        point:
          '大雪では、道路や交通の情報を確認し、無理をしないことも大切です。',
        deltas: { info: 1, action: 1, safety: 1 },
      },
      {
        id: 2,
        label: '予定どおり、いつもと同じように出かける',
        result: '道路や交通の状況を十分に考えませんでした。',
        point: '大雪のときは、普段と状況が変わっていることを考えます。',
        deltas: { action: -2, safety: -2 },
      },
      {
        id: 3,
        label: '地域の情報を確認せずに判断する',
        result: '地域の状況を見落としました。',
        point: '大雪のときは、地域の道路や交通などの情報を確認します。',
        deltas: { info: -2, safety: -1 },
      },
    ],
  },

  // === 助け合う ===
  {
    id: 'dis_help_together',
    season: 'dis_help',
    seasonLabel: '助け合う',
    title: 'みんなで助け合う',
    body: '災害が起こり、地域の避難場所に人が集まりました。高齢の人や小さな子どもなど、支えが必要な人もいます。地域ではどうしますか。',
    image: 'assets/books/disaster/dis_help_together.webp',
    choices: [
      {
        id: 1,
        label: 'できることを分担し、困っている人を支える',
        result: '地域の人が役割を分担して、避難生活を支えました。',
        point:
          '災害時には、地域の人々だけでなく、自治体や関係機関なども協力して人々を支えます。',
        trivia:
          '大きな地震のとき、生き埋めになった人の多くは、家族や近所の人に助けられたことが分かっています。',
        deltas: { mutualHelp: 1, safety: 1 },
      },
      {
        id: 2,
        label: 'それぞれ自分のことだけを考える',
        result: '困っている人への支援が遅れました。',
        point: '地域で支え合うことも、災害への備えの一つです。',
        deltas: { mutualHelp: -1, safety: -1 },
      },
      {
        id: 3,
        label: '一人の人に全部まかせる',
        result: '負担が一人に集中しました。',
        point: '役割を分担し、いろいろな人が協力することが大切です。',
        deltas: { mutualHelp: -1 },
      },
    ],
  },
];

export const ALL_DISASTER_SCENES_MAP: Record<string, SceneData> = {};
for (const s of DISASTER_SCENES) {
  ALL_DISASTER_SCENES_MAP[s.id] = s;
}

/**
 * Initial disaster queue (8 scenes total). When the player selects a disaster
 * in `dis_prepare_which`, its choice's `replaceAfterQueue` swaps the 2 action
 * scenes before `dis_help_together`.
 */
export function buildDisasterQueue(): string[] {
  return [
    'dis_know_why',
    'dis_know_land',
    'dis_prepare_before',
    'dis_prepare_town',
    'dis_prepare_which',
    'dis_act_rain_1',
    'dis_act_rain_2',
    'dis_help_together',
  ];
}

export function resolveDisasterQueueEntry(entry: string): SceneData {
  const base = ALL_DISASTER_SCENES_MAP[entry];
  if (!base) {
    throw new Error(`Unknown disaster scene id: ${entry}`);
  }
  return base;
}

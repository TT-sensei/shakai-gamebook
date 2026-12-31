import type {
  SceneData,
  StatMeta,
  StatsState,
  TradeStageId,
  TradeStatKey,
} from '../../types';

export const TRADE_GAME_TITLE = '貿易ゲームブック';
export const TRADE_GAME_INTRO =
  'きみは港町で、外国との品物のやり取りを支える仕事をしています。外国から買うことを輸入、外国へ売ることを輸出、あわせて貿易といいます。日本の暮らしと産業が、世界とどうつながっているか体験しよう。';

export const TRADE_STAT_INITIAL = 3;

export const TRADE_STAT_ORDER: TradeStatKey[] = [
  'goods',
  'priceStability',
  'jobs',
  'environment',
  'worldLink',
];

export const TRADE_STAT_META: Record<TradeStatKey, StatMeta> = {
  goods: {
    key: 'goods',
    label: '品物の量',
    shortLabel: '品物の量',
    icon: '📦',
    color: '#0284c7',
    bgColor: '#e0f2fe',
  },
  priceStability: {
    key: 'priceStability',
    label: '値段の安定',
    shortLabel: '値段の安定',
    icon: '💴',
    color: '#d97706',
    bgColor: '#fef3c7',
  },
  jobs: {
    key: 'jobs',
    label: '仕事',
    shortLabel: '仕事',
    icon: '🏭',
    color: '#059669',
    bgColor: '#d1fae5',
  },
  environment: {
    key: 'environment',
    label: '環境',
    shortLabel: '環境',
    icon: '🌿',
    color: '#16a34a',
    bgColor: '#dcfce7',
  },
  worldLink: {
    key: 'worldLink',
    label: '世界とのつながり',
    shortLabel: '世界とのつながり',
    icon: '🌐',
    color: '#4f46e5',
    bgColor: '#e0e7ff',
  },
};

export const TRADE_STAGE_LABELS: Record<TradeStageId, string> = {
  trade_port: '港を知る',
  trade_import: '輸入する',
  trade_export: '輸出する',
  trade_future: 'これから',
};

export const TRADE_STAGE_ICONS: Record<TradeStageId, string> = {
  trade_port: '⚓',
  trade_import: '📥',
  trade_export: '🚢',
  trade_future: '🌏',
};

export const TRADE_STAGE_SUBTITLES: Record<TradeStageId, string> = {
  trade_port: '港に集まる品物や身近な食べものから、日本と世界のつながりを知ろう！',
  trade_import: '小麦や燃料、服など、外国から買う「輸入」のくふうを考えよう！',
  trade_export: '自動車や日本の食べもの、海外工場など、「輸出」と産業のつながりを考えよう！',
  trade_future: 'もしもの備えや環境との両立を考え、これからの貿易の形をめざそう！',
};

export function createInitialTradeStats(): StatsState {
  return {
    goods: TRADE_STAT_INITIAL,
    priceStability: TRADE_STAT_INITIAL,
    jobs: TRADE_STAT_INITIAL,
    environment: TRADE_STAT_INITIAL,
    worldLink: TRADE_STAT_INITIAL,
  };
}

export function formatTradeEndingText(): string {
  return '港から入ってくる品物と、港から出ていく品物。その両方を見てきました。日本の暮らしと産業は、輸入で支えられ、輸出で世界とつながっています。国内で作る力を育てながら、世界とも上手につながっていくことが、これからの日本の産業の課題です。';
}

export const TRADE_MAIN_SCENES: SceneData[] = [
  // === 港を知る ===
  {
    id: 'trade_port_morning',
    season: 'trade_port',
    seasonLabel: '港を知る',
    title: '港の朝',
    body: '大きな船が港に入ってきました。コンテナの中には、外国から運ばれてきた品物がたくさん入っています。まず何を確かめますか。',
    image: 'assets/books/trade/trade_port_morning.webp',
    material: {
      heading: '［資料］日本の貿易：',
      text: '輸出は自動車や機械が中心で全体の半分以上／輸入は燃料が約2割、食べ物も約1割',
      diagramType: 'trade_overview',
    },
    choices: [
      {
        id: 1,
        label: 'どんな品物が、どの国から来たのかを調べる',
        result:
          '燃料、食べ物、機械の部品など、たくさんの品物が世界中から来ていることが分かりました。',
        point: '日本の暮らしと産業は、外国との貿易で支えられています。',
        trivia:
          '輸出額では自動車が大きな割合を占めます。輸入では、石油などの燃料が目立ちます。',
        deltas: { worldLink: 1, goods: 1 },
      },
      {
        id: 2,
        label: '船の大きさと、荷物の量だけを数える',
        result:
          '荷物はたくさんありましたが、中身や来た国は分からないままです。',
        point: '貿易では、品物の中身と相手の国を知ることが大切です。',
        deltas: { goods: 1 },
      },
      {
        id: 3,
        label: '港の仕事をする人たちに話を聞く',
        result:
          '船の荷物を降ろす人、品物を調べる人、運ぶ人など、たくさんの仕事があることが分かりました。',
        point: '貿易は、港で働くたくさんの人に支えられています。',
        deltas: { jobs: 1, worldLink: 1 },
      },
    ],
  },
  {
    id: 'trade_port_breakfast',
    season: 'trade_port',
    seasonLabel: '港を知る',
    title: '朝ごはんの産地',
    body: '朝ごはんのパン、とうふのみそ汁、卵焼き、牛乳。材料はどこから来たのでしょう。',
    image: 'assets/books/trade/trade_port_breakfast.webp',
    material: {
      heading: '［資料］食べ物の自給率：',
      text: 'カロリーベース・令和6年度で、米は約99％／小麦は約16％／大豆は約24％／食べ物全体は約38％',
      diagramType: 'trade_food_self_sufficiency',
    },
    choices: [
      {
        id: 1,
        label: '材料ごとに、産地を調べてみる',
        result:
          '米はほぼ国産でしたが、パンの小麦や、とうふの大豆は、ほとんどが輸入でした。卵も、鶏のえさは輸入が多いことが分かりました。',
        point:
          '日本の食べ物は、半分以上を輸入にたよっています。これを食料自給率の低さといいます。',
        trivia:
          '肉や卵は国内で生産されても、家畜のえさのとうもろこしなどは輸入が多いのです。',
        deltas: { worldLink: 1, goods: 1 },
      },
      {
        id: 2,
        label: '全部国産だと思って、調べない',
        result:
          '実は多くの材料が輸入だったことに、気づかないままでした。',
        point: '身近な食べ物も、世界とつながっています。',
        deltas: { worldLink: -1 },
      },
      {
        id: 3,
        label: '国産の材料だけの朝ごはんにしてみる',
        result:
          'ごはんと地元の野菜中心の朝ごはんになりました。選べる品物は減りましたが、産地がよく分かりました。',
        point: '国産を選ぶことは、国内の農業を支えることにもなります。',
        deltas: { jobs: 1, goods: -1 },
      },
    ],
  },

  // === 輸入する ===
  {
    id: 'trade_imp_wheat',
    season: 'trade_import',
    seasonLabel: '輸入する',
    title: '小麦を買う',
    body: 'パンやめんの原料になる小麦は、ほとんどを輸入しています。どの国から買いますか。',
    image: 'assets/books/trade/trade_imp_wheat.webp',
    choices: [
      {
        id: 1,
        label: 'いくつかの国から、少しずつ買う',
        result:
          'ある国で不作になっても、ほかの国から買えるので、品物が安定しました。',
        point: '輸入先を分けることは、品物を安定させる工夫です。',
        trivia:
          '小麦は、カナダ・アメリカ・オーストラリアなどから多く輸入しています。',
        deltas: { goods: 1, priceStability: 1 },
      },
      {
        id: 2,
        label: '一番安い国から、全部買う',
        result:
          '安く買えましたが、その国で不作になると、品物が足りなくなりました。',
        point: '安さだけを考えると、品物が止まる心配があります。',
        deltas: { priceStability: 1, goods: -1 },
      },
      {
        id: 3,
        label: '国内で小麦を作る農家を応援して、国産を増やす',
        result:
          '国産の小麦が少しずつ増えました。でも、全部をまかなうにはまだ足りません。',
        point: '自給率を上げるには、国内の生産を支えることが大切です。',
        deltas: { jobs: 1, goods: 1 },
      },
    ],
  },
  {
    id: 'trade_imp_fuel',
    season: 'trade_import',
    seasonLabel: '輸入する',
    title: '燃料を買う',
    body: '自動車を動かしたり電気を作ったりする石油や天然ガスは、ほとんどを輸入しています。',
    image: 'assets/books/trade/trade_imp_fuel.webp',
    choices: [
      {
        id: 1,
        label: '輸入しながら、電気を大切に使う工夫を広める',
        result:
          '燃料の使用量が減り、値段が上がったときの影響も小さくなりました。',
        point: '輸入にたよる資源は、大切に使うことも重要です。',
        deltas: { environment: 1, priceStability: 1 },
      },
      {
        id: 2,
        label: '安いときにたくさん買って、ためておく',
        result:
          '値段が上がっても、しばらくは安定しました。ためる場所と費用がかかりました。',
        point: '大切な資源は、備蓄しておく仕組みがあります。',
        trivia: '石油は、中東の国々から多く輸入しています。',
        deltas: { priceStability: 1, goods: 1 },
      },
      {
        id: 3,
        label: '値段を考えず、必要なだけ買う',
        result:
          '世界の値段が上がったとき、電気代やガソリンの値段も上がってしまいました。',
        point: '輸入品の値段は、世界の動きで変わります。',
        deltas: { priceStability: -2 },
      },
    ],
  },
  {
    id: 'trade_imp_clothes',
    season: 'trade_import',
    seasonLabel: '輸入する',
    title: '安い服と高い服',
    body: '外国で作られた安い服と、国内で作られた少し高い服があります。店にどちらを置きますか。',
    image: 'assets/books/trade/trade_imp_clothes.webp',
    choices: [
      {
        id: 1,
        label: '両方置いて、買う人が選べるようにする',
        result:
          '安さで選ぶ人と、国内の仕事を支えたい人、両方の希望に応えられました。',
        point: '輸入品と国産品には、それぞれの良さがあります。',
        deltas: { goods: 1, jobs: 1 },
      },
      {
        id: 2,
        label: '安い輸入の服だけを置く',
        result:
          'たくさん売れましたが、国内の服を作る工場の仕事が減ってしまいました。',
        point: '安い輸入品が増えると、国内の産業が弱ることがあります。',
        deltas: { priceStability: 1, jobs: -1 },
      },
      {
        id: 3,
        label: '国産の服だけを置く',
        result:
          '国内の工場は助かりましたが、値段が高くて買えない人もいました。',
        point: '国産を守ることと、値段の安さは、両立が難しいことがあります。',
        deltas: { jobs: 1, priceStability: -1 },
      },
    ],
  },

  // === 輸出する ===
  {
    id: 'trade_exp_car',
    season: 'trade_export',
    seasonLabel: '輸出する',
    title: '自動車を売る',
    body: '日本の自動車は、世界中で人気があります。外国へ売るとき、どんな工夫をしますか。',
    image: 'assets/books/trade/trade_exp_car.webp',
    choices: [
      {
        id: 1,
        label: '相手の国の気候や道路に合わせて、車を工夫する',
        result:
          '寒い国でも暑い国でも使いやすい車になり、たくさん売れました。',
        point: '輸出では、相手の国の暮らしに合わせる工夫が大切です。',
        trivia: '自動車は、日本の輸出で一番金額の多い品物です。',
        deltas: { jobs: 1, worldLink: 1 },
      },
      {
        id: 2,
        label: '日本で売れている車を、そのまま売る',
        result:
          '良い車でしたが、相手の国の道路や気候に合わないところがありました。',
        point: '国によって、暮らしや自然の条件は違います。',
        deltas: { jobs: 1 },
      },
      {
        id: 3,
        label: '値段を下げて、たくさん売る',
        result:
          '売れる台数は増えましたが、利益が減り、工場の人の給料を上げにくくなりました。',
        point: '安く売るだけでは、産業は続いていきません。',
        deltas: { goods: 1, jobs: -1 },
      },
    ],
  },
  {
    id: 'trade_exp_food',
    season: 'trade_export',
    seasonLabel: '輸出する',
    title: '日本の食べ物を売る',
    body: '日本の果物やお茶、魚の加工品は、外国でも人気があります。輸出を増やすには、どうしますか。',
    image: 'assets/books/trade/trade_exp_food.webp',
    choices: [
      {
        id: 1,
        label: '新鮮なまま届くよう、運び方を工夫する',
        result:
          '外国でもおいしいまま食べられ、日本の食べ物の人気が上がりました。',
        point: '食べ物の輸出では、新鮮さを保つ運び方が大切です。',
        trivia:
          '日本の果物は、甘さや形の良さで外国でも高く評価されています。',
        deltas: { jobs: 1, worldLink: 1 },
      },
      {
        id: 2,
        label: '国内で余った分だけを、安く売る',
        result: '売れましたが、外国での人気はあまり広がりませんでした。',
        point: '輸出は、相手の国に良さを伝えることも大切です。',
        deltas: { goods: 1 },
      },
      {
        id: 3,
        label: '輸出をやめて、国内だけで売る',
        result:
          '国内の人は助かりましたが、農家や漁師の収入を増やす機会が減りました。',
        point: '輸出は、国内の産業の収入を増やす働きもあります。',
        deltas: { jobs: -1, worldLink: -1 },
      },
    ],
  },
  {
    id: 'trade_exp_factory',
    season: 'trade_export',
    seasonLabel: '輸出する',
    title: '工場を外国に作る',
    body: '日本の会社が、外国に工場を作る計画があります。どう考えますか。',
    image: 'assets/books/trade/trade_exp_factory.webp',
    choices: [
      {
        id: 1,
        label: '外国に工場を作り、現地の人を雇う',
        result:
          '相手の国で仕事が生まれ、品物も近くで作れるようになりました。国内の工場の仕事は少し減りました。',
        point: '日本の会社は、外国で物を作ることも増えています。',
        deltas: { worldLink: 1, jobs: -1 },
      },
      {
        id: 2,
        label: '国内の工場で作り続けて、輸出する',
        result:
          '国内の仕事は守られましたが、運ぶ費用がかかり、値段が高くなりました。',
        point: '国内で作ることは、地域の仕事を守ることにつながります。',
        deltas: { jobs: 1, priceStability: -1 },
      },
      {
        id: 3,
        label: '国内と外国の両方で作る',
        result:
          '国内の仕事を守りながら、外国でも作れる形になりました。',
        point: '産業の形は、世界とのつながりの中で変わっていきます。',
        deltas: { jobs: 1, worldLink: 1 },
      },
    ],
  },

  // === これから ===
  {
    id: 'trade_fut_stop',
    season: 'trade_future',
    seasonLabel: 'これから',
    title: '品物が止まったら',
    body: '外国で大きな災害や争いがあり、輸入品が届かなくなりました。どうしますか。',
    image: 'assets/books/trade/trade_fut_stop.webp',
    choices: [
      {
        id: 1,
        label: 'ほかの国から買えるよう、日ごろからつながりを作っておく',
        result:
          '輸入先を変えることができ、品物の不足は小さくてすみました。',
        point: '貿易相手を分散させることは、暮らしを守る備えになります。',
        deltas: { goods: 1, worldLink: 1 },
      },
      {
        id: 2,
        label: '国内で作れるものを増やしておく',
        result:
          '食べ物や部品の一部は国内でまかなえ、不足がやわらぎました。',
        point: '自給率を上げることは、品物が止まったときの備えにもなります。',
        deltas: { jobs: 1, goods: 1 },
      },
      {
        id: 3,
        label: '何も備えず、届くのを待つ',
        result: '品物が足りなくなり、値段も上がってしまいました。',
        point: '輸入にたよる品物は、止まったときの影響が大きくなります。',
        deltas: { goods: -2, priceStability: -1 },
      },
    ],
  },
  {
    id: 'trade_fut_env',
    season: 'trade_future',
    seasonLabel: 'これから',
    title: '環境と貿易',
    body: '品物を運ぶ船や飛行機は、燃料を使って二酸化炭素を出します。貿易と環境を、どう両立させますか。',
    image: 'assets/books/trade/trade_fut_env.webp',
    choices: [
      {
        id: 1,
        label: '地元で作れるものは地元で作り、運ぶ距離を短くする',
        result: '運ぶ燃料が減り、地元の仕事も増えました。',
        point: '地産地消は、環境と地域の産業の両方に役立ちます。',
        deltas: { environment: 1, jobs: 1 },
      },
      {
        id: 2,
        label: '船の燃料を工夫して、出す二酸化炭素を減らす',
        result:
          '貿易を続けながら、環境への負担を減らすことができました。',
        point: '技術の工夫で、貿易と環境の両立を目指す動きがあります。',
        deltas: { environment: 1, worldLink: 1 },
      },
      {
        id: 3,
        label: '環境のことは考えず、安く速く運ぶ',
        result: '品物は安くなりましたが、地球温暖化への負担が増えました。',
        point: '貿易は、環境への影響も考えなければなりません。',
        deltas: { priceStability: 1, environment: -2 },
      },
    ],
  },
  {
    id: 'trade_fut_next',
    season: 'trade_future',
    seasonLabel: 'これから',
    title: '次の世代へ',
    body: '日本の貿易は、これからどうなっていくでしょう。最後に、どんな形を目指しますか。',
    image: 'assets/books/trade/trade_fut_next.webp',
    choices: [
      {
        id: 1,
        label: '国内の産業を育てながら、世界ともつながる形',
        result:
          '自給率を上げながら、輸出でも稼ぐ、バランスの取れた形になりました。',
        point: '輸入と輸出、国内の生産は、どれも大切です。',
        deltas: { jobs: 1, worldLink: 1 },
      },
      {
        id: 2,
        label: '世界中から安い品物を集める形',
        result: '品物は豊富で安くなりましたが、国内の産業は弱くなりました。',
        point: '安さと豊かさの裏で、国内の仕事が減ることがあります。',
        deltas: { goods: 1, priceStability: 1, jobs: -1 },
      },
      {
        id: 3,
        label: '国内だけでまかなう形',
        result:
          '国内の産業は守られましたが、選べる品物が減り、値段も上がりました。',
        point: '今の日本の暮らしは、貿易なしでは成り立ちません。',
        deltas: { jobs: 1, goods: -1, priceStability: -1 },
      },
    ],
  },
];

export const TRADE_RANDOM_EVENTS: SceneData[] = [
  {
    id: 'trade_event_yen',
    season: 'trade_import',
    seasonLabel: '輸入する',
    allowedSeasons: ['trade_import'],
    isRandomEvent: true,
    title: '円安',
    body: '円の値段が下がり（円安）、輸入品の値段が上がりました。',
    image: 'assets/books/trade/trade_event_yen.webp',
    choices: [
      {
        id: 1,
        label: '輸入先や品物を見直して、値上がりを抑える',
        result:
          '輸入品の値上がりを抑える工夫を進めました。円安は輸出品の価格競争力を高めることがありますが、原材料の輸入費用が増える場合もあります。',
        point: '円安では輸入品が高くなり、輸出品の価格競争力が高まることがあります。',
        deltas: { priceStability: 1, jobs: 1 },
      },
      {
        id: 2,
        label: '値上がりをそのまま店の値段にのせる',
        result: '品物の値段が上がり、買う人が困りました。',
        point: '為替の動きは、暮らしの値段に影響します。',
        deltas: { priceStability: -2 },
      },
      {
        id: 3,
        label: '国産の品物を増やして、輸入を減らす',
        result: '値上がりの影響が減り、国内の仕事も増えました。',
        point: '国産を増やすことは、値段の安定にもつながります。',
        deltas: { jobs: 1, priceStability: 1 },
      },
    ],
  },
  {
    id: 'trade_event_popular',
    season: 'trade_export',
    seasonLabel: '輸出する',
    allowedSeasons: ['trade_export'],
    isRandomEvent: true,
    title: '外国の人気',
    body: '日本の機械や部品が、外国で急に人気になりました。注文がたくさん入っています。',
    image: 'assets/books/trade/trade_event_popular.webp',
    choices: [
      {
        id: 1,
        label: '工場の人を増やして、注文に応える',
        result: '仕事が増え、地域も元気になりました。',
        point: '輸出が増えると、国内の仕事も増えます。',
        deltas: { jobs: 2 },
      },
      {
        id: 2,
        label: '無理をせず、今の人数で作れる分だけ売る',
        result: '品質は守られましたが、売れる機会を少し逃しました。',
        point: '品質を守ることも、産業を続けるために大切です。',
        deltas: { jobs: 1 },
      },
      {
        id: 3,
        label: '急いで作って、品質の確認を減らす',
        result: '不良品が出て、外国からの信頼が下がってしまいました。',
        point: '信頼を失うと、輸出は長く続かなくなります。',
        deltas: { worldLink: -2 },
      },
    ],
  },
  {
    id: 'trade_event_port',
    season: 'trade_port',
    seasonLabel: '港を知る',
    allowedSeasons: ['trade_port'],
    isRandomEvent: true,
    title: '港の混雑',
    body: '港が混んでいて、船の荷物を降ろすのに時間がかかっています。',
    image: 'assets/books/trade/trade_event_port.webp',
    choices: [
      {
        id: 1,
        label: '港の設備を整えて、荷物の流れを良くする',
        result: '荷物が早く届くようになり、港の仕事も増えました。',
        point: '港や道路などの設備は、貿易を支える土台です。',
        deltas: { goods: 1, jobs: 1 },
      },
      {
        id: 2,
        label: 'ほかの港にも船を回す',
        result: '混雑がやわらぎ、品物が安定して届くようになりました。',
        point: '品物の流れを分けることも、安定させる工夫です。',
        deltas: { goods: 1, priceStability: 1 },
      },
      {
        id: 3,
        label: 'そのまま待つ',
        result: '新鮮な食べ物が傷み、品物が足りなくなりました。',
        point: '品物は、届くまでの時間も大切です。',
        deltas: { goods: -1, priceStability: -1 },
      },
    ],
  },
  {
    id: 'trade_event_partner',
    season: 'trade_future',
    seasonLabel: 'これから',
    allowedSeasons: ['trade_future'],
    isRandomEvent: true,
    title: '新しい相手国',
    body: '今まで貿易の少なかった国から、「品物を売り買いしたい」と申し出がありました。',
    image: 'assets/books/trade/trade_event_partner.webp',
    choices: [
      {
        id: 1,
        label: '相手の国の暮らしを調べて、貿易を始める',
        result: '新しい品物が入ってきて、日本の品物も売れるようになりました。',
        point: '貿易相手が増えると、品物の安定にもつながります。',
        deltas: { worldLink: 2 },
      },
      {
        id: 2,
        label: '今の相手国だけで十分だと、断る',
        result: '今の形は守られましたが、新しい機会を逃しました。',
        point: '世界とのつながりは、広げることで強くなります。',
        deltas: { worldLink: -1 },
      },
      {
        id: 3,
        label: '少しずつ試しながら、関係を育てる',
        result: '相手の国のことを知りながら、安全に貿易を広げることができました。',
        point: '貿易は、国と国との信頼の上に成り立っています。',
        deltas: { worldLink: 1, goods: 1 },
      },
    ],
  },
];

export const ALL_TRADE_SCENES_MAP: Record<string, SceneData> = {};
for (const s of [...TRADE_MAIN_SCENES, ...TRADE_RANDOM_EVENTS]) {
  ALL_TRADE_SCENES_MAP[s.id] = s;
}

const VALID_TRADE_STAGES: TradeStageId[] = [
  'trade_port',
  'trade_import',
  'trade_export',
  'trade_future',
];

/**
 * Build a full trade queue consisting of all 11 main scenes in order
 * (港を知る→輸入する→輸出する→これから) plus 3 stage-appropriate
 * random events woven into the run.
 */
export function buildTradeQueue(): string[] {
  const chosenStages = [...VALID_TRADE_STAGES]
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);

  const insertsByStage: Partial<Record<TradeStageId, string>> = {};
  for (const stage of chosenStages) {
    const candidates = TRADE_RANDOM_EVENTS.filter(
      (ev) => ev.allowedSeasons && ev.allowedSeasons.includes(stage)
    );
    if (candidates.length > 0) {
      const chosen = candidates[Math.floor(Math.random() * candidates.length)];
      insertsByStage[stage] = `${chosen.id}@${stage}`;
    }
  }

  const queue: string[] = [];
  for (const stage of VALID_TRADE_STAGES) {
    const stageScenes = TRADE_MAIN_SCENES.filter((s) => s.season === stage);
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

export function resolveTradeQueueEntry(entry: string): SceneData {
  const [rawId, stageOverride] = entry.split('@');
  const base = ALL_TRADE_SCENES_MAP[rawId];
  if (!base) {
    throw new Error(`Unknown trade scene id: ${rawId}`);
  }
  if (
    stageOverride &&
    (VALID_TRADE_STAGES as string[]).includes(stageOverride)
  ) {
    const st = stageOverride as TradeStageId;
    return {
      ...base,
      season: st,
      seasonLabel: TRADE_STAGE_LABELS[st],
    };
  }
  return base;
}

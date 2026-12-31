import type {
  FisheryStageId,
  FisheryStatKey,
  SceneData,
  StatMeta,
  StatsState,
} from '../../types';

export const FISHERY_GAME_TITLE = '水産業ゲームブック';
export const FISHERY_GAME_INTRO =
  '海のめぐみを、どうやって食卓へ？とる・育てる・届けるを考えよう。';

export const FISHERY_STAT_INITIAL = 3;

export const FISHERY_STAT_ORDER: FisheryStatKey[] = [
  'fishAmount',
  'freshness',
  'efficiency',
  'safety',
  'oceanEnv',
];

export const FISHERY_STAT_META: Record<FisheryStatKey, StatMeta> = {
  fishAmount: {
    key: 'fishAmount',
    label: '魚の量',
    shortLabel: '魚の量',
    icon: '🐟',
    color: '#0284c7',
    bgColor: '#e0f2fe',
  },
  freshness: {
    key: 'freshness',
    label: '新せんさ',
    shortLabel: '新せんさ',
    icon: '❄️',
    color: '#06b6d4',
    bgColor: '#cffafe',
  },
  efficiency: {
    key: 'efficiency',
    label: '効率',
    shortLabel: '効率',
    icon: '⚙️',
    color: '#d97706',
    bgColor: '#fef3c7',
  },
  safety: {
    key: 'safety',
    label: '安全',
    shortLabel: '安全',
    icon: '🦺',
    color: '#16a34a',
    bgColor: '#dcfce7',
  },
  oceanEnv: {
    key: 'oceanEnv',
    label: '海の環境',
    shortLabel: '海の環境',
    icon: '🌊',
    color: '#0d9488',
    bgColor: '#ccfbf1',
  },
};

export const FISHERY_STAGE_LABELS: Record<FisheryStageId, string> = {
  fish_sea: '海を見る',
  fish_catch_grow: 'とる・育てる',
  fish_release: '海へかえす',
  fish_deliver: '届ける',
};

export const FISHERY_STAGE_ICONS: Record<FisheryStageId, string> = {
  fish_sea: '🌊',
  fish_catch_grow: '🎣',
  fish_release: '🐠',
  fish_deliver: '🏪',
};

export const FISHERY_STAGE_SUBTITLES: Record<FisheryStageId, string> = {
  fish_sea: '海のようすや魚の種類・とる場所を確かめよう！',
  fish_catch_grow: 'とる漁業だけでなく、ようしょくやさいばい漁業も考えよう！',
  fish_release: '育てた魚を海へかえして、これからも魚を食べられる工夫を考えよう！',
  fish_deliver: '港から市場のセリを通って、新せんな魚を食卓へ届けよう！',
};

export function createInitialFisheryStats(): StatsState {
  return {
    fishAmount: FISHERY_STAT_INITIAL,
    freshness: FISHERY_STAT_INITIAL,
    efficiency: FISHERY_STAT_INITIAL,
    safety: FISHERY_STAT_INITIAL,
    oceanEnv: FISHERY_STAT_INITIAL,
  };
}

export function formatFisheryEndingText(): string {
  return '魚や海藻などの水産物は、とるだけでなく、育てたり、海へかえしたり、港から届けたりする工夫によって私たちの食卓につながっています。';
}

export const FISHERY_MAIN_SCENES: SceneData[] = [
  // === 海を見る ===
  {
    id: 'fish_sea_where',
    season: 'fish_sea',
    seasonLabel: '海を見る',
    title: '魚はどこにいる？',
    body: '魚をとる場所を決めることになりました。海や魚のようすは、いつも同じとはかぎりません。どんなことをもとに場所を決めますか。',
    image: 'assets/books/fishery/fish_sea_where.webp',
    choices: [
      {
        id: 1,
        label: '魚の種類や、すんでいる場所、海のようすを調べてから決める',
        result: '魚と海の変化を確かめて、とり方を考えることにしました。',
        point: '魚の種類や場所、海のようすを調べることは、とり方を考える手がかりになります。',
        trivia: '漁師は、経験に加えて「魚群探知機」という機械を使って、魚の群れを探します。',
        deltas: { efficiency: 1, oceanEnv: 1 },
      },
      {
        id: 2,
        label: '今まで魚がとれていた場所を中心に考える',
        result: '魚や海の変化を見落とすことがありました。',
        point: '海の変化によって、とれる魚の種類や場所が変わることがあります。変化を見ながら考えることが大切です。',
        deltas: { efficiency: -1, oceanEnv: -1 },
      },
      {
        id: 3,
        label: 'たくさんとれそうな場所を中心に考える',
        result: '魚の数だけでなく、海のようすも見る必要がありました。',
        point: '水産業では、魚のすむ場所や海のようすなども大切です。',
        deltas: { fishAmount: -1 },
      },
    ],
  },
  {
    id: 'fish_sea_area',
    season: 'fish_sea',
    seasonLabel: '海を見る',
    title: '海の広さと魚をとる場所',
    body: '魚をとる場所によって、とれる魚やかかる時間などがちがいます。近くの海、少し離れた海、遠い海では、どんな方法が考えられますか。',
    image: 'assets/books/fishery/fish_sea_area.webp',
    material: {
      heading: '［資料］とる場所で変わる漁業：',
      text: '沿岸漁業＝海岸に近い海＝一本釣り・定置網／沖合漁業＝少し離れた海＝まき網／遠洋漁業＝遠くの海＝大型船で長期間',
      diagramType: 'fish_areas',
    },
    choices: [
      {
        id: 1,
        label: '日本の近くの海（沿岸）で、港へ早く戻れるようにとる',
        result: '「沿岸漁業」です。港に近い海で、一本釣りや定置網など、魚や場所に合った方法を使います。',
        point: '沿岸漁業は海岸に近い海で行う漁業です。とった魚を早く港へ運べることも特徴です。',
        trivia: '日本の漁師の多くは、海岸に近い海で行う沿岸漁業にたずさわっています。',
        deltas: { freshness: 1, efficiency: 1 },
      },
      {
        id: 2,
        label: '日本から少し離れた海（沖合）で、まき網などを使ってまとめてとる',
        result: '「沖合漁業」です。魚の群れを見つけ、まき網などを使ってまとめてとる方法があります。',
        point: '沖合漁業では、魚の群れや季節などを見ながら、効率よくとる工夫があります。たくさんとれる分、資源を守ることも大切です。',
        deltas: { fishAmount: 1, efficiency: 1, oceanEnv: -1 },
      },
      {
        id: 3,
        label: '遠くの海（遠洋）まで大型船で行き、とった魚を船で冷やして運ぶ',
        result: '「遠洋漁業」です。遠くの海まで行くため、長い時間や手間がかかります。そのため、船の中で魚を冷やしたり保存したりする工夫があります。',
        point: '遠洋漁業は遠い海まで行って魚をとる漁業です。長い時間、海の上で過ごすため、大型船や魚を冷やしたり保存したりする工夫があります。',
        deltas: { fishAmount: 1, freshness: 1, efficiency: -1 },
      },
    ],
  },
  {
    id: 'fish_sea_overfish',
    season: 'fish_sea',
    seasonLabel: '海を見る',
    title: '魚をとりすぎない',
    body: 'ある魚が少なくなってきました。このまま同じようにとり続けると、これからも魚をとれるとはかぎりません。今後のとり方をどうしますか。',
    image: 'assets/books/fishery/fish_sea_overfish.webp',
    material: {
      heading: '［資料］日本の漁業・養殖業の生産量：',
      text: '（水産庁「漁業・養殖業生産統計」より。とれる魚の量は、大きく減ってきています。）',
      diagramType: 'fish_production',
    },
    choices: [
      {
        id: 1,
        label: '魚の数や成長を調べ、今後とる量を考える',
        result: '魚の数や成長を調べ、とる量を考えることにしました。',
        point: '魚をこれからも利用するため、魚の数や成長を調べ、とる量を決めたり、ルールを作ったりすることがあります。',
        trivia: '魚をとる量や時期、大きさなどを決めるルールがあり、資源を守りながら漁を続けています。',
        deltas: { fishAmount: 1, efficiency: 1, oceanEnv: 1 },
      },
      {
        id: 2,
        label: '今までと同じ量をとり、しばらくようすを見る',
        result: '今はたくさんとれましたが、これからの魚の数を考える必要が出てきました。',
        point: '魚をとりすぎると、これから魚をとりにくくなることがあります。',
        deltas: { fishAmount: -1, oceanEnv: -1 },
      },
      {
        id: 3,
        label: 'とる量を大きく減らし、魚の数がもどるかを見る',
        result: '今とれる量は減りましたが、魚を守ることを優先しました。',
        point: '魚を守るため、とる量を減らすことがあります。必要な量を届けることとのバランスも考えます。',
        deltas: { fishAmount: -1, oceanEnv: 1, efficiency: -1 },
      },
    ],
  },

  // === とる・育てる ===
  {
    id: 'fish_grow_method',
    season: 'fish_catch_grow',
    seasonLabel: 'とる・育てる',
    title: '魚を育てる方法',
    body: '魚をとるだけでは、魚が減っていってしまうことがあります。魚をこれからも食べていくために、どんな方法が考えられますか。',
    image: 'assets/books/fishery/fish_grow_method.webp',
    choices: [
      {
        id: 1,
        label: '魚をいけすなどで育てる',
        result: '魚を人の手で育てる方法を考えました。',
        point: '魚をいけすなどで育て、食べられる大きさまで育てるのが「ようしょく」です。',
        trivia: '日本では、ブリやマダイ、ホタテ、ノリなど、たくさんの種類が養殖されています。',
        deltas: { fishAmount: 1, efficiency: 1 },
      },
      {
        id: 2,
        label: '小さい魚を海へ放す',
        result: '小さい魚を育ててから海へかえす方法もあると分かりました。',
        point: 'さいばい漁業では、卵から小さい魚になるまで人が育て、海へ放します。その後は自然の中で大きくなった魚をとります。',
        deltas: { fishAmount: 1 },
      },
      {
        id: 3,
        label: '魚は全部、海で自然に育つのを待つ',
        result: '人が育てる方法もあることを見落としていました。',
        point: '水産業には、とる漁業のほかに、ようしょくやさいばい漁業があります。ようしょくは人が出荷まで育て、さいばい漁業は途中で海へ放します。',
        deltas: { fishAmount: -1 },
      },
    ],
  },
  {
    id: 'fish_grow_aquaculture',
    season: 'fish_catch_grow',
    seasonLabel: 'とる・育てる',
    title: 'ようしょくで育てる',
    body: 'いけすで魚を育てています。今日はいつもと少しようすがちがう魚がいます。このまま育ててよいか、どう考えますか。',
    image: 'assets/books/fishery/fish_grow_aquaculture.webp',
    choices: [
      {
        id: 1,
        label: '魚・えさ・水のようすを順番に見て、変化の理由を考える',
        result: '魚のようすを見ながら育てることにしました。',
        point: 'ようしょくでは、魚のようすや育つ環境を見ながら育てます。',
        trivia: '養殖では、えさの量や水温を記録しながら、魚を大切に育てます。',
        deltas: { fishAmount: 1, efficiency: 1 },
      },
      {
        id: 2,
        label: 'まずえさを多くして、ようすが変わるか見る',
        result: 'えさだけでなく、魚や水のようすも見る必要がありました。',
        point: '魚のようすや育つ環境も大切です。',
        deltas: { fishAmount: -1 },
      },
      {
        id: 3,
        label: '今までと同じ方法を続けて、しばらくようすを見る',
        result: '魚の変化に合わせた対応ができませんでした。',
        point: '魚の成長やまわりのようすを見ながら、方法を変えます。',
        deltas: { fishAmount: -1, efficiency: -1 },
      },
    ],
  },
  {
    id: 'fish_grow_farming',
    season: 'fish_catch_grow',
    seasonLabel: 'とる・育てる',
    title: 'さいばい漁業',
    body: '人の手で小さい魚を育てています。ある程度の大きさになった魚を、食べる魚を増やすことにつなげるには、どんな方法が考えられますか。',
    image: 'assets/books/fishery/fish_grow_farming.webp',
    choices: [
      {
        id: 1,
        label: '海へ放して、自然の中で大きくなるのを待つ',
        result: '育てた魚を海へかえす流れが分かりました。',
        point: 'さいばい漁業では、魚が小さい時期を人が育て、その後海へ放して、大きくなった魚をとります。',
        trivia: 'サケの稚魚は、海で2〜4年ほど育ってから、生まれた川に戻ってくることで知られています。',
        deltas: { fishAmount: 1 },
      },
      {
        id: 2,
        label: 'いけすで食べられる大きさまで育てる',
        result: 'これは「ようしょく」に近い方法です。',
        point: 'ようしょくでは、いけすなどで魚を育て、店などへ送るまで人が世話をします。さいばい漁業とは、海へ放すところがちがいます。',
        deltas: { fishAmount: 1 },
      },
      {
        id: 3,
        label: '小さいまま、とって食べる',
        result: '育てた魚を海へかえす目的が達成できませんでした。',
        point: 'さいばい漁業では、育てた魚を海へ放し、自然の中で成長させます。',
        deltas: { fishAmount: -1 },
      },
    ],
  },

  // === 海へかえす ===
  {
    id: 'fish_release_sea',
    season: 'fish_release',
    seasonLabel: '海へかえす',
    title: '海へかえす',
    body: '育てた小さい魚を海へ放すことになりました。せっかく育てた魚を海で育てていくために、放す前に何を考えますか。',
    image: 'assets/books/fishery/fish_release_sea.webp',
    choices: [
      {
        id: 1,
        label: '魚の状態を見て、放す場所や日を決める',
        result: '魚と海のようすを確かめてから放しました。',
        point: '育てた魚を海へ放すときも、魚の状態や海のようすなどを考えます。',
        trivia: '放流する魚に目印をつけて、後で成長や移動を調べることもあります。',
        deltas: { fishAmount: 1 },
      },
      {
        id: 2,
        label: '予定どおりの日に放す',
        result: '海のようすを確かめる必要がありました。',
        point: '放すときも、魚や海の条件を考えることが大切です。',
        deltas: { fishAmount: -1 },
      },
      {
        id: 3,
        label: '放す場所は、海ならどこでもよいと考える',
        result: '魚に合う場所を考える必要がありました。',
        point: '魚の種類や成長などに合わせて考えます。',
        deltas: { fishAmount: -1, efficiency: -1 },
      },
    ],
  },
  {
    id: 'fish_release_future',
    season: 'fish_release',
    seasonLabel: '海へかえす',
    title: '魚を長く食べるために',
    body: '魚をとる方法や育てる方法には、いくつかの種類があります。魚をこれからも利用していくには、どの方法をどのように組み合わせるとよいでしょう。',
    image: 'assets/books/fishery/fish_release_future.webp',
    choices: [
      {
        id: 1,
        label: 'とる・育てる・海へかえす方法を組み合わせて考える',
        result: '魚の種類や目的に合わせて、いろいろな方法を考えました。',
        point: '水産業には、とる漁業、ようしょく、さいばい漁業などがあります。',
        trivia: '日本の漁業・養殖業の生産量は、1984年の約1,282万トンがピークでしたが、2024年は約364万トンまで減っています（水産庁「漁業・養殖業生産統計」）。',
        deltas: { fishAmount: 1, efficiency: 1 },
      },
      {
        id: 2,
        label: '魚をとる量だけを増やす',
        result: '魚をこれからも利用するためには、量だけでなく魚の数やようすも考える必要がありました。',
        point: '魚をこれからも利用するには、魚をとりすぎないことも大切です。',
        deltas: { fishAmount: -1 },
      },
      {
        id: 3,
        label: '育てる方法だけにする',
        result: '育てる方法も大切ですが、とる漁業などとのつながりもあります。',
        point: '水産業にはいろいろな方法があります。',
        deltas: { fishAmount: 0 },
      },
    ],
  },

  // === 届ける ===
  {
    id: 'fish_deliver_port',
    season: 'fish_deliver',
    seasonLabel: '届ける',
    title: '港へ運ぶ',
    body: '魚がとれました。港へ運ぶまでに時間がかかることもあります。魚をできるだけよい状態で届けるには、どんなことを考えますか。',
    image: 'assets/books/fishery/fish_deliver_port.webp',
    choices: [
      {
        id: 1,
        label: '魚に合った方法で冷やし、時間や新せんさを考えて運ぶ',
        result: '魚を冷やして新せんさを保ちながら、港へ運びました。',
        point: '遠くの海から運ぶ場合は、船の中で魚を冷やすなど、長い間でも新せんさを保つ工夫があります。',
        trivia: '魚を低温のまま届ける仕組みを「コールドチェーン」と呼びます。氷や冷蔵車が欠かせません。',
        deltas: { freshness: 1, efficiency: 1 },
      },
      {
        id: 2,
        label: 'できるだけ早く運ぶことを優先する',
        result: '早く着きましたが、魚の状態も考える必要がありました。',
        point: '魚を届けるときは、時間だけでなく新せんさも大切です。',
        deltas: { freshness: -1 },
      },
      {
        id: 3,
        label: '魚のようすをあまり確認せずに運ぶ',
        result: '魚のようすに合わせた対応ができませんでした。',
        point: '魚はようすを見ながら、ていねいにあつかうことが大切です。',
        deltas: { freshness: -1, efficiency: -1 },
      },
    ],
  },
  {
    id: 'fish_deliver_market',
    season: 'fish_deliver',
    seasonLabel: '届ける',
    title: '市場のセリ',
    body: '港に着いた魚は、市場に運ばれました。市場では朝早くから『セリ』が始まります。魚の値段は、どのように決まっていくのでしょう。',
    image: 'assets/books/fishery/fish_deliver_market.webp',
    material: {
      heading: '［資料］市場で聞いた声：',
      diagramType: 'fish_market_voices',
    },
    choices: [
      {
        id: 1,
        label: '魚の種類や新せんさを見て、セリの様子を確認する',
        result: 'セリでは、仲卸の人たちが魚の状態を目で確かめて、値段を競り合います。新せんな魚ほど、よい値段がつきます。',
        point: '市場ではセリによって魚の値段が決まり、仲卸を通して店や料理店へ届けられます。',
        trivia: 'セリは朝の早い時間に行われます。魚は夜明け前には市場に集まっています。',
        deltas: { freshness: 1, efficiency: 0 },
      },
      {
        id: 2,
        label: 'セリに出さず、港で直接お店に売る',
        result: '早く売れましたが、たくさんの買い手と比べることができませんでした。',
        point: '市場に集めることで、多くの買い手に魚が届き、適正な値段がつきます。',
        deltas: { efficiency: 1, freshness: -1 },
      },
      {
        id: 3,
        label: '値段が高いときだけ市場に出す',
        result: '魚は生ものなので、待っている間に新せんさが落ちてしまいました。',
        point: '魚は新せんさが大切です。とれたら早く市場へ運ぶことが基本です。',
        deltas: { fishAmount: -1, freshness: -1 },
      },
    ],
  },
  {
    id: 'fish_deliver_table',
    season: 'fish_deliver',
    seasonLabel: '届ける',
    title: '港から食卓へ',
    body: '港に魚が集まりました。魚はここから店などを通って食卓へ届きます。どんなことを考えて、次の場所へつないでいきますか。',
    image: 'assets/books/fishery/fish_deliver_table.webp',
    choices: [
      {
        id: 1,
        label: '魚の種類やようすを見て、届け先を決める',
        result: '魚を確認して、食べる人のもとへつなぐ計画を考えました。',
        point: '水産物は、とったり育てたりしたあと、港や市場などを通って私たちの食卓へ届きます。',
        trivia: '魚は、市場から仲卸の人たちを通り、小売店や料理店へ届けられます。',
        deltas: { efficiency: 1, freshness: 1 },
      },
      {
        id: 2,
        label: '港に魚を置いて、次の指示を待つ',
        result: '食卓へ届けるところまで考える必要がありました。',
        point: '水産業は、とる・育てるだけでなく、運んだり売ったりすることもつながっています。',
        deltas: { efficiency: -1, freshness: -1 },
      },
      {
        id: 3,
        label: 'できるだけ早く売ることを中心に考える',
        result: '速さだけでなく、魚の状態や届け先も考える必要がありました。',
        point: '魚を届けるには、新せんさや届け先なども大切です。',
        deltas: { freshness: -1, efficiency: -1 },
      },
    ],
  },
];

export const FISHERY_RANDOM_EVENTS: SceneData[] = [
  {
    id: 'fish_event_weather',
    season: 'fish_sea',
    seasonLabel: '海を見る',
    allowedSeasons: ['fish_sea', 'fish_catch_grow', 'fish_release'],
    isRandomEvent: true,
    title: '海のようすが変わった',
    body: '海の天気が変わりそうです。予定どおりに出発すると、海のようすが変わるかもしれません。出発するか、予定を変えるか、どうしますか。',
    image: 'assets/books/fishery/fish_event_weather.webp',
    choices: [
      {
        id: 1,
        label: '海のようすを確認し、安全を優先して計画を変える',
        result: '海の状態を見て、安全を優先しました。',
        point: '水産業では、天候や海の状態を見ながら判断します。',
        deltas: { efficiency: 1, fishAmount: 1 },
      },
      {
        id: 2,
        label: '予定どおり、とにかく出る',
        result: '安全を考えて予定を変える必要がありました。',
        point: '海や天気が変わったときは、安全を優先します。',
        deltas: { efficiency: -1 },
      },
      {
        id: 3,
        label: '魚が多そうなので無理をする',
        result: '魚の数だけでなく、安全も考える必要がありました。',
        point: '魚をとることより安全を優先する場面があります。',
        deltas: { efficiency: -1, fishAmount: -1 },
      },
    ],
  },
  {
    id: 'fish_event_small_fish',
    season: 'fish_catch_grow',
    seasonLabel: 'とる・育てる',
    allowedSeasons: ['fish_catch_grow', 'fish_release'],
    isRandomEvent: true,
    title: 'まだ小さい魚が見つかった',
    body: 'とろうとしている魚の中に、まだ小さい魚がいました。今とることもできますが、これからの魚の数も気になります。どうしますか。',
    image: 'assets/books/fishery/fish_event_small_fish.webp',
    choices: [
      {
        id: 1,
        label: '小さい魚を逃がし、成長を考える',
        result: '小さい魚を逃がして、成長できるようにしました。',
        point: '魚の成長を考えて、とる量や方法を工夫することがあります。',
        deltas: { fishAmount: 1 },
      },
      {
        id: 2,
        label: '小さくても全部とる',
        result: '今は魚をとれましたが、これからの魚の数も考える必要がありました。',
        point: '魚をこれからも利用するには、成長や魚の数を考えることが大切です。',
        deltas: { fishAmount: -1 },
      },
      {
        id: 3,
        label: '今回はとるのをやめ、海のようすを見守る',
        result: '今とれる量は減りましたが、海や魚を守ることにつながりました。',
        point: '魚を守るために、とる量を減らしたり、とるのを休んだりすることがあります。',
        deltas: { fishAmount: -1, oceanEnv: 1 },
      },
    ],
  },
  {
    id: 'fish_event_cage_change',
    season: 'fish_catch_grow',
    seasonLabel: 'とる・育てる',
    allowedSeasons: ['fish_catch_grow'],
    isRandomEvent: true,
    title: '育てている魚のようすが変わった',
    body: 'いけすの魚のようすが、いつもと少しちがいます。このままでは魚が元気に育たないかもしれません。どうしますか。',
    image: 'assets/books/fishery/fish_event_cage_change.webp',
    choices: [
      {
        id: 1,
        label: '魚と水のようすを確認して、必要な対応を考える',
        result: '魚と水のようすを見てから対応しました。',
        point: 'ようしょくでは、魚のようすや水のようすを見ながら育てます。',
        deltas: { fishAmount: 1, efficiency: 1 },
      },
      {
        id: 2,
        label: 'いつもと同じえさだけをあげる',
        result: 'えさだけでなく、魚や水のようすも見る必要がありました。',
        point: '魚や水のようすを確認することが大切です。',
        deltas: { fishAmount: -1 },
      },
      {
        id: 3,
        label: '何も見ず、そのままにする',
        result: '変化への対応が遅れました。',
        point: '変化に気づくため、ようすを見ることが大切です。',
        deltas: { fishAmount: -1, efficiency: -1 },
      },
    ],
  },
  {
    id: 'fish_event_temp',
    season: 'fish_sea',
    seasonLabel: '海を見る',
    allowedSeasons: ['fish_sea', 'fish_catch_grow'],
    isRandomEvent: true,
    title: '海の温度が変わってきた？',
    body: 'いつもとちがう種類の魚がとれるようになりました。海のようすが変わっているのかもしれません。今後のとり方をどう考えますか。',
    image: 'assets/books/fishery/fish_event_temp.webp',
    choices: [
      {
        id: 1,
        label: '新しくとれる魚に合わせて、とり方や利用のしかたを考える',
        result: '新しい魚の特徴を調べ、利用する方法を考えました。',
        point: '海のようすが変わると、とれる魚の種類や場所が変わることがあります。変化を見ながら工夫することが大切です。',
        deltas: { efficiency: 1, fishAmount: 1 },
      },
      {
        id: 2,
        label: '今までの魚だけを探して、遠くまで船を出す',
        result: '遠くまで行くと、時間や燃料、安全について考える必要がありました。',
        point: '海が変化したときは、無理に遠くへ行くのではなく、そのときのようすに合わせて考えることも大切です。',
        deltas: { efficiency: -1, safety: -1 },
      },
      {
        id: 3,
        label: '魚の変化を記録して、海のようすと合わせて考える',
        result: '魚の変化と海のようすを記録しました。',
        point: '海のようすと魚の変化を調べることは、これからの水産業を考えるヒントになります。',
        deltas: { oceanEnv: 1, efficiency: 1 },
      },
    ],
  },
  {
    id: 'fish_event_trash',
    season: 'fish_sea',
    seasonLabel: '海を見る',
    allowedSeasons: ['fish_sea', 'fish_catch_grow', 'fish_release'],
    isRandomEvent: true,
    title: '海にごみが流れてきた',
    body: '魚をとる場所の近くに、ごみが流れてきました。このままでは魚や海にも影響があるかもしれません。どうしますか。',
    image: 'assets/books/fishery/fish_event_trash.webp',
    choices: [
      {
        id: 1,
        label: 'ごみを回収し、魚や海のようすを確認する',
        result: '海のごみを減らし、魚や海のようすを確かめました。',
        point: '海の環境を守ることは、魚がすむ場所を守ることにもつながります。',
        deltas: { oceanEnv: 1, safety: 1 },
      },
      {
        id: 2,
        label: 'ごみは気にせず、魚をとることを続ける',
        result: '魚をとることはできましたが、海のようすへの影響が残りました。',
        point: '水産業を続けるためには、魚だけでなく、魚がすむ海も大切です。',
        deltas: { oceanEnv: -1, safety: -1 },
      },
      {
        id: 3,
        label: 'ごみの種類や流れてきた場所を調べ、どうすれば減らせるか考える',
        result: 'ごみがどこから来たのかを調べ、これからどう減らすか考えました。',
        point: '海をきれいにするには、ごみがどこから来るのかを調べ、減らす工夫につなげることも大切です。',
        deltas: { oceanEnv: 1, efficiency: 1 },
      },
    ],
  },
  {
    id: 'fish_event_fresh',
    season: 'fish_deliver',
    seasonLabel: '届ける',
    allowedSeasons: ['fish_deliver'],
    isRandomEvent: true,
    title: '魚を新せんに保つ',
    body: '港から先へ運ぶ魚があります。運ぶ時間が長くなると、魚の新せんさが変わるかもしれません。どのように運びますか。',
    image: 'assets/books/fishery/fish_event_fresh.webp',
    choices: [
      {
        id: 1,
        label: '魚に合った方法で冷やすなど、状態を確認して運ぶ',
        result: '魚のようすを見ながら、新せんさを保って運ぶことにしました。',
        point: '魚は新せんさが大切なので、冷やすなどの工夫をして運びます。',
        deltas: { freshness: 1, efficiency: 1 },
      },
      {
        id: 2,
        label: '冷やさずに長く置く',
        result: '魚の新せんさを保つ工夫が足りませんでした。',
        point: '魚は新せんさを保つための工夫が必要です。',
        deltas: { freshness: -1 },
      },
      {
        id: 3,
        label: 'とにかく急いで運べばよい',
        result: '時間だけでなく、運び方も考える必要がありました。',
        point: '早く運ぶことと、新せんさを守ることの両方を考えます。',
        deltas: { freshness: 0, efficiency: -1 },
      },
    ],
  },
];

export const ALL_FISHERY_SCENES_MAP: Record<string, SceneData> = {};
for (const s of [...FISHERY_MAIN_SCENES, ...FISHERY_RANDOM_EVENTS]) {
  ALL_FISHERY_SCENES_MAP[s.id] = s;
}

const VALID_FISHERY_STAGES: FisheryStageId[] = [
  'fish_sea',
  'fish_catch_grow',
  'fish_release',
  'fish_deliver',
];

/**
 * Build a full fishery queue consisting of all 11 main scenes in order
 * (海を見る→とる・育てる→海へかえす→届ける) plus 3 non-duplicate
 * stage-appropriate random events woven into the run.
 */
export function buildFisheryQueue(): string[] {
  const usedEvents = new Set<string>();

  const pickEventForStages = (
    stages: FisheryStageId[]
  ): { event: SceneData; stage: FisheryStageId } | null => {
    const shuffledStages = [...stages].sort(() => Math.random() - 0.5);
    for (const stage of shuffledStages) {
      const candidates = FISHERY_RANDOM_EVENTS.filter(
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

  const slot1 = pickEventForStages(['fish_sea']);
  const slot2 = pickEventForStages(['fish_catch_grow', 'fish_release']);
  const slot3 = pickEventForStages(['fish_deliver']);

  const insertsByStage: Partial<Record<FisheryStageId, string>> = {};
  for (const pick of [slot1, slot2, slot3]) {
    if (pick && !insertsByStage[pick.stage]) {
      insertsByStage[pick.stage] = `${pick.event.id}@${pick.stage}`;
    }
  }

  const queue: string[] = [];
  for (const stage of VALID_FISHERY_STAGES) {
    const stageScenes = FISHERY_MAIN_SCENES.filter((s) => s.season === stage);
    const eventEntry = insertsByStage[stage];
    // For fish_deliver, place random event before the final 「港から食卓へ」 scene
    const maxInsertIdx =
      stage === 'fish_deliver'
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

export function resolveFisheryQueueEntry(entry: string): SceneData {
  const [rawId, stageOverride] = entry.split('@');
  const base = ALL_FISHERY_SCENES_MAP[rawId];
  if (!base) {
    throw new Error(`Unknown fishery scene id: ${rawId}`);
  }
  if (
    stageOverride &&
    (VALID_FISHERY_STAGES as string[]).includes(stageOverride)
  ) {
    const st = stageOverride as FisheryStageId;
    return {
      ...base,
      season: st,
      seasonLabel: FISHERY_STAGE_LABELS[st],
    };
  }
  return base;
}

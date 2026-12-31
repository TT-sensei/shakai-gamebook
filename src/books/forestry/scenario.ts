import type {
  ForestryStageId,
  ForestryStatKey,
  SceneData,
  StatMeta,
  StatsState,
} from '../../types';

export const FORESTRY_GAME_TITLE = '林業ゲームブック';
export const FORESTRY_GAME_INTRO =
  'きみは山の村で森を育てる林業の人。木を切って使うことと、森を守ること、その両方を考えながら、何十年もかかる森づくりを体験しよう。';

export const FORESTRY_STAT_INITIAL = 3;

export const FORESTRY_STAT_ORDER: ForestryStatKey[] = [
  'treeGrowth',
  'mountainSafety',
  'wildlife',
  'income',
  'community',
];

export const FORESTRY_STAT_META: Record<ForestryStatKey, StatMeta> = {
  treeGrowth: {
    key: 'treeGrowth',
    label: '木の育ち',
    shortLabel: '木の育ち',
    icon: '🌲',
    color: '#15803d',
    bgColor: '#dcfce7',
  },
  mountainSafety: {
    key: 'mountainSafety',
    label: '山の安全',
    shortLabel: '山の安全',
    icon: '⛰️',
    color: '#0284c7',
    bgColor: '#e0f2fe',
  },
  wildlife: {
    key: 'wildlife',
    label: '生き物',
    shortLabel: '生き物',
    icon: '🦉',
    color: '#65a30d',
    bgColor: '#ecfccb',
  },
  income: {
    key: 'income',
    label: '収入',
    shortLabel: '収入',
    icon: '💰',
    color: '#d97706',
    bgColor: '#fef3c7',
  },
  community: {
    key: 'community',
    label: '地域との協力',
    shortLabel: '地域の協力',
    icon: '🤝',
    color: '#0d9488',
    bgColor: '#ccfbf1',
  },
};

export const FORESTRY_STAGE_LABELS: Record<ForestryStageId, string> = {
  for_know: '森を知る',
  for_grow: '育てる',
  for_use: '切って使う',
  for_connect: 'つなぐ',
};

export const FORESTRY_STAGE_ICONS: Record<ForestryStageId, string> = {
  for_know: '🗺️',
  for_grow: '🌱',
  for_use: '🪵',
  for_connect: '🏡',
};

export const FORESTRY_STAGE_SUBTITLES: Record<ForestryStageId, string> = {
  for_know: '日本の森林のはたらきや、山のようすを確かめよう！',
  for_grow: '苗木を植え、下刈りや間伐で何十年もかけて森を育てよう！',
  for_use: '育った木を安全に切って、くらしに役立つ国産材を届けよう！',
  for_connect: '切ったあとにまた植え、森と村を次の世代へつなごう！',
};

export function createInitialForestryStats(): StatsState {
  return {
    treeGrowth: FORESTRY_STAT_INITIAL,
    mountainSafety: FORESTRY_STAT_INITIAL,
    wildlife: FORESTRY_STAT_INITIAL,
    income: FORESTRY_STAT_INITIAL,
    community: FORESTRY_STAT_INITIAL,
  };
}

export function formatForestryEndingText(): string {
  return '何十年もの長い時間をかけて木を育て、切って使い、また植えてつなぐ林業の工夫によって、私たちのくらしと豊かな森・山の安全が守られています。';
}

export const FORESTRY_MAIN_SCENES: SceneData[] = [
  // === 森を知る ===
  {
    id: 'for_know_forest',
    season: 'for_know',
    seasonLabel: '森を知る',
    title: '日本の森林と森のはたらき',
    body: '山の村で林業の仕事が始まります。この山には、人の手で植えた人工林と、自然のままの天然林があります。まず、どんなことを考えて森づくりの計画を立てますか。',
    image: 'assets/books/forestry/for_know_forest.webp',
    material: {
      heading: '［資料］日本の森林：',
      text: '日本の国土のおよそ3分の2（約67%）は森林です。森は木材を育てるだけでなく、雨水をたくわえ、土砂くずれを防ぎ、二酸化炭素を吸収するはたらきがあります。',
      diagramType: 'for_japan_forest',
    },
    choices: [
      {
        id: 1,
        label: '山の地形や水、生き物のようすを調べて、育てる場所と守る場所を分ける',
        result: '森のさまざまなはたらきを活かしながら、無理のない計画を立てられました。',
        point: '森林には木材を生産するはたらきだけでなく、水をたくわえたり山を守ったりする大切な役割があります。',
        trivia: '森林は「緑のダム」とも呼ばれ、雨水が土にしみこみ、川へ流れ出る量や速さを調整する働きがあります。ただし、大雨では洪水を防ぎきれない場合もあります。',
        deltas: { mountainSafety: 1, wildlife: 1 },
      },
      {
        id: 2,
        label: '収入をふやすため、山の木をすべて同じ種類の木材用に植えかえる',
        result: '木材はそろいますが、生き物のすみかや山の安全に気をつける必要が出てきました。',
        point: '木材づくりだけでなく、自然の森や生き物とのバランスも考えることが大切です。',
        deltas: { income: 1, wildlife: -1, mountainSafety: -1 },
      },
      {
        id: 3,
        label: '木はまったく切らず、手入れもせずそのままにする',
        result: '森が暗くこみ合ってしまい、村の収入や手入れの仕組みが止まってしまいました。',
        point: '人工林は人が手入れをしないと木が細くなり、地面の草も減って土砂くずれが起きやすくなります。',
        deltas: { income: -1, treeGrowth: -1 },
      },
    ],
  },
  {
    id: 'for_know_plan',
    season: 'for_know',
    seasonLabel: '森を知る',
    title: '植える木と場所をえらぶ',
    body: 'これから新しく苗木を植える場所を決めようとしています。日当たりや土の湿り気、斜面の角度は場所によってちがいます。どう決めますか。',
    image: 'assets/books/forestry/for_know_plan.webp',
    choices: [
      {
        id: 1,
        label: '土地の条件に合わせて、スギ・ヒノキや広葉樹を適した場所に植える',
        result: '山の条件に合った木をえらび、元気に育つ見通しが立ちました。',
        point: 'スギは水分の多い谷あい、ヒノキは水はけのよい尾根寄りなど、木の種類によって合う場所がちがいます。',
        trivia: 'スギやヒノキはまっすぐ育ち加工しやすいため、日本の家の柱や板として昔から大切に育てられてきました。',
        deltas: { treeGrowth: 1, wildlife: 1 },
      },
      {
        id: 2,
        label: '作業しやすいように、道に近い場所だけにまとめて植える',
        result: '作業は楽でしたが、急な斜面の土を守る工夫が足りませんでした。',
        point: '作業のしやすさだけでなく、山全体の安全や育ちやすさを見て計画します。',
        deltas: { income: 1, mountainSafety: -1 },
      },
      {
        id: 3,
        label: '土地のようすは調べず、いちばん安い苗木だけを一気に植える',
        result: '土地に合わない場所では、苗木がうまく根づきませんでした。',
        point: '何十年もかけて育てる森づくりでは、最初の場所えらびがとても大切です。',
        deltas: { treeGrowth: -1, income: -1 },
      },
    ],
  },

  // === 育てる ===
  {
    id: 'for_grow_plant',
    season: 'for_grow',
    seasonLabel: '育てる',
    title: '苗木を植えて下刈りをする',
    body: '植えたばかりの小さな苗木のまわりに、夏になると背の高い雑草がぐんぐん伸びてきました。このままでは苗木に日光が当たりません。どうしますか。',
    image: 'assets/books/forestry/for_grow_plant.webp',
    choices: [
      {
        id: 1,
        label: '地域の仲間と協力して、苗木を傷つけないようていねいに下刈りをする',
        result: '苗木にたっぷり光が当たり、まっすぐ元気に伸び始めました。',
        point: '苗木を植えてから数年間は、まわりの草を刈る「下刈り」を毎年くり返して木を守ります。',
        trivia: '夏の下刈りはとても大変な作業ですが、5〜6年続けると苗木が草より高くなり、ぐんと育ちやすくなります。',
        deltas: { treeGrowth: 1, community: 1 },
      },
      {
        id: 2,
        label: '手間をへらすため、草を刈らずに自然の競争にまかせる',
        result: '雑草につるや影でおおわれ、多くの苗木が育ちにくくなりました。',
        point: '小さい時期の手入れを省くと、何十年後に良い木材に育てるのがむずかしくなります。',
        deltas: { treeGrowth: -1, income: -1 },
      },
      {
        id: 3,
        label: '強い薬を山全体にまいて、草をすべてかれさせる',
        result: '草は減りましたが、山の川や生き物への影響が心配になりました。',
        point: '森の作業では、山の水や生き物のくらしを守ることも大切です。',
        deltas: { wildlife: -1, mountainSafety: -1 },
      },
    ],
  },
  {
    id: 'for_grow_thinning',
    season: 'for_grow',
    seasonLabel: '育てる',
    title: '木がこみ合ってきた（間伐）',
    body: '植えてから20年ほどたち、木が大きく育って枝どうしがぶつかり合うようになりました。森の中が暗くなり、地面の草も減っています。どうしますか。',
    image: 'assets/books/forestry/for_grow_thinning.webp',
    choices: [
      {
        id: 1,
        label: 'こみ合った木を一部切る「間伐」を行い、切った木も間伐材として活用する',
        result: '森に光が差しこみ、残った木が太く育ち、地面の草や生き物も元気になりました。',
        point: '「間伐（かんばつ）」をすると森の中に光が入り、下草が育ちやすくなります。下草や落ち葉が地面を覆うことで、雨による土の流出を抑える働きがあります。',
        trivia: '間伐で切った木（間伐材）は、わりばし・紙・ベンチ・燃料のペレットなど、さまざまな製品に利用されることがあります。',
        deltas: { treeGrowth: 1, mountainSafety: 1, income: 1 },
      },
      {
        id: 2,
        label: 'せっかく育てた木がもったいないので、1本も切らずに残す',
        result: '木が細く弱くなり、地面が暗くやせて大雨に弱い森になってしまいました。',
        point: '木を元気に育てるためには、途中で数を間引く「間伐」が欠かせません。',
        deltas: { treeGrowth: -1, mountainSafety: -1 },
      },
      {
        id: 3,
        label: '間伐はするが、切った木はそのまま谷に捨てて帰る',
        result: '切った木が川の流れをふさぎ、大雨のときの危険が高まりました。',
        point: '切った木を安全に片づけたり、資源として使ったりすることも大切な仕事です。',
        deltas: { mountainSafety: -1, community: -1 },
      },
    ],
  },

  // === 切って使う ===
  {
    id: 'for_use_harvest',
    season: 'for_use',
    seasonLabel: '切って使う',
    title: '50年育った木を切る',
    body: '植えてから50年。いよいよ立派に育った木を収穫（主伐）するときが来ました。山の安全や生き物を守りながら、どう木を切って運び出しますか。',
    image: 'assets/books/forestry/for_use_harvest.webp',
    choices: [
      {
        id: 1,
        label: '急な斜面や川べりの木は残し、安全な林道を使って計画的に切り出す',
        result: '山の安全と生き物のすみかを守りながら、良質な丸太を届けられました。',
        point: '山全体のバランスを考え、崩れにくい範囲で計画的に切ることで、林業と自然保護を両立できます。',
        trivia: 'スギやヒノキが家の柱になる太さに育つまでには、およそ40〜60年もの長い年月がかかります。',
        deltas: { income: 1, mountainSafety: 1 },
      },
      {
        id: 2,
        label: '利益をふやすため、山の斜面じゅうの木を一度に全部切りはらう',
        result: 'たくさんの丸太は得られましたが、むき出しの斜面が大雨で崩れやすくなりました。',
        point: '一度に広い範囲をすべて切ると、山の保水力が下がり、生き物のすみかも失われます。',
        deltas: { income: 1, mountainSafety: -1, wildlife: -1 },
      },
      {
        id: 3,
        label: '道づくりや安全確認を省いて、急いで切り出す',
        result: '作業の危険が増え、丸太にも傷がついてしまいました。',
        point: '山の作業では、安全確認とていねいな運び出しが品質と収入につながります。',
        deltas: { mountainSafety: -1, income: -1 },
      },
    ],
  },
  {
    id: 'for_use_wood',
    season: 'for_use',
    seasonLabel: '切って使う',
    title: '国産材をとどける工夫',
    body: '切り出した日本の木（国産材）を、もっと多くの人に使ってもらいたいと考えています。外国から安く輸入される木材も多い中、どんな工夫をしますか。',
    image: 'assets/books/forestry/for_use_wood.webp',
    material: {
      heading: '［資料］木材の自給率：',
      text: '日本の木材自給率は、一時は約18%まで下がりましたが、国産材を使う工夫が広がり、近年は約40%台まで回復してきています（林野庁「森林・林業白書」より）。',
      diagramType: 'for_self_sufficiency',
    },
    choices: [
      {
        id: 1,
        label: '地元の製材所や大工さんと協力し、家や学校の机など地域の木の魅力を広める',
        result: '地域の木のぬくもりや強さが喜ばれ、国産材を使う人が増えました。',
        point: '国産材を使うことは、林業を支え、日本の森を元気に保つことにつながります。',
        trivia: '木は切られたあとも、家や家具として使われているあいだ、吸収した二酸化炭素をため続けます。',
        deltas: { income: 1, community: 1 },
      },
      {
        id: 2,
        label: '丸太のまま安く売るだけにして、使い道は考えない',
        result: '十分に収入が増えず、森の手入れにかける費用が足りなくなりました。',
        point: '木を加工したり、くらしの中での使い道を広げたりする工夫が大切です。',
        deltas: { income: -1 },
      },
      {
        id: 3,
        label: '外国産材にまけないよう、手入れの費用をけずって値段だけを下げる',
        result: '森の手入れが追いつかなくなり、木の育ちが落ちてしまいました。',
        point: '安さだけでなく、森を守り続けられる適正な価格と品質を伝えることが大切です。',
        deltas: { treeGrowth: -1, community: -1 },
      },
    ],
  },

  // === つなぐ ===
  {
    id: 'for_connect_replant',
    season: 'for_connect',
    seasonLabel: 'つなぐ',
    title: '切ったあとの山をどうする？',
    body: '木を切り出したあとの斜面が広がっています。このままにしておくと土が流れやすくなります。次の50年を見すえて、どうしますか。',
    image: 'assets/books/forestry/for_connect_replant.webp',
    choices: [
      {
        id: 1,
        label: '切ったあとに新しい苗木を植え直す「再造林」を行い、次の森を育て始める',
        result: '新しい苗木が根を張り、次の世代につながる森づくりが始まりました。',
        point: '「植える→育てる→切る→使う→また植える」という循環（じゅんかん）が、持続可能な林業の基本です。',
        trivia: '近年は、成長が早くて花粉の少ない苗木を植える工夫も進んでいます。',
        deltas: { treeGrowth: 1, mountainSafety: 1, wildlife: 1 },
      },
      {
        id: 2,
        label: '植え直すには費用がかかるので、しばらくそのまま放置する',
        result: '雨がふるたびに土が流れ出し、山の安全が心配になりました。',
        point: '切ったあとに森を戻す取り組みをしないと、山が荒れて災害の危険が高まります。',
        deltas: { mountainSafety: -1, treeGrowth: -1 },
      },
      {
        id: 3,
        label: '費用をおさえるため、ごく一部だけ植えて残りはそのままにする',
        result: '森の回復に長い時間がかかり、次の世代の資源が少なくなりました。',
        point: '地域や国の仕組みも活用しながら、計画的に森を再生することが大切です。',
        deltas: { treeGrowth: -1 },
      },
    ],
  },
  {
    id: 'for_connect_future',
    season: 'for_connect',
    seasonLabel: 'つなぐ',
    title: '森と村を次の世代へ',
    body: '山の村では、林業を続ける若い人が減っています。これからも森を守り、木を活かしていくために、地域や町の人とどうつながりますか。',
    image: 'assets/books/forestry/for_connect_future.webp',
    choices: [
      {
        id: 1,
        label: '川下の町の人や子どもたちと植樹体験や木工教室を開き、森の大切さを共有する',
        result: '川上の森と川下の町のつながりが深まり、森を応援する仲間が増えました。',
        point: '森は山の村だけでなく、きれいな水や安全な暮らしを通じて、川下の町ともつながっています。',
        trivia: '「木育（もくいく）」といって、子どもたちが木のおもちゃや森の体験を通して森林に親しむ活動が広がっています。',
        deltas: { community: 1, wildlife: 1, income: 1 },
      },
      {
        id: 2,
        label: '山の仕事は村の人だけで静かに続け、外の人とは関わらない',
        result: '森の大切さが町の人になかなか伝わらず、人手不足が続きました。',
        point: '森を守るには、地域の外の人にも林業の役割を知ってもらうことが力になります。',
        deltas: { community: -1 },
      },
      {
        id: 3,
        label: '林業をやめて、山をすべて観光用の道路に変える',
        result: '森と生き物が減り、山が水をたくわえる力も弱くなってしまいました。',
        point: '森の恵みを活かすことと、自然や山の安全を守ることの両立が大切です。',
        deltas: { wildlife: -1, mountainSafety: -1 },
      },
    ],
  },
];

export const FORESTRY_RANDOM_EVENTS: SceneData[] = [
  {
    id: 'for_event_rain',
    season: 'for_grow',
    seasonLabel: '育てる',
    allowedSeasons: ['for_know', 'for_grow', 'for_use'],
    isRandomEvent: true,
    title: '山に大雨がふった',
    body: '強い雨が続き、林道の排水溝（はいすいこう）に落ち葉や枝がたまってきました。このままでは道が崩れるかもしれません。どうしますか。',
    image: 'assets/books/forestry/for_event_rain.webp',
    choices: [
      {
        id: 1,
        label: '安全な場所から状況を確認し、雨が弱まってから排水溝などを点検する',
        result: '水が安全に流れ、林道や斜面の崩れを防げました。',
        point: '日ごろの点検と早めの手入れが、山の安全と林業の道を守ります。',
        deltas: { mountainSafety: 1, community: 1 },
      },
      {
        id: 2,
        label: '雨がやむまで何日もほったらかしにする',
        result: 'あふれた水で林道の一部がえぐれてしまい、修理が必要になりました。',
        point: '水の流れを管理することは、山崩れを防ぐうえでとても大切です。',
        deltas: { mountainSafety: -1, income: -1 },
      },
      {
        id: 3,
        label: '大雨のさなかに無理をして斜面へ見に行く',
        result: '足元がすべりやすく、大変危険な目に合いました。',
        point: 'どんなときも、まず人の命と安全を最優先に行動します。',
        deltas: { mountainSafety: -1 },
      },
    ],
  },
  {
    id: 'for_event_deer',
    season: 'for_grow',
    seasonLabel: '育てる',
    allowedSeasons: ['for_grow', 'for_connect'],
    isRandomEvent: true,
    title: 'シカが苗木を食べている',
    body: 'せっかく植えた若い苗木の芽や皮を、野生のシカが食べに来るようになりました。森の生き物とのバランスを考えながら、どう対応しますか。',
    image: 'assets/books/forestry/for_event_deer.webp',
    choices: [
      {
        id: 1,
        label: '苗木を守る保護ネットや柵を設置し、地域で生き物の増え方も調べる',
        result: '苗木がしっかり守られ、生き物との共存のしかたも考えられました。',
        point: '保護ネットなどの工夫と地域での協力により、苗木を守りながら森の生態系を保てます。',
        deltas: { treeGrowth: 1, wildlife: 1 },
      },
      {
        id: 2,
        label: '何も対策せず、食べられるままにしておく',
        result: '若い苗木の多くが枯れてしまい、森の育ちが大きく遅れました。',
        point: '苗木を守る工夫をしないと、次の世代の森が育ちにくくなります。',
        deltas: { treeGrowth: -1 },
      },
      {
        id: 3,
        label: '山全体の生き物をすべて追い出そうとする',
        result: '森の生態系のバランスがくずれ、虫や植物のようすも変わってしまいました。',
        point: '森はたくさんの生き物が支え合ってできています。共存とバランスが大切です。',
        deltas: { wildlife: -1, community: -1 },
      },
    ],
  },
  {
    id: 'for_event_machine',
    season: 'for_use',
    seasonLabel: '切って使う',
    allowedSeasons: ['for_use'],
    isRandomEvent: true,
    title: '新しい林業機械の導入',
    body: '木を切る・枝を払う・長さをそろえる作業を1台で安全に行える「高性能林業機械」を、地域の森林組合で共同導入する話が出ました。どうしますか。',
    image: 'assets/books/forestry/for_event_machine.webp',
    choices: [
      {
        id: 1,
        label: '地域の仲間と共同で使い、安全研修も受けて効率よく活用する',
        result: '作業の危険が減り、みんなで助け合いながら木材を届けられるようになりました。',
        point: '高性能林業機械を地域で協力して使うと、安全性と作業効率の両方が高まります。',
        deltas: { income: 1, mountainSafety: 1, community: 1 },
      },
      {
        id: 2,
        label: '機械は使わず、すべて手作業だけで無理に続ける',
        result: '作業の負担が大きく、人手不足で計画が遅れてしまいました。',
        point: '新しい機械や技術を安全に取り入れることも、林業を続ける工夫です。',
        deltas: { income: -1, mountainSafety: -1 },
      },
      {
        id: 3,
        label: '大きな機械を入れるため、山の斜面をむやみにけずりすぎる',
        result: '斜面が崩れやすくなり、森の自然にも負担がかかりました。',
        point: '機械を使うときも、山の地形や自然を守る道づくりが大切です。',
        deltas: { mountainSafety: -1, wildlife: -1 },
      },
    ],
  },
  {
    id: 'for_event_school',
    season: 'for_connect',
    seasonLabel: 'つなぐ',
    allowedSeasons: ['for_grow', 'for_connect'],
    isRandomEvent: true,
    title: '町の小学生が見学に来た',
    body: '近くの町の小学5年生たちが、社会科の学習で森の見学にやってきました。林業の仕事をどう伝えますか。',
    image: 'assets/books/forestry/for_event_school.webp',
    choices: [
      {
        id: 1,
        label: '木の年輪や間伐のようすを見せ、木を切って使うことと森を守るつながりを話す',
        result: '子どもたちが「日本の木を大切に使いたい！」と目を輝かせてくれました。',
        point: '林業の工夫を知ってもらうことが、未来の森を応援する人を増やします。',
        deltas: { community: 1, treeGrowth: 1 },
      },
      {
        id: 2,
        label: '忙しいので、山の入口から遠くを見るだけで帰ってもらう',
        result: '林業の本当の工夫や森の大切さが十分には伝わりませんでした。',
        point: '実際に森を見て体験してもらうことは、地域との協力を広げる大切な機会です。',
        deltas: { community: -1 },
      },
      {
        id: 3,
        label: '「木は絶対に切ってはいけない」とだけ説明する',
        result: '木を育てて使う林業の循環（じゅんかん）が正しく伝わりませんでした。',
        point: '適切に木を切って使い、また植えて育てることで森は元気に保たれます。',
        deltas: { income: -1, community: -1 },
      },
    ],
  },
];

export const ALL_FORESTRY_SCENES_MAP: Record<string, SceneData> = {};
for (const s of [...FORESTRY_MAIN_SCENES, ...FORESTRY_RANDOM_EVENTS]) {
  ALL_FORESTRY_SCENES_MAP[s.id] = s;
}

const VALID_FORESTRY_STAGES: ForestryStageId[] = [
  'for_know',
  'for_grow',
  'for_use',
  'for_connect',
];

/**
 * Build a full forestry queue consisting of all 8 main scenes in order
 * (森を知る→育てる→切って使う→つなぐ) plus 3 non-duplicate
 * stage-appropriate random events woven into the run.
 */
export function buildForestryQueue(): string[] {
  const usedEvents = new Set<string>();

  const pickEventForStages = (
    stages: ForestryStageId[]
  ): { event: SceneData; stage: ForestryStageId } | null => {
    const shuffledStages = [...stages].sort(() => Math.random() - 0.5);
    for (const stage of shuffledStages) {
      const candidates = FORESTRY_RANDOM_EVENTS.filter(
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

  const slot1 = pickEventForStages(['for_grow']);
  const slot2 = pickEventForStages(['for_use']);
  const slot3 = pickEventForStages(['for_connect']);

  const insertsByStage: Partial<Record<ForestryStageId, string>> = {};
  for (const pick of [slot1, slot2, slot3]) {
    if (pick && !insertsByStage[pick.stage]) {
      insertsByStage[pick.stage] = `${pick.event.id}@${pick.stage}`;
    }
  }

  const queue: string[] = [];
  for (const stage of VALID_FORESTRY_STAGES) {
    const stageScenes = FORESTRY_MAIN_SCENES.filter((s) => s.season === stage);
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

export function resolveForestryQueueEntry(entry: string): SceneData {
  const [rawId, stageOverride] = entry.split('@');
  const base = ALL_FORESTRY_SCENES_MAP[rawId];
  if (!base) {
    throw new Error(`Unknown forestry scene id: ${rawId}`);
  }
  if (
    stageOverride &&
    (VALID_FORESTRY_STAGES as string[]).includes(stageOverride)
  ) {
    const st = stageOverride as ForestryStageId;
    return {
      ...base,
      season: st,
      seasonLabel: FORESTRY_STAGE_LABELS[st],
    };
  }
  return base;
}

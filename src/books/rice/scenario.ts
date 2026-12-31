import type {
  RiceStageId,
  RiceStatKey,
  SceneData,
  StatMeta,
  StatsState,
} from '../../types';

export const GAME_TITLE = '米づくりゲームブック';
export const GAME_INTRO =
  'きみは米農家。春の準備から秋の収穫まで、一年間の判断を体験しよう。';

export const STAT_MIN = 0;
export const STAT_MAX = 5;
export const STAT_INITIAL = 3;

export const STAT_ORDER: RiceStatKey[] = [
  'water',
  'growth',
  'efficiency',
  'community',
  'quality',
];

export const STAT_META: Record<RiceStatKey, StatMeta> = {
  water: {
    key: 'water',
    label: '水管理',
    shortLabel: '水管理',
    icon: '💧',
    color: '#0284c7',
    bgColor: '#e0f2fe',
  },
  growth: {
    key: 'growth',
    label: '稲の育ち',
    shortLabel: '稲の育ち',
    icon: '🌱',
    color: '#16a34a',
    bgColor: '#dcfce7',
  },
  efficiency: {
    key: 'efficiency',
    label: '作業効率',
    shortLabel: '作業効率',
    icon: '⚙️',
    color: '#d97706',
    bgColor: '#fef3c7',
  },
  community: {
    key: 'community',
    label: '地域との協力',
    shortLabel: '地域協力',
    icon: '🤝',
    color: '#db2777',
    bgColor: '#fce7f3',
  },
  quality: {
    key: 'quality',
    label: '米の品質',
    shortLabel: '米の品質',
    icon: '🌾',
    color: '#b45309',
    bgColor: '#ffedd5',
  },
};

export const SEASON_LABELS: Record<RiceStageId, string> = {
  spring: '春',
  summer: '夏',
  autumn: '秋',
  post: '収穫後',
};

export const SEASON_ICONS: Record<RiceStageId, string> = {
  spring: '🌸',
  summer: '☀️',
  autumn: '🌾',
  post: '🍚',
};

export function createInitialStats(): StatsState {
  return {
    water: STAT_INITIAL,
    growth: STAT_INITIAL,
    efficiency: STAT_INITIAL,
    community: STAT_INITIAL,
    quality: STAT_INITIAL,
  };
}

export function formatEndingText(experiencedCount: number): string {
  return `一年間、あなたはたくさんの判断をしながら米づくりを進めました。今回は ${experiencedCount} 件のできごとを経験しました。`;
}

export const MAIN_SCENES: SceneData[] = [
  // === 春 ===
  {
    id: 'spring_start',
    season: 'spring',
    seasonLabel: '春',
    title: '米どころの春',
    body: 'ここは、川の水が豊かで、平らな土地が広がる米どころです。田んぼの水は、山に降った雨や雪どけ水が、川や用水路を通って届きます。春のはじめ、まず何を考えますか。',
    image: 'assets/books/rice/spring_start.webp',
    material: {
      heading: '［資料］この土地の自然：',
      text: '地形＝平らな土地が広がっている／水＝雪どけ水が、川や用水路を流れる／気温＝昼は暑く、夜は涼しい（昼夜の気温差も、米の育ちに関係する条件の一つです。）',
      diagramType: 'land',
    },
    choices: [
      {
        id: 1,
        label: '用水路や田んぼの状態を確認し、地域で水の使い方を相談する',
        result:
          '水は地域みんなで使うものです。順番や量を相談しておくことで、一年の米づくりがスムーズに始まります。',
        point:
          '田んぼの水は、川や用水路を通って届きます。地域で分け合って使う仕組みがあります。',
        trivia:
          '平らな土地と豊かな水は、米づくりに合った条件です。新潟県の越後平野や山形県の庄内平野は、米どころとして知られています。',
        deltas: { water: 1, community: 1 },
      },
      {
        id: 2,
        label: '自分の田んぼに、できるだけ早く水を入れる',
        result:
          '自分の田んぼは早く始められましたが、下流の田んぼに水が届きにくくなりました。',
        point:
          '水の使い方には順番や決まりがあり、地域で協力することが大切です。',
        deltas: { water: 1, community: -1 },
      },
      {
        id: 3,
        label: '水のことは考えず、苗づくりから始める',
        result:
          '田植えの時期になって、水の準備が遅れていることに気づきました。',
        point: '米づくりは、水の準備から始まっています。',
        deltas: { water: -1, community: 0 },
      },
    ],
  },
  {
    id: 'spring_seedling',
    season: 'spring',
    seasonLabel: '春',
    title: '苗づくり',
    body: '春になりました。種もみをまき、田植えまで苗を育てます。温度や水の量を見ながら、どんな育て方をするか考えます。',
    image: 'assets/books/rice/spring_seedling.webp',
    choices: [
      {
        id: 1,
        label: '水の量をこまめに確認し、温度も見ながら育てる',
        result:
          '苗の状態に合わせて管理でき、田植えに向けて順調に育ちました。',
        point: '育苗では温度や水分などを調整しながら苗を育てます。',
        trivia:
          '苗は、田植えまでのおよそ3週間、温度と水を調整しながら育てます。',
        deltas: { water: 1, growth: 1 },
      },
      {
        id: 2,
        label: '水を多めにして、温度はあまり気にしない',
        result: '水分は保てましたが、温度の変化への対応が遅れました。',
        point: '苗は温度や水分など、いくつかの条件を見ながら育てます。',
        deltas: { water: 1, growth: -1 },
      },
      {
        id: 3,
        label: '水やりを控えめにして、苗の様子を見る',
        result:
          '苗の状態を見ながら調整しましたが、水分が不足する場面もありました。',
        point: '苗の様子を確かめながら、水分を調整することが大切です。',
        deltas: { water: -1, growth: 0 },
      },
    ],
  },
  {
    id: 'spring_plowing',
    season: 'spring',
    seasonLabel: '春',
    title: '田起こし・代かき',
    body: '田んぼの土を耕し、水を入れて平らにする「代かき」を行います。田面の状態を見ながら、どのように進めるか考えます。',
    image: 'assets/books/rice/spring_plowing.webp',
    choices: [
      {
        id: 1,
        label: 'トラクターで田起こし・代かきを行う',
        result: '機械の力で広い田んぼを効率よく整えることができました。',
        point:
          '現在の米づくりでは、田起こしや代かきにトラクターが使われています。',
        deltas: { efficiency: 1, growth: 0 },
      },
      {
        id: 2,
        label: '田面の高低や土の状態を確認して仕上げる',
        result:
          '時間はかかりましたが、田面の状態を確かめながら仕上げることができました。',
        point:
          '代かきには、田面を平らにし、水を保ちやすくする役割があります。',
        trivia:
          '代かきで田面を平らにすると、水の深さがそろい、苗が同じように育ちます。',
        deltas: { efficiency: -1, growth: 1 },
      },
      {
        id: 3,
        label: '昨年と同じ設定で進め、仕上がりは最後に確認する',
        result:
          '作業は進みましたが、田んぼごとの状態を途中で調整する機会が少なくなりました。',
        point:
          '田んぼの状態や天候などに合わせて作業を調整することもあります。',
        deltas: { efficiency: 1, growth: -1 },
      },
    ],
  },
  {
    id: 'spring_planting',
    season: 'spring',
    seasonLabel: '春',
    title: '田植え',
    body: '育てた苗を田んぼに植える時期になりました。機械と人の手、それぞれの使い方を考えて進めます。',
    image: 'assets/books/rice/spring_planting.webp',
    choices: [
      {
        id: 1,
        label: '田植え機で植える',
        result: '広い面積を機械で植えることができました。',
        point: '現在の田植えは、田植え機で行うことが多くなっています。',
        deltas: { efficiency: 1, community: 0 },
      },
      {
        id: 2,
        label: '機械で植えたあと、植え残しを手で植える',
        result:
          '機械で植えたあと、機械では植えにくい場所を手で補いました。',
        point:
          '田んぼの端など、機械で植えにくい場所は手植えをすることがあります。',
        trivia:
          '昔は家族総出で何日もかかった田植えも、田植え機では1日で終わることがあります。',
        deltas: { efficiency: 1, community: 0 },
      },
      {
        id: 3,
        label: '近所の農家と機械を順番に使い合い、協力して植える',
        result:
          '時間の調整は必要でしたが、機械の費用を分け合い、地域の助け合いも深まりました。',
        point:
          '機械を共同で使うなど、地域で協力して米づくりを進める方法もあります。',
        deltas: { community: 1, efficiency: 0 },
      },
    ],
  },

  // === 夏 ===
  {
    id: 'summer_water',
    season: 'summer',
    seasonLabel: '夏',
    title: '水管理',
    body: '夏になり、稲が育っています。水はいつも同じ量ではなく、生育の段階や天候を見ながら管理します。今の田んぼをどうするか考えます。',
    image: 'assets/books/rice/summer_water.webp',
    material: {
      heading: '［資料］稲の育ちと水：',
      diagramType: 'water_growth',
    },
    choices: [
      {
        id: 1,
        label: '生育の段階に合わせて水深を調整する',
        result: '稲の状態を見ながら水を調整し、生育を支えることができました。',
        point:
          '水田では、生育に応じて水の量を変えます。中干しや落水を行う時期もあります。',
        trivia:
          '稲は、穂が出る前後がいちばん水を必要とします。実るころには水を落として、田を乾かします。',
        deltas: { water: 1, growth: 1 },
      },
      {
        id: 2,
        label: '水を切らさないよう、できるだけ水をためておく',
        result: '水は確保できましたが、生育段階に合わない水管理になりました。',
        point:
          '水は多ければよいわけではなく、生育段階に応じた管理が必要です。',
        deltas: { water: 0, growth: -1 },
      },
      {
        id: 3,
        label: '雨や田んぼの状態を見て、水を入れたり抜いたりする',
        result:
          '天候に合わせて水を調整できましたが、こまめな確認が必要でした。',
        point: '水管理では、天候や稲の状態を見ながら調整します。',
        deltas: { water: 1, growth: 0 },
      },
    ],
  },
  {
    id: 'summer_growth',
    season: 'summer',
    seasonLabel: '夏',
    title: '稲の成長確認',
    body: '稲の生育が進み、穂が出る時期が近づいてきました。田んぼの様子をどう確かめるか考えます。',
    image: 'assets/books/rice/summer_growth.webp',
    choices: [
      {
        id: 1,
        label: '毎日田んぼを見に行く',
        result: '小さな変化にも早く気づくことができました。',
        point: 'こまめな観察が、トラブルの早期発見につながります。',
        trivia: '稲は、収穫のころには背丈がおよそ1mほどになります。',
        deltas: { growth: 1, efficiency: -1 },
      },
      {
        id: 2,
        label: '数日おきに様子を見る',
        result:
          '大きな問題はなかったものの、変化に気づくのが少し遅れました。',
        point: '観察の間隔が空くと、変化を見逃すことがあります。',
        deltas: { growth: 0, efficiency: 0 },
      },
      {
        id: 3,
        label: 'センサーのデータで確認する',
        result: '数値で状態を把握でき、効率よく確認することができました。',
        point: '技術を使うことで、田んぼに行かなくても状態を知ることができます。',
        deltas: { growth: 1, efficiency: 1 },
      },
    ],
  },

  // === 秋 ===
  {
    id: 'autumn_timing',
    season: 'autumn',
    seasonLabel: '秋',
    title: '収穫時期の判断',
    body: '稲穂が黄金色になってきました。天気予報を見ながら、収穫の時期を判断します。',
    image: 'assets/books/rice/autumn_timing.webp',
    material: {
      heading: '［資料］天気と稲の様子：',
      diagramType: 'weather_rice',
    },
    choices: [
      {
        id: 1,
        label: '予定通りの日に収穫する',
        result:
          '計画通りに進みましたが、直前の天候の変化には対応できませんでした。',
        point: '予定だけでなく、その時々の天候の確認も大切です。',
        deltas: { growth: -1, quality: -1 },
      },
      {
        id: 2,
        label: '天気予報と稲の状態を見て日を決める',
        result: '天候の良いタイミングで、質の良い収穫を行うことができました。',
        point: '複数の情報を見て判断することで、良い結果につながりやすくなります。',
        trivia:
          '籾（もみ）の85〜90%程度が黄化したころが、刈り取りの目安とされています。',
        deltas: { growth: 1, quality: 1 },
      },
      {
        id: 3,
        label: '少し早めに収穫してしまう',
        result: '雨は避けられましたが、稲が十分に実りきっていませんでした。',
        point: '早すぎる判断にも、別の課題が生まれることがあります。',
        deltas: { growth: -1, quality: -1 },
      },
    ],
  },
  {
    id: 'autumn_harvest',
    season: 'autumn',
    seasonLabel: '秋',
    title: '稲刈り',
    body: '稲が実り、収穫の時期になりました。田んぼの状態や使える機械、人手などを考えて、どのように収穫するか決めます。',
    image: 'assets/books/rice/autumn_harvest.webp',
    choices: [
      {
        id: 1,
        label: 'コンバインで刈り取り、脱穀まで続けて行う',
        result: '刈り取りと脱穀を続けて行うことができました。',
        point:
          'コンバインは稲を刈り取り、その場で脱穀して、もみを集めます。',
        deltas: { efficiency: 1, quality: 0 },
      },
      {
        id: 2,
        label: 'コンバインを点検し、稲の状態も確認してから始める',
        result: '機械と稲の状態を確認してから、収穫作業を進めました。',
        point:
          'コンバインは刈り取りと脱穀を続けて行えます。安全に使うため、点検や整備も重要です。',
        trivia:
          'コンバインは、刈り取り・脱穀・選別を一度に行える機械です。',
        deltas: { efficiency: 1, quality: 1 },
      },
      {
        id: 3,
        label: '機械が入りにくい場所は、鎌で刈り取る',
        result: '機械では刈りにくい場所を、人の手で収穫しました。',
        point:
          '現在でも、機械が作業できない場所などでは手刈りをすることがあります。',
        deltas: { efficiency: -1, community: 1 },
      },
    ],
  },

  // === 収穫後 ===
  {
    id: 'post_drying',
    season: 'post',
    seasonLabel: '収穫後',
    title: '乾燥・もみすり',
    body: '収穫したもみには水分が多く含まれています。乾燥させ、もみすりをして玄米にするまでの進め方を考えます。',
    image: 'assets/books/rice/post_drying.webp',
    choices: [
      {
        id: 1,
        label: '乾燥機で一気に高温で乾燥させる',
        result: '乾燥は早く進みましたが、米粒に負担がかかりました。',
        point:
          '高水分のもみを急速に乾燥すると、胴割れなど品質低下につながることがあります。',
        deltas: { quality: -1, efficiency: 1 },
      },
      {
        id: 2,
        label: 'もみの水分を確認し、適切な温度と時間で乾燥する',
        result: 'もみの水分を確認しながら、適切な状態に仕上げました。',
        point:
          '乾燥では、急ぎすぎたり乾燥しすぎたりしないよう管理します。',
        trivia:
          '収穫したばかりのもみは水分が約25%。保存やおいしさのため、約15%まで乾燥させます。',
        deltas: { quality: 1, efficiency: 0 },
      },
      {
        id: 3,
        label: '乾燥の状態を確認せず、機械の設定だけで進める',
        result:
          '作業は進みましたが、もみの状態に合わせた調整ができませんでした。',
        point:
          '乾燥は、もみの水分や仕上がりを確認しながら行うことが大切です。',
        deltas: { quality: -1, efficiency: 1 },
      },
    ],
  },
  {
    id: 'post_shipping',
    season: 'post',
    seasonLabel: '収穫後',
    title: '出荷',
    body: '玄米などに仕上がった米は、集荷・販売などの仕組みを通って消費者へ届きます。どのように届けるか考えます。',
    image: 'assets/books/rice/post_shipping.webp',
    choices: [
      {
        id: 1,
        label: '集荷業者や農協などを通して出荷する',
        result: '集荷の仕組みを通して、次の流通段階へ米を届けました。',
        point:
          '米は生産者だけでなく、集荷・販売など多くの仕組みに支えられています。',
        deltas: { community: 1, quality: 0 },
      },
      {
        id: 2,
        label: '自分で販売先を決めて、直接販売する',
        result: '販売先とやり取りしながら、米を届けました。',
        point:
          '米の販売方法には、集荷を通す方法だけでなく、直接販売などもあります。',
        deltas: { community: 1, quality: 0 },
      },
      {
        id: 3,
        label: '品質や出荷条件を確認してから、次の流通へ届ける',
        result: '米の状態を確認してから、次の流通へ届けました。',
        point:
          '米は品質や出荷条件を確認しながら、集荷・販売などの流通へ進みます。',
        trivia:
          '日本で食べられている米は、ほぼすべて日本で作られています（米の自給率はほぼ100%。農林水産省の資料より）。',
        deltas: { quality: 1, efficiency: 0 },
      },
    ],
  },
  {
    id: 'post_inspection',
    season: 'post',
    seasonLabel: '収穫後',
    title: '検査、そして食卓へ',
    body: '出荷した米は、検査を受けて等級がつけられ、精米されて店に並び、私たちの食卓に届きます。最後に、どんなことを大切にしますか。',
    image: 'assets/books/rice/post_inspection.webp',
    choices: [
      {
        id: 1,
        label: '品質や等級を正しく検査し、食べる人に情報が伝わるようにする',
        result:
          '検査で品質が確かめられた米は、安心して買ってもらえます。作った人の情報が伝わる工夫もされています。',
        point:
          '米は農産物検査で等級がつけられ、品質が確かめられてから消費者に届きます。',
        trivia:
          '米の等級は1等・2等・3等などがあり、粒のそろい方や水分などで決まります。',
        deltas: { quality: 1, community: 1 },
      },
      {
        id: 2,
        label: 'できるだけ早く出荷し、検査は最小限にする',
        result: '早く届きましたが、品質にばらつきが出てしまいました。',
        point:
          '検査は、品質をそろえ、安心を届けるための大切な仕事です。',
        deltas: { efficiency: 1, quality: -1 },
      },
      {
        id: 3,
        label: '自分で精米して、近所の人にだけ分ける',
        result:
          '身近な人には届きましたが、遠くの町の消費者には届きません。',
        point:
          '米が多くの人の食卓に届くには、集荷や販売の仕組みが必要です。',
        deltas: { quality: 0, community: 0 },
      },
    ],
  },
];

export const RANDOM_EVENTS: SceneData[] = [
  {
    id: 'event_long_rain',
    season: 'spring',
    seasonLabel: '春・夏',
    allowedSeasons: ['spring', 'summer'],
    isRandomEvent: true,
    title: '長雨',
    body: '雨が何日も続いています。田んぼを見ると、水が多くたまっているようです。',
    image: 'assets/books/rice/event_long_rain.webp',
    choices: [
      {
        id: 1,
        label: '田んぼの水位と排水の様子を確認する',
        result: '水のたまり方を確認し、必要な場所を調整しました。',
        point: '長雨のときは、田んぼの水の状態を確認して対応します。',
        deltas: { water: 1, growth: 0 },
      },
      {
        id: 2,
        label: '排水口を調整して水を抜く',
        result: '余分な水を抜き、田んぼの状態を整えました。',
        point: '水が多すぎるときは、排水を調整することがあります。',
        deltas: { water: 1, growth: 1 },
      },
      {
        id: 3,
        label: '雨がやむまで作業をせず、天候を見守る',
        result: '雨の間に水位が上がり、対応が後手になりました。',
        point: '天候を見ながら、必要な管理を行うことが大切です。',
        deltas: { water: -1, growth: -1 },
      },
    ],
  },
  {
    id: 'event_typhoon',
    season: 'autumn',
    seasonLabel: '秋',
    allowedSeasons: ['autumn'],
    isRandomEvent: true,
    title: '台風接近',
    body: '台風が近づいています。収穫の時期が近づいているところです。',
    image: 'assets/books/rice/event_typhoon.webp',
    choices: [
      {
        id: 1,
        label: '天気予報と稲の状態を確認して収穫日を決める',
        result: '稲の状態と天候を確認して、収穫日を決めました。',
        point: '収穫は稲の成熟度や天候などを見て判断します。',
        deltas: { growth: 1, quality: 1 },
      },
      {
        id: 2,
        label: '予定していた日に収穫する',
        result:
          '予定通り進めましたが、その後の天候によって対応が必要になりました。',
        point:
          '収穫時期は、予定だけでなく稲や天候の状態も見て判断します。',
        deltas: { growth: -1, quality: -1 },
      },
      {
        id: 3,
        label: '近くの農家と情報を共有してから決める',
        result: '周りの農家と情報を共有し、収穫の予定を調整しました。',
        point: '農家どうしで情報を交換することも、判断の助けになります。',
        deltas: { community: 1, growth: 0 },
      },
    ],
  },
  {
    id: 'event_heatwave',
    season: 'summer',
    seasonLabel: '夏',
    allowedSeasons: ['summer'],
    isRandomEvent: true,
    title: '猛暑が続く',
    body: '厳しい暑さが続いています。稲の様子がいつもと少し違って見えます。',
    image: 'assets/books/rice/event_heatwave.webp',
    choices: [
      {
        id: 1,
        label: '田んぼの水の量と稲の様子を確認する',
        result: '水の状態を確認し、必要な管理を行いました。',
        point:
          '高温の時期は、水管理を含めて稲の状態を確認することが重要です。',
        deltas: { water: 1, growth: 1 },
      },
      {
        id: 2,
        label: '水をいつもより多く入れて、そのままにする',
        result:
          '水は確保できましたが、生育段階に合わせた調整はできませんでした。',
        point:
          '暑い時期でも、水量は生育や田んぼの状態を見て調整します。',
        deltas: { water: 1, growth: 0 },
      },
      {
        id: 3,
        label: '日中を避け、朝夕に田んぼを確認する',
        result:
          '暑い時間帯の作業を減らしながら、稲の状態を確認しました。',
        point: '暑さの中では、作業時間を工夫することもできます。',
        deltas: { efficiency: -1, growth: 1 },
      },
    ],
  },
  {
    id: 'event_drought',
    season: 'summer',
    seasonLabel: '夏',
    allowedSeasons: ['summer'],
    isRandomEvent: true,
    title: '水不足',
    body: '雨が少なく、田んぼの水位が下がってきています。',
    image: 'assets/books/rice/event_drought.webp',
    choices: [
      {
        id: 1,
        label: '必要な量だけ水を引き、田んぼの様子を確認する',
        result: '必要な分の水を確保し、稲の状態を確認しました。',
        point: '水不足のときは、必要な量を考えながら水を使います。',
        deltas: { water: 1, growth: 0 },
      },
      {
        id: 2,
        label: '地域の農家と水の使い方を相談する',
        result: '水の使い方を相談し、地域で調整しました。',
        point: '農業用水は地域で利用するため、調整や話し合いが大切です。',
        deltas: { water: 1, community: 1 },
      },
      {
        id: 3,
        label: 'できるだけ多くの水を自分の田んぼに入れる',
        result:
          '自分の田んぼの水は確保できましたが、周囲との調整が必要になりました。',
        point:
          '水不足のときは、地域全体で水をどう使うかも考える必要があります。',
        deltas: { water: 1, community: -1 },
      },
    ],
  },
  {
    id: 'event_pests',
    season: 'summer',
    seasonLabel: '夏',
    allowedSeasons: ['summer'],
    isRandomEvent: true,
    title: '害虫の発生',
    body: '田んぼの一部で、稲の葉に虫による被害が見つかりました。',
    image: 'assets/books/rice/event_pests.webp',
    choices: [
      {
        id: 1,
        label: '被害の広がりと虫の種類を確認する',
        result: '被害の範囲を確認し、対応を考える材料を集めました。',
        point:
          '病害虫への対応では、発生状況を確認してから適切な方法を選びます。',
        deltas: { quality: 1, growth: 1 },
      },
      {
        id: 2,
        label: '発生予察や地域の情報を確認して対応を考える',
        result: '周囲の発生状況も確認して、対応を考えました。',
        point:
          '病害虫の発生予察などの情報を防除の判断に活用できます。',
        deltas: { quality: 1, efficiency: 0 },
      },
      {
        id: 3,
        label: 'しばらく何もせず、被害の変化を見る',
        result: '被害が広がり、あとから対応する必要が出てきました。',
        point: '病害虫によっては、早めの確認と対応が必要です。',
        deltas: { quality: -1, growth: -1 },
      },
    ],
  },
  {
    id: 'event_machine',
    season: 'spring',
    seasonLabel: '春・秋・収穫後',
    allowedSeasons: ['spring', 'autumn', 'post'],
    isRandomEvent: true,
    title: '機械トラブル',
    body: '作業中に、使っていた機械の調子が悪くなってしまいました。',
    image: 'assets/books/rice/event_machine.webp',
    choices: [
      {
        id: 1,
        label: '取扱説明書を確認し、自分で対応できる範囲を調べる',
        result: '安全にできる範囲を確認してから対応しました。',
        point: '機械の不調では、安全を確認してから対応することが大切です。',
        deltas: { efficiency: 0, quality: 1 },
      },
      {
        id: 2,
        label: '専門の業者や整備担当者に相談する',
        result: '時間はかかりましたが、専門家に点検してもらいました。',
        point: '機械の整備には、専門家の力を借りることもあります。',
        deltas: { efficiency: -1, quality: 1 },
      },
      {
        id: 3,
        label: '手作業に切り替えられる部分だけ作業を続ける',
        result: 'できる作業を人の手に切り替え、作業を進めました。',
        point:
          '機械が使えない場合に備え、別の方法を考えることもできます。',
        deltas: { efficiency: -1, community: 1 },
      },
    ],
  },
  {
    id: 'event_drone',
    season: 'summer',
    seasonLabel: '夏',
    allowedSeasons: ['summer'],
    isRandomEvent: true,
    title: '新しい技術の提案',
    body: '知り合いの農家から、農業用ドローンを使った作業を試してみないかと誘われました。導入するかどうか考えます。',
    image: 'assets/books/rice/event_drone.webp',
    choices: [
      {
        id: 1,
        label: 'すぐに導入して、作業に使ってみる',
        result:
          '新しい機械を使う経験はできましたが、準備や運用の確認も必要でした。',
        point: '新しい技術は、作業方法や安全面などを確認して使います。',
        deltas: { efficiency: 1, quality: 0 },
      },
      {
        id: 2,
        label: '費用・効果・使い方を調べてから判断する',
        result: '条件を調べたうえで、自分の農業に合うかを考えました。',
        point:
          'スマート農業には、費用や使い方などを含めて導入を考える必要があります。',
        deltas: { efficiency: 0, quality: 1 },
      },
      {
        id: 3,
        label: '今回は導入せず、今の方法を続ける',
        result: '今までの方法で作業を続けました。',
        point:
          '新しい技術を導入するかどうかは、農家が条件を考えて判断します。',
        deltas: { efficiency: -1, quality: 0 },
      },
    ],
  },
  {
    id: 'event_neighbors',
    season: 'spring',
    seasonLabel: '春・秋',
    allowedSeasons: ['spring', 'autumn'],
    isRandomEvent: true,
    title: '地域の農家から声かけ',
    body: '近くの農家から、作業を手伝い合わないかと声をかけられました。',
    image: 'assets/books/rice/event_neighbors.webp',
    choices: [
      {
        id: 1,
        label: '自分の作業予定を伝え、できる範囲を決めて協力する',
        result: '互いの予定を調整し、できる範囲で助け合いました。',
        point:
          '農繁期には、作業の予定を調整しながら助け合うことがあります。',
        deltas: { community: 1, efficiency: 0 },
      },
      {
        id: 2,
        label: '今回は自分の田んぼの作業を優先する',
        result: '自分の作業は進みましたが、今回は協力できませんでした。',
        point: '地域での協力には、自分の作業との調整も必要です。',
        deltas: { community: -1, efficiency: 1 },
      },
      {
        id: 3,
        label: '作業を分担して、お互いの田んぼを順番に手伝う',
        result: '作業を分担し、互いの負担を減らしました。',
        point:
          '農家どうしで作業を助け合うことは、地域の農業を支える方法の一つです。',
        deltas: { community: 1, efficiency: 1 },
      },
    ],
  },
];

export const ALL_SCENES_MAP: Record<string, SceneData> = {};
for (const s of [...MAIN_SCENES, ...RANDOM_EVENTS]) {
  ALL_SCENES_MAP[s.id] = s;
}

/**
 * Build a full-year queue consisting of all 11 main scenes in order (春→夏→秋→収穫後)
 * plus 3 non-duplicate season-appropriate random events woven into the year.
 */
export function buildYearQueue(): string[] {
  const usedEvents = new Set<string>();

  const pickEventForSeason = (season: RiceStageId): SceneData | null => {
    const candidates = RANDOM_EVENTS.filter(
      (ev) =>
        !usedEvents.has(ev.id) &&
        ev.allowedSeasons &&
        ev.allowedSeasons.includes(season)
    );
    if (candidates.length === 0) return null;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    usedEvents.add(chosen.id);
    return chosen;
  };

  const springEvent = pickEventForSeason('spring');
  const summerEvent = pickEventForSeason('summer');
  // 3rd event in autumn or post-harvest
  const lateSeason: RiceStageId = Math.random() < 0.72 ? 'autumn' : 'post';
  const lateEvent = pickEventForSeason(lateSeason);

  const queue: string[] = [];

  // Spring (4 main scenes + 1 spring event after 2nd or 3rd scene)
  const springMain = MAIN_SCENES.filter((s) => s.season === 'spring');
  const springInsertAt = Math.random() < 0.5 ? 2 : 3;
  springMain.forEach((s, idx) => {
    queue.push(s.id);
    if (springEvent && idx + 1 === springInsertAt) {
      queue.push(`${springEvent.id}@spring`);
    }
  });

  // Summer (2 main scenes + 1 summer event after 1st or 2nd scene)
  const summerMain = MAIN_SCENES.filter((s) => s.season === 'summer');
  const summerInsertAt = Math.random() < 0.5 ? 1 : 2;
  summerMain.forEach((s, idx) => {
    queue.push(s.id);
    if (summerEvent && idx + 1 === summerInsertAt) {
      queue.push(`${summerEvent.id}@summer`);
    }
  });

  // Autumn (2 main scenes + optional autumn event)
  const autumnMain = MAIN_SCENES.filter((s) => s.season === 'autumn');
  autumnMain.forEach((s, idx) => {
    queue.push(s.id);
    if (lateEvent && lateSeason === 'autumn' && idx === 0) {
      queue.push(`${lateEvent.id}@autumn`);
    }
  });

  // Post-harvest (3 main scenes + optional post event)
  const postMain = MAIN_SCENES.filter((s) => s.season === 'post');
  postMain.forEach((s, idx) => {
    queue.push(s.id);
    if (lateEvent && lateSeason === 'post' && idx === 0) {
      queue.push(`${lateEvent.id}@post`);
    }
  });

  return queue;
}

export function resolveQueueEntry(entry: string): SceneData {
  const [rawId, seasonOverride] = entry.split('@');
  const base = ALL_SCENES_MAP[rawId];
  if (!base) {
    throw new Error(`Unknown scene id: ${entry}`);
  }
  if (seasonOverride && (seasonOverride === 'spring' || seasonOverride === 'summer' || seasonOverride === 'autumn' || seasonOverride === 'post')) {
    return {
      ...base,
      season: seasonOverride,
      seasonLabel: SEASON_LABELS[seasonOverride],
    };
  }
  return base;
}

import type {
  LogisticsStageId,
  LogisticsStatKey,
  SceneData,
  StatMeta,
  StatsState,
} from '../../types';

export const LOGISTICS_GAME_TITLE = '運輸・物流ゲームブック';
export const LOGISTICS_GAME_INTRO =
  'つくったものを、必要な人・場所へ。何を、どこから、どう運ぶかを考えよう。';

export const LOGISTICS_STAT_INITIAL = 3;

export const LOGISTICS_STAT_ORDER: LogisticsStatKey[] = [
  'reliability',
  'time',
  'efficiency',
  'safety',
  'environment',
];

export const LOGISTICS_STAT_META: Record<LogisticsStatKey, StatMeta> = {
  reliability: {
    key: 'reliability',
    label: '確実さ',
    shortLabel: '確実さ',
    icon: '📦',
    color: '#0d9488',
    bgColor: '#ccfbf1',
  },
  time: {
    key: 'time',
    label: '時間',
    shortLabel: '時間',
    icon: '⏱️',
    color: '#2563eb',
    bgColor: '#dbeafe',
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
    icon: '🛡️',
    color: '#0284c7',
    bgColor: '#e0f2fe',
  },
  environment: {
    key: 'environment',
    label: '環境',
    shortLabel: '環境',
    icon: '🌿',
    color: '#16a34a',
    bgColor: '#dcfce7',
  },
};

export const LOGISTICS_STAGE_LABELS: Record<LogisticsStageId, string> = {
  log_confirm: '確認',
  log_method: '輸送方法',
  log_combine: '組み合わせ',
  log_hub: '物流拠点',
  log_deliver: '届ける',
};

export const LOGISTICS_STAGE_ICONS: Record<LogisticsStageId, string> = {
  log_confirm: '📋',
  log_method: '🚢',
  log_combine: '🔀',
  log_hub: '🏭',
  log_deliver: '🚚',
};

export const LOGISTICS_STAGE_SUBTITLES: Record<LogisticsStageId, string> = {
  log_confirm: '運ぶもの・量・届け先・必要な時期を確かめよう！',
  log_method: 'トラック・鉄道・船・飛行機の特徴を比べて選ぼう！',
  log_combine: '港や物流センターから、輸送方法をうまくつなごう！',
  log_hub: '物流センターでの仕分けや日程調整を工夫しよう！',
  log_deliver: '安全に確実に届けて、くらしとのつながりを考えよう！',
};

export function createInitialLogisticsStats(): StatsState {
  return {
    reliability: LOGISTICS_STAT_INITIAL,
    time: LOGISTICS_STAT_INITIAL,
    efficiency: LOGISTICS_STAT_INITIAL,
    safety: LOGISTICS_STAT_INITIAL,
    environment: LOGISTICS_STAT_INITIAL,
  };
}

export function formatLogisticsEndingText(): string {
  return '工場からお店や人のもとへ、荷物が届くまでの計画を考えました。運ぶもの、量、距離、必要な時期などを考えて、輸送の方法を選びました。';
}

export const LOGISTICS_MAIN_SCENES: SceneData[] = [
  // === 確認 ===
  {
    id: 'log_confirm_origin',
    season: 'log_confirm',
    seasonLabel: '確認',
    title: '産地からの依頼',
    body: '南の島のみかん農家さんから、電話がありました。「丹精こめて育てたみかんを、遠くの町の人にも食べてほしい。味が落ちないうちに届けてほしい」。さあ、物流の仕事の始まりです。まず、何をしますか。',
    image: 'assets/books/logistics/log_confirm_origin.webp',
    material: {
      heading: '［資料］関係する人の声：',
      diagramType: 'log_voices',
    },
    choices: [
      {
        id: 1,
        label: '量と届け先、いつまでに必要かを確認する',
        result:
          '農家さんの願いと条件を確認できました。計画を立てる準備ができました。',
        point: '物流の計画は、荷物と届け先、時期の確認から始まります。',
        trivia:
          'みかんのような生鮮品は、温度や時間で味が変わるため、運び方に工夫が要ります。',
        deltas: { reliability: 1, time: 0 },
      },
      {
        id: 2,
        label: 'いちばん速い飛行機を、すぐに予約する',
        result:
          '速さは確保しましたが、量が多いため費用がかさみ、全部は運べませんでした。',
        point: '速さだけでなく、量や費用とのバランスを考えることが大切です。',
        deltas: { time: 1, efficiency: -1 },
      },
      {
        id: 3,
        label: 'トラックだけですべて運ぶことにする',
        result:
          '長距離をトラックだけで運ぶと、時間も運転手の負担も大きくなりました。',
        point: '距離や量に合わせて、輸送方法を組み合わせることが大切です。',
        deltas: { time: -1, efficiency: 0 },
      },
    ],
  },
  {
    id: 'log_confirm_what',
    season: 'log_confirm',
    seasonLabel: '確認',
    title: 'まず、何を運ぶ？',
    body: '工場でつくられた商品を、遠くの町のお店へ届けることになりました。まず、何を確認してから輸送計画を立てるとよいでしょう。',
    image: 'assets/books/logistics/log_confirm_what.webp',
    choices: [
      {
        id: 1,
        label: '荷物の量と届け先、いつまでに必要かを確認する',
        result: '荷物の量、届け先、必要な時期を確認して計画を始めました。',
        point:
          '物流では、何を、どこへ、どれくらい、いつまでに運ぶかを確認することが大切です。',
        trivia:
          '物流の計画は、「何を・どこへ・いつまでに」の確認から始まります。',
        deltas: { reliability: 1, time: 1 },
      },
      {
        id: 2,
        label: 'とりあえず一番速い乗り物を決める',
        result:
          '速い方法は見つかりましたが、荷物の量や距離との組み合わせを考え直すことになりました。',
        point: '速さだけでなく、荷物の量や距離なども考えて輸送方法を選びます。',
        deltas: { time: 1, efficiency: -1 },
      },
      {
        id: 3,
        label: '荷物のことは考えず、届け先だけ確認する',
        result: '必要な車両や輸送方法を決められず、計画が止まりました。',
        point: '荷物の種類や量を知ることも、輸送計画の出発点です。',
        deltas: { reliability: -1, efficiency: -1 },
      },
    ],
  },
  {
    id: 'log_confirm_amount',
    season: 'log_confirm',
    seasonLabel: '確認',
    title: 'どれくらいの量？',
    body: '今回の荷物は、重くて量も多い商品です。長い距離を運ぶことになりました。どんな特徴の輸送方法が向いているでしょう。',
    image: 'assets/books/logistics/log_confirm_amount.webp',
    material: {
      heading: '［資料］一度に運べる量：',
      text: '（量が多いほど、船や鉄道のよさが出ます。）',
      diagramType: 'log_capacity',
    },
    choices: [
      {
        id: 1,
        label: '大量・重量の荷物を長距離なら、船や鉄道を候補にする',
        result: '大量の荷物を運びやすい方法を候補にしました。',
        point:
          '船は大量・重量の荷物が得意で、鉄道もたくさんの荷物を運ぶのに向いています。',
        trivia:
          '船は一度にたくさんの荷物を運べるため、重い荷物や大量の荷物に向いています。',
        deltas: { efficiency: 1, environment: 1 },
      },
      {
        id: 2,
        label: '重くて大量でも、全部を飛行機にする',
        result: '速く運べそうですが、大量・重量の荷物には向きにくい方法でした。',
        point: '飛行機は速い一方、重い荷物やかさばる荷物は苦手です。',
        deltas: { time: 1, efficiency: -1, environment: -1 },
      },
      {
        id: 3,
        label: '長距離でも全部を小型トラックだけで運ぶ',
        result:
          '届けることはできますが、大量・長距離では別の方法も考えたほうがよさそうです。',
        point: 'トラックは近距離や最後の区間などで力を発揮します。',
        deltas: { efficiency: -1, time: -1 },
      },
    ],
  },

  // === 輸送方法 ===
  {
    id: 'log_method_compare',
    season: 'log_method',
    seasonLabel: '輸送方法',
    title: '4つの方法を比べる',
    body: '自動車（トラック）、鉄道、船、飛行機には、それぞれ得意なことがあります。近くのお店へ少量の荷物を届けるなら、どれを選ぶでしょう。',
    image: 'assets/books/logistics/log_method_compare.webp',
    material: {
      heading: '［資料］輸送方法の特徴：',
      text: 'トラック＝集荷・配達が得意。細かい場所へ届く＝長距離・大量は苦手／鉄道＝大量の荷物を遠くへ運べる＝駅までの運び直しが要る／船＝大量の荷物を遠くへ、比較的少ない費用で運びやすい＝時間がかかる／飛行機＝とても速い＝費用が高く、量も限られる',
      diagramType: 'log_methods',
    },
    choices: [
      {
        id: 1,
        label: '自動車（トラック）',
        result: '近い場所まで直接届けやすいトラックを選びました。',
        point:
          '自動車は少量の荷物を近距離へ運び、家やお店の近くまで届けるのが得意です。',
        trivia:
          '国内で運ばれる荷物の約9割（重さ＝トンベース）は、トラックで運ばれています。',
        deltas: { time: 1, efficiency: 1 },
      },
      {
        id: 2,
        label: '船',
        result:
          '大量の荷物には向きますが、近くのお店への少量輸送には別の方法が必要でした。',
        point: '船は大量・重量の荷物や海外との輸送などで力を発揮します。',
        deltas: { efficiency: -1, time: -1 },
      },
      {
        id: 3,
        label: '飛行機',
        result: '速く運べますが、今回の少量・近距離では大げさな方法でした。',
        point: '飛行機は速い輸送が得意です。',
        deltas: { time: 1, efficiency: -1 },
      },
    ],
  },
  {
    id: 'log_method_overseas',
    season: 'log_method',
    seasonLabel: '輸送方法',
    title: '海外から荷物が届く',
    body: '外国から大量の商品が日本へ届きました。急いで届ける必要はありません。どの方法を中心に考えるとよいでしょう。',
    image: 'assets/books/logistics/log_method_overseas.webp',
    choices: [
      {
        id: 1,
        label: '船を使う',
        result: '大量の荷物を船で運ぶ計画にしました。',
        point:
          '船は大量・重量の荷物を運ぶことができ、海外との輸送にも使われます。',
        trivia:
          '大型のコンテナ船には、コンテナを2万個以上も積むことができます。',
        deltas: { efficiency: 1, environment: 1 },
      },
      {
        id: 2,
        label: 'すべて飛行機で運ぶ',
        result: '速く届きますが、大量の荷物では効率を考える必要があります。',
        point: '飛行機は速い一方、大量・重量の輸送には向きにくい面があります。',
        deltas: { time: 1, efficiency: -1, environment: -1 },
      },
      {
        id: 3,
        label: '急ぐ分だけ飛行機にし、残りは船にする',
        result: '急ぐ荷物は早く届き、費用も抑えられました。組み合わせの工夫です。',
        point: '量や急ぎ具合に合わせて、輸送方法を組み合わせることができます。',
        deltas: { time: 1, efficiency: 1 },
      },
    ],
  },

  // === 組み合わせ ===
  {
    id: 'log_combine_port',
    season: 'log_combine',
    seasonLabel: '組み合わせ',
    title: '港からお店までどうする？',
    body: '海外から船で港に届いた大量の商品を、内陸の町のお店へ運びます。港から先はどうしますか。',
    image: 'assets/books/logistics/log_combine_port.webp',
    choices: [
      {
        id: 1,
        label: '港から鉄道やトラックなどにつなぐ',
        result:
          '港で荷物を受け取り、鉄道やトラックへつないで届ける計画にしました。',
        point:
          '長距離では船や鉄道などを使い、最後はトラックにつなぐなど、輸送方法を組み合わせます。',
        trivia:
          '船や鉄道とトラックを組み合わせると、運転手の負担や二酸化炭素を減らすことができます。',
        deltas: { efficiency: 1, reliability: 1 },
      },
      {
        id: 2,
        label: '船を降ろしたら、また船でお店まで運ぶ',
        result:
          'お店まで直接つながらないため、別の輸送方法が必要になりました。',
        point: '輸送では、港や駅などを経由して、次の方法へ荷物をつなぎます。',
        deltas: { efficiency: -1, reliability: -1 },
      },
      {
        id: 3,
        label: '全部を飛行機に積み替える',
        result: '速く運べますが、今回の大量輸送では効率を考える必要がありました。',
        point: '輸送方法は、荷物の量や急ぎ具合などに合わせて選びます。',
        deltas: { time: 1, efficiency: -1 },
      },
    ],
  },
  {
    id: 'log_combine_lastmile',
    season: 'log_combine',
    seasonLabel: '組み合わせ',
    title: '最後の区間をどう運ぶ？',
    body: '大きな物流センターに商品が集まりました。ここから近くのお店へ、必要な数だけ届けます。',
    image: 'assets/books/logistics/log_combine_lastmile.webp',
    choices: [
      {
        id: 1,
        label: '必要な店ごとに分けて、トラックで届ける',
        result: '店ごとに荷物を分け、必要な場所へトラックで届けることにしました。',
        point:
          '物流拠点では荷物を集めたり分けたりし、最後はトラックなどで届けることがあります。',
        trivia:
          'お店や家の近くまで小分けして届ける最後の区間は、「ラストワンマイル」と呼ばれます。',
        deltas: { reliability: 1, time: 1 },
      },
      {
        id: 2,
        label: '物流センターに置いたままにする',
        result: '商品がお店に届かず、販売できませんでした。',
        point: '物流は、荷物を必要な場所までつなげて届ける仕組みです。',
        deltas: { reliability: -1, time: -1 },
      },
      {
        id: 3,
        label: 'すべて飛行機で近くのお店へ運ぶ',
        result: '速く運べますが、近距離の配送では別の方法が向いていました。',
        point: '近距離の最後の区間では、トラックなどが重要な役割を果たします。',
        deltas: { time: 1, efficiency: -1 },
      },
    ],
  },

  // === 物流拠点 ===
  {
    id: 'log_hub_sort',
    season: 'log_hub',
    seasonLabel: '物流拠点',
    title: '物流センターで仕分ける',
    body: 'たくさんの店から注文が届きました。物流センターでは、荷物をどのようにすると届けやすくなるでしょう。',
    image: 'assets/books/logistics/log_hub_sort.webp',
    choices: [
      {
        id: 1,
        label: '届け先ごとに分けて、次の輸送へつなぐ',
        result: '届け先ごとに荷物を分け、次の輸送へつなぎました。',
        point:
          '物流拠点では、荷物を集めたり仕分けたりして、次の輸送につなぎます。',
        trivia:
          '大きな物流センターでは、バーコードや機械を使って、1日に何万個もの荷物を仕分けています。',
        deltas: { reliability: 1, efficiency: 1 },
      },
      {
        id: 2,
        label: '全部を一か所に積んだままにする',
        result: 'どの荷物をどこへ送るか分かりにくくなりました。',
        point: '届け先に応じて分けることが、物流をスムーズにします。',
        deltas: { reliability: -1, efficiency: -1 },
      },
      {
        id: 3,
        label: '店ごとに最初から別々の長距離輸送をする',
        result: '荷物をまとめて運ぶ工夫ができませんでした。',
        point:
          '途中でまとめたり分けたりすることで、輸送をつなぎやすくすることがあります。',
        deltas: { efficiency: -1 },
      },
    ],
  },
  {
    id: 'log_hub_schedule',
    season: 'log_hub',
    seasonLabel: '物流拠点',
    title: '予定どおりに届くようにする',
    body: 'ある店では、明日の朝までに商品が必要です。別の店は数日後でも大丈夫です。どう考えますか。',
    image: 'assets/books/logistics/log_hub_schedule.webp',
    choices: [
      {
        id: 1,
        label: '必要な時期に合わせて輸送方法や順番を調整する',
        result: '急ぐ荷物と急がない荷物を分けて、計画を調整しました。',
        point:
          '輸送では、いつまでに必要かを考えて方法や順番を決めることがあります。',
        trivia:
          '急ぐ荷物と急がない荷物を分けることで、全体の輸送が効率よくなります。',
        deltas: { time: 1, reliability: 1 },
      },
      {
        id: 2,
        label: 'すべて同じ方法・同じ日程にする',
        result: '急ぐ荷物への対応が遅れてしまいました。',
        point: '荷物によって必要な時期や条件が違うため、計画を調整します。',
        deltas: { time: -1, efficiency: -1 },
      },
      {
        id: 3,
        label: '全部を一番速い方法にする',
        result: '早く届きますが、すべてを速い方法にする必要はありませんでした。',
        point:
          '速さだけでなく、荷物の量や距離、必要な時期などを合わせて考えます。',
        deltas: { time: 1, efficiency: -1, environment: -1 },
      },
    ],
  },

  // === 届ける ===
  {
    id: 'log_deliver_safety',
    season: 'log_deliver',
    seasonLabel: '届ける',
    title: '安全に届ける',
    body: '運んでいる途中で、荷物を傷つけないための確認が必要になりました。どうしますか。',
    image: 'assets/books/logistics/log_deliver_safety.webp',
    choices: [
      {
        id: 1,
        label: '荷物の状態や数を確認し、必要な対策をする',
        result: '荷物の状態と数を確認し、安全に届けるための対応をしました。',
        point: '物流では、荷物を安全・確実に届けるための確認が大切です。',
        trivia:
          '割れ物や、冷たく保つ必要がある荷物など、種類に合わせた運び方があります。',
        deltas: { safety: 1, reliability: 1 },
      },
      {
        id: 2,
        label: '急いでいるので確認を省く',
        result: '速く進めましたが、荷物の状態を確認できませんでした。',
        point: '急いでいても、安全や正確さを守るための確認が必要です。',
        deltas: { time: 1, safety: -1, reliability: -1 },
      },
      {
        id: 3,
        label: '荷物の数だけ確認し、状態は見ない',
        result: '数は確認できましたが、荷物の状態を確かめられませんでした。',
        point: '数だけでなく、荷物の状態なども確認することがあります。',
        deltas: { reliability: 1, safety: -1 },
      },
    ],
  },
  {
    id: 'log_deliver_life',
    season: 'log_deliver',
    seasonLabel: '届ける',
    title: 'くらしにつながる物流',
    body: '物流が止まると、お店の商品が少なくなったり、工場に材料が届かなかったりすることがあります。物流について考える最後の場面です。',
    image: 'assets/books/logistics/log_deliver_life.webp',
    choices: [
      {
        id: 1,
        label:
          '物流は、工場とお店、そして私たちのくらしをつなぐしくみだと考える',
        result: '物流を、ものを必要な場所へつなぐしくみとして捉えました。',
        point:
          '物流は、原料や材料を工場へ運び、製品をお店などへ届けることで、産業やくらしを支えています。',
        trivia:
          '物流が止まると、お店の棚から商品が消えてしまいます。運転手の働き方を守ることも、今の物流の大切な課題です。',
        deltas: { reliability: 1, efficiency: 1 },
      },
      {
        id: 2,
        label: '物流は運ぶ人だけに関係する仕事だと考える',
        result:
          '運ぶ仕事だけでなく、産業やくらしとのつながりを考える必要がありました。',
        point: '物流は工場やお店、私たちのくらしともつながっています。',
        deltas: { reliability: -1 },
      },
      {
        id: 3,
        label: '速く届けることだけが物流の役割だと考える',
        result: '速さだけではなく、安全、効率、環境なども考える必要がありました。',
        point: '物流では、速さだけでなく、安全や効率、環境などを合わせて考えます。',
        deltas: { reliability: -1, environment: -1 },
      },
    ],
  },
  {
    id: 'log_deliver_shop',
    season: 'log_deliver',
    seasonLabel: '届ける',
    title: 'お店に届いた日',
    body: 'みかんが、遠くの町のお店に届きました。店の棚に並んだみかんを、お客さんが手に取っています。物流の仕事を終えて、どんなことを感じますか。',
    image: 'assets/books/logistics/log_deliver_shop.webp',
    choices: [
      {
        id: 1,
        label: '産地の人の願いが、食べる人に届いたことを考える',
        result:
          '農家さんの「食べてほしい」という願いが、遠くの町のお客さんに届きました。物流は、人と人をつなぐ仕事です。',
        point: '物流は、生産する人と消費する人をつなぐ、大切な仕組みです。',
        trivia:
          '私たちが店で買う商品の多くは、産地から何日もかけて運ばれてきたものです。',
        deltas: { reliability: 1, time: 0 },
      },
      {
        id: 2,
        label: '届いたから、仕事は終わりだと考える',
        result: '届けた後の様子を知らないと、次の仕事の改善につながりません。',
        point: '届けた先の反応を知ることも、物流の大切な仕事です。',
        deltas: { reliability: -1, time: 0 },
      },
      {
        id: 3,
        label: '次はもっと速く運ぶことだけを目指す',
        result: '速さだけを追うと、費用や環境への負担が大きくなります。',
        point: '速さ・確実さ・環境への配慮のバランスが大切です。',
        deltas: { time: 1, environment: -1 },
      },
    ],
  },
];

export const LOGISTICS_RANDOM_EVENTS: SceneData[] = [
  {
    id: 'log_event_traffic',
    season: 'log_method',
    seasonLabel: '輸送方法',
    allowedSeasons: ['log_method', 'log_combine', 'log_deliver'],
    isRandomEvent: true,
    title: '予定より時間がかかりそう',
    body: '道路が混みそうだという情報が入りました。届ける時間に間に合うよう、どう考えますか。',
    image: 'assets/books/logistics/log_event_traffic.webp',
    choices: [
      {
        id: 1,
        label: '時間を確認して、別の輸送方法や順番を検討する',
        result: '状況を確認し、計画を調整しました。',
        point: '物流では、予定外の状況に応じて輸送計画を調整することがあります。',
        deltas: { time: 1, reliability: 1 },
      },
      {
        id: 2,
        label: '何も変えずに待つ',
        result: '予定より到着が遅れました。',
        point: '交通状況などの変化を見ながら計画を調整することも大切です。',
        deltas: { time: -1 },
      },
      {
        id: 3,
        label: '安全を考えず急いで運ぶ',
        result: '速さは上がりましたが、安全を守る必要があります。',
        point: '急ぐときも安全を優先して運びます。',
        deltas: { time: 1, safety: -1 },
      },
    ],
  },
  {
    id: 'log_event_weather',
    season: 'log_method',
    seasonLabel: '輸送方法',
    allowedSeasons: ['log_method', 'log_combine'],
    isRandomEvent: true,
    title: '天候が変わった',
    body: '天候の影響で、予定していた輸送に変更が必要になりました。どうしますか。',
    image: 'assets/books/logistics/log_event_weather.webp',
    choices: [
      {
        id: 1,
        label: '安全を確認し、必要なら別の方法や日程に変更する',
        result: '安全を優先し、計画を調整しました。',
        point: '輸送では天候などの条件も考え、安全に届ける計画を立てます。',
        deltas: { safety: 1, reliability: 1, time: -1 },
      },
      {
        id: 2,
        label: '予定どおり進めることを優先する',
        result: '予定には近づきましたが、安全面の確認が必要になりました。',
        point: '予定どおりにすることより、安全を優先する場面があります。',
        deltas: { time: 1, safety: -1 },
      },
      {
        id: 3,
        label: 'すべてを飛行機に変更する',
        result: '速く運べる可能性はありますが、荷物や状況に合うか確認が必要でした。',
        point: '方法を変えるときも、荷物の量や条件を合わせて考えます。',
        deltas: { time: 1, efficiency: -1 },
      },
    ],
  },
  {
    id: 'log_event_surge',
    season: 'log_confirm',
    seasonLabel: '確認',
    allowedSeasons: ['log_confirm', 'log_method', 'log_hub'],
    isRandomEvent: true,
    title: '急に荷物が増えた',
    body: '予定していたより荷物が増えました。今の輸送計画をどうしますか。',
    image: 'assets/books/logistics/log_event_surge.webp',
    choices: [
      {
        id: 1,
        label: '量を確認して、まとめて運べる方法を含めて計画し直す',
        result: '荷物の量を確認し、輸送方法を組み直しました。',
        point: '荷物の量に応じて、輸送方法や組み合わせを考え直すことがあります。',
        deltas: { efficiency: 1, reliability: 1 },
      },
      {
        id: 2,
        label: '予定どおりの車両だけで無理に運ぶ',
        result: '一度に運べず、計画をやり直すことになりました。',
        point: '荷物の量に合った車両や輸送方法を選ぶ必要があります。',
        deltas: { efficiency: -1, safety: -1 },
      },
      {
        id: 3,
        label: '急いでいるので量の確認をしない',
        result: '必要な車両やスペースを判断できませんでした。',
        point: 'まず荷物の量を正確に把握することが計画の出発点です。',
        deltas: { reliability: -1, safety: -1 },
      },
    ],
  },
  {
    id: 'log_event_mismatch',
    season: 'log_hub',
    seasonLabel: '物流拠点',
    allowedSeasons: ['log_confirm', 'log_hub', 'log_deliver'],
    isRandomEvent: true,
    title: '荷物の表示と中身が合わない',
    body: '物流センターで、送り状の表示と荷物の中身が合っていないものが見つかりました。どうしますか。',
    image: 'assets/books/logistics/log_event_mismatch.webp',
    choices: [
      {
        id: 1,
        label: 'いったん止めて、表示と中身を確認する',
        result: '荷物を止めて確認し、正しい届け先へつなぎ直しました。',
        point: '物流では、荷物を正しく届けるために、表示や内容を確認することが大切です。',
        deltas: { reliability: 1, safety: 1 },
      },
      {
        id: 2,
        label: '急いでいるので、そのまま出荷する',
        result: '急いで出荷しましたが、違う荷物が届くおそれがありました。',
        point: '速さだけでなく、正確に届けることも物流の大切な役割です。',
        deltas: { reliability: -1, safety: -1, time: 1 },
      },
      {
        id: 3,
        label: '中身は見ずに、送り状だけを書き直す',
        result: '表示だけでは、荷物が正しいか確かめられませんでした。',
        point: '表示と実際の荷物を照らし合わせて確認する必要があります。',
        deltas: { reliability: -1 },
      },
    ],
  },
  {
    id: 'log_event_blackout',
    season: 'log_hub',
    seasonLabel: '物流拠点',
    allowedSeasons: ['log_hub'],
    isRandomEvent: true,
    title: '物流センターが停電した',
    body: '物流センターが停電し、仕分けの機械や設備が一時的に止まりました。どうしますか。',
    image: 'assets/books/logistics/log_event_blackout.webp',
    choices: [
      {
        id: 1,
        label: '安全を確認し、復旧や代替の手順を確認する',
        result: '安全を確かめてから、復旧と代わりの方法を確認しました。',
        point:
          '予想外のトラブルでは、安全を確かめながら、別の方法を考えることがあります。',
        deltas: { safety: 1, reliability: 1, time: -1 },
      },
      {
        id: 2,
        label: '機械が止まっていても無理に作業を続ける',
        result: '安全を確認しないまま作業を進めることになりました。',
        point: '設備に異常があるときは、まず安全を確認することが大切です。',
        deltas: { safety: -1, reliability: -1 },
      },
      {
        id: 3,
        label: '全部の荷物をその場に置いたままにする',
        result: '復旧後の仕分けに時間がかかりました。',
        point: '状況を確認し、荷物や届ける予定に合わせて対応を考えます。',
        deltas: { time: -1, reliability: -1 },
      },
    ],
  },
  {
    id: 'log_event_roadclosed',
    season: 'log_combine',
    seasonLabel: '組み合わせ',
    allowedSeasons: ['log_method', 'log_combine', 'log_deliver'],
    isRandomEvent: true,
    title: '予定していた道路が通行止め',
    body: '大雨などの影響で、予定していた道路が通れなくなりました。どうしますか。',
    image: 'assets/books/logistics/log_event_roadclosed.webp',
    choices: [
      {
        id: 1,
        label: '安全を確認して、別の経路や輸送方法を検討する',
        result: '安全を確認し、別の経路や方法へ計画を切り替えました。',
        point:
          '物流では、道路などの状況が変わったときに、経路や方法を調整することがあります。',
        deltas: { safety: 1, reliability: 1, time: -1 },
      },
      {
        id: 2,
        label: '通行止めでも予定どおり進む',
        result: '予定どおりには進めず、計画を見直す必要がありました。',
        point: '安全を優先して、状況に合った計画へ変更します。',
        deltas: { safety: -1, time: -1 },
      },
      {
        id: 3,
        label: '全部を飛行機に変える',
        result: '速く運べる場合もありますが、荷物や距離に合うかを考える必要がありました。',
        point:
          '方法を変えるときも、荷物の量や距離、必要な時期などを合わせて考えます。',
        deltas: { time: 1, efficiency: -1 },
      },
    ],
  },
  {
    id: 'log_event_reroute',
    season: 'log_hub',
    seasonLabel: '物流拠点',
    allowedSeasons: ['log_confirm', 'log_hub', 'log_deliver'],
    isRandomEvent: true,
    title: '届け先の変更',
    body: '出荷後に、届け先が変更になったという連絡が入りました。どうしますか。',
    image: 'assets/books/logistics/log_event_reroute.webp',
    choices: [
      {
        id: 1,
        label: '変更内容を確認して、配送情報を更新する',
        result:
          '変更を確認し、荷物が新しい届け先へ向かうように情報を更新しました。',
        point: '物流では、届け先などの情報を正確に管理することが大切です。',
        deltas: { reliability: 1, time: 1 },
      },
      {
        id: 2,
        label: '古い情報のまま運ぶ',
        result: '違う場所へ届くおそれがあり、やり直しが必要になりました。',
        point: '正しい情報を確認してから運ぶことが大切です。',
        deltas: { reliability: -1, time: -1 },
      },
      {
        id: 3,
        label: '変更の連絡を無視する',
        result: '荷物が予定と違う場所へ向かってしまいました。',
        point: '届け先の変更など、情報の変化にも対応する必要があります。',
        deltas: { reliability: -1, time: -1 },
      },
    ],
  },
  {
    id: 'log_event_temp',
    season: 'log_method',
    seasonLabel: '輸送方法',
    allowedSeasons: ['log_confirm', 'log_method', 'log_hub', 'log_deliver'],
    isRandomEvent: true,
    title: '温度に気をつける荷物',
    body: '食品など、温度管理が必要な荷物を運ぶことになりました。何を考えますか。',
    image: 'assets/books/logistics/log_event_temp.webp',
    choices: [
      {
        id: 1,
        label: '荷物に合った温度管理ができる方法を選ぶ',
        result: '荷物に合った設備と輸送方法を確認しました。',
        point:
          '物流では、荷物の性質に合わせて、温度などを管理しながら運ぶことがあります。',
        deltas: { safety: 1, reliability: 1 },
      },
      {
        id: 2,
        label: 'どの車両でも同じように運ぶ',
        result: '荷物に合った管理ができない可能性がありました。',
        point: '荷物によって必要な設備や管理方法が異なります。',
        deltas: { safety: -1, reliability: -1 },
      },
      {
        id: 3,
        label: '時間だけ短くすれば大丈夫と考える',
        result: '早く運べても、温度管理ができなければ十分ではありません。',
        point: '速さだけでなく、荷物に合った安全な管理が必要です。',
        deltas: { time: 1, safety: -1 },
      },
    ],
  },
  {
    id: 'log_event_drone',
    season: 'log_combine',
    seasonLabel: '組み合わせ',
    allowedSeasons: ['log_method', 'log_combine', 'log_deliver'],
    isRandomEvent: true,
    title: '新しい輸送技術を使う',
    body: '山間部の小さな集落へ、軽くて小さな荷物を届けることになりました。道路から届けるのに時間がかかります。ドローンを使う方法も考えられます。どうしますか。',
    image: 'assets/books/logistics/log_event_drone.webp',
    choices: [
      {
        id: 1,
        label: '荷物の重さ、天候、飛行できる場所などを確認して、使えるなら活用する',
        result: '条件を確認し、ドローンを使える場面では活用の計画にしました。',
        point:
          'ドローンは、小さな荷物を運ぶなど、新しい輸送方法の一つとして活用が考えられています。ただし、荷物の重さや天候、飛行する場所などを確認する必要があります。',
        deltas: { time: 1, efficiency: 1, safety: 1 },
      },
      {
        id: 2,
        label: 'どんな荷物でもドローンで運ぶ',
        result: '荷物や天候などの条件を確かめずに使うことはできませんでした。',
        point: '新しい技術も、使える条件や安全を確認して利用します。',
        deltas: { safety: -1, reliability: -1 },
      },
      {
        id: 3,
        label: '新しい技術だから、絶対に使わない',
        result: '使える場面があるか調べずに、選択肢を一つ減らしてしまいました。',
        point: '新しい輸送技術も、特徴や条件を確かめて、適した場面で活用します。',
        deltas: { efficiency: -1, time: -1 },
      },
    ],
  },
  {
    id: 'log_event_shortage',
    season: 'log_combine',
    seasonLabel: '組み合わせ',
    allowedSeasons: ['log_method', 'log_combine', 'log_hub'],
    isRandomEvent: true,
    title: '予定していた車両が足りない',
    body: '急な注文が増え、予定していたトラックだけでは荷物を運びきれなくなりました。どうしますか。',
    image: 'assets/books/logistics/log_event_shortage.webp',
    choices: [
      {
        id: 1,
        label: '荷物の量を確認し、別の輸送方法や便を組み合わせる',
        result: '荷物の量を確認し、別の便や輸送方法を組み合わせました。',
        point: '荷物の量に応じて、複数の輸送方法や便を組み合わせることがあります。',
        deltas: { efficiency: 1, reliability: 1 },
      },
      {
        id: 2,
        label: '足りないまま一台に無理に積む',
        result: '安全や積載量を考える必要があり、計画をやり直しました。',
        point: '荷物の量や安全を考えて、適切な輸送方法を選びます。',
        deltas: { safety: -1, efficiency: -1 },
      },
      {
        id: 3,
        label: '注文を全部断る',
        result: '届ける方法を考える前に、計画を止めてしまいました。',
        point: '量が変わったときは、輸送方法や便の組み合わせを見直します。',
        deltas: { reliability: -1, time: -1 },
      },
    ],
  },
  {
    id: 'log_event_missort',
    season: 'log_hub',
    seasonLabel: '物流拠点',
    allowedSeasons: ['log_hub', 'log_deliver'],
    isRandomEvent: true,
    title: '荷物が別の場所へ仕分けされていた',
    body: '物流センターで確認すると、一部の荷物が別の地域向けに仕分けされていました。どうしますか。',
    image: 'assets/books/logistics/log_event_missort.webp',
    choices: [
      {
        id: 1,
        label: '仕分けを確認し、正しい便へつなぎ直す',
        result: '荷物を確認して、正しい便へつなぎ直しました。',
        point: '物流拠点で正確に仕分けすることが、その後の輸送につながります。',
        deltas: { reliability: 1, time: -1 },
      },
      {
        id: 2,
        label: 'そのまま出発させる',
        result: '別の地域へ届くおそれがありました。',
        point: '速さだけでなく、正しい届け先へつなぐことが大切です。',
        deltas: { reliability: -1, time: 1 },
      },
      {
        id: 3,
        label: '全部の荷物を最初からやり直す',
        result: '必要以上に時間がかかりました。',
        point: '問題のある荷物を確認し、必要な範囲で修正することも大切です。',
        deltas: { time: -1, efficiency: -1 },
      },
    ],
  },
];

export const ALL_LOGISTICS_SCENES_MAP: Record<string, SceneData> = {};
for (const s of [...LOGISTICS_MAIN_SCENES, ...LOGISTICS_RANDOM_EVENTS]) {
  ALL_LOGISTICS_SCENES_MAP[s.id] = s;
}

const VALID_LOGISTICS_STAGES: LogisticsStageId[] = [
  'log_confirm',
  'log_method',
  'log_combine',
  'log_hub',
  'log_deliver',
];

/**
 * Build a full logistics queue consisting of all 12 main scenes in order
 * (確認→輸送方法→組み合わせ→物流拠点→届ける) plus 3 non-duplicate
 * stage-appropriate random events woven into the run.
 */
export function buildLogisticsQueue(): string[] {
  const usedEvents = new Set<string>();

  const pickEventForStages = (
    stages: LogisticsStageId[]
  ): { event: SceneData; stage: LogisticsStageId } | null => {
    const shuffledStages = [...stages].sort(() => Math.random() - 0.5);
    for (const stage of shuffledStages) {
      const candidates = LOGISTICS_RANDOM_EVENTS.filter(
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

  const slot1 = pickEventForStages(['log_confirm', 'log_method']);
  const slot2 = pickEventForStages(['log_combine', 'log_hub']);
  const slot3 = pickEventForStages(['log_deliver']);

  const insertsByStage: Partial<Record<LogisticsStageId, string>> = {};
  for (const pick of [slot1, slot2, slot3]) {
    if (pick && !insertsByStage[pick.stage]) {
      insertsByStage[pick.stage] = `${pick.event.id}@${pick.stage}`;
    }
  }

  const queue: string[] = [];
  for (const stage of VALID_LOGISTICS_STAGES) {
    const stageScenes = LOGISTICS_MAIN_SCENES.filter((s) => s.season === stage);
    const eventEntry = insertsByStage[stage];
    // For log_deliver, place any random event before the final 「お店に届いた日」 scene
    const maxInsertIdx =
      stage === 'log_deliver'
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

export function resolveLogisticsQueueEntry(entry: string): SceneData {
  const [rawId, stageOverride] = entry.split('@');
  const base = ALL_LOGISTICS_SCENES_MAP[rawId];
  if (!base) {
    throw new Error(`Unknown logistics scene id: ${entry}`);
  }
  if (
    stageOverride &&
    (VALID_LOGISTICS_STAGES as string[]).includes(stageOverride)
  ) {
    const st = stageOverride as LogisticsStageId;
    return {
      ...base,
      season: st,
      seasonLabel: LOGISTICS_STAGE_LABELS[st],
    };
  }
  return base;
}

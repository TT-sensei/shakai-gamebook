import type {
  CarStageId,
  CarStatKey,
  SceneData,
  StatMeta,
  StatsState,
} from '../../types';

export const CAR_GAME_TITLE = '自動車づくりゲームブック';
export const CAR_GAME_INTRO =
  '企画から工場、検査、出荷まで。一台のクルマができるまでの仕事と工夫を体験しよう。';

export const CAR_STAT_INITIAL = 3;

export const CAR_STAT_ORDER: CarStatKey[] = [
  'quality',
  'safety',
  'efficiency',
  'environment',
  'cooperation',
];

export const CAR_STAT_META: Record<CarStatKey, StatMeta> = {
  quality: {
    key: 'quality',
    label: '品質',
    shortLabel: '品質',
    icon: '✨',
    color: '#2563eb',
    bgColor: '#dbeafe',
  },
  safety: {
    key: 'safety',
    label: '安全',
    shortLabel: '安全',
    icon: '🛡️',
    color: '#0284c7',
    bgColor: '#e0f2fe',
  },
  efficiency: {
    key: 'efficiency',
    label: '効率',
    shortLabel: '効率',
    icon: '⚙️',
    color: '#d97706',
    bgColor: '#fef3c7',
  },
  environment: {
    key: 'environment',
    label: '環境',
    shortLabel: '環境',
    icon: '🌿',
    color: '#16a34a',
    bgColor: '#dcfce7',
  },
  cooperation: {
    key: 'cooperation',
    label: '協力',
    shortLabel: '協力',
    icon: '🤝',
    color: '#db2777',
    bgColor: '#fce7f3',
  },
};

export const CAR_STAGE_LABELS: Record<CarStageId, string> = {
  planning: '企画',
  press: 'プレス',
  welding: '溶接',
  painting: '塗装',
  assembly: '組立',
  inspection: '検査',
  shipping: '出荷',
};

export const CAR_STAGE_ICONS: Record<CarStageId, string> = {
  planning: '📐',
  press: '🏗️',
  welding: '⚡',
  painting: '🎨',
  assembly: '🔧',
  inspection: '🔍',
  shipping: '🚢',
};

export const CAR_STAGE_SUBTITLES: Record<CarStageId, string> = {
  planning: 'どんなクルマをつくるか、材料や部品の計画を立てよう！',
  press: '鋼板に大きな力を加えて、ドアや車体の部品の形に成形しよう！',
  welding: 'プレスした部品をつなぎ合わせて、車体の形にしよう！',
  painting: 'さびを防いで美しく仕上げる塗装工程に進もう！',
  assembly: '人と機械の力を合わせて、たくさんの部品を組み立てよう！',
  inspection: '完成したクルマをしっかり調べて、環境への工夫も考えよう！',
  shipping: '完成したクルマを届け、次のクルマづくりへつなげよう！',
};

export function createInitialCarStats(): StatsState {
  return {
    quality: CAR_STAT_INITIAL,
    safety: CAR_STAT_INITIAL,
    efficiency: CAR_STAT_INITIAL,
    environment: CAR_STAT_INITIAL,
    cooperation: CAR_STAT_INITIAL,
  };
}

export function formatCarEndingText(experiencedCount: number): string {
  return `企画から工場の工程、検査、出荷まで。さまざまな判断をしながら、一台のクルマを完成させました。今回は ${experiencedCount} 件のできごとを経験しました。`;
}

export const CAR_MAIN_SCENES: SceneData[] = [
  // === 企画 ===
  {
    id: 'car_plan_design',
    season: 'planning',
    seasonLabel: '企画',
    title: 'どんなクルマをつくる？',
    body: '新しいクルマを企画します。どんなクルマにするか、いくつかの案を考えることになりました。',
    image: 'assets/books/car/car_plan_design.webp',
    choices: [
      {
        id: 1,
        label: '使う人や社会の変化を調べて企画する',
        result: '使う人のことを考えた企画を立てました。',
        point: '自動車の企画では、使う人のニーズや社会の変化を考えます。',
        trivia:
          '新しいクルマの開発には、企画から発売まで3〜5年ほどかかることがあります。',
        deltas: { quality: 1, cooperation: 1 },
      },
      {
        id: 2,
        label: 'これまで売れていたクルマを参考にする',
        result: 'これまでの経験や販売の情報を生かして企画しました。',
        point: 'これまでの販売情報も新しいクルマを考える材料になります。',
        deltas: { efficiency: 1 },
      },
      {
        id: 3,
        label: '新しい機能をできるだけたくさん入れる',
        result:
          '魅力的な案ですが、安全や費用とのバランスを考える必要が出てきました。',
        point: '機能を増やすときも、安全・品質・費用などを合わせて考えます。',
        deltas: { quality: -1, efficiency: -1 },
      },
    ],
  },
  {
    id: 'car_plan_materials',
    season: 'planning',
    seasonLabel: '企画',
    title: '材料はどこから？',
    body: 'クルマづくりは、材料集めから始まります。車体の材料になる鉄は、鉄鉱石から作られます。その鉄鉱石は、どこから来るのでしょう。',
    image: 'assets/books/car/car_plan_materials.webp',
    material: {
      heading: '［資料］材料は世界から：',
      text: '鉄鉱石＝オーストラリア・ブラジル／ゴム＝東南アジア／石油（プラスチックの原料）＝中東など（材料は、大きな船で何週間もかけて日本へ運ばれます。）',
      diagramType: 'car_materials',
    },
    choices: [
      {
        id: 1,
        label: 'オーストラリアなど外国の鉱山から、大きな船で運ばれてくる',
        result:
          '日本は鉄鉱石をほとんど輸入しています。船で何週間もかけて運ばれ、製鉄所で鉄になります。',
        point: '自動車づくりは、材料を世界から集める貿易とつながっています。',
        trivia:
          '鉄鉱石を運ぶ船には、長さが300m近い大きなものもあります。',
        deltas: { cooperation: 1, efficiency: 0 },
      },
      {
        id: 2,
        label: '日本の山で掘った鉄鉱石を使う',
        result:
          '日本では鉄鉱石はほとんど採れないため、必要な量をまかなえません。',
        point: '日本の鉄の原料は、輸入に頼っています。',
        deltas: { efficiency: -1, quality: 0 },
      },
      {
        id: 3,
        label: '材料の出どころは考えず、部品づくりから始める',
        result: '材料の調達が遅れて、生産の計画がずれてしまいました。',
        point: '材料の確保も、ものづくりの大切な計画の一つです。',
        deltas: { quality: -1, efficiency: 0 },
      },
    ],
  },
  {
    id: 'car_plan_parts',
    season: 'planning',
    seasonLabel: '企画',
    title: '部品をつくる会社と協力する',
    body: '一台のクルマには、たくさんの部品があります。部品をつくる会社もいろいろあります。',
    image: 'assets/books/car/car_plan_parts.webp',
    choices: [
      {
        id: 1,
        label: '得意な技術をもつ会社と分担する',
        result: 'それぞれの得意な技術を生かして、部品づくりを分担しました。',
        point:
          '一社だけですべてをつくるのではなく、多くの会社が協力して自動車を支えています。',
        trivia: '一台のクルマには、車種や数え方によって異なりますが、数万点の部品が使われることがあります。',
        deltas: { cooperation: 1, efficiency: 1 },
      },
      {
        id: 2,
        label: 'できるだけ自社だけでつくる',
        result:
          '管理はしやすくなりましたが、多くの仕事を自社で抱えることになりました。',
        point: '専門の会社と協力すると、それぞれの得意な技術を生かせます。',
        deltas: { cooperation: -1, efficiency: -1 },
      },
      {
        id: 3,
        label: '国内外の会社から条件に合う部品を探す',
        result: '条件に合う会社と連携する計画を立てました。',
        point: '自動車づくりは、日本や外国の会社とのつながりでできています。',
        deltas: { cooperation: 1, efficiency: 1 },
      },
    ],
  },

  // === プレス ===
  {
    id: 'car_press',
    season: 'press',
    seasonLabel: 'プレス',
    title: '鋼板から部品をつくる',
    body: '大きな鉄の板を切ったり、プレスしたりして、ドアや車体などの部品をつくります。材料の使い方をどうするか考えます。',
    image: 'assets/books/car/car_press.webp',
    choices: [
      {
        id: 1,
        label: '部品の形に合わせて鋼板をできるだけむだなく使う',
        result:
          '材料の使い方を工夫し、余った部分も再利用できるようにしました。',
        point: 'プレスでは材料をむだなく使う工夫も行われています。',
        trivia:
          'プレスでは、鋼板に大きな力を加えて、ドアやボンネットなど部品の形に成形します。',
        deltas: { environment: 1, efficiency: 1 },
      },
      {
        id: 2,
        label: 'とにかく速く加工することを優先する',
        result: '加工は速く進みましたが、形や精度の確認が必要になりました。',
        point: '速さだけでなく、正確な形に加工することが品質につながります。',
        deltas: { efficiency: 1, quality: -1 },
      },
      {
        id: 3,
        label: '試作では人の手で、量産では機械でと使い分ける',
        result:
          '試作では手作業で形を確かめ、量産では機械で速く正確に加工する、使い分けができました。',
        point: '作る数や目的に合わせて、人と機械を使い分けます。',
        deltas: { quality: 1, efficiency: 0 },
      },
    ],
  },

  // === 溶接 ===
  {
    id: 'car_welding',
    season: 'welding',
    seasonLabel: '溶接',
    title: '車体の形にする',
    body: 'プレスでできた部品をつなぎ合わせ、車体の形にしていきます。できた車体を、次の工程へ送ることになりました。',
    image: 'assets/books/car/car_welding.webp',
    choices: [
      {
        id: 1,
        label: '機械で溶接し、人が車体を確認する',
        result: '機械の力を使いながら、人が車体の状態を確認しました。',
        point:
          '人と機械がそれぞれ得意な仕事を分担することで、品質を守ります。',
        trivia: '車体1台には、およそ3,000〜4,000か所もの溶接の点があります。',
        deltas: { efficiency: 1, quality: 1 },
      },
      {
        id: 2,
        label: '溶接の速さを優先して、確認を後にする',
        result:
          '作業は進みましたが、次の工程で直すのが難しい問題が見つかりました。',
        point: '各工程で確認し、不具合を次の工程へ流さないことが重要です。',
        deltas: { efficiency: 1, quality: -1 },
      },
      {
        id: 3,
        label: '車体を確認してから次の工程へ送る',
        result: '車体を確認してから、次の塗装工程へ送りました。',
        point: '工程の中で品質をつくり込む考え方があります。',
        deltas: { quality: 1, safety: 1 },
      },
    ],
  },

  // === 塗装 ===
  {
    id: 'car_painting',
    season: 'painting',
    seasonLabel: '塗装',
    title: '車体をきれいに塗る',
    body: '車体を洗浄してから、下塗りやシーラー、中塗り、上塗り、クリアなどを行います。どんな順番や方法で進めるか考えます。',
    image: 'assets/books/car/car_painting.webp',
    choices: [
      {
        id: 1,
        label: '洗浄を丁寧にしてから塗装する',
        result: '時間をかけて汚れを取り除き、安定した塗装につなげました。',
        point: '塗装は、まず車体をきれいにするところから始まります。',
        trivia:
          '塗装は、さびを防ぎ、色を美しく見せるために、何層にも重ねて塗られます。',
        deltas: { quality: 1, efficiency: -1 },
      },
      {
        id: 2,
        label: '人とロボットで役割を分担する',
        result: 'ロボットの正確さと、人の判断を組み合わせて作業しました。',
        point: '人と機械がそれぞれの得意なことを生かして協力できます。',
        deltas: { quality: 1, efficiency: 1 },
      },
      {
        id: 3,
        label: '色を変えるたびの確認を減らして速く進める',
        result: '速く進みましたが、色残りや色ムラへの確認が必要になりました。',
        point:
          '多くの色を扱う工程では、色を正しく切り替える工夫も品質につながります。',
        deltas: { efficiency: 1, quality: -1 },
      },
    ],
  },

  // === 組立 ===
  {
    id: 'car_assembly_parts',
    season: 'assembly',
    seasonLabel: '組立',
    title: '必要な部品をそろえる',
    body: '組立ラインには、注文に合わせて部品を届けます。一台ごとにちがう部品を取りつけます。',
    image: 'assets/books/car/car_assembly_parts.webp',
    material: {
      heading: '［資料］部品の数と届け方：',
      text: '（部品が多すぎると置き場所や費用がかかり、足りないとラインが止まってしまいます。）',
      diagramType: 'car_parts',
    },
    choices: [
      {
        id: 1,
        label: '一台分の部品をあらかじめそろえて届ける',
        result:
          '必要な部品がすぐ使えるようになり、取り付け作業に集中できました。',
        point: '必要な部品を必要なときに届ける工夫があります。',
        trivia:
          '必要な部品を、必要なときに、必要な量だけ届ける工夫は「ジャストインタイム」と呼ばれます。',
        deltas: { quality: 1, efficiency: 1, cooperation: 1 },
      },
      {
        id: 2,
        label: '作業する人がその都度部品を探す',
        result: '部品を探す時間が増え、取り付け間違いにも注意が必要になりました。',
        point: '部品をあらかじめそろえることで、作業のむだを減らせます。',
        deltas: { efficiency: -1, quality: -1 },
      },
      {
        id: 3,
        label: 'たくさんの部品を近くに置いておく',
        result: '選べる部品は増えましたが、必要な部品を探す手間が増えました。',
        point:
          '部品は多ければよいのではなく、必要なものを必要なときに用意する工夫があります。',
        deltas: { efficiency: -1 },
      },
    ],
  },
  {
    id: 'car_assembly_line',
    season: 'assembly',
    seasonLabel: '組立',
    title: '人と機械で組み立てる',
    body: '組立では、配線、内装、エンジンや足回り、タイヤ、シート、ガラスなど、たくさんの部品を取りつけます。人と機械で仕事を進めます。',
    image: 'assets/books/car/car_assembly_line.webp',
    choices: [
      {
        id: 1,
        label: '重い・繰り返しの作業は機械、人は細かな確認をする',
        result: '機械の力を生かし、人は細かな作業や確認に集中しました。',
        point: '人の判断が必要な仕事と、機械が得意な仕事を組み合わせています。',
        trivia:
          '大きな工場では、組立ラインでおよそ1分に1台の速さでクルマが完成することもあります。',
        deltas: { efficiency: 1, safety: 1, quality: 1 },
      },
      {
        id: 2,
        label: 'すべてを機械に任せる',
        result: '速く進みましたが、人の確認や判断が必要な場面が残りました。',
        point: '自動化しても、人の確認や調整が必要な仕事があります。',
        deltas: { efficiency: 1, quality: -1 },
      },
      {
        id: 3,
        label: 'すべてを人の手だけで行う',
        result: '丁寧に作業できましたが、負担や時間が大きくなりました。',
        point: '人の力だけに頼らず、機械の力も生かして働きやすくします。',
        deltas: { quality: 1, efficiency: -1, safety: -1 },
      },
    ],
  },
  {
    id: 'car_assembly_check',
    season: 'assembly',
    seasonLabel: '組立',
    title: '工程の中で品質を確認する',
    body: '組み立ての途中で、部品の取りつけにおかしいところが見つかりました。次の工程へ送る前に、どうするか考えます。',
    image: 'assets/books/car/car_assembly_check.webp',
    choices: [
      {
        id: 1,
        label: 'いったん止めて原因を確認し、直してから進める',
        result: '少し時間はかかりましたが、問題を直してから次へ進めました。',
        point:
          '異常を見つけたら、品質を守るために止めて確認する仕組みがあります。',
        trivia:
          '異常に気づいたら、誰でもラインを止められる「アンドン」という仕組みを持つ工場があります。',
        deltas: { quality: 1, safety: 1, efficiency: -1 },
      },
      {
        id: 2,
        label: '後の検査で見てもらうことにして進める',
        result: 'ラインは進みましたが、後で原因を探す必要が出てきました。',
        point: '不具合を次の工程へ流さず、その場で確認することが大切です。',
        deltas: { quality: -1, efficiency: 1 },
      },
      {
        id: 3,
        label: '担当者に知らせて、チームで原因を調べる',
        result: '情報を共有して、チームで原因を確認しました。',
        point:
          '問題を見つけた人だけで抱えず、周りと共有して改善につなげます。',
        deltas: { quality: 1, safety: 1, cooperation: 1 },
      },
    ],
  },

  // === 検査 ===
  {
    id: 'car_inspect_final',
    season: 'inspection',
    seasonLabel: '検査',
    title: '完成車を検査する',
    body: '組立が終わった車を一台ずつ調べます。部品、車体、ライトやメーターなどを見て、出荷してよいか考えます。',
    image: 'assets/books/car/car_inspect_final.webp',
    choices: [
      {
        id: 1,
        label: '決められた項目を一つずつ確認する',
        result: '必要な検査を順番に行い、問題がないことを確認しました。',
        point: '完成車は多くの項目を検査してから出荷されます。',
        trivia:
          '完成したクルマは、ライトやブレーキ、水もれなど、何百もの項目を検査します。',
        deltas: { quality: 1, safety: 1 },
      },
      {
        id: 2,
        label: '見た目に問題がなければ出荷する',
        result:
          '見た目だけでは分からない問題もあるため、追加の検査が必要になりました。',
        point: '見た目だけでなく、決められた検査を行うことが大切です。',
        deltas: { quality: -1, safety: -1, efficiency: 1 },
      },
      {
        id: 3,
        label: '検査結果を記録して、後から確認できるようにする',
        result: '検査結果を記録し、確認できるようにしました。',
        point: '情報を記録しておくことも品質管理を支えます。',
        deltas: { quality: 1, safety: 1, efficiency: 1 },
      },
    ],
  },
  {
    id: 'car_inspect_eco',
    season: 'inspection',
    seasonLabel: '検査',
    title: '環境への配慮を考える',
    body: '工場では、電気や材料などを使います。車をつくる中で、どんなことを考えたらよいでしょうか。',
    image: 'assets/books/car/car_inspect_eco.webp',
    choices: [
      {
        id: 1,
        label: '使うエネルギーや材料を調べ、むだを減らす',
        result: '使用量を調べ、むだを減らす改善を進めました。',
        point:
          '生産の工夫は、効率だけでなく環境への負担を減らすことにもつながります。',
        trivia:
          '工場では、部品や材料のリサイクルや、使う電気・水を減らす工夫が進められています。',
        deltas: { environment: 1, efficiency: 1 },
      },
      {
        id: 2,
        label: '生産量を優先して、環境のことは後で考える',
        result: '生産は進みましたが、環境への対応を後回しにしました。',
        point: 'ものづくりでは、効率と環境への配慮を合わせて考えることが大切です。',
        deltas: { environment: -1, efficiency: 1 },
      },
      {
        id: 3,
        label: '資源を再利用できるところを探す',
        result: '材料の使い方を見直し、再利用できる部分を探しました。',
        point: '資源を有効に使うことも環境への配慮です。',
        deltas: { environment: 1, cooperation: 1 },
      },
    ],
  },

  // === 出荷 ===
  {
    id: 'car_ship_transport',
    season: 'shipping',
    seasonLabel: '出荷',
    title: '完成車を運ぶ',
    body: '検査に合格した完成車を、販売店や港へ運びます。どこへ、どのように運ぶかを決めることになりました。',
    image: 'assets/books/car/car_ship_transport.webp',
    choices: [
      {
        id: 1,
        label: '届け先と台数を確認して輸送計画を立てる',
        result: '必要な場所へ必要な台数を届ける計画を立てました。',
        point:
          '完成車はキャリアカーや船などを使って販売店や海外へ運ばれます。',
        trivia:
          '完成車を運ぶ専用の船には、数千台ものクルマを積むことができます。',
        deltas: { efficiency: 1, cooperation: 1 },
      },
      {
        id: 2,
        label: '近い販売店から順番に運ぶ',
        result: '分かりやすい順番で輸送しました。',
        point: '輸送では距離、台数、時間などを考えて計画します。',
        deltas: { efficiency: 0 },
      },
      {
        id: 3,
        label: '海外への輸送も含めて計画する',
        result: '国内だけでなく海外への輸送も考えました。',
        point: '日本の自動車は海外にも運ばれ、世界の市場とつながっています。',
        deltas: { cooperation: 1, efficiency: 1 },
      },
    ],
  },
  {
    id: 'car_ship_feedback',
    season: 'shipping',
    seasonLabel: '出荷',
    title: '販売の情報を次の生産へつなぐ',
    body: '販売店から、車についての情報が届きました。この情報を、これからの車づくりにどう使うか考えます。',
    image: 'assets/books/car/car_ship_feedback.webp',
    choices: [
      {
        id: 1,
        label: '販売や利用の情報を企画・生産側と共有する',
        result: '使う人の声を次のクルマづくりにつなげました。',
        point:
          '自動車産業は、企画・生産・販売など多くの仕事がつながっています。',
        trivia: '売れたクルマについての情報は、次のクルマづくりに生かされます。',
        deltas: { cooperation: 1, quality: 1 },
      },
      {
        id: 2,
        label: '工場でつくったら、販売側の情報は見ない',
        result: '生産は続きましたが、販売側との情報共有が少なくなりました。',
        point: 'つくる側と届ける側が情報を共有することも大切です。',
        deltas: { cooperation: -1 },
      },
      {
        id: 3,
        label: '国内外の需要を見ながら次の生産計画を考える',
        result: '市場の情報を生産計画に生かしました。',
        point:
          '国内外の需要を見ながら、生産や販売を調整することがあります。',
        deltas: { cooperation: 1, efficiency: 1 },
      },
    ],
  },
];

export const CAR_RANDOM_EVENTS: SceneData[] = [
  {
    id: 'car_event_delay',
    season: 'planning',
    seasonLabel: '企画・組立',
    allowedSeasons: ['planning', 'assembly'],
    isRandomEvent: true,
    title: '部品が予定どおり届かない',
    body: '組立に使う部品が、予定より遅れて届くことになりました。どう対応するか考えます。',
    image: 'assets/books/car/car_event_delay.webp',
    choices: [
      {
        id: 1,
        label: '部品メーカーと連絡を取り、予定を組み直す',
        result: '情報を共有して、生産計画を調整しました。',
        point: '多くの会社が関わる生産では、情報共有が重要です。',
        deltas: { cooperation: 1 },
      },
      {
        id: 2,
        label: '届くまで何もせず待つ',
        result: '作業を止める時間が生まれました。',
        point: '部品の供給が生産全体に影響することがあります。',
        deltas: { efficiency: -1 },
      },
      {
        id: 3,
        label: '品質を確認せず別の部品に変更する',
        result: '安全や品質を確認せずに部品を変更することはできませんでした。',
        point: '部品を変更するときも、品質や安全の確認が必要です。',
        deltas: { quality: -1, safety: -1 },
      },
    ],
  },
  {
    id: 'car_event_andon',
    season: 'assembly',
    seasonLabel: 'プレス・溶接・塗装・組立',
    allowedSeasons: ['press', 'welding', 'painting', 'assembly'],
    isRandomEvent: true,
    title: 'ラインで異常を発見',
    body: '作業中に、部品の取りつけや機械におかしいところが見つかりました。仕事を続けるか、止めるかを考えます。',
    image: 'assets/books/car/car_event_andon.webp',
    choices: [
      {
        id: 1,
        label: 'いったん止めて、原因を確認してから再開する',
        result: '少し時間を使いましたが、原因を確認してから再開しました。',
        point: '異常があれば、品質を守るためにラインを止める仕組みがあります。',
        deltas: { quality: 1, safety: 1, efficiency: -1 },
      },
      {
        id: 2,
        label: '止めずに、そのまま生産を続ける',
        result: '生産は続きましたが、後から問題を直す必要が出てきました。',
        point: '速さだけを優先せず、異常を見つけた時点で対応することが重要です。',
        deltas: { efficiency: 1, quality: -1, safety: -1 },
      },
      {
        id: 3,
        label: '周りに知らせて、専門の担当者と確認する',
        result: '情報を共有し、担当者と協力して原因を調べました。',
        point: '異常への対応も、一人ではなくチームで行います。',
        deltas: { cooperation: 1, quality: 1 },
      },
    ],
  },
  {
    id: 'car_event_kaizen',
    season: 'press',
    seasonLabel: 'プレス・組立',
    allowedSeasons: ['press', 'assembly'],
    isRandomEvent: true,
    title: '現場から改善案が出る',
    body: '作業する人から「ここを変えてみたい」という提案が出ました。どうするか考えます。',
    image: 'assets/books/car/car_event_kaizen.webp',
    choices: [
      {
        id: 1,
        label: '提案を試して、安全と品質への効果を確かめる',
        result: '小さく試して効果を確認し、改善につなげました。',
        point: '現場の人の気づきや工夫が、生産をよりよくすることがあります。',
        deltas: { quality: 1, safety: 1, efficiency: 1 },
      },
      {
        id: 2,
        label: '今までの方法を変えない',
        result: 'これまでどおりに進めました。',
        point: '改善では、今の方法を見直してよりよい方法を考えることも大切です。',
        deltas: { efficiency: -1 },
      },
      {
        id: 3,
        label: '速くなることだけを基準に決める',
        result: '作業は速くなりましたが、安全面の確認が必要になりました。',
        point: '改善は速さだけでなく、安全や品質、働きやすさも考えます。',
        deltas: { efficiency: 1, safety: -1 },
      },
    ],
  },
  {
    id: 'car_event_eco',
    season: 'inspection',
    seasonLabel: '塗装・検査',
    allowedSeasons: ['painting', 'inspection'],
    isRandomEvent: true,
    title: '環境への負担を減らしたい',
    body: '工場で使う電気や材料について、見直すことになりました。どうするか考えます。',
    image: 'assets/books/car/car_event_eco.webp',
    choices: [
      {
        id: 1,
        label: '材料やエネルギーの使用量を調べ、むだを減らす',
        result: '使用量を見えるようにして、むだを減らす改善を進めました。',
        point:
          '生産の効率化が環境への負担を減らすことにつながる場合もあります。',
        deltas: { environment: 1, efficiency: 1 },
      },
      {
        id: 2,
        label: '環境への対応を後回しにする',
        result: '生産は続きましたが、環境への課題が残りました。',
        point: '工場では、生産と環境への配慮を両立させる工夫が求められます。',
        deltas: { environment: -1 },
      },
      {
        id: 3,
        label: '資源を再利用できる方法を会社と一緒に探す',
        result: '関係する会社とも相談し、再利用の方法を検討しました。',
        point: '環境への取り組みも、会社どうしの協力につながります。',
        deltas: { environment: 1, cooperation: 1 },
      },
    ],
  },
  {
    id: 'car_event_rival',
    season: 'shipping',
    seasonLabel: '企画・出荷',
    allowedSeasons: ['planning', 'shipping'],
    isRandomEvent: true,
    title: 'ほかのメーカーも新しい車を発表',
    body: 'ほかの自動車メーカーが、新しい車を発表しました。自分たちはどうするか考えます。',
    image: 'assets/books/car/car_event_rival.webp',
    choices: [
      {
        id: 1,
        label: '競争を意識しながら、品質や安全を守って改善する',
        result: '競争をきっかけに改善しながら、品質と安全を守る方針にしました。',
        point:
          '自動車産業では競争がありますが、速さだけでなく品質や安全も重要です。',
        deltas: { quality: 1, efficiency: 1 },
      },
      {
        id: 2,
        label: 'とにかく早く発売することを優先する',
        result: '早く進めましたが、品質や安全を確認する時間が必要になりました。',
        point: '競争があっても、品質や安全を確かめることを省くことはできません。',
        deltas: { efficiency: 1, quality: -1, safety: -1 },
      },
      {
        id: 3,
        label: 'ほかのメーカーの方法を調べ、自分たちの改善に生かす',
        result: '他社の動きを参考にしながら、自分たちの改善点を考えました。',
        point:
          '競争の中でも、技術や工夫を学びながらよりよいものを目指すことがあります。',
        deltas: { efficiency: 1, quality: 1 },
      },
    ],
  },
];

export const ALL_CAR_SCENES_MAP: Record<string, SceneData> = {};
for (const s of [...CAR_MAIN_SCENES, ...CAR_RANDOM_EVENTS]) {
  ALL_CAR_SCENES_MAP[s.id] = s;
}

const VALID_CAR_STAGES: CarStageId[] = [
  'planning',
  'press',
  'welding',
  'painting',
  'assembly',
  'inspection',
  'shipping',
];

/**
 * Build a full car-manufacturing queue consisting of all 13 main scenes in order
 * (企画→プレス→溶接→塗装→組立→検査→出荷) plus 3 non-duplicate stage-appropriate
 * random events woven into the run.
 */
export function buildCarQueue(): string[] {
  const usedEvents = new Set<string>();

  const pickEventForStages = (
    stages: CarStageId[]
  ): { event: SceneData; stage: CarStageId } | null => {
    const shuffledStages = [...stages].sort(() => Math.random() - 0.5);
    for (const stage of shuffledStages) {
      const candidates = CAR_RANDOM_EVENTS.filter(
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

  const earlyPick = pickEventForStages(['planning', 'press']);
  const midPick = pickEventForStages(['welding', 'painting', 'assembly']);
  const latePick = pickEventForStages(['inspection', 'shipping']);

  const insertsByStage: Partial<Record<CarStageId, string>> = {};
  for (const pick of [earlyPick, midPick, latePick]) {
    if (pick && !insertsByStage[pick.stage]) {
      insertsByStage[pick.stage] = `${pick.event.id}@${pick.stage}`;
    }
  }

  const queue: string[] = [];
  for (const stage of VALID_CAR_STAGES) {
    const stageScenes = CAR_MAIN_SCENES.filter((s) => s.season === stage);
    const eventEntry = insertsByStage[stage];
    const insertAfter =
      stageScenes.length >= 2 ? (Math.random() < 0.5 ? 1 : 2) : 1;

    stageScenes.forEach((s, idx) => {
      queue.push(s.id);
      if (eventEntry && idx + 1 === insertAfter) {
        queue.push(eventEntry);
      }
    });
  }

  return queue;
}

export function resolveCarQueueEntry(entry: string): SceneData {
  const [rawId, stageOverride] = entry.split('@');
  const base = ALL_CAR_SCENES_MAP[rawId];
  if (!base) {
    throw new Error(`Unknown car scene id: ${entry}`);
  }
  if (
    stageOverride &&
    (VALID_CAR_STAGES as string[]).includes(stageOverride)
  ) {
    const st = stageOverride as CarStageId;
    return {
      ...base,
      season: st,
      seasonLabel: CAR_STAGE_LABELS[st],
    };
  }
  return base;
}

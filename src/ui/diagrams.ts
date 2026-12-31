import type { MaterialData } from '../types';

function renderHeader(material: MaterialData): string {
  return `
    <div class="material-header">
      <span class="material-badge">📘 資料</span>
      <span class="material-title">${material.heading}</span>
    </div>
  `;
}

function renderNote(note?: string): string {
  if (!note) return '';
  return `<div class="material-note"><span class="material-note-tag">📝 まとめメモ</span><span>${note}</span></div>`;
}

export function renderMaterialCardHtml(material: MaterialData): string {
  const wrap = (inner: string): string => `
    <div class="material-card" role="region" aria-label="${material.heading}">
      ${renderHeader(material)}
      ${inner}
      ${renderNote(material.note)}
    </div>
  `;

  switch (material.diagramType) {
    // ===== 1. 米づくり =====
    case 'land':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="material-pills">
          <span class="mpill mpill-land">🏔️ 平らな土地</span>
          <span class="mpill mpill-water">💧 雪どけ水・用水路</span>
          <span class="mpill mpill-temp">☀️ 昼は暑く / 🌙 夜は涼しい</span>
        </div>
      `);

    case 'water_growth':
      return wrap(`
        <div class="water-diagram" aria-label="生育段階ごとの水の量の変化">
          <div class="wd-col">
            <div class="wd-bar-wrap"><div class="wd-bar" style="height: 55%"></div></div>
            <span class="wd-lbl">田植え</span>
            <span class="wd-sub">やや深め</span>
          </div>
          <div class="wd-col">
            <div class="wd-bar-wrap"><div class="wd-bar wd-bar-low" style="height: 14%"></div></div>
            <span class="wd-lbl">中干し</span>
            <span class="wd-sub">一度乾かす</span>
          </div>
          <div class="wd-col wd-col-peak">
            <div class="wd-bar-wrap"><div class="wd-bar wd-bar-peak" style="height: 92%"></div></div>
            <span class="wd-lbl">穂が出る頃</span>
            <span class="wd-sub">水がいちばん必要</span>
          </div>
          <div class="wd-col">
            <div class="wd-bar-wrap"><div class="wd-bar wd-bar-dry" style="height: 8%"></div></div>
            <span class="wd-lbl">実り・落水</span>
            <span class="wd-sub">水を落とす</span>
          </div>
        </div>
      `);

    case 'weather_rice':
      return wrap(`
        <div class="weather-diagram">
          <div class="weather-days">
            <div class="wday"><span>今日</span><strong>☀️</strong><em>晴れ</em></div>
            <div class="wday wday-good"><span>明日</span><strong>⛅</strong><em>くもり後晴れ</em></div>
            <div class="wday wday-rain"><span>あさって</span><strong>🌧️</strong><em>雨の予報</em></div>
          </div>
          <div class="rice-ripe-box">
            <div class="rice-ripe-label">🌾 籾の黄化：<strong>85〜90%程度</strong></div>
            <div class="rice-ripe-track"><div class="rice-ripe-fill" style="width: 85%"></div></div>
          </div>
        </div>
      `);

    case 'rice_calendar':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="mat-flow">
          <div class="mat-step"><strong>🌸 4〜5月</strong><span>種まき・代かき・田植え</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>☀️ 6〜8月</strong><span>水管理・中干し・草取り</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>🌾 9〜10月</strong><span>稲刈り・乾燥・もみすり</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>📦 出荷</strong><span>等級検査・精米・食卓へ</span></div>
        </div>
      `);

    case 'rice_work_hours':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="water-diagram" aria-label="10アールあたりの米づくり作業時間の変化">
          <div class="wd-col wd-col-peak">
            <div class="wd-bar-wrap"><div class="wd-bar wd-bar-peak" style="height: 95%"></div></div>
            <span class="wd-lbl">1960年ごろ</span>
            <span class="wd-sub">約170時間（手作業中心）</span>
          </div>
          <div class="wd-col">
            <div class="wd-bar-wrap"><div class="wd-bar" style="height: 45%"></div></div>
            <span class="wd-lbl">1980年ごろ</span>
            <span class="wd-sub">約64時間（機械普及）</span>
          </div>
          <div class="wd-col">
            <div class="wd-bar-wrap"><div class="wd-bar wd-bar-low" style="height: 22%"></div></div>
            <span class="wd-lbl">2000年ごろ</span>
            <span class="wd-sub">約33時間</span>
          </div>
          <div class="wd-col">
            <div class="wd-bar-wrap"><div class="wd-bar wd-bar-green" style="height: 14%"></div></div>
            <span class="wd-lbl">近年</span>
            <span class="wd-sub">約20時間台（スマート農業）</span>
          </div>
        </div>
      `);

    case 'rice_regions':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <table class="mat-table" aria-label="日本の主な米どころ比較表">
          <thead>
            <tr><th>地域</th><th>おもな平野</th><th>特徴・品種</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>新潟県</strong></td><td>越後平野</td><td>信濃川の豊かな水（コシヒカリ）</td></tr>
            <tr><td><strong>北海道</strong></td><td>石狩平野など</td><td>広い農地と品種改良（ゆめぴりか）</td></tr>
            <tr><td><strong>山形・秋田</strong></td><td>庄内・秋田平野</td><td>雪どけ水と昼夜の温度差（つや姫・あきたこまち）</td></tr>
          </tbody>
        </table>
      `);

    // ===== 2. 自動車づくり =====
    case 'car_materials':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="material-pills">
          <span class="mpill mpill-water">🚢 鉄鉱石：オーストラリア・ブラジル</span>
          <span class="mpill mpill-land">🌳 ゴム：東南アジア</span>
          <span class="mpill mpill-temp">🛢️ 石油：中東など</span>
        </div>
      `);

    case 'car_parts':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="material-pills">
          <span class="mpill mpill-temp">📦 多すぎる → 置き場所・費用がかかる</span>
          <span class="mpill mpill-water">⚠️ 足りない → ラインが止まる</span>
        </div>
      `);

    case 'car_related_factories':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="mat-grid-3">
          <div class="mat-box"><strong>🔩 部品メーカー</strong><span>エンジン・ブレーキ・シートなど数万点</span></div>
          <div class="mat-box"><strong>🚚 ジャストインタイム</strong><span>必要な部品を必要な時刻に工場へ届ける</span></div>
          <div class="mat-box"><strong>🏭 組立工場</strong><span>関連工場が近くに集まり協力して完成</span></div>
        </div>
      `);

    case 'car_process_flow':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="mat-flow mat-flow-compact">
          <div class="mat-step"><strong>1. プレス</strong><span>鉄板を形に</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>2. 溶接</strong><span>車体をつなぐ</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>3. 塗装</strong><span>さび止め＆色</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>4. 組立</strong><span>部品を装着</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>5. 検査</strong><span>安全を確認</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>6. 出荷</strong><span>国内外へ</span></div>
        </div>
      `);

    case 'car_eco_cars':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <table class="mat-table" aria-label="環境にやさしいクルマの比較">
          <thead>
            <tr><th>種類</th><th>動くしくみ</th><th>おもな特徴</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>ハイブリッド車</strong></td><td>ガソリン＋電気</td><td>燃費がよく、長距離でも安心</td></tr>
            <tr><td><strong>電気自動車（EV）</strong></td><td>バッテリーの電気</td><td>走行中のCO2排出がゼロ</td></tr>
            <tr><td><strong>燃料電池車</strong></td><td>水素と酸素で発電</td><td>出すのは水だけでクリーン</td></tr>
          </tbody>
        </table>
      `);

    // ===== 3. ニュースづくり =====
    case 'news_compare':
      return wrap(`
        <div class="material-pills">
          <span class="mpill mpill-water">🏛️ 市役所の発表（公式情報）</span>
          <span class="mpill mpill-temp">🗣️ 地域の人から聞いた話（現場の声）</span>
        </div>
      `);

    case 'news_memo':
      return wrap(`
        <div class="material-pills">
          <span class="mpill mpill-water">🎯 活動の目的</span>
          <span class="mpill mpill-land">👥 参加人数</span>
          <span class="mpill mpill-water">🌱 作業内容</span>
          <span class="mpill mpill-temp">💬 参加者の感想</span>
          <span class="mpill">☕ 関係のない雑談</span>
        </div>
      `);

    case 'news_flow':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="mat-flow">
          <div class="mat-step"><strong>🎤 取材</strong><span>現場で事実と映像を集める</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>🗣️ 編集会議</strong><span>伝える項目と順番を決定</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>✏️ 編集・確認</strong><span>原稿執筆・デスクが裏取り</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>📺 放送</strong><span>スタジオから正確に発信</span></div>
        </div>
      `);

    case 'news_5w1h':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="mat-grid-3">
          <div class="mat-box"><strong>⏰ いつ（When）</strong><span>日時・時間</span></div>
          <div class="mat-box"><strong>📍 どこで（Where）</strong><span>場所・地域</span></div>
          <div class="mat-box"><strong>👤 だれが（Who）</strong><span>中心の人物・団体</span></div>
          <div class="mat-box"><strong>📌 なにを（What）</strong><span>起きた事実</span></div>
          <div class="mat-box"><strong>❓ なぜ（Why）</strong><span>理由・背景</span></div>
          <div class="mat-box"><strong>🔧 どのように（How）</strong><span>方法・ようす</span></div>
        </div>
      `);

    case 'news_media_compare':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <table class="mat-table" aria-label="情報メディアの特徴比較">
          <thead>
            <tr><th>メディア</th><th>得意なこと</th><th>気をつけること</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>📺 テレビ</strong></td><td>映像と音で速く分かりやすい</td><td>放送時間が限られる</td></tr>
            <tr><td><strong>📰 新聞</strong></td><td>詳しい解説をじっくり読める</td><td>発行まで時間がかかる</td></tr>
            <tr><td><strong>🌐 ネット・SNS</strong></td><td>いつでも検索・発信できる</td><td>不確かな情報も混ざる</td></tr>
          </tbody>
        </table>
      `);

    // ===== 4. 運輸・物流 =====
    case 'log_voices':
      return wrap(`
        <div class="material-pills">
          <span class="mpill mpill-temp">🍊 農家さん：味が落ちないうちに遠くの町へ届けたい</span>
          <span class="mpill mpill-water">🏬 お店・お客さん：新鮮なおいしいみかんを受け取りたい</span>
        </div>
      `);

    case 'log_capacity':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="material-pills">
          <span class="mpill mpill-water">🚢 船：大量・重量に強い</span>
          <span class="mpill mpill-land">🚆 鉄道：大量の荷物を遠くへ</span>
          <span class="mpill mpill-temp">🚚 トラック：近距離・最後の区間</span>
          <span class="mpill">✈️ 飛行機：速いが量は限られる</span>
        </div>
      `);

    case 'log_methods':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <table class="mat-table" aria-label="4つの輸送方法の比較表">
          <thead>
            <tr><th>輸送方法</th><th>速さ</th><th>運べる量</th><th>得意な場面</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>🚚 トラック</strong></td><td>速い</td><td>少〜中</td><td>玄関先・お店まで直接届ける</td></tr>
            <tr><td><strong>🚆 鉄道</strong></td><td>中〜速</td><td>多い</td><td>時刻が正確・CO2が少ない</td></tr>
            <tr><td><strong>🚢 船</strong></td><td>ゆっくり</td><td>とても多い</td><td>重く大量の荷物を比較的少ない費用で運びやすい</td></tr>
            <tr><td><strong>✈️ 飛行機</strong></td><td>いちばん速い</td><td>少ない</td><td>急ぎの品・高価な精密機器</td></tr>
          </tbody>
        </table>
      `);

    case 'log_share_chart':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="mat-bars-h" aria-label="国内貨物輸送の割合">
          <div class="mat-bar-row">
            <span class="mat-bar-lbl">重さ（トン数）</span>
            <div class="mat-stacked">
              <span class="ms-seg ms-truck" style="width: 90%">🚚 自動車 約90%</span>
              <span class="ms-seg ms-ship" style="width: 10%">🚢🚆</span>
            </div>
          </div>
          <div class="mat-bar-row">
            <span class="mat-bar-lbl">重さ×距離（トンキロ）</span>
            <div class="mat-stacked">
              <span class="ms-seg ms-truck" style="width: 53%">🚚 約53%</span>
              <span class="ms-seg ms-ship" style="width: 42%">🚢 船 約42%</span>
              <span class="ms-seg ms-rail" style="width: 5%">🚆</span>
            </div>
          </div>
        </div>
      `);

    case 'log_modal_shift':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="mat-flow">
          <div class="mat-step"><strong>🏭 産地・工場</strong><span>トラックで駅・港へ</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step mat-step-accent"><strong>🚆🚢 長距離輸送</strong><span>鉄道や船でまとめて運ぶ</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>🏬 お店へ</strong><span>トラックで最後の区間</span></div>
        </div>
      `);

    case 'log_cold_chain':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="mat-flow">
          <div class="mat-step"><strong>❄️ 産地予冷</strong><span>とってすぐ冷やす</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>🚚 冷蔵・冷凍車</strong><span>温度を保ち輸送</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>🏢 低温倉庫</strong><span>冷やしたまま仕分け</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>🛒 お店</strong><span>新鮮なまま販売</span></div>
        </div>
      `);

    // ===== 5. 防災 =====
    case 'dis_alert_levels':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="mat-alert-list" aria-label="警戒レベル1から5">
          <div class="mat-alert lvl-1"><strong>レベル1</strong><span>心構えを高める（最新の気象情報を確認）</span></div>
          <div class="mat-alert lvl-2"><strong>レベル2</strong><span>避難行動の確認（ハザードマップを確認）</span></div>
          <div class="mat-alert lvl-3"><strong>レベル3</strong><span>高齢者等避難（時間がかかる人は避難開始）</span></div>
          <div class="mat-alert lvl-4"><strong>レベル4</strong><span>避難指示（危険な場所から全員避難！）</span></div>
          <div class="mat-alert lvl-5"><strong>レベル5</strong><span>緊急安全確保（すでに災害発生・命を守る最善行動）</span></div>
        </div>
      `);

    case 'dis_rain_river':
      return wrap(`
        <div class="material-pills">
          <span class="mpill mpill-water">🌧️ 雨の強まり</span>
          <span class="mpill mpill-temp">🌊 川の水位の上昇</span>
          <span class="mpill mpill-land">📢 自治体からの避難情報</span>
        </div>
      `);

    case 'dis_disaster_types':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <table class="mat-table" aria-label="日本の主な自然災害と避難のポイント">
          <thead>
            <tr><th>災害</th><th>おもな危険</th><th>命を守る行動</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>🌊 洪水・土砂</strong></td><td>浸水・がけくずれ</td><td>早めの避難・川やがけから離れる</td></tr>
            <tr><td><strong>🌋 地震・津波</strong></td><td>倒壊・大津波</td><td>頭を守る・揺れがおさまったら高台へ</td></tr>
            <tr><td><strong>❄️ 大雪・火山</strong></td><td>立ち往生・噴石/灰</td><td>警報を確認・無理な外出を避ける</td></tr>
          </tbody>
        </table>
      `);

    case 'dis_emergency_kit':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="mat-grid-3">
          <div class="mat-box"><strong>💧 飲み水・食料</strong><span>水は1人1日3L×3日分</span></div>
          <div class="mat-box"><strong>🔦 ライト・ラジオ</strong><span>停電時のあかりと情報収集</span></div>
          <div class="mat-box"><strong>🩹 救急・連絡メモ</strong><span>常備薬・家族の連絡先・防災頭巾</span></div>
        </div>
      `);

    case 'dis_three_helps':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="mat-grid-3">
          <div class="mat-box mat-box-accent"><strong>🙋 自助</strong><span>自分の命は自分で守る（備蓄・早めの避難）</span></div>
          <div class="mat-box"><strong>🤝 共助</strong><span>地域や近所で助け合う（避難所運営・声かけ）</span></div>
          <div class="mat-box"><strong>🏛️ 公助</strong><span>国や自治体が守る（堤防・警報・救助活動）</span></div>
        </div>
      `);

    // ===== 6. 水産業 =====
    case 'fish_areas':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="material-pills">
          <span class="mpill mpill-land">🎣 沿岸漁業：海岸に近い海（一本釣り・定置網）</span>
          <span class="mpill mpill-water">🛥️ 沖合漁業：少し離れた海（まき網）</span>
          <span class="mpill mpill-temp">🚢 遠洋漁業：遠くの海（大型船で長期間）</span>
        </div>
      `);

    case 'fish_production':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="water-diagram" aria-label="日本の漁業・養殖業の生産量の変化">
          <div class="wd-col wd-col-peak">
            <div class="wd-bar-wrap"><div class="wd-bar wd-bar-peak" style="height: 96%"></div></div>
            <span class="wd-lbl">1984年</span>
            <span class="wd-sub">約1,282万トン</span>
          </div>
          <div class="wd-col">
            <div class="wd-bar-wrap"><div class="wd-bar" style="height: 55%"></div></div>
            <span class="wd-lbl">1995年ごろ</span>
            <span class="wd-sub">減少がつづく</span>
          </div>
          <div class="wd-col">
            <div class="wd-bar-wrap"><div class="wd-bar" style="height: 38%"></div></div>
            <span class="wd-lbl">2010年ごろ</span>
            <span class="wd-sub">さらに減少</span>
          </div>
          <div class="wd-col">
            <div class="wd-bar-wrap"><div class="wd-bar wd-bar-low" style="height: 28%"></div></div>
            <span class="wd-lbl">2024年</span>
            <span class="wd-sub">約364万トン</span>
          </div>
        </div>
      `);

    case 'fish_market_voices':
      return wrap(`
        <div class="material-pills">
          <span class="mpill mpill-water">🐟 仲卸の人：目や身のハリを見て、新せんな魚を見きわめるよ</span>
          <span class="mpill mpill-temp">📣 セリ人：朝早くから元気な声で値段を競り合うよ</span>
        </div>
      `);

    case 'fish_currents':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="mat-grid-3">
          <div class="mat-box mat-box-warm"><strong>🔴 暖流（南から）</strong><span>黒潮・対馬海流（カツオ・マグロなど）</span></div>
          <div class="mat-box mat-box-cool"><strong>🔵 寒流（北から）</strong><span>親潮・リマン海流（サケ・サンマなど）</span></div>
          <div class="mat-box mat-box-accent"><strong>✨ 潮目（しおめ）</strong><span>2つがぶつかりプランクトン豊富！</span></div>
        </div>
      `);

    case 'fish_grow_compare':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <table class="mat-table" aria-label="養殖業と栽培漁業のちがい">
          <thead>
            <tr><th>方法</th><th>育て方</th><th>おもな魚介類</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>🐟 養殖業</strong></td><td>いけすで食べられる大きさまで育てる</td><td>ブリ・マダイ・カキ・ホタテ</td></tr>
            <tr><td><strong>🌊 栽培漁業</strong></td><td>稚魚を海へ放し自然の海で大きくする</td><td>サケ・ヒラメ・クルマエビ</td></tr>
          </tbody>
        </table>
      `);

    case 'fish_route':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="mat-flow">
          <div class="mat-step"><strong>⛵ 漁港</strong><span>水揚げ・氷で冷却</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>📣 市場のセリ</strong><span>鮮度を見て価格決定</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>🚚 冷蔵輸送</strong><span>スーパー・魚屋へ</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>🍽️ 食卓</strong><span>おいしい海のめぐみ</span></div>
        </div>
      `);

    // ===== 7. 林業 =====
    case 'for_japan_forest':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="material-pills">
          <span class="mpill mpill-land">🌲 国土の約3分の2（約67%）が森林</span>
          <span class="mpill mpill-water">💧 緑のダム（水をたくわえ土砂くずれを防ぐ）</span>
          <span class="mpill mpill-temp">🌿 二酸化炭素を吸収し生き物を育む</span>
        </div>
      `);

    case 'for_self_sufficiency':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="water-diagram" aria-label="日本の木材自給率の変化">
          <div class="wd-col wd-col-peak">
            <div class="wd-bar-wrap"><div class="wd-bar wd-bar-peak" style="height: 85%"></div></div>
            <span class="wd-lbl">1960年ごろ</span>
            <span class="wd-sub">約80%以上</span>
          </div>
          <div class="wd-col">
            <div class="wd-bar-wrap"><div class="wd-bar wd-bar-low" style="height: 22%"></div></div>
            <span class="wd-lbl">2002年ごろ</span>
            <span class="wd-sub">約18%（最低）</span>
          </div>
          <div class="wd-col">
            <div class="wd-bar-wrap"><div class="wd-bar wd-bar-green" style="height: 46%"></div></div>
            <span class="wd-lbl">近年</span>
            <span class="wd-sub">約40%台へ回復</span>
          </div>
        </div>
      `);

    case 'for_forest_types':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <table class="mat-table" aria-label="人工林と天然林の比較">
          <thead>
            <tr><th>種類</th><th>割合</th><th>おもな木と特徴</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>🌲 人工林</strong></td><td>約4割</td><td>スギ・ヒノキ。人が植えて間伐などで育てる</td></tr>
            <tr><td><strong>🌳 天然林</strong></td><td>約5割</td><td>ブナ・ナラなど。自然の力で多様な生き物がすむ</td></tr>
          </tbody>
        </table>
      `);

    case 'for_cycle':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="mat-flow mat-flow-compact">
          <div class="mat-step"><strong>🌱 植林</strong><span>苗木を植える</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>✂️ 下刈り・枝打ち</strong><span>草刈り・枝落とし</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step mat-step-accent"><strong>☀️ 間伐</strong><span>日光を入れて太く</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>🪵 伐採・利用</strong><span>約50年で出荷</span></div>
          <span class="mat-arrow">▶</span>
          <div class="mat-step"><strong>🔁 再造林</strong><span>また苗木を植える</span></div>
        </div>
      `);

    case 'for_green_dam':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="mat-grid-3">
          <div class="mat-box"><strong>🌧️ 雨をやさしく受ける</strong><span>葉と枝が雨の勢いをやわらげる</span></div>
          <div class="mat-box mat-box-accent"><strong>🧽 土が水をたくわえる</strong><span>落ち葉と根が作るふかふかの土</span></div>
          <div class="mat-box"><strong>🏞️ 川と海を守る</strong><span>少しずつ水を流し、洪水の被害を小さくする</span></div>
        </div>
      `);

    // ===== 8. 環境を守る =====
    case 'env_four_diseases':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="material-pills">
          <span class="mpill mpill-water">💧 水俣病（熊本県）</span>
          <span class="mpill mpill-water">💧 新潟水俣病（新潟県）</span>
          <span class="mpill mpill-temp">⛰️ イタイイタイ病（富山県）</span>
          <span class="mpill mpill-land">🏭 四日市ぜんそく（三重県）</span>
        </div>
      `);

    case 'env_3r':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="mat-grid-3">
          <div class="mat-box mat-box-accent"><strong>📉 リデュース</strong><span>ごみを減らす（マイバッグ・食べ残しゼロ）</span></div>
          <div class="mat-box"><strong>🔁 リユース</strong><span>くり返し使う（つめ替え・おゆずり）</span></div>
          <div class="mat-box"><strong>♻️ リサイクル</strong><span>分別して新しい資源に生まれ変わらせる</span></div>
        </div>
      `);

    case 'env_energy':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <table class="mat-table" aria-label="再生可能エネルギーの特徴">
          <thead>
            <tr><th>発電方法</th><th>使う自然の力</th><th>特徴</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>☀️ 太陽光・🌀 風力</strong></td><td>太陽の光・風</td><td>CO2が出ないが天候に左右される</td></tr>
            <tr><td><strong>💧 水力・🌋 地熱</strong></td><td>水の流れ・地下の熱</td><td>安定した発電ができ、日本に向く</td></tr>
            <tr><td><strong>🪵 バイオマス</strong></td><td>間伐材・生ごみ等</td><td>地域の資源を循環させて発電</td></tr>
          </tbody>
        </table>
      `);

    case 'env_coop_roles':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="mat-grid-3">
          <div class="mat-box"><strong>🏛️ 国・自治体</strong><span>法律や基準をつくり、水質や大気を監視</span></div>
          <div class="mat-box"><strong>🏭 企業・工場</strong><span>浄化装置や省エネ・エコ技術を開発</span></div>
          <div class="mat-box mat-box-accent"><strong>🏫 わたしたち</strong><span>3R・節電・分別・地域の清掃に参加</span></div>
        </div>
      `);

    // ===== 9. 貿易（輸入・輸出） =====
    case 'trade_overview':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="mat-grid-3">
          <div class="mat-box mat-box-accent"><strong>🚢 おもな輸出品</strong><span>自動車・機械などが中心（全体の半分以上）</span></div>
          <div class="mat-box"><strong>⛽ おもな輸入品①</strong><span>石油・天然ガスなどの燃料（約2割）</span></div>
          <div class="mat-box"><strong>🍞 おもな輸入品②</strong><span>小麦・大豆・肉などの食べ物（約1割）</span></div>
        </div>
      `);

    case 'trade_food_self_sufficiency':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="wd-chart" aria-label="日本の食べ物の自給率">
          <div class="wd-col">
            <div class="wd-bar-wrap"><div class="wd-bar wd-bar-green" style="height: 99%"></div></div>
            <span class="wd-lbl">米</span>
            <span class="wd-sub">約99％</span>
          </div>
          <div class="wd-col">
            <div class="wd-bar-wrap"><div class="wd-bar" style="height: 38%"></div></div>
            <span class="wd-lbl">全体</span>
            <span class="wd-sub">約38％</span>
          </div>
          <div class="wd-col">
            <div class="wd-bar-wrap"><div class="wd-bar wd-bar-amber" style="height: 16%"></div></div>
            <span class="wd-lbl">小麦</span>
            <span class="wd-sub">約16％</span>
          </div>
          <div class="wd-col">
            <div class="wd-bar-wrap"><div class="wd-bar wd-bar-amber" style="height: 24%"></div></div>
            <span class="wd-lbl">大豆</span>
            <span class="wd-sub">約24％</span>
          </div>
        </div>
      `);

    case 'trade_partners_balance':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <table class="mat-table" aria-label="おもな輸入品と輸入先の例">
          <thead>
            <tr><th>品物</th><th>おもな輸入先</th><th>安定させる工夫</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>🌾 小麦</strong></td><td>カナダ・アメリカ・オーストラリア</td><td>複数の国に分けて買う</td></tr>
            <tr><td><strong>⛽ 石油・ガス</strong></td><td>中東の国々・オーストラリアなど</td><td>備蓄＋省エネで大切に使う</td></tr>
            <tr><td><strong>👕 衣類・製品</strong></td><td>アジアの国々など</td><td>国産と輸入品の良さを活かす</td></tr>
          </tbody>
        </table>
      `);

    case 'trade_future_balance':
      return wrap(`
        ${material.text ? `<p class="material-text">${material.text}</p>` : ''}
        <div class="mat-grid-3">
          <div class="mat-box"><strong>📥 輸入のくふう</strong><span>相手国を分散・備蓄・省エネ</span></div>
          <div class="mat-box"><strong>🚢 輸出のくふう</strong><span>相手国に合わせる・新鮮さや品質を守る</span></div>
          <div class="mat-box mat-box-accent"><strong>🌾 国内生産と環境</strong><span>自給率向上・地産地消・低CO2輸送</span></div>
        </div>
      `);

    default:
      return wrap(
        material.text ? `<p class="material-text">${material.text}</p>` : ''
      );
  }
}

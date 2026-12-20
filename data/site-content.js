/* ==========================================================================
   景和トラベル 推廣官網 ― 內容資料檔  data/site-content.js
   --------------------------------------------------------------------------
   【給老板的說明】
   · 網站上「所有文字、車型、路線、FAQ、聯絡方式、圖片路徑」都集中在這一個檔案。
   · 只要把 {TBD}（待填）的地方改成真實資料，網頁就會自動更新，不需要動別的檔案。
   · 每段文字都有三個語言：t("繁體中文", "日本語", "English")，順序固定，不要調換。
   · 特殊標記（會自動顯示成金色小標籤，換語言時自動換字）：
        {TBD}      → 繁中【待填】 / 日文【要記入】 / 英文 [TBD]
        {SAMPLE}   → 示例 / 例 / Sample
        {CONFIRM}  → 【待確認示例】 / 【要確認・例】 / [To confirm · Sample]
        {SAMPLE_REVIEW} → 【示例評價・待替換真實截圖或反饋】 等
     填了真實資料後，請把該處的 {TBD} 直接刪掉換成真實內容。
   · 圖片：放進 assets/images/ 同名覆蓋即可；如果換成 .jpg，請把下面路徑的副檔名一併改掉。
   · 換上真照片後，不要再執行 tools/gen_images.py（它預設會跳過真照片，但加 --force 會覆蓋）。
   ========================================================================== */
(function () {
  "use strict";
  // t(繁體中文, 日本語, English) —— 一句話的三種語言
  function t(zh, ja, en) { return { zh: zh, ja: ja, en: en }; }
  var IMG = "assets/images/";

  window.SITE_CONTENT = {

    /* ---------- 語言設定（預設繁體中文） ---------- */
    languages: [
      { code: "zh", short: "繁", htmlLang: "zh-Hant", name: "繁體中文" },
      { code: "ja", short: "日", htmlLang: "ja", name: "日本語" },
      { code: "en", short: "EN", htmlLang: "en", name: "English" }
    ],
    defaultLang: "zh",

    /* ---------- v5 視覺特效設定（不懂就不用改；想關掉粒子：把 enabled 改成 false） ----------
       · 金箔光塵只畫在「首屏＋深色章節」，淺色和紙區一律不畫；永遠在文字與卡片「後面」，不擋字、不擋點擊。
       · 手機自動減量、降到每秒 30 格；系統開啟「減少動態效果」時只畫一張靜止畫面。 */
    effects: {
      particles: {
        enabled: true,                                    // true＝開；false＝關（關掉後首屏與深色區就沒有金色光點）
        zones: ["fleet", "process", "builder", "contact"], // 哪些深色章節要有光塵（首屏一定有）；只能填深色章節的 id
        dust: { desktop: 150, tablet: 90, mobile: 44 },    // 細光塵數量（電腦／平板／手機）
        flakes: { desktop: 12, mobile: 5 },                // 金箔片數量（會慢慢翻轉、偶爾閃一下）
        halos: { desktop: 7, mobile: 3 },                  // 柔光暈數量（很淡的大光斑）
        intensity: 1,                                      // 整體亮度 0.5～1.2（越小越含蓄）
        mobileFps: 30                                      // 手機每秒最多畫幾格（省電）
      },
      nav: { adaptive: true }                             // 導航列：滑到淺色和紙區時自動換成淺色毛玻璃（false＝一律深色）
    },

    /* ---------- 特殊標記的三語顯示文字 ---------- */
    tokens: {
      TBD: t("【待填】", "【要記入】", "[TBD]"),
      SAMPLE: t("示例", "例", "Sample"),
      CONFIRM: t("【待確認示例】", "【要確認・例】", "[To confirm · Sample]"),
      SAMPLE_REVIEW: t("【示例評價・待替換真實截圖或反饋】", "【例：お客様の声・実際のスクリーンショットに差し替え】", "[Sample review · replace with real feedback]")
    },

    /* ---------- 網站標題與搜尋描述 ---------- */
    meta: {
      title: t("景和トラベル｜日本合法綠牌私人包車", "景和トラベル｜日本 グリーンナンバー貸切・専属ドライバー", "Jinghe Travel | Licensed Private Car Charter in Japan"),
      description: t("日本合法綠牌營業車包車，Alphard / HiAce 專屬司機，為台灣與香港旅客提供中文・粵語禮賓行程。", "日本の合法な営業車（グリーンナンバー）によるハイヤー型チャーター。アルファード／ハイエース、台湾・香港のお客様に中国語・広東語で対応。", "Licensed green-plate private car charter in Japan. Alphard and HiAce with dedicated drivers, concierge service in Chinese and Cantonese.")
    },

    /* ---------- 品牌 ---------- */
    brand: {
      name: t("景和トラベル", "景和トラベル", "景和トラベル"),
      sub: "JINGHE TRAVEL",              // 英文品牌名（正式英文名請老板確認）
      vertical: t("日本貸切・禮賓", "日本貸切・礼遇", "日本貸切・礼遇")   // 竖排裝飾小字（轉化區、手機選單）
    },

    /* ---------- 導覽列 ---------- */
    nav: [
      { id: "fleet", label: t("車隊", "車両", "Fleet") },
      { id: "routes", label: t("精選路線", "厳選ルート", "Routes") },
      { id: "process", label: t("禮賓與安全", "手配・安全", "Concierge & Safety") },
      { id: "stories", label: t("畫廊與評價", "ギャラリー", "Stories") },
      { id: "faq", label: t("常見問題", "よくある質問", "FAQ") },
      { id: "builder", label: t("詢價單", "見積依頼", "Inquiry Builder") }
    ],

    /* ---------- 介面小字 ---------- */
    ui: {
      skip: t("跳到主要內容", "本文へスキップ", "Skip to content"),
      navCta: t("LINE 詢價", "LINE で相談", "Ask on LINE"),
      menu: t("選單", "メニュー", "Menu"),
      close: t("關閉", "閉じる", "Close"),
      language: t("語言", "言語", "Language"),
      seats: t("座位", "座席", "Seats"),
      luggage: t("行李", "荷物", "Luggage"),
      scenes: t("適用", "用途", "Best for"),
      price: t("參考價", "参考価格", "Indicative price"),
      duration: t("參考時長", "所要時間(目安)", "Typical duration"),
      highlights: t("亮點", "見どころ", "Highlights"),
      bookVehicle: t("預約此車型", "この車両を予約", "Book this vehicle"),
      quickInquiry: t("一鍵複製詢價話術", "問い合わせ文をコピー", "Copy inquiry text"),
      askRoute: t("詢問此路線", "このルートを相談", "Ask about this route"),
      floatLabel: t("諮詢", "相談", "Inquiry"),
      barLine: t("LINE 詢價", "LINE で相談", "Ask on LINE"),
      barMessenger: t("Messenger", "Messenger", "Messenger"),
      phTag: t("示意圖／可換實拍", "イメージ／実写差替可", "Editorial Visual"),          // 實拍示意圖角落的半透明微角標（換成真照片後可隱藏，見 填資料説明.md）
      phTagHero: t("示意圖／可換實拍", "イメージ／実写差替可", "Editorial Visual"),
      thumbs: t("切換圖片", "画像を切り替え", "Switch image"),
      modalTitle: t("預約・詢價", "ご予約・お問い合わせ", "Book · Inquire"),
      modalIntro: t("掃描 QR 或點擊連結，將下方詢價話術貼給我們即可。", "QR コードまたはリンクから、下の問い合わせ文を送信してください。", "Scan the QR code or open the link, then paste the message below."),
      modalSubject: t("詢價項目", "お問い合わせ内容", "Inquiry about"),
      generalSubject: t("包車（車型／路線未定）", "貸切(車両・ルート未定)", "Private charter (vehicle / route TBD)"),
      templateLabel: t("詢價話術（可修改）", "問い合わせ文(編集可)", "Message (editable)"),
      copy: t("複製話術", "文面をコピー", "Copy message"),
      copied: t("已複製，請貼到對話框", "コピーしました。トークに貼り付けてください", "Copied — paste it into the chat"),
      copyFail: t("請長按全選後手動複製", "選択して手動でコピーしてください", "Please select and copy manually"),
      openLine: t("前往 LINE", "LINE を開く", "Open LINE"),
      openMessenger: t("前往 Messenger", "Messenger を開く", "Open Messenger"),
      qrNote: t("QR 碼位置（待替換）", "QR コード枠(差し替え待ち)", "QR slot (to be replaced)"),
      linkLabel: t("連結", "リンク", "Link"),
      linkPending: t("此聯絡連結即將開通，敬請期待。", "この連絡リンクは準備中です。", "This contact link is coming soon."),
      scroll: t("向下滑動", "スクロール", "Scroll"),
      sampleBadge: t("示例數字", "例示の数値", "Sample figure"),
      statusReserved: t("籌備中・歡迎諮詢", "準備中・ご相談受付", "In preparation · Enquire"),
      coachWord: t("貸切巴士", "貸切バス", "Charter Coach"),
      coachNote: t("車輛與許可籌備中，團體需求可先行登記諮詢。", "車両・許可を準備中です。団体のご相談は先行受付中。", "Vehicles and licensing in preparation — group enquiries welcome in advance."),
      views: t("視角", "ビュー", "View"),
      footLegal: t("法定資訊", "法定情報", "Legal information"),
      footContact: t("聯絡方式", "連絡先", "Contact"),
      footNav: t("網站導覽", "サイトナビ", "Site"),
      rights: t("版權所有", "All rights reserved", "All rights reserved"),
      footNote: t("標示【待填】或「示例」的電話、地址、許可編號、價格、評價與社群連結，將於確認後更新。", "【要記入】または「例」と表示の電話・住所・許可番号・料金・口コミ・SNS リンクは、確認後に更新します。", "Phone, address, license number, prices, reviews and social links marked [TBD] or Sample will be updated once confirmed.")
    },

    /* ---------- 1. 首屏 Hero ---------- */
    hero: {
      image: IMG + "hero.jpg",            // 首屏氛圍圖 1280×720 (16:9)，電腦與手機共用；左側深色留給文字，車在右側
      imageMobile: IMG + "hero.jpg",    // 手機版也用同一張 hero.jpg（畫面會自動取右側的酒店與黑車）
      video: "",                          // 想用影片：填 "assets/video/hero.mp4"（建議 1920×1080、10–20 秒、無聲、小於 8MB），留空則用圖片
      ph: "16:9",
      eyebrow: t("台港旅客專屬定製", "台湾・香港のお客様のための専属手配", "Tailored for travelers from Taiwan & Hong Kong"),
      title: t("日本合法綠牌\n私人包車", "日本の合法\nグリーンナンバー貸切", "Licensed green-plate\nprivate charter in Japan"),
      subtitle: t("粵語・中文專屬禮賓司機，為台灣與香港旅客量身定制每一程，從機場接送到全日包車。", "広東語・中国語対応の専属コンシェルジュドライバーが、台湾・香港のお客様のための旅程をオーダーメイドでご用意します。", "Cantonese- and Chinese-speaking concierge drivers, tailoring every journey for guests from Taiwan and Hong Kong."),
      ctaPrimary: t("LINE 立即詢價", "LINE で今すぐ相談", "Ask on LINE now"),
      ctaSecondary: t("瀏覽車型", "車両を見る", "View the fleet"),
      notes: [
        { icon: "shield", k: t("合法綠牌營業車", "合法の営業車（緑ナンバー）", "Licensed green-plate cars"), v: t("許可編號 {TBD}", "許可番号 {TBD}", "License no. {TBD}") },
        { icon: "chat", k: t("粵語・中文對應", "広東語・中国語対応", "Cantonese & Chinese"), v: t("司機語言可事先提出", "ドライバーの言語をご指定可", "Request your driver's language") },
        { icon: "bell", k: t("一對一客服", "専任スタッフが一対一で", "One-to-one concierge"), v: t("LINE／Messenger 專人對應", "LINE／Messenger で個別対応", "Via LINE / Messenger") }
      ]
    },

    /* ---------- 2. 信任背書條（stat 是示例數字，會自動標「示例數字」） ---------- */
    trust: {
      eyebrow: t("TRUST", "TRUST", "TRUST"),
      title: t("安心，是奢華的第一步。", "安心こそ、最初の贅沢。", "Peace of mind is the first luxury."),
      manifesto: t("我們相信，真正的禮遇是安靜的：準時抵達、合法營運、用您熟悉的語言溝通，讓旅途只剩風景。", "本当のおもてなしは、静かなものだと考えます。時間通りの到着、合法な運行、慣れた言葉での会話。旅に残るのは景色だけ。", "We believe true hospitality is quiet: arriving on time, operating fully licensed, speaking your language — so the journey is only about the view."),
      sign: t("景和トラベル 禮賓團隊", "景和トラベル コンシェルジュチーム", "The Jinghe Travel concierge team"),
      items: [
        { no: "01", stat: { to: 100, suffix: "%" }, title: t("合法綠牌營業車", "合法の営業車", "Licensed green-plate vehicles"),
          desc: t("使用取得營業許可之綠牌車輛。", "営業許可を受けたグリーンナンバー車両を使用。", "Operated with licensed green-plate vehicles."),
          slot: t("許可編號 {TBD}", "許可番号 {TBD}", "License no. {TBD}") },
        { no: "02", stat: { to: 1, suffix: t(" 位", " 名", "") }, title: t("專任運行管理者", "専任の運行管理者", "Dedicated operations manager"),
          desc: t("由運行管理者負責行前點呼與運行把關。", "運行管理者が点呼・運行を管理。", "An operations manager oversees roll calls and every trip."),
          slot: t("資格者證號 {TBD}", "資格者証番号 {TBD}", "Certificate no. {TBD}") },
        { no: "03", stat: { to: 0, suffix: t(" 筆", " 件", "") }, title: t("透明報價・無隱性消費", "明朗会計・隠れた費用なし", "Transparent quotes, no hidden fees"),
          desc: t("行前書面確認費用項目與包含內容。", "事前に費用項目と含まれる内容を書面で確認。", "Costs and inclusions confirmed in writing beforehand."),
          slot: t("報價範本 {TBD}", "見積書式 {TBD}", "Quote template {TBD}") },
        { no: "04", stat: { to: 3, suffix: t(" 種語言", " 言語", " languages") }, title: t("台港中文專屬客服", "台湾・香港向け中国語対応", "Chinese-speaking concierge for TW & HK"),
          desc: t("LINE ／ Messenger 以中文與粵語即時溝通。", "LINE／Messenger で中国語・広東語対応。", "Chat in Chinese and Cantonese on LINE / Messenger."),
          slot: t("客服時間 {TBD}", "対応時間 {TBD}", "Service hours {TBD}") }
      ]
    },

    /* ---------- 3. 車隊陣容 ---------- */
    fleet: {
      eyebrow: t("THE FLEET", "THE FLEET", "THE FLEET"),
      title: t("車隊陣容", "車両ラインナップ", "The Fleet"),
      intro: t("依人數與行李，挑選最合適的一台。每款車型皆可一鍵詢價，我們會回覆實際可派車輛與報價。", "人数と荷物に合わせて最適な一台を。各車両からワンタップでお問い合わせいただけます。", "Choose the car that fits your party and luggage. Every model has a one-tap inquiry."),
      note: t("座位與行李數為一般參考，實際以派車車輛為準 {CONFIRM}", "座席数・荷物数は目安です。実際の配車車両により異なります {CONFIRM}", "Seats and luggage are indicative and depend on the actual vehicle {CONFIRM}"),
      categories: [
        { id: "all", label: t("全部", "すべて", "All") },
        { id: "sedan", label: t("尊榮小車", "ラグジュアリー", "Luxury") },
        { id: "van", label: t("商務多座", "ビジネスワゴン", "Business van") },
        { id: "bus", label: t("預留巴士", "バス(準備中)", "Coaches (reserved)") }
      ],
      vehicles: [
        /* capacity＝詢價單「參考容量提示」用的數字（pax＝人數、lug＝大件行李）；改上面 seats/luggage 文字時請一起改這裡 */
        { id: "alphard", cat: "sedan", reserved: false, name: "Toyota Alphard", capacity: { pax: 6, lug: 4 },
          tagline: t("尊榮商務小車・長輩與家庭首選", "上質なラグジュアリーミニバン", "Luxury minivan for families and elders"),
          /* 主圖＋2 個裁切視角（同一張實拍示意圖 fleet-alphard.jpg；pos＝取景中心，zoom＝放大倍率）。換成多張真照片時，把 src 改成各自的檔名即可 */
          images: [{ src: IMG + "fleet-alphard.jpg", pos: "50% 62%", zoom: 1 }, { src: IMG + "fleet-alphard.jpg", pos: "22% 60%", zoom: 2 }, { src: IMG + "fleet-alphard.jpg", pos: "80% 18%", zoom: 1.8 }],
          imageLabels: [t("外觀全景", "外観", "Exterior"), t("車頭特寫", "フロント", "Front detail"), t("酒店門廊", "ホテルのエントランス", "Hotel porte-cochère")],
          seats: t("約 6 位乘客（參考）", "乗客 約6名(目安)", "About 6 guests (indicative)"),
          luggage: t("約 3–4 件 26 吋行李（參考）", "スーツケース 約3〜4個(目安)", "About 3–4 large suitcases (indicative)"),
          scenes: t("2–6 位・家庭、情侶、長輩同行；富士山、箱根一日遊", "2〜6名・ご家族、カップル、ご年配の方と。富士山・箱根日帰り", "2–6 guests · families, couples, seniors; Fuji and Hakone day trips"),
          price: t("參考價 {TBD}", "参考価格 {TBD}", "Indicative price {TBD}") },
        { id: "hiace", cat: "van", reserved: false, name: "Toyota HiAce", capacity: { pax: 9, lug: 8 },
          tagline: t("商務多座・多人同行與大件行李", "ビジネスワゴン・大人数と大きな荷物に", "Business van for larger groups and luggage"),
          images: [{ src: IMG + "fleet-hiace.jpg", pos: "40% 60%", zoom: 1 }, { src: IMG + "fleet-hiace.jpg", pos: "24% 60%", zoom: 1.9 }, { src: IMG + "fleet-hiace.jpg", pos: "84% 36%", zoom: 1.8 }],
          imageLabels: [t("外觀全景", "外観", "Exterior"), t("車頭特寫", "フロント", "Front detail"), t("酒店入口", "ホテルの入口", "Hotel entrance")],
          seats: t("約 9 位乘客（參考）", "乗客 約9名(目安)", "About 9 guests (indicative)"),
          luggage: t("約 6–8 件行李（參考）", "スーツケース 約6〜8個(目安)", "About 6–8 suitcases (indicative)"),
          scenes: t("6–9 位・親友團、多代同行；機場接送與多日行程", "6〜9名・友人グループ、三世代旅行。空港送迎・複数日", "6–9 guests · friends, multi-generation trips; airport and multi-day"),
          price: t("參考價 {TBD}", "参考価格 {TBD}", "Indicative price {TBD}") },
        { id: "bus-mid", cat: "bus", reserved: true, name: t("中型巴士（貸切バス）", "中型バス(貸切バス)", "Midsize coach (charter bus)"),
          tagline: t("預留位・籌備中，日後依許可情況開放", "予約枠・準備中(許可取得状況により開始)", "Reserved slot · coming soon, subject to licensing"),
          images: [],                      // 籌備中：不放圖，以純 CSS 版面呈現（有真車照片後可填 [{ src: IMG + "bus-mid.jpg", pos: "50% 55%", zoom: 1 }]）
          imageLabels: [],
          seats: t("座位數 {TBD}", "座席数 {TBD}", "Seats {TBD}"),
          luggage: t("行李容量 {TBD}", "荷物容量 {TBD}", "Luggage capacity {TBD}"),
          scenes: t("團體旅遊、公司旅行、活動接駁", "団体旅行・社員旅行・イベント送迎", "Group tours, corporate trips, event shuttles"),
          price: t("參考價 {TBD}", "参考価格 {TBD}", "Indicative price {TBD}") },
        { id: "bus-large", cat: "bus", reserved: true, name: t("大型巴士（貸切バス）", "大型バス(貸切バス)", "Large coach (charter bus)"),
          tagline: t("預留位・籌備中，日後依許可情況開放", "予約枠・準備中(許可取得状況により開始)", "Reserved slot · coming soon, subject to licensing"),
          images: [],
          imageLabels: [],
          seats: t("座位數 {TBD}", "座席数 {TBD}", "Seats {TBD}"),
          luggage: t("行李容量 {TBD}", "荷物容量 {TBD}", "Luggage capacity {TBD}"),
          scenes: t("大型團體、學校與企業活動", "大型団体・学校・企業イベント", "Large groups, schools and corporate events"),
          price: t("參考價 {TBD}", "参考価格 {TBD}", "Indicative price {TBD}") }
      ]
    },

    /* ---------- 4. 精選路線與附加代訂 ---------- */
    routes: {
      eyebrow: t("SIGNATURE ROUTES", "SIGNATURE ROUTES", "SIGNATURE ROUTES"),
      title: t("精選路線", "厳選ルート", "Signature routes"),
      intro: t("以下為參考路線，皆可依您的人數、日期與喜好量身調整。", "以下は参考ルートです。人数・日程・ご希望に合わせて調整します。", "Reference itineraries — each can be tailored to your party, dates and tastes."),
      items: [
        { id: "fuji", image: IMG + "route-fuji.jpg", pos: "45% 45%", title: t("富士山・河口湖", "富士山・河口湖", "Mt. Fuji & Lake Kawaguchi"),
          duration: t("約 10–12 小時（參考）", "約10〜12時間(目安)", "About 10–12 hours (indicative)"),
          desc: t("與富士山最近的一日，由司機依天氣調整景點順序。", "天候に合わせてドライバーが順序を調整する、富士山の一日。", "A day closest to Fuji, with stops adjusted to the weather by your driver."),
          highlights: [t("河口湖與富士山眺望", "河口湖から望む富士山", "Lake Kawaguchi views"), t("忍野八海或周邊名所", "忍野八海など周辺名所", "Oshino Hakkai and nearby sights"), t("在地午餐安排（可代訂）", "ランチ手配(代行可)", "Local lunch (bookable)")],
          price: t("參考價 {TBD}", "参考価格 {TBD}", "Indicative price {TBD}") },
        { id: "hakone", image: IMG + "route-hakone.jpg", pos: "62% 58%", title: t("箱根・溫泉", "箱根・温泉", "Hakone & onsen"),
          duration: t("約 10–12 小時（參考）", "約10〜12時間(目安)", "About 10–12 hours (indicative)"),
          desc: t("山湖、神社與溫泉街，步調從容的療癒行程。", "山と湖、神社、温泉街。ゆったり癒やされる旅程。", "Mountains, lake, shrines and onsen town at an easy pace."),
          highlights: [t("蘆之湖與神社參拜", "芦ノ湖と神社参拝", "Lake Ashi and shrine visit"), t("溫泉街散策或日歸溫泉", "温泉街散策・日帰り温泉", "Onsen town or day-use onsen"), t("私湯旅館對接（可代訂）", "貸切風呂旅館の手配(代行可)", "Private-bath ryokan (bookable)")],
          price: t("參考價 {TBD}", "参考価格 {TBD}", "Indicative price {TBD}") },
        { id: "tokyo", image: IMG + "route-tokyo.jpg", pos: "50% 60%", title: t("東京市區定制", "東京 市内オーダーメイド", "Tokyo, tailor-made"),
          duration: t("約 8–10 小時（參考）", "約8〜10時間(目安)", "About 8–10 hours (indicative)"),
          desc: t("購物、美食、親子行程，依您的清單排出最順的動線。", "ショッピング・グルメ・ご家族旅行まで、動線を最適化。", "Shopping, dining or family days — routed around your own list."),
          highlights: [t("自訂景點與購物清單", "ご希望のスポット・買い物", "Your own list of spots"), t("餐廳預約協助", "レストラン予約サポート", "Restaurant booking help"), t("夜景或晚餐後送回住宿", "夜景・ディナー後の送迎", "Night views and late return")],
          price: t("參考價 {TBD}", "参考価格 {TBD}", "Indicative price {TBD}") },
        { id: "airport", image: IMG + "hero.jpg", pos: "88% 62%", zoom: 1.25, tone: "night", title: t("成田／羽田機場接送", "成田・羽田 空港送迎", "Narita / Haneda transfers"),
          duration: t("約 1–1.5 小時（參考，視路況）", "約1〜1.5時間(目安・道路状況による)", "About 1–1.5 hours (indicative, traffic dependent)"),
          desc: t("航班追蹤、舉牌迎接與行李協助，抵達即安心。", "フライト追跡・出迎え・荷物サポートで到着後もスムーズ。", "Flight tracking, name-board greeting and luggage help on arrival."),
          highlights: [t("航班延誤自動順延", "遅延時の自動調整", "Delay-aware pickup"), t("舉牌迎接", "名前ボードでお出迎え", "Name-board greeting"), t("可銜接當日行程", "そのまま観光へ", "Can continue straight into sightseeing")],
          price: t("參考價 {TBD}", "参考価格 {TBD}", "Indicative price {TBD}") },
        { id: "custom", image: IMG + "route-tokyo.jpg", pos: "20% 30%", zoom: 1.5, tone: "bronze", title: t("客製行程", "オーダーメイドの旅", "Bespoke itinerary"),
          duration: t("依需求安排（參考）", "ご希望に応じて(目安)", "Flexible (indicative)"),
          desc: t("多日跨縣、輕井澤或鎌倉，告訴我們想法，由專員規劃路線與車型。", "複数日・県をまたぐ旅も。ご希望を伺い、ルートと車両をご提案します。", "Multi-day or cross-prefecture trips — share your ideas and we plan the route and car."),
          highlights: [t("多日・跨縣行程", "複数日・広域の旅", "Multi-day, multi-region"), t("包車＋餐廳溫泉代訂", "貸切＋食事・温泉手配", "Charter plus dining & onsen"), t("專員一對一規劃", "専任スタッフがご提案", "One-to-one planning")],
          price: t("參考價 {TBD}", "参考価格 {TBD}", "Indicative price {TBD}") }
      ],
      concierge: {
        eyebrow: t("CONCIERGE", "CONCIERGE", "CONCIERGE"),
        title: t("旅途禮賓・附加代訂", "旅のコンシェルジュ・手配代行", "Concierge add-on bookings"),
        intro: t("行程之外，餐廳、溫泉與門票一併安排。", "旅程に合わせて、食事・温泉・チケットもまとめて手配。", "Dining, onsen and tickets arranged alongside your trip."),
        items: [
          { icon: "dining", title: t("米其林／特色餐廳預約", "ミシュラン・名店の予約", "Michelin & signature dining"), desc: t("協助預約人氣餐廳並安排用餐時間，費用與可預約範圍 {TBD}。", "人気店の予約と時間調整をサポート。料金・対応範囲 {TBD}。", "We help reserve popular restaurants. Fees and scope {TBD}.") },
          { icon: "onsen", title: t("私湯溫泉旅館對接", "貸切風呂・温泉旅館の手配", "Private-bath onsen ryokan"), desc: t("對接合作旅館與私湯時段，合作名單 {TBD}。", "提携旅館・貸切風呂の枠を手配。提携先 {TBD}。", "Ryokan and private-bath slots arranged. Partner list {TBD}.") },
          { icon: "ticket", title: t("熱門景點門票代訂", "人気スポットのチケット手配", "Popular attraction tickets"), desc: t("協助預訂需要事先購票的景點，可代訂清單 {TBD}。", "事前予約が必要な施設のチケットを手配。対象 {TBD}。", "Tickets for attractions that need advance booking. Eligible list {TBD}.") }
        ]
      }
    },

    /* ---------- 5. 預約流程與安全標準 ---------- */
    process: {
      eyebrow: t("HOW IT WORKS", "HOW IT WORKS", "HOW IT WORKS"),
      title: t("四步完成預約", "ご予約は4ステップ", "Four steps to book"),
      steps: [
        { no: "01", title: t("LINE ／ Messenger 詢價", "LINE／Messenger で相談", "Inquire on LINE / Messenger"), desc: t("告知日期、人數、行李與想去的地方。", "日程・人数・荷物・行きたい場所をお知らせください。", "Tell us your dates, party size, luggage and wishes.") },
        { no: "02", title: t("確認行程與透明報價", "行程と明朗な見積りの確認", "Confirm itinerary and clear quote"), desc: t("書面列明包含與不含項目，無隱性消費。", "含まれる項目・含まれない項目を書面で明示。", "Inclusions and exclusions in writing — no hidden fees.") },
        { no: "03", title: t("專屬司機行前確認", "専属ドライバーが事前連絡", "Driver pre-trip confirmation"), desc: t("出發前確認接送地點、時間與聯絡方式。", "出発前に集合場所・時間・連絡方法を確認。", "Pickup place, time and contact confirmed before departure.") },
        { no: "04", title: t("安心出行", "安心して出発", "Travel at ease"), desc: t("準時、乾淨、從容。旅程中如有調整，隨時與司機溝通。", "時間通り、清潔に、ゆったりと。変更はドライバーへ。", "On time, spotless, unhurried. Adjust on the go with your driver.") }
      ],
      safety: {
        eyebrow: t("SAFETY & COMPLIANCE", "SAFETY & COMPLIANCE", "SAFETY & COMPLIANCE"),
        title: t("安全與合規承諾", "安全とコンプライアンス", "Safety & compliance"),
        items: [
          { title: t("行前酒測點呼", "乗務前のアルコールチェック・点呼", "Pre-trip alcohol test & roll call"), desc: t("每位司機出發前完成酒測與點呼並留存紀錄。", "乗務前に全ドライバーが実施し、記録を保存。", "Every driver completes it before departure; records kept."), slot: t("紀錄制度編號 {TBD}", "記録番号 {TBD}", "Record no. {TBD}") },
          { title: t("專任運行管理者把關", "運行管理者による管理", "Operations manager oversight"), desc: t("由運行管理者統籌排班、疲勞與行程管理。", "運行管理者が勤務・疲労・運行を管理。", "Scheduling, fatigue and trip control handled by the manager."), slot: t("資格者證號 {TBD}", "資格者証番号 {TBD}", "Certificate no. {TBD}") },
          { title: t("每日車輛安檢", "日常車両点検", "Daily vehicle inspection"), desc: t("出車前檢查輪胎、燈號、煞車與車內清潔。", "出庫前にタイヤ・灯火・ブレーキ・清掃を確認。", "Tires, lights, brakes and cleanliness checked before each trip."), slot: t("點檢表編號 {TBD}", "点検表番号 {TBD}", "Checklist no. {TBD}") },
          { title: t("營業車全額保險", "営業車の保険", "Commercial vehicle insurance"), desc: t("營業車依規定投保，詳細保額與條件以保單為準。", "営業車として保険に加入。補償内容は保険証券に準じます。", "Insured as required; coverage details per policy."), slot: t("保單編號 {TBD}", "保険証券番号 {TBD}", "Policy no. {TBD}") }
        ]
      }
    },

    /* ---------- 6. 畫廊與客人評價 ---------- */
    stories: {
      eyebrow: t("GALLERY & VOICES", "GALLERY & VOICES", "GALLERY & VOICES"),
      title: t("旅途的樣子", "旅のひとこま", "Moments from the road"),
      intro: t("以下為示意畫面，日後可換成實拍照片（含客人的照片需取得同意）。", "以下はイメージ写真です。実際の写真に差し替え可能です(お客様が写る場合は同意が必要)。", "Editorial visuals for now — to be replaced with real photos (guest photos only with consent)."),
      /* 畫廊：6 張實拍示意大片（同一組 jpg 以不同裁切呈現）；pos＝取景中心，zoom＝放大倍率；換真照片時改 image 檔名即可 */
      gallery: [
        { image: IMG + "fleet-alphard.jpg", pos: "45% 60%", zoom: 1, caption: t("門廊迎賓", "エントランスでお出迎え", "Arrival at the porte-cochère") },
        { image: IMG + "route-fuji.jpg", pos: "48% 40%", zoom: 1, caption: t("河口湖・暮色富士", "河口湖・夕暮れの富士", "Fuji at dusk, Kawaguchi") },
        { image: IMG + "route-hakone.jpg", pos: "68% 60%", zoom: 1.2, caption: t("箱根・霧中旅館", "霧の箱根の宿", "Misty ryokan, Hakone") },
        { image: IMG + "route-tokyo.jpg", pos: "50% 70%", zoom: 1.25, caption: t("丸之內・藍調時刻", "丸の内のブルーアワー", "Marunouchi, blue hour") },
        { image: IMG + "hero.jpg", pos: "84% 62%", zoom: 1.15, caption: t("夜色中的專屬座駕", "夜の専用車", "Your car, after dark") },
        { image: IMG + "fleet-hiace.jpg", pos: "40% 58%", zoom: 1, caption: t("多人同行・從容出發", "大人数でもゆったり", "Room for the whole party") }
      ],
      reviewsTitle: t("來自台灣與香港的聲音", "台湾・香港のお客様の声", "Voices from Taiwan & Hong Kong"),
      reviewsBadge: "{SAMPLE_REVIEW}",
      reviews: [
        { who: t("示例客人 A・台北", "例：お客様A・台北", "Sample guest A · Taipei"), trip: t("富士山一日遊（示例）", "富士山日帰り(例)", "Fuji day trip (sample)"), text: t("「司機很細心，行程不趕，長輩全程都很舒服。」（示例文字，請替換）", "「ドライバーが細やかで、ご年配の家族もずっと快適でした。」(例文・差し替え)", "\"The driver was attentive and the pace relaxed — my parents were comfortable all day.\" (sample text, replace)") },
        { who: t("示例客人 B・香港", "例：お客様B・香港", "Sample guest B · Hong Kong"), trip: t("箱根溫泉（示例）", "箱根温泉(例)", "Hakone onsen (sample)"), text: t("「可以用廣東話溝通，安排餐廳與溫泉都省心。」（示例文字，請替換）", "「広東語で話せて、食事も温泉も任せられて安心でした。」(例文・差し替え)", "\"We could speak Cantonese, and dining and onsen were all taken care of.\" (sample text, replace)") },
        { who: t("示例客人 C・高雄", "例：お客様C・高雄", "Sample guest C · Kaohsiung"), trip: t("東京市區（示例）", "東京市内(例)", "Tokyo city (sample)"), text: t("「接機準時，車內乾淨，報價清楚沒有額外費用。」（示例文字，請替換）", "「空港出迎えは時間通り、車内も清潔、見積りも明確でした。」(例文・差し替え)", "\"Punctual airport pickup, a spotless car and a clear quote.\" (sample text, replace)") }
      ]
    },

    /* ---------- 7. FAQ（全部為示例，待老板確認） ---------- */
    faq: {
      eyebrow: t("FAQ", "FAQ", "FAQ"),
      title: t("常見問題", "よくある質問", "Frequently asked"),
      intro: t("以下回答皆為示例，請依公司實際政策修改。", "以下の回答は例です。実際の方針に合わせて修正してください。", "All answers below are samples — edit them to match your policy."),
      items: [
        { q: t("報價包含哪些費用？", "料金には何が含まれますか？", "What does the quote include?"), a: t("{CONFIRM} 一般包含車輛、司機與燃油；高速公路費、停車費與司機用餐是否另計，請依實際政策填寫。", "{CONFIRM} 一般に車両・ドライバー・燃料を含みます。高速料金・駐車料金・ドライバーの食事は方針に合わせて記入してください。", "{CONFIRM} Typically vehicle, driver and fuel; tolls, parking and driver meals depend on your policy.") },
        { q: t("夜班與超時費怎麼計算？", "夜間・超過料金はどう計算しますか？", "How are night and overtime fees calculated?"), a: t("{CONFIRM} 超過約定時數或深夜時段可能加收費用，費率與起算時間請填寫。", "{CONFIRM} 契約時間超過・深夜は追加料金が発生する場合があります。料金と起算時刻を記入してください。", "{CONFIRM} Time beyond the agreed hours or late-night service may incur extra fees; add your rates and start times.") },
        { q: t("可以安排兒童安全座椅嗎？", "チャイルドシートは手配できますか？", "Can you provide child safety seats?"), a: t("{CONFIRM} 日本規定幼童須使用兒童座椅，預約時請告知孩子年齡與人數，座椅供應與費用請填寫。", "{CONFIRM} 日本では幼児のチャイルドシート使用が義務です。ご予約時に年齢と人数をお知らせください。提供と料金を記入してください。", "{CONFIRM} Child seats are required for young children in Japan; tell us ages when booking. Supply and fee to be filled in.") },
        { q: t("取消與改期政策是什麼？", "キャンセル・日程変更の規定は？", "What is the cancellation and rescheduling policy?"), a: t("{CONFIRM} 取消與改期的期限與手續費請依公司規定填寫，並在報價時一併書面說明。", "{CONFIRM} キャンセル・変更の期限と手数料を記入し、見積り時に書面でご案内してください。", "{CONFIRM} Add your deadlines and fees, and state them in writing with each quote.") },
        { q: t("如何預約粵語或中文司機？", "広東語・中国語ドライバーの予約方法は？", "How do I book a Cantonese or Chinese-speaking driver?"), a: t("{CONFIRM} 詢價時告知需要的語言，我們會依排班回覆可安排的司機，供應情況請填寫。", "{CONFIRM} お問い合わせ時にご希望の言語をお知らせください。シフトに応じて手配します。", "{CONFIRM} Tell us the language you need when inquiring; we arrange a driver based on availability.") },
        { q: t("可以加購餐廳、溫泉或門票嗎？", "レストラン・温泉・チケットも手配できますか？", "Can I add restaurants, onsen or tickets?"), a: t("{CONFIRM} 可以，詳見「旅途禮賓」專區；代訂手續費與範圍請填寫。", "{CONFIRM} 可能です。「旅のコンシェルジュ」をご覧ください。手数料と範囲を記入してください。", "{CONFIRM} Yes — see the Concierge section; add your fees and scope.") }
      ]
    },

    /* ---------- 7.5 行程快速詢價單生成器（純前端：只組合文字，不報價、不送出任何資料） ----------
       · 想改按鈕/選項文字：改下面的 t("繁中","日文","英文")。選項的 id（如 "alphard"）不要改。
       · 預覽文案由 preview 區塊的句子組合而成；不要在裡面寫價格。 */
    builder: {
      eyebrow: t("QUICK INQUIRY", "QUICK INQUIRY", "QUICK INQUIRY"),
      title: t("行程快速詢價單", "旅程かんたん見積依頼", "Quick inquiry builder"),
      intro: t("勾選條件，信箋即時寫好詢價文案（可切換繁中／日文／英文）；一鍵複製後貼到 LINE / Messenger 即可。本工具只組合文字，不會送出任何資料。", "条件を選ぶと、レターに問い合わせ文がリアルタイムで作成されます（繁体字・日本語・英語に切替可）。コピーして LINE / Messenger に貼り付けるだけ。入力内容は送信されません。", "Pick your trip details and a ready-to-send message is written on the letter instantly (Chinese, Japanese or English). Copy it into LINE / Messenger — nothing is submitted or stored."),
      ui: {
        date: t("出發日期", "出発日", "Departure date"),
        dateHint: t("可留空＝待定", "未定なら空欄のままで", "Leave empty if undecided"),
        days: t("行程天數", "日数", "Trip length"),
        pax: t("乘車人數", "乗車人数", "Passengers"),
        paxHint: t("10 人以上請洽", "10名様以上はご相談ください", "10 or more: please ask us"),
        lug: t("28 吋大件行李", "28インチ大型荷物", "28-inch large suitcases"),
        lugHint: t("小件隨身包不用計入", "機内持ち込みサイズの小さな荷物は不要", "No need to count small carry-ons"),
        car: t("偏好車型", "ご希望の車種", "Preferred vehicle"),
        routes: t("想去的地方（可多選）", "行きたい場所（複数可）", "Where to go (multiple)"),
        extras: t("附加需求（可多選）", "追加の手配（複数可）", "Extras (multiple)"),
        minus: t("減少", "減らす", "Decrease"),
        plus: t("增加", "増やす", "Increase"),
        previewEyebrow: t("LIVE PREVIEW", "LIVE PREVIEW", "LIVE PREVIEW"),
        previewTitle: t("詢價文案預覽", "問い合わせ文プレビュー", "Message preview"),
        copy: t("一鍵複製詢價文案", "問い合わせ文をコピー", "Copy inquiry text"),
        copied: t("已複製 ✓", "コピーしました ✓", "Copied ✓"),
        copiedStatus: t("已複製，請貼到 LINE / Messenger 對話框。", "コピーしました。LINE / Messenger のトークに貼り付けてください。", "Copied — paste it into your LINE / Messenger chat."),
        copyFail: t("無法自動複製，請長按預覽文字手動複製。", "自動コピーできませんでした。プレビューを長押しして手動でコピーしてください。", "Could not copy automatically — please select the text and copy manually."),
        reset: t("重置條件", "条件をリセット", "Reset"),
        open: t("打開 LINE / Messenger 聯繫", "LINE / Messenger で連絡する", "Open LINE / Messenger"),
        disclaimer: t("正式報價與車況將由專人於 LINE / Messenger 核實回覆，本工具不產生自動即時報價。", "正式なお見積りと車両の空き状況は、担当者が LINE / Messenger で確認のうえご返信します。本ツールは自動で即時見積りを出すものではありません。", "Official quotes and vehicle availability are confirmed by our staff and replied to on LINE / Messenger. This tool does not generate automatic instant quotes."),
        modalLabel: t("目前的詢價文案（可複製）", "現在の問い合わせ文（コピー可）", "Your current inquiry text (copyable)"),
        modalCtx: t("行程快速詢價單", "旅程かんたん見積依頼", "Quick inquiry builder"),
        fill: t("帶入詢價單", "見積依頼に反映", "Add to builder"),
        filled: t("已帶入詢價單：", "見積依頼に反映しました：", "Added to the builder: "),
        /* v5 新增：摘要語言切換、其他需求、複製印章、參考容量提示 */
        outLang: t("摘要語言", "文面の言語", "Summary in"),
        outLangHint: t("可產生繁中／日文／英文三種版本，方便直接傳給日方司機或旅伴", "繁体字・日本語・英語の3通りで作成できます", "Generate the message in Traditional Chinese, Japanese or English"),
        note: t("其他需求（選填）", "その他のご要望（任意）", "Other requests (optional)"),
        notePh: t("例如：航班號、上車地點、想去的餐廳……", "例：便名・乗車場所・行きたいお店など", "e.g. flight number, pickup point, restaurants you'd like"),
        noteHint: t("最多 160 字，會一併寫進詢價文案", "160文字まで。問い合わせ文に反映されます", "Up to 160 characters — added to your message"),
        seal: t("已複製", "コピー済", "COPIED"),
        /* 參考容量提示：{car}{pax}{lug} 會自動換成車型與上面 capacity 的數字；只是參考，不是保證 */
        capHint: t("參考：{car} 約可載 {pax} 位、{lug} 件大行李；超出時建議改選更大車型或「請專員推薦」（以實際派車為準）。", "参考：{car} は約{pax}名・大型荷物{lug}個まで。超える場合は大きめの車種か「おまかせ」をご検討ください（実際の配車により異なります）。", "For reference, the {car} takes about {pax} guests and {lug} large suitcases. For more, pick a larger vehicle or let us recommend one (subject to the actual vehicle).")
      },
      days: [
        { id: "d1", label: t("1日", "1日", "1 day"), text: t("1 日", "1日間", "1 day") },
        { id: "d2", label: t("2日", "2日", "2 days"), text: t("2 日", "2日間", "2 days") },
        { id: "d3", label: t("3日", "3日", "3 days"), text: t("3 日", "3日間", "3 days") },
        { id: "d45", label: t("4–5日", "4〜5日", "4–5 days"), text: t("4–5 日", "4〜5日間", "4–5 days") },
        { id: "d6", label: t("6日以上", "6日以上", "6+ days"), text: t("6 日以上", "6日以上", "6+ days") }
      ],
      cars: [
        { id: "alphard", label: t("Alphard", "Alphard", "Alphard"), text: t("Toyota Alphard", "トヨタ アルファード（Alphard）", "Toyota Alphard") },
        { id: "hiace", label: t("HiAce", "HiAce", "HiAce"), text: t("Toyota HiAce", "トヨタ ハイエース（HiAce）", "Toyota HiAce") },
        { id: "bus", label: t("中型・大型巴士（籌備諮詢）", "中型・大型バス（準備中・ご相談）", "Midsize / large coach (in preparation)"), text: t("中型／大型巴士（籌備中，先行諮詢）", "中型・大型バス（準備中のため、まずはご相談）", "Midsize / large coach (in preparation — inquiry only)") },
        { id: "advisor", label: t("請專員推薦", "おまかせ（提案希望）", "Let you recommend"), text: t("請專員依人數與行李推薦", "人数・荷物に合わせておすすめをお願いします", "Please recommend one for our party and luggage") }
      ],
      routes: [
        { id: "fuji", label: t("富士山・河口湖", "富士山・河口湖", "Mt. Fuji & Lake Kawaguchi"), text: t("富士山・河口湖", "富士山・河口湖", "Mt. Fuji & Lake Kawaguchi") },
        { id: "hakone", label: t("箱根溫泉", "箱根温泉", "Hakone onsen"), text: t("箱根溫泉", "箱根温泉", "Hakone onsen") },
        { id: "tokyo", label: t("東京市區", "東京市内", "Tokyo city"), text: t("東京市區", "東京市内", "Tokyo city") },
        { id: "airport", label: t("成田・羽田機場接送", "成田・羽田 空港送迎", "Narita / Haneda transfer"), text: t("成田・羽田機場接送", "成田・羽田 空港送迎", "Narita / Haneda airport transfer") },
        { id: "custom", label: t("其他客製行程", "その他オーダーメイド", "Other custom trip"), text: t("其他客製行程", "その他オーダーメイドの行程", "Other custom itinerary") }
      ],
      extras: [
        { id: "meet", label: t("機場舉牌接機", "空港でのお出迎え", "Airport name-board pickup"), text: t("機場舉牌接機", "空港での名前ボードお出迎え", "Airport name-board pickup") },
        { id: "child", label: t("兒童安全座椅", "チャイルドシート", "Child safety seat"), text: t("兒童安全座椅", "チャイルドシート", "Child safety seat") },
        { id: "dining", label: t("餐廳預約代訂", "レストラン予約代行", "Restaurant booking"), text: t("餐廳預約代訂", "レストラン予約代行", "Restaurant booking") },
        { id: "onsen", label: t("溫泉旅館對接", "温泉旅館の手配", "Onsen ryokan arrangement"), text: t("溫泉旅館對接", "温泉旅館の手配", "Onsen ryokan arrangement") },
        { id: "ticket", label: t("景點門票代訂", "観光チケット手配", "Attraction tickets"), text: t("景點門票代訂", "観光チケットの手配", "Attraction tickets") },
        { id: "cantonese", label: t("粵語司機優先", "広東語ドライバー希望", "Cantonese-speaking driver"), text: t("粵語司機優先", "広東語ドライバー希望", "Cantonese-speaking driver preferred") }
      ],
      /* 預覽文案（逐行組合；{n} {y} {m} {d} 會自動替換）。這裡不要放價格。 */
      preview: {
        greet: t("您好，想向貴司詢問日本包車服務，我的條件如下：", "お世話になります。日本での貸切（チャーター）について、下記の条件でお見積りをお願いしたくご連絡しました。", "Hello, I would like to ask about a private charter in Japan. My details are below:"),
        closing: t("請協助安排報價，謝謝！", "お見積りのご手配をお願いいたします。どうぞよろしくお願いいたします。", "Could you please arrange a quote? Thank you!"),
        sep: t("：", "：", ": "),
        listSep: t("、", "、", ", "),
        bullet: t("・", "・", "- "),
        lDate: t("出發日期", "出発日", "Departure date"),
        lDays: t("行程天數", "日数", "Trip length"),
        lPax: t("乘車人數", "人数", "Passengers"),
        lLug: t("28 吋大件行李", "28インチ大型荷物", "28-inch large suitcases"),
        lCar: t("偏好車型", "希望車種", "Preferred vehicle"),
        lRoutes: t("想去的地方", "行きたい場所", "Destinations"),
        lExtras: t("附加需求", "追加手配", "Extras"),
        lNote: t("其他需求", "その他のご要望", "Other requests"),     // v5：「其他需求」有填才會出現這一行
        tbd: t("待定", "未定", "To be decided"),
        routeNone: t("待定（想請專員建議）", "未定（ご提案をお願いします）", "To be decided (your suggestions welcome)"),
        extraNone: t("暫無", "特になし", "None"),
        paxFmt: t("{n} 位", "{n}名", "{n}"),
        pax9: t("9 位以上（10 人以上請洽）", "9名以上（10名様以上はご相談ください）", "9 or more (10+: please advise)"),
        lugFmt: t("{n} 件", "{n}個", "{n}"),
        dateFmt: t("{y}年{m}月{d}日", "{y}年{m}月{d}日", "{mon} {d}, {y}"),
        monthsEn: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
      }
    },

    /* ---------- 8. 底部轉化區、聯絡方式、法定資訊 ---------- */
    cta: {
      eyebrow: t("BEGIN YOUR JOURNEY", "BEGIN YOUR JOURNEY", "BEGIN YOUR JOURNEY"),
      title: t("告訴我們您想去的地方，\n其餘交給我們。", "行きたい場所を教えてください。\n残りはお任せください。", "Tell us where you wish to go.\nLeave the rest to us."),
      desc: t("加入 LINE 或 Messenger，用中文或粵語直接詢價。", "LINE または Messenger から、中国語・広東語でお気軽にご相談を。", "Message us on LINE or Messenger in Chinese or Cantonese.")
    },

    /* 聯絡管道：url 留空 = 按鈕會提示「連結尚未設定」。填上真實連結即自動生效。 */
    contact: {
      line: { label: "LINE", url: "", handle: "{TBD}", qr: IMG + "qr-line.svg" },
      messenger: { label: "Messenger", url: "", handle: "{TBD}", qr: IMG + "qr-messenger.svg" },
      whatsapp: { label: "WhatsApp", url: "", handle: "{TBD}" },
      email: { label: "Email", url: "", handle: "{TBD}" },
      hours: t("營業時間 {TBD}", "営業時間 {TBD}", "Hours {TBD}"),
      legal: [
        { k: t("公司名稱（日本法人名）", "会社名(法人名)", "Company name (legal)"), v: "{TBD}" },
        { k: t("所在地", "所在地", "Address"), v: "{TBD}" },
        { k: t("一般乗用旅客自動車運送事業 許可編號", "一般乗用旅客自動車運送事業 許可番号", "General passenger vehicle transport license no."), v: "{TBD}" },
        { k: t("運行管理者", "運行管理者", "Operations manager"), v: "{TBD}" },
        { k: t("電話", "電話", "Phone"), v: "{TBD}" }
      ]
    },

    /* ---------- 詢價話術範本（{ctx} 會自動換成車型或路線名稱） ---------- */
    inquiry: {
      template: t(
        "您好，我想詢價包車。\n・詢價項目：{ctx}\n・日期：\n・人數（大人／小孩）：\n・行李件數：\n・上車與下車地點：\n・其他需求（粵語司機、兒童座椅等）：",
        "お世話になります。貸切の見積りをお願いします。\n・内容：{ctx}\n・日付：\n・人数(大人／子ども)：\n・荷物の数：\n・乗車・降車場所：\n・その他(広東語ドライバー、チャイルドシートなど)：",
        "Hello, I would like a private charter quote.\n- Inquiry: {ctx}\n- Date:\n- Guests (adults / children):\n- Luggage:\n- Pickup and drop-off:\n- Other needs (Cantonese driver, child seat, etc.):")
    }
  };
})();

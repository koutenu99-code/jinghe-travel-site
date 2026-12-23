/* ==========================================================================
   景和トラベル 推廣官網 ― 內容資料檔  data/site-content.js
   --------------------------------------------------------------------------
   【給老板的說明】
   · 網站上「所有文字、車型、路線、FAQ、聯絡方式、圖片路徑」都集中在這一個檔案。
   · 只要把 {TBD}（待填）的地方改成真實資料，網頁就會自動更新，不需要動別的檔案。
   · 每段文字都有四個語言：t("繁體中文", "日本語", "English", "简体中文")，順序固定，不要調換。
     （v1 四語版：第 4 個是簡體中文，要用大陸自然用詞，例如「在线询价」「联系我们」「机场接送」「信息」「视频」，不要只換字形。）
   · 特殊標記（會自動顯示成金色小標籤，換語言時自動換字）：
        {TBD}      → 繁中【待填】 / 日文【要記入】 / 英文 [TBD] / 簡中【待填】
        {SAMPLE}   → 示例 / 例 / Sample
        {CONFIRM}  → 【待確認示例】 / 【要確認・例】 / [To confirm · Sample]
        {SAMPLE_REVIEW} → 【示例評價・待替換真實截圖或反饋】 等
     填了真實資料後，請把該處的 {TBD} 直接刪掉換成真實內容。
   · 圖片：放進 assets/images/ 同名覆蓋即可；如果換成 .jpg，請把下面路徑的副檔名一併改掉。
   · 2026-12-23 起 6 張大圖已換成 Unsplash / Pexels 免費商用圖庫實拍（來源、作者、授權見
     內部清單「推广官网商用免版权图源与四语清单」）；圖上「圖庫實拍・示意」小角標
     表示「不是本公司自己的車與客人」，全部換成自家實拍後，照 填资料说明.md 在 style.css 最後加 .ph-tag{display:none} 即可隱藏。
   · 換上真照片後，不要再執行 tools/gen_images.py（它預設會跳過真照片，但加 --force 會覆蓋）。
   ========================================================================== */
(function () {
  "use strict";
  // t(繁體中文, 日本語, English, 简体中文) —— 一句話的四種語言（內部語言碼：zh＝繁體、ja、en、cn＝簡體）
  function t(zh, ja, en, cn) { return { zh: zh, ja: ja, en: en, cn: cn }; }
  var IMG = "assets/images/";

  window.SITE_CONTENT = {

    /* ---------- 語言設定（預設繁體中文） ----------
       · code＝內部語言碼（舊資料與舊網址 ?lang=zh 都當繁體）；param＝網址參數（?lang=zh-TW / zh-CN / ja / en）
       · 語言名稱刻意用各自的文字顯示（國際慣例：讓看不懂目前語言的人也找得到自己的語言） */
    languages: [
      { code: "zh", short: "繁", htmlLang: "zh-Hant", name: "繁體中文", param: "zh-TW" },
      { code: "cn", short: "简", htmlLang: "zh-CN", name: "简体中文", param: "zh-CN" },
      { code: "ja", short: "日", htmlLang: "ja", name: "日本語", param: "ja" },
      { code: "en", short: "EN", htmlLang: "en", name: "English", param: "en" }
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
      TBD: t("【待填】", "【要記入】", "[TBD]", "【待填】"),
      SAMPLE: t("示例", "例", "Sample", "示例"),
      CONFIRM: t("【待確認示例】", "【要確認・例】", "[To confirm · Sample]", "【待确认示例】"),
      SAMPLE_REVIEW: t("【示例評價・待替換真實截圖或反饋】", "【例：お客様の声・実際のスクリーンショットに差し替え】", "[Sample review · replace with real feedback]", "【示例评价・待替换为真实截图或反馈】")
    },

    /* ---------- 網站標題與搜尋描述 ---------- */
    meta: {
      title: t("景和トラベル｜日本合法綠牌私人包車", "景和トラベル｜日本 グリーンナンバー貸切・専属ドライバー", "Jinghe Travel | Licensed Private Car Charter in Japan", "景和トラベル｜日本正规营运车辆私人包车"),
      description: t("日本合法綠牌營業車包車，Alphard / HiAce 專屬司機，為台灣與香港旅客提供中文・粵語禮賓行程。", "日本の合法な営業車（グリーンナンバー）によるハイヤー型チャーター。アルファード／ハイエース、台湾・香港のお客様に中国語・広東語で対応。", "Licensed green-plate private car charter in Japan. Alphard and HiAce with dedicated drivers, concierge service in Chinese and Cantonese.", "日本合法营运车辆（绿牌营业车）包车，Alphard / HiAce 专属司机，为台湾与香港旅客提供中文・粤语礼宾行程。")
    },

    /* ---------- 品牌 ---------- */
    brand: {
      name: t("景和トラベル", "景和トラベル", "景和トラベル", "景和トラベル"),
      sub: "JINGHE TRAVEL",              // 英文品牌名（正式英文名請老板確認）
      vertical: t("日本貸切・禮賓", "日本貸切・礼遇", "日本貸切・礼遇", "日本包车・礼宾")   // 竖排裝飾小字（轉化區、手機選單）
    },

    /* ---------- 導覽列 ---------- */
    nav: [
      { id: "fleet", label: t("車隊", "車両", "Fleet", "车队") },
      { id: "routes", label: t("精選路線", "厳選ルート", "Routes", "精选路线") },
      { id: "process", label: t("禮賓與安全", "手配・安全", "Concierge & Safety", "礼宾与安全") },
      { id: "stories", label: t("畫廊與評價", "ギャラリー", "Stories", "图集与评价") },
      { id: "faq", label: t("常見問題", "よくある質問", "FAQ", "常见问题") },
      { id: "builder", label: t("詢價單", "見積依頼", "Inquiry Builder", "询价单") }
    ],

    /* ---------- 介面小字 ---------- */
    ui: {
      skip: t("跳到主要內容", "本文へスキップ", "Skip to content", "跳到主要内容"),
      navCta: t("LINE 詢價", "LINE で相談", "Ask on LINE", "LINE 咨询"),
      menu: t("選單", "メニュー", "Menu", "菜单"),
      close: t("關閉", "閉じる", "Close", "关闭"),
      language: t("語言", "言語", "Language", "语言"),
      seats: t("座位", "座席", "Seats", "座位"),
      luggage: t("行李", "荷物", "Luggage", "行李"),
      scenes: t("適用", "用途", "Best for", "适用"),
      price: t("參考價", "参考価格", "Indicative price", "参考价"),
      duration: t("參考時長", "所要時間(目安)", "Typical duration", "参考时长"),
      highlights: t("亮點", "見どころ", "Highlights", "亮点"),
      bookVehicle: t("預約此車型", "この車両を予約", "Book this vehicle", "预约此车型"),
      quickInquiry: t("一鍵複製詢價話術", "問い合わせ文をコピー", "Copy inquiry text", "一键复制询价文案"),
      askRoute: t("詢問此路線", "このルートを相談", "Ask about this route", "咨询此路线"),
      floatLabel: t("諮詢", "相談", "Inquiry", "咨询"),
      barLine: t("LINE 詢價", "LINE で相談", "Ask on LINE", "LINE 咨询"),
      barMessenger: t("Messenger", "Messenger", "Messenger", "Messenger"),
      phTag: t("圖庫實拍・示意", "ストック写真・イメージ", "Stock photo · illustrative", "图库实拍・示意"),          // v1：圖庫照片角落的半透明微角標＝「不是本公司自己的車與客人」（全部換成自家實拍後用 CSS .ph-tag{display:none} 隱藏，見 填资料说明.md）
      phTagHero: t("圖庫實拍・示意", "ストック写真・イメージ", "Stock photo · illustrative", "图库实拍・示意"),
      thumbs: t("切換圖片", "画像を切り替え", "Switch image", "切换图片"),
      /* v1：無障礙標籤（螢幕閱讀器朗讀，也要四語同步） */
      navPrimary: t("主選單", "メインメニュー", "Main menu", "主菜单"),
      navMobile: t("手機選單", "モバイルメニュー", "Mobile menu", "手机菜单"),
      brandHome: t("景和トラベル 回到頁首", "景和トラベル トップへ", "Jinghe Travel — back to top", "景和トラベル 返回顶部"),
      fleetFilter: t("車型篩選", "車両の絞り込み", "Filter vehicles", "车型筛选"),
      quickContact: t("快速聯絡", "クイック連絡", "Quick contact", "快速联系"),
      inquiryBtn: t("諮詢與詢價", "ご相談・お問い合わせ", "Inquiries", "咨询与询价"),
      modalTabs: t("聯絡管道", "連絡方法", "Contact channel", "联系渠道"),
      qrAlt: t("{ch} QR 碼（待替換）", "{ch} QR コード（差し替え待ち）", "{ch} QR code (to be replaced)", "{ch} 二维码（待替换）"),
      noscript: t("此網站需要啟用 JavaScript。", "このサイトを表示するには JavaScript を有効にしてください。", "Please enable JavaScript to view this site.", "本网站需要启用 JavaScript。"),
      modalTitle: t("預約・詢價", "ご予約・お問い合わせ", "Book · Inquire", "预约・询价"),
      modalIntro: t("掃描 QR 或點擊連結，將下方詢價話術貼給我們即可。", "QR コードまたはリンクから、下の問い合わせ文を送信してください。", "Scan the QR code or open the link, then paste the message below.", "扫描二维码或点击链接，把下面的询价文案发给我们即可。"),
      modalSubject: t("詢價項目", "お問い合わせ内容", "Inquiry about", "咨询项目"),
      generalSubject: t("包車（車型／路線未定）", "貸切(車両・ルート未定)", "Private charter (vehicle / route TBD)", "包车（车型／路线未定）"),
      templateLabel: t("詢價話術（可修改）", "問い合わせ文(編集可)", "Message (editable)", "询价文案（可修改）"),
      copy: t("複製話術", "文面をコピー", "Copy message", "复制文案"),
      copied: t("已複製，請貼到對話框", "コピーしました。トークに貼り付けてください", "Copied — paste it into the chat", "已复制，请粘贴到对话框"),
      copyFail: t("請長按全選後手動複製", "選択して手動でコピーしてください", "Please select and copy manually", "请长按全选后手动复制"),
      openLine: t("前往 LINE", "LINE を開く", "Open LINE", "打开 LINE"),
      openMessenger: t("前往 Messenger", "Messenger を開く", "Open Messenger", "打开 Messenger"),
      qrNote: t("QR 碼位置（待替換）", "QR コード枠(差し替え待ち)", "QR slot (to be replaced)", "二维码位置（待替换）"),
      linkLabel: t("連結", "リンク", "Link", "链接"),
      linkPending: t("此聯絡連結即將開通，敬請期待。", "この連絡リンクは準備中です。", "This contact link is coming soon.", "该联系链接即将开通，敬请期待。"),
      scroll: t("向下滑動", "スクロール", "Scroll", "向下滑动"),
      sampleBadge: t("示例數字", "例示の数値", "Sample figure", "示例数字"),
      statusReserved: t("籌備中・歡迎諮詢", "準備中・ご相談受付", "In preparation · Enquire", "筹备中・欢迎咨询"),
      coachWord: t("貸切巴士", "貸切バス", "Charter Coach", "包车巴士"),
      coachNote: t("車輛與許可籌備中，團體需求可先行登記諮詢。", "車両・許可を準備中です。団体のご相談は先行受付中。", "Vehicles and licensing in preparation — group enquiries welcome in advance.", "车辆与许可正在筹备中，团体需求可先登记咨询。"),
      views: t("視角", "ビュー", "View", "视角"),
      footLegal: t("法定資訊", "法定情報", "Legal information", "法定信息"),
      footContact: t("聯絡方式", "連絡先", "Contact", "联系方式"),
      footNav: t("網站導覽", "サイトナビ", "Site", "网站导航"),
      rights: t("版權所有", "All rights reserved", "All rights reserved", "版权所有"),
      footNote: t("標示【待填】或「示例」的電話、地址、許可編號、價格、評價與社群連結，將於確認後更新。", "【要記入】または「例」と表示の電話・住所・許可番号・料金・口コミ・SNS リンクは、確認後に更新します。", "Phone, address, license number, prices, reviews and social links marked [TBD] or Sample will be updated once confirmed.", "标有【待填】或“示例”的电话、地址、许可编号、价格、评价与社交媒体链接，将在确认后更新。")
    },

    /* ---------- 1. 首屏 Hero ---------- */
    hero: {
      image: IMG + "hero.jpg",            // 首屏氛圍圖 1920×1080 (16:9)，Pexels 圖庫實拍（夜間東京街頭行駛中的黑色商務車，動態模糊、無可辨識車牌與人臉）；電腦與手機共用，左側深色留給文字
      imageMobile: IMG + "hero.jpg",    // 手機版也用同一張 hero.jpg（CSS 會把取景移到車身）
      alt: t("夜晚東京街頭疾駛而過的黑色商務車（圖庫示意照片）", "夜の東京の街を走る黒いミニバン（ストック写真・イメージ）", "A black people-carrier gliding through Tokyo at night (stock photo, illustrative)", "夜晚东京街头疾驰而过的黑色商务车（图库示意照片）"),
      video: "",                          // 想用影片：填 "assets/video/hero.mp4"（建議 1920×1080、10–20 秒、無聲、小於 8MB），留空則用圖片
      ph: "16:9",
      eyebrow: t("台港旅客專屬定製", "台湾・香港のお客様のための専属手配", "Tailored for travelers from Taiwan & Hong Kong", "台港旅客专属定制"),
      title: t("日本合法綠牌\n私人包車", "日本の合法\nグリーンナンバー貸切", "Licensed green-plate\nprivate charter in Japan", "日本正规营运车\n私人包车"),
      subtitle: t("粵語・中文專屬禮賓司機，為台灣與香港旅客量身定制每一程，從機場接送到全日包車。", "広東語・中国語対応の専属コンシェルジュドライバーが、台湾・香港のお客様のための旅程をオーダーメイドでご用意します。", "Cantonese- and Chinese-speaking concierge drivers, tailoring every journey for guests from Taiwan and Hong Kong.", "粤语・中文专属礼宾司机，为台湾与香港旅客量身定制每一段行程，从机场接送到全天包车。"),
      ctaPrimary: t("LINE 立即詢價", "LINE で今すぐ相談", "Ask on LINE now", "LINE 立即咨询"),
      ctaQuote: t("線上詢價", "お問い合わせ・見積", "Get a Quote", "在线询价"),
      ctaSecondary: t("瀏覽車型", "車両を見る", "View the fleet", "查看车型"),
      notes: [
        { icon: "shield", k: t("合法綠牌營業車", "合法の営業車（緑ナンバー）", "Licensed green-plate cars", "合法营运车辆"), v: t("許可編號 {TBD}", "許可番号 {TBD}", "License no. {TBD}", "许可编号 {TBD}") },
        { icon: "chat", k: t("粵語・中文對應", "広東語・中国語対応", "Cantonese & Chinese", "粤语・中文服务"), v: t("司機語言可事先提出", "ドライバーの言語をご指定可", "Request your driver's language", "可提前指定司机语言") },
        { icon: "bell", k: t("一對一客服", "専任スタッフが一対一で", "One-to-one concierge", "一对一客服"), v: t("LINE／Messenger 專人對應", "LINE／Messenger で個別対応", "Via LINE / Messenger", "LINE／Messenger 专人对接") }
      ]
    },

    /* ---------- 2. 信任背書條（stat 是示例數字，會自動標「示例數字」） ---------- */
    trust: {
      eyebrow: t("TRUST", "TRUST", "TRUST", "TRUST"),
      title: t("安心，是奢華的第一步。", "安心こそ、最初の贅沢。", "Peace of mind is the first luxury.", "安心，是奢华的第一步。"),
      manifesto: t("我們相信，真正的禮遇是安靜的：準時抵達、合法營運、用您熟悉的語言溝通，讓旅途只剩風景。", "本当のおもてなしは、静かなものだと考えます。時間通りの到着、合法な運行、慣れた言葉での会話。旅に残るのは景色だけ。", "We believe true hospitality is quiet: arriving on time, operating fully licensed, speaking your language — so the journey is only about the view.", "我们相信，真正的礼遇是安静的：准时抵达、合法运营、用您熟悉的语言沟通，让旅途只剩风景。"),
      sign: t("景和トラベル 禮賓團隊", "景和トラベル コンシェルジュチーム", "The Jinghe Travel concierge team", "景和トラベル 礼宾团队"),
      items: [
        { no: "01", stat: { to: 100, suffix: "%" }, title: t("合法綠牌營業車", "合法の営業車", "Licensed green-plate vehicles", "合法营运车辆"),
          desc: t("使用取得營業許可之綠牌車輛。", "営業許可を受けたグリーンナンバー車両を使用。", "Operated with licensed green-plate vehicles.", "使用已取得营业许可的绿牌营运车辆。"),
          slot: t("許可編號 {TBD}", "許可番号 {TBD}", "License no. {TBD}", "许可编号 {TBD}") },
        { no: "02", stat: { to: 1, suffix: t(" 位", " 名", "", " 位") }, title: t("專任運行管理者", "専任の運行管理者", "Dedicated operations manager", "专职运行管理者"),
          desc: t("由運行管理者負責行前點呼與運行把關。", "運行管理者が点呼・運行を管理。", "An operations manager oversees roll calls and every trip.", "由运行管理者负责出车前点名与全程运行把关。"),
          slot: t("資格者證號 {TBD}", "資格者証番号 {TBD}", "Certificate no. {TBD}", "资格证编号 {TBD}") },
        { no: "03", stat: { to: 0, suffix: t(" 筆", " 件", "", " 笔") }, title: t("透明報價・無隱性消費", "明朗会計・隠れた費用なし", "Transparent quotes, no hidden fees", "透明报价・无隐形消费"),
          desc: t("行前書面確認費用項目與包含內容。", "事前に費用項目と含まれる内容を書面で確認。", "Costs and inclusions confirmed in writing beforehand.", "出行前书面确认费用项目与包含内容。"),
          slot: t("報價範本 {TBD}", "見積書式 {TBD}", "Quote template {TBD}", "报价模板 {TBD}") },
        { no: "04", stat: { to: 3, suffix: t(" 種語言", " 言語", " languages", " 种语言") }, title: t("台港中文專屬客服", "台湾・香港向け中国語対応", "Chinese-speaking concierge for TW & HK", "台港中文专属客服"),
          desc: t("LINE ／ Messenger 以中文與粵語即時溝通。", "LINE／Messenger で中国語・広東語対応。", "Chat in Chinese and Cantonese on LINE / Messenger.", "通过 LINE ／ Messenger 用中文与粤语即时沟通。"),
          slot: t("客服時間 {TBD}", "対応時間 {TBD}", "Service hours {TBD}", "客服时间 {TBD}") }
      ]
    },

    /* ---------- 3. 車隊陣容 ---------- */
    fleet: {
      eyebrow: t("THE FLEET", "THE FLEET", "THE FLEET", "THE FLEET"),
      title: t("車隊陣容", "車両ラインナップ", "The Fleet", "车队阵容"),
      intro: t("依人數與行李，挑選最合適的一台。每款車型皆可一鍵詢價，我們會回覆實際可派車輛與報價。", "人数と荷物に合わせて最適な一台を。各車両からワンタップでお問い合わせいただけます。", "Choose the car that fits your party and luggage. Every model has a one-tap inquiry.", "根据人数与行李，挑选最合适的一辆车。每款车型都可一键询价，我们会回复实际可派车辆与报价。"),
      note: t("座位與行李數為一般參考，實際以派車車輛為準 {CONFIRM}", "座席数・荷物数は目安です。実際の配車車両により異なります {CONFIRM}", "Seats and luggage are indicative and depend on the actual vehicle {CONFIRM}", "座位与行李数仅供参考，实际以派出车辆为准 {CONFIRM}"),
      categories: [
        { id: "all", label: t("全部", "すべて", "All", "全部") },
        { id: "sedan", label: t("尊榮小車", "ラグジュアリー", "Luxury", "豪华商务车") },
        { id: "van", label: t("商務多座", "ビジネスワゴン", "Business van", "多座商务车") },
        { id: "bus", label: t("預留巴士", "バス(準備中)", "Coaches (reserved)", "巴士（筹备中）") }
      ],
      vehicles: [
        /* capacity＝詢價單「參考容量提示」用的數字（pax＝人數、lug＝大件行李）；改上面 seats/luggage 文字時請一起改這裡 */
        /* std＝寫進【景和标准线路 v1】「车型：」的派車網站別名（阿尔法／海狮／中型／大型，派車網站靠這幾個字辨識車型，不要改） */
        { id: "alphard", cat: "sedan", reserved: false, name: "Toyota Alphard", capacity: { pax: 6, lug: 4 }, std: "阿尔法（Toyota Alphard）",
          tagline: t("尊榮商務小車・長輩與家庭首選", "上質なラグジュアリーミニバン", "Luxury minivan for families and elders", "豪华商务车・长辈与家庭首选"),
          /* 主圖＋2 個裁切視角（同一張圖庫照片 fleet-alphard.jpg＝豪華商務車後座艙，Pexels；pos＝取景中心，zoom＝放大倍率）。換成自家實拍時，把 src 改成各自的檔名即可 */
          images: [{ src: IMG + "fleet-alphard.jpg", pos: "56% 52%", zoom: 1 }, { src: IMG + "fleet-alphard.jpg", pos: "60% 66%", zoom: 1.7 }, { src: IMG + "fleet-alphard.jpg", pos: "60% 10%", zoom: 1.9 }],
          imageLabels: [t("後座艙", "後部座席", "Rear cabin", "后座舱"), t("皮椅細節", "レザーシート", "Leather seats", "真皮座椅细节"), t("頂燈與車窗", "天井照明と窓", "Cabin lights", "顶灯与车窗")],
          seats: t("約 6 位乘客（參考）", "乗客 約6名(目安)", "About 6 guests (indicative)", "约 6 位乘客（参考）"),
          luggage: t("約 3–4 件 26 吋行李（參考）", "スーツケース 約3〜4個(目安)", "About 3–4 large suitcases (indicative)", "约 3–4 个 26 寸行李箱（参考）"),
          scenes: t("2–6 位・家庭、情侶、長輩同行；富士山、箱根一日遊", "2〜6名・ご家族、カップル、ご年配の方と。富士山・箱根日帰り", "2–6 guests · families, couples, seniors; Fuji and Hakone day trips", "2–6 人・家庭、情侣、长辈同行；富士山、箱根一日游"),
          price: t("參考價 {TBD}", "参考価格 {TBD}", "Indicative price {TBD}", "参考价 {TBD}") },
        { id: "hiace", cat: "van", reserved: false, name: "Toyota HiAce", capacity: { pax: 9, lug: 8 }, std: "海狮（Toyota HiAce）",
          tagline: t("商務多座・多人同行與大件行李", "ビジネスワゴン・大人数と大きな荷物に", "Business van for larger groups and luggage", "多座商务车・多人同行与大件行李"),
          /* fleet-hiace.jpg＝機場航廈前的白色高頂商務車（Pexels 圖庫，側面、無車牌與標誌）；換自家實拍時改 src */
          images: [{ src: IMG + "fleet-hiace.jpg", pos: "56% 62%", zoom: 1 }, { src: IMG + "fleet-hiace.jpg", pos: "26% 58%", zoom: 2 }, { src: IMG + "fleet-hiace.jpg", pos: "88% 16%", zoom: 1.6 }],
          imageLabels: [t("側面全景", "側面", "Side view", "侧面全景"), t("車頭細節", "フロント", "Front detail", "车头细节"), t("機場航廈", "空港ターミナル", "Airport terminal", "机场航站楼")],
          seats: t("約 9 位乘客（參考）", "乗客 約9名(目安)", "About 9 guests (indicative)", "约 9 位乘客（参考）"),
          luggage: t("約 6–8 件行李（參考）", "スーツケース 約6〜8個(目安)", "About 6–8 suitcases (indicative)", "约 6–8 件行李（参考）"),
          scenes: t("6–9 位・親友團、多代同行；機場接送與多日行程", "6〜9名・友人グループ、三世代旅行。空港送迎・複数日", "6–9 guests · friends, multi-generation trips; airport and multi-day", "6–9 人・亲友团、多代同行；机场接送与多日行程"),
          price: t("參考價 {TBD}", "参考価格 {TBD}", "Indicative price {TBD}", "参考价 {TBD}") },
        { id: "bus-mid", cat: "bus", reserved: true, std: "中型巴士", name: t("中型巴士（貸切バス）", "中型バス(貸切バス)", "Midsize coach (charter bus)", "中型包车巴士"),
          tagline: t("預留位・籌備中，日後依許可情況開放", "予約枠・準備中(許可取得状況により開始)", "Reserved slot · coming soon, subject to licensing", "预留车位・筹备中，日后视许可情况开放"),
          images: [],                      // 籌備中：不放圖，以純 CSS 版面呈現（有真車照片後可填 [{ src: IMG + "bus-mid.jpg", pos: "50% 55%", zoom: 1 }]）
          imageLabels: [],
          seats: t("座位數 {TBD}", "座席数 {TBD}", "Seats {TBD}", "座位数 {TBD}"),
          luggage: t("行李容量 {TBD}", "荷物容量 {TBD}", "Luggage capacity {TBD}", "行李容量 {TBD}"),
          scenes: t("團體旅遊、公司旅行、活動接駁", "団体旅行・社員旅行・イベント送迎", "Group tours, corporate trips, event shuttles", "团体旅游、公司旅行、活动接送"),
          price: t("參考價 {TBD}", "参考価格 {TBD}", "Indicative price {TBD}", "参考价 {TBD}") },
        { id: "bus-large", cat: "bus", reserved: true, std: "大型巴士", name: t("大型巴士（貸切バス）", "大型バス(貸切バス)", "Large coach (charter bus)", "大型包车巴士"),
          tagline: t("預留位・籌備中，日後依許可情況開放", "予約枠・準備中(許可取得状況により開始)", "Reserved slot · coming soon, subject to licensing", "预留车位・筹备中，日后视许可情况开放"),
          images: [],
          imageLabels: [],
          seats: t("座位數 {TBD}", "座席数 {TBD}", "Seats {TBD}", "座位数 {TBD}"),
          luggage: t("行李容量 {TBD}", "荷物容量 {TBD}", "Luggage capacity {TBD}", "行李容量 {TBD}"),
          scenes: t("大型團體、學校與企業活動", "大型団体・学校・企業イベント", "Large groups, schools and corporate events", "大型团体、学校与企业活动"),
          price: t("參考價 {TBD}", "参考価格 {TBD}", "Indicative price {TBD}", "参考价 {TBD}") }
      ]
    },

    /* ---------- 4. 精選路線與附加代訂 ---------- */
    routes: {
      eyebrow: t("SIGNATURE ROUTES", "SIGNATURE ROUTES", "SIGNATURE ROUTES", "SIGNATURE ROUTES"),
      title: t("精選路線", "厳選ルート", "Signature routes", "精选路线"),
      intro: t("以下為參考路線，皆可依您的人數、日期與喜好量身調整。", "以下は参考ルートです。人数・日程・ご希望に合わせて調整します。", "Reference itineraries — each can be tailored to your party, dates and tastes.", "以下为参考路线，都可根据您的人数、日期与喜好量身调整。"),
      items: [
        /* 路線圖：route-fuji.jpg（Unsplash，河口湖暮色富士）／route-hakone.jpg（Unsplash，蘆之湖平和鳥居與富士）／route-tokyo.jpg（Unsplash，淺草寺夜景）；alt＝圖片替代文字（四語） */
        { id: "fuji", image: IMG + "route-fuji.jpg", pos: "50% 58%", alt: t("暮色中的富士山與河口湖（圖庫示意照片）", "夕暮れの富士山と河口湖（ストック写真・イメージ）", "Mt. Fuji over Lake Kawaguchi at dusk (stock photo, illustrative)", "暮色中的富士山与河口湖（图库示意照片）"), title: t("富士山・河口湖", "富士山・河口湖", "Mt. Fuji & Lake Kawaguchi", "富士山・河口湖"),
          duration: t("約 10–12 小時（參考）", "約10〜12時間(目安)", "About 10–12 hours (indicative)", "约 10–12 小时（参考）"),
          desc: t("與富士山最近的一日，由司機依天氣調整景點順序。", "天候に合わせてドライバーが順序を調整する、富士山の一日。", "A day closest to Fuji, with stops adjusted to the weather by your driver.", "离富士山最近的一天，司机会根据天气调整景点顺序。"),
          highlights: [t("河口湖與富士山眺望", "河口湖から望む富士山", "Lake Kawaguchi views", "河口湖与富士山远眺"), t("忍野八海或周邊名所", "忍野八海など周辺名所", "Oshino Hakkai and nearby sights", "忍野八海或周边名胜"), t("在地午餐安排（可代訂）", "ランチ手配(代行可)", "Local lunch (bookable)", "当地午餐安排（可代订）")],
          price: t("參考價 {TBD}", "参考価格 {TBD}", "Indicative price {TBD}", "参考价 {TBD}") },
        { id: "hakone", image: IMG + "route-hakone.jpg", pos: "50% 52%", alt: t("蘆之湖畔的箱根神社平和鳥居與遠方富士山（圖庫示意照片）", "芦ノ湖の箱根神社・平和の鳥居と遠くの富士山（ストック写真・イメージ）", "Hakone Shrine's lakeside torii on Lake Ashi with Mt. Fuji beyond (stock photo, illustrative)", "芦之湖畔的箱根神社平和鸟居与远处的富士山（图库示意照片）"), title: t("箱根・溫泉", "箱根・温泉", "Hakone & onsen", "箱根・温泉"),
          duration: t("約 10–12 小時（參考）", "約10〜12時間(目安)", "About 10–12 hours (indicative)", "约 10–12 小时（参考）"),
          desc: t("山湖、神社與溫泉街，步調從容的療癒行程。", "山と湖、神社、温泉街。ゆったり癒やされる旅程。", "Mountains, lake, shrines and onsen town at an easy pace.", "山与湖、神社与温泉街，节奏从容的疗愈行程。"),
          highlights: [t("蘆之湖與神社參拜", "芦ノ湖と神社参拝", "Lake Ashi and shrine visit", "芦之湖与神社参拜"), t("溫泉街散策或日歸溫泉", "温泉街散策・日帰り温泉", "Onsen town or day-use onsen", "温泉街漫步或当天往返温泉"), t("私湯旅館對接（可代訂）", "貸切風呂旅館の手配(代行可)", "Private-bath ryokan (bookable)", "私汤旅馆对接（可代订）")],
          price: t("參考價 {TBD}", "参考価格 {TBD}", "Indicative price {TBD}", "参考价 {TBD}") },
        { id: "tokyo", image: IMG + "route-tokyo.jpg", pos: "55% 46%", alt: t("夜晚點燈的淺草寺五重塔與寶藏門（圖庫示意照片）", "ライトアップされた浅草寺の五重塔と宝蔵門（ストック写真・イメージ）", "Senso-ji's five-storey pagoda and Hozomon gate lit up at night (stock photo, illustrative)", "夜晚亮灯的浅草寺五重塔与宝藏门（图库示意照片）"), title: t("東京市區定制", "東京 市内オーダーメイド", "Tokyo, tailor-made", "东京市区定制"),
          duration: t("約 8–10 小時（參考）", "約8〜10時間(目安)", "About 8–10 hours (indicative)", "约 8–10 小时（参考）"),
          desc: t("購物、美食、親子行程，依您的清單排出最順的動線。", "ショッピング・グルメ・ご家族旅行まで、動線を最適化。", "Shopping, dining or family days — routed around your own list.", "购物、美食、亲子行程，按您的清单规划最顺的路线。"),
          highlights: [t("自訂景點與購物清單", "ご希望のスポット・買い物", "Your own list of spots", "自选景点与购物清单"), t("餐廳預約協助", "レストラン予約サポート", "Restaurant booking help", "协助预订餐厅"), t("夜景或晚餐後送回住宿", "夜景・ディナー後の送迎", "Night views and late return", "看夜景或晚餐后送回酒店")],
          price: t("參考價 {TBD}", "参考価格 {TBD}", "Indicative price {TBD}", "参考价 {TBD}") },
        { id: "airport", image: IMG + "fleet-hiace.jpg", pos: "52% 60%", zoom: 1.12, alt: t("停在機場航廈下客區的白色商務車（圖庫示意照片）", "空港ターミナルの乗降場に停まる白いワゴン（ストック写真・イメージ）", "A white van at an airport terminal drop-off (stock photo, illustrative)", "停在机场航站楼下客区的白色商务车（图库示意照片）"), title: t("成田／羽田機場接送", "成田・羽田 空港送迎", "Narita / Haneda transfers", "成田／羽田机场接送"),
          duration: t("約 1–1.5 小時（參考，視路況）", "約1〜1.5時間(目安・道路状況による)", "About 1–1.5 hours (indicative, traffic dependent)", "约 1–1.5 小时（参考，视路况而定）"),
          desc: t("航班追蹤、舉牌迎接與行李協助，抵達即安心。", "フライト追跡・出迎え・荷物サポートで到着後もスムーズ。", "Flight tracking, name-board greeting and luggage help on arrival.", "航班追踪、举牌接机与行李协助，一落地就安心。"),
          highlights: [t("航班延誤自動順延", "遅延時の自動調整", "Delay-aware pickup", "航班延误自动顺延"), t("舉牌迎接", "名前ボードでお出迎え", "Name-board greeting", "举牌接机"), t("可銜接當日行程", "そのまま観光へ", "Can continue straight into sightseeing", "可衔接当天行程")],
          price: t("參考價 {TBD}", "参考価格 {TBD}", "Indicative price {TBD}", "参考价 {TBD}") },
        { id: "custom", image: IMG + "route-hakone.jpg", pos: "74% 74%", zoom: 1.7, tone: "bronze", alt: t("湖面上的朱紅鳥居特寫（圖庫示意照片）", "湖に立つ朱色の鳥居（ストック写真・イメージ）", "Close-up of the vermilion torii on the lake (stock photo, illustrative)", "湖面上的朱红鸟居特写（图库示意照片）"), title: t("客製行程", "オーダーメイドの旅", "Bespoke itinerary", "定制行程"),
          duration: t("依需求安排（參考）", "ご希望に応じて(目安)", "Flexible (indicative)", "按需安排（参考）"),
          desc: t("多日跨縣、輕井澤或鎌倉，告訴我們想法，由專員規劃路線與車型。", "複数日・県をまたぐ旅も。ご希望を伺い、ルートと車両をご提案します。", "Multi-day or cross-prefecture trips — share your ideas and we plan the route and car.", "多日跨县、轻井泽或镰仓，告诉我们您的想法，由专员规划路线与车型。"),
          highlights: [t("多日・跨縣行程", "複数日・広域の旅", "Multi-day, multi-region", "多日・跨县行程"), t("包車＋餐廳溫泉代訂", "貸切＋食事・温泉手配", "Charter plus dining & onsen", "包车＋餐厅、温泉代订"), t("專員一對一規劃", "専任スタッフがご提案", "One-to-one planning", "专员一对一规划")],
          price: t("參考價 {TBD}", "参考価格 {TBD}", "Indicative price {TBD}", "参考价 {TBD}") }
      ],
      concierge: {
        eyebrow: t("CONCIERGE", "CONCIERGE", "CONCIERGE", "CONCIERGE"),
        title: t("旅途禮賓・附加代訂", "旅のコンシェルジュ・手配代行", "Concierge add-on bookings", "旅途礼宾・附加代订"),
        intro: t("行程之外，餐廳、溫泉與門票一併安排。", "旅程に合わせて、食事・温泉・チケットもまとめて手配。", "Dining, onsen and tickets arranged alongside your trip.", "行程之外，餐厅、温泉与门票一并安排。"),
        items: [
          { icon: "dining", title: t("米其林／特色餐廳預約", "ミシュラン・名店の予約", "Michelin & signature dining", "米其林／特色餐厅预订"), desc: t("協助預約人氣餐廳並安排用餐時間，費用與可預約範圍 {TBD}。", "人気店の予約と時間調整をサポート。料金・対応範囲 {TBD}。", "We help reserve popular restaurants. Fees and scope {TBD}.", "协助预订热门餐厅并安排用餐时间，费用与可预订范围 {TBD}。") },
          { icon: "onsen", title: t("私湯溫泉旅館對接", "貸切風呂・温泉旅館の手配", "Private-bath onsen ryokan", "私汤温泉旅馆对接"), desc: t("對接合作旅館與私湯時段，合作名單 {TBD}。", "提携旅館・貸切風呂の枠を手配。提携先 {TBD}。", "Ryokan and private-bath slots arranged. Partner list {TBD}.", "对接合作旅馆与私汤时段，合作名单 {TBD}。") },
          { icon: "ticket", title: t("熱門景點門票代訂", "人気スポットのチケット手配", "Popular attraction tickets", "热门景点门票代订"), desc: t("協助預訂需要事先購票的景點，可代訂清單 {TBD}。", "事前予約が必要な施設のチケットを手配。対象 {TBD}。", "Tickets for attractions that need advance booking. Eligible list {TBD}.", "协助预订需提前购票的景点，可代订清单 {TBD}。") }
        ]
      }
    },

    /* ---------- 5. 預約流程與安全標準 ---------- */
    process: {
      eyebrow: t("HOW IT WORKS", "HOW IT WORKS", "HOW IT WORKS", "HOW IT WORKS"),
      title: t("四步完成預約", "ご予約は4ステップ", "Four steps to book", "四步完成预约"),
      steps: [
        { no: "01", title: t("LINE ／ Messenger 詢價", "LINE／Messenger で相談", "Inquire on LINE / Messenger", "LINE ／ Messenger 询价"), desc: t("告知日期、人數、行李與想去的地方。", "日程・人数・荷物・行きたい場所をお知らせください。", "Tell us your dates, party size, luggage and wishes.", "告诉我们日期、人数、行李与想去的地方。") },
        { no: "02", title: t("確認行程與透明報價", "行程と明朗な見積りの確認", "Confirm itinerary and clear quote", "确认行程与透明报价"), desc: t("書面列明包含與不含項目，無隱性消費。", "含まれる項目・含まれない項目を書面で明示。", "Inclusions and exclusions in writing — no hidden fees.", "书面列明包含与不包含的项目，无隐形消费。") },
        { no: "03", title: t("專屬司機行前確認", "専属ドライバーが事前連絡", "Driver pre-trip confirmation", "专属司机出行前确认"), desc: t("出發前確認接送地點、時間與聯絡方式。", "出発前に集合場所・時間・連絡方法を確認。", "Pickup place, time and contact confirmed before departure.", "出发前确认接送地点、时间与联系方式。") },
        { no: "04", title: t("安心出行", "安心して出発", "Travel at ease", "安心出行"), desc: t("準時、乾淨、從容。旅程中如有調整，隨時與司機溝通。", "時間通り、清潔に、ゆったりと。変更はドライバーへ。", "On time, spotless, unhurried. Adjust on the go with your driver.", "准时、整洁、从容。行程中如需调整，随时与司机沟通。") }
      ],
      safety: {
        eyebrow: t("SAFETY & COMPLIANCE", "SAFETY & COMPLIANCE", "SAFETY & COMPLIANCE", "SAFETY & COMPLIANCE"),
        title: t("安全與合規承諾", "安全とコンプライアンス", "Safety & compliance", "安全与合规承诺"),
        items: [
          { title: t("行前酒測點呼", "乗務前のアルコールチェック・点呼", "Pre-trip alcohol test & roll call", "出车前酒精检测与点名"), desc: t("每位司機出發前完成酒測與點呼並留存紀錄。", "乗務前に全ドライバーが実施し、記録を保存。", "Every driver completes it before departure; records kept.", "每位司机出发前完成酒精检测与点名，并保存记录。"), slot: t("紀錄制度編號 {TBD}", "記録番号 {TBD}", "Record no. {TBD}", "记录制度编号 {TBD}") },
          { title: t("專任運行管理者把關", "運行管理者による管理", "Operations manager oversight", "专职运行管理者把关"), desc: t("由運行管理者統籌排班、疲勞與行程管理。", "運行管理者が勤務・疲労・運行を管理。", "Scheduling, fatigue and trip control handled by the manager.", "由运行管理者统筹排班、疲劳与行程管理。"), slot: t("資格者證號 {TBD}", "資格者証番号 {TBD}", "Certificate no. {TBD}", "资格证编号 {TBD}") },
          { title: t("每日車輛安檢", "日常車両点検", "Daily vehicle inspection", "每日车辆安全检查"), desc: t("出車前檢查輪胎、燈號、煞車與車內清潔。", "出庫前にタイヤ・灯火・ブレーキ・清掃を確認。", "Tires, lights, brakes and cleanliness checked before each trip.", "出车前检查轮胎、车灯、刹车与车内清洁。"), slot: t("點檢表編號 {TBD}", "点検表番号 {TBD}", "Checklist no. {TBD}", "点检表编号 {TBD}") },
          { title: t("營業車全額保險", "営業車の保険", "Commercial vehicle insurance", "营运车辆全额保险"), desc: t("營業車依規定投保，詳細保額與條件以保單為準。", "営業車として保険に加入。補償内容は保険証券に準じます。", "Insured as required; coverage details per policy.", "营运车辆依规定投保，具体保额与条款以保单为准。"), slot: t("保單編號 {TBD}", "保険証券番号 {TBD}", "Policy no. {TBD}", "保单编号 {TBD}") }
        ]
      }
    },

    /* ---------- 6. 畫廊與客人評價 ---------- */
    stories: {
      eyebrow: t("GALLERY & VOICES", "GALLERY & VOICES", "GALLERY & VOICES", "GALLERY & VOICES"),
      title: t("旅途的樣子", "旅のひとこま", "Moments from the road", "旅途的样子"),
      intro: t("以下為圖庫實拍的示意照片（並非本公司車輛或客人），日後將換成自家實拍（含客人的照片需取得同意）。", "以下はストック写真によるイメージです（当社の車両・お客様ではありません）。今後、自社撮影の写真に差し替えます（お客様が写る場合は同意が必要）。", "These are illustrative stock photos (not our own vehicles or guests); they will be replaced with our own photography (guest photos only with consent).", "以下为图库实拍的示意照片（并非本公司车辆或客人），日后将换成自家实拍（含客人的照片需征得同意）。"),
      /* 畫廊：6 張圖庫實拍（同一組 jpg 以不同裁切呈現）；pos＝取景中心，zoom＝放大倍率；換自家照片時改 image 檔名即可 */
      gallery: [
        { image: IMG + "fleet-alphard.jpg", pos: "58% 55%", zoom: 1, alt: t("豪華商務車後座的白色真皮座椅（圖庫示意照片）", "高級ミニバンの白いレザー後部座席（ストック写真・イメージ）", "White leather rear seats in a luxury people-carrier (stock photo, illustrative)", "豪华商务车后座的白色真皮座椅（图库示意照片）"), caption: t("後座艙・靜謐從容", "静かな後部座席", "A quiet rear cabin", "后座舱・静谧从容") },
        { image: IMG + "route-fuji.jpg", pos: "50% 52%", zoom: 1, alt: t("夕陽映照的富士山與河口湖湖面（圖庫示意照片）", "夕日に染まる富士山と河口湖の湖面（ストック写真・イメージ）", "Mt. Fuji and Lake Kawaguchi in the evening light (stock photo, illustrative)", "夕阳映照下的富士山与河口湖湖面（图库示意照片）"), caption: t("河口湖・暮色富士", "河口湖・夕暮れの富士", "Fuji at dusk, Kawaguchi", "河口湖・暮色富士") },
        { image: IMG + "route-hakone.jpg", pos: "40% 50%", zoom: 1, alt: t("粉色晚霞下的富士山與蘆之湖鳥居（圖庫示意照片）", "桜色の夕焼けに浮かぶ富士山と芦ノ湖の鳥居（ストック写真・イメージ）", "Mt. Fuji and the Lake Ashi torii under a pink sky (stock photo, illustrative)", "粉色晚霞下的富士山与芦之湖鸟居（图库示意照片）"), caption: t("蘆之湖・平和鳥居", "芦ノ湖・平和の鳥居", "Lake Ashi torii", "芦之湖・平和鸟居") },
        { image: IMG + "route-tokyo.jpg", pos: "62% 50%", zoom: 1.1, alt: t("夜色中點燈的淺草寺五重塔（圖庫示意照片）", "夜にライトアップされた浅草寺の五重塔（ストック写真・イメージ）", "Senso-ji's pagoda lit up after dark (stock photo, illustrative)", "夜色中亮灯的浅草寺五重塔（图库示意照片）"), caption: t("淺草寺・夜色", "浅草寺の夜景", "Senso-ji by night", "浅草寺・夜色") },
        { image: IMG + "hero.jpg", pos: "62% 58%", zoom: 1.25, alt: t("夜晚街頭疾駛的黑色商務車特寫（圖庫示意照片）", "夜の街を走る黒いミニバンのクローズアップ（ストック写真・イメージ）", "Close-up of a black people-carrier on a night street (stock photo, illustrative)", "夜晚街头疾驰的黑色商务车特写（图库示意照片）"), caption: t("夜色中的專屬座駕", "夜の専用車", "Your car, after dark", "夜色中的专属座驾") },
        { image: IMG + "fleet-hiace.jpg", pos: "56% 60%", zoom: 1, alt: t("機場航廈前等候的白色商務車（圖庫示意照片）", "空港ターミナル前で待機する白いワゴン（ストック写真・イメージ）", "A white van waiting outside an airport terminal (stock photo, illustrative)", "机场航站楼前等候的白色商务车（图库示意照片）"), caption: t("機場接送・從容出發", "空港送迎もゆったりと", "Airport pickups, unhurried", "机场接送・从容出发") }
      ],
      reviewsTitle: t("來自台灣與香港的聲音", "台湾・香港のお客様の声", "Voices from Taiwan & Hong Kong", "来自台湾与香港的声音"),
      reviewsBadge: "{SAMPLE_REVIEW}",
      reviews: [
        { who: t("示例客人 A・台北", "例：お客様A・台北", "Sample guest A · Taipei", "示例客人 A・台北"), trip: t("富士山一日遊（示例）", "富士山日帰り(例)", "Fuji day trip (sample)", "富士山一日游（示例）"), text: t("「司機很細心，行程不趕，長輩全程都很舒服。」（示例文字，請替換）", "「ドライバーが細やかで、ご年配の家族もずっと快適でした。」(例文・差し替え)", "\"The driver was attentive and the pace relaxed — my parents were comfortable all day.\" (sample text, replace)", "“司机很细心，行程不赶，长辈全程都很舒服。”（示例文字，请替换）") },
        { who: t("示例客人 B・香港", "例：お客様B・香港", "Sample guest B · Hong Kong", "示例客人 B・香港"), trip: t("箱根溫泉（示例）", "箱根温泉(例)", "Hakone onsen (sample)", "箱根温泉（示例）"), text: t("「可以用廣東話溝通，安排餐廳與溫泉都省心。」（示例文字，請替換）", "「広東語で話せて、食事も温泉も任せられて安心でした。」(例文・差し替え)", "\"We could speak Cantonese, and dining and onsen were all taken care of.\" (sample text, replace)", "“可以用粤语沟通，餐厅和温泉都安排得很省心。”（示例文字，请替换）") },
        { who: t("示例客人 C・高雄", "例：お客様C・高雄", "Sample guest C · Kaohsiung", "示例客人 C・高雄"), trip: t("東京市區（示例）", "東京市内(例)", "Tokyo city (sample)", "东京市区（示例）"), text: t("「接機準時，車內乾淨，報價清楚沒有額外費用。」（示例文字，請替換）", "「空港出迎えは時間通り、車内も清潔、見積りも明確でした。」(例文・差し替え)", "\"Punctual airport pickup, a spotless car and a clear quote.\" (sample text, replace)", "“接机准时，车内干净，报价清楚，没有额外费用。”（示例文字，请替换）") }
      ]
    },

    /* ---------- 7. FAQ（全部為示例，待老板確認） ---------- */
    faq: {
      eyebrow: t("FAQ", "FAQ", "FAQ", "FAQ"),
      title: t("常見問題", "よくある質問", "Frequently asked", "常见问题"),
      intro: t("以下回答皆為示例，請依公司實際政策修改。", "以下の回答は例です。実際の方針に合わせて修正してください。", "All answers below are samples — edit them to match your policy.", "以下回答均为示例，请根据公司实际政策修改。"),
      items: [
        { q: t("報價包含哪些費用？", "料金には何が含まれますか？", "What does the quote include?", "报价包含哪些费用？"), a: t("{CONFIRM} 一般包含車輛、司機與燃油；高速公路費、停車費與司機用餐是否另計，請依實際政策填寫。", "{CONFIRM} 一般に車両・ドライバー・燃料を含みます。高速料金・駐車料金・ドライバーの食事は方針に合わせて記入してください。", "{CONFIRM} Typically vehicle, driver and fuel; tolls, parking and driver meals depend on your policy.", "{CONFIRM} 一般包含车辆、司机与燃油；高速费、停车费与司机餐费是否另计，请按实际政策填写。") },
        { q: t("夜班與超時費怎麼計算？", "夜間・超過料金はどう計算しますか？", "How are night and overtime fees calculated?", "夜间与超时费用怎么计算？"), a: t("{CONFIRM} 超過約定時數或深夜時段可能加收費用，費率與起算時間請填寫。", "{CONFIRM} 契約時間超過・深夜は追加料金が発生する場合があります。料金と起算時刻を記入してください。", "{CONFIRM} Time beyond the agreed hours or late-night service may incur extra fees; add your rates and start times.", "{CONFIRM} 超出约定时长或在深夜时段可能加收费用，费率与起算时间请填写。") },
        { q: t("可以安排兒童安全座椅嗎？", "チャイルドシートは手配できますか？", "Can you provide child safety seats?", "可以安排儿童安全座椅吗？"), a: t("{CONFIRM} 日本規定幼童須使用兒童座椅，預約時請告知孩子年齡與人數，座椅供應與費用請填寫。", "{CONFIRM} 日本では幼児のチャイルドシート使用が義務です。ご予約時に年齢と人数をお知らせください。提供と料金を記入してください。", "{CONFIRM} Child seats are required for young children in Japan; tell us ages when booking. Supply and fee to be filled in.", "{CONFIRM} 日本规定幼儿须使用儿童安全座椅，预约时请告知孩子年龄与人数，座椅供应与费用请填写。") },
        { q: t("取消與改期政策是什麼？", "キャンセル・日程変更の規定は？", "What is the cancellation and rescheduling policy?", "取消与改期政策是什么？"), a: t("{CONFIRM} 取消與改期的期限與手續費請依公司規定填寫，並在報價時一併書面說明。", "{CONFIRM} キャンセル・変更の期限と手数料を記入し、見積り時に書面でご案内してください。", "{CONFIRM} Add your deadlines and fees, and state them in writing with each quote.", "{CONFIRM} 取消与改期的期限与手续费请按公司规定填写，并在报价时一并书面说明。") },
        { q: t("如何預約粵語或中文司機？", "広東語・中国語ドライバーの予約方法は？", "How do I book a Cantonese or Chinese-speaking driver?", "如何预约会说粤语或中文的司机？"), a: t("{CONFIRM} 詢價時告知需要的語言，我們會依排班回覆可安排的司機，供應情況請填寫。", "{CONFIRM} お問い合わせ時にご希望の言語をお知らせください。シフトに応じて手配します。", "{CONFIRM} Tell us the language you need when inquiring; we arrange a driver based on availability.", "{CONFIRM} 询价时告诉我们需要的语言，我们会根据排班回复可安排的司机，供应情况请填写。") },
        { q: t("可以加購餐廳、溫泉或門票嗎？", "レストラン・温泉・チケットも手配できますか？", "Can I add restaurants, onsen or tickets?", "可以加订餐厅、温泉或门票吗？"), a: t("{CONFIRM} 可以，詳見「旅途禮賓」專區；代訂手續費與範圍請填寫。", "{CONFIRM} 可能です。「旅のコンシェルジュ」をご覧ください。手数料と範囲を記入してください。", "{CONFIRM} Yes — see the Concierge section; add your fees and scope.", "{CONFIRM} 可以，详见“旅途礼宾”板块；代订手续费与范围请填写。") }
      ]
    },

    /* ---------- 7.5 行程快速詢價單生成器（純前端：只組合文字，不報價、不送出任何資料） ----------
       · 想改按鈕/選項文字：改下面的 t("繁中","日文","英文","簡中")。選項的 id（如 "alphard"）不要改。
       · 預覽文案由 preview 區塊的句子組合而成；不要在裡面寫價格。 */
    builder: {
      eyebrow: t("QUICK INQUIRY", "QUICK INQUIRY", "QUICK INQUIRY", "QUICK INQUIRY"),
      title: t("行程快速詢價單", "旅程かんたん見積依頼", "Quick inquiry builder", "行程快速询价单"),
      intro: t("勾選條件，信箋即時寫好詢價文案（可切換繁中／簡中／日文／英文）；一鍵複製後貼到 LINE / Messenger 即可。本工具只組合文字，不會送出任何資料。", "条件を選ぶと、レターに問い合わせ文がリアルタイムで作成されます（繁体字・簡体字・日本語・英語に切替可）。コピーして LINE / Messenger に貼り付けるだけ。入力内容は送信されません。", "Pick your trip details and a ready-to-send message is written on the letter instantly (Traditional or Simplified Chinese, Japanese or English). Copy it into LINE / Messenger — nothing is submitted or stored.", "勾选条件，信笺会即时写好询价文案（可切换繁中／简中／日文／英文）；一键复制后粘贴到 LINE / Messenger 即可。本工具只组合文字，不会发送任何数据。"),
      ui: {
        date: t("出發日期", "出発日", "Departure date", "出发日期"),
        dateHint: t("可留空＝待定", "未定なら空欄のままで", "Leave empty if undecided", "可留空＝待定"),
        days: t("行程天數", "日数", "Trip length", "行程天数"),
        pax: t("乘車人數", "乗車人数", "Passengers", "乘车人数"),
        paxHint: t("10 人以上請洽", "10名様以上はご相談ください", "10 or more: please ask us", "10 人以上请咨询"),
        lug: t("28 吋大件行李", "28インチ大型荷物", "28-inch large suitcases", "28 寸大件行李"),
        lugHint: t("小件隨身包不用計入", "機内持ち込みサイズの小さな荷物は不要", "No need to count small carry-ons", "小件随身包不用计入"),
        car: t("偏好車型", "ご希望の車種", "Preferred vehicle", "偏好车型"),
        routes: t("想去的地方（可多選）", "行きたい場所（複数可）", "Where to go (multiple)", "想去的地方（可多选）"),
        extras: t("附加需求（可多選）", "追加の手配（複数可）", "Extras (multiple)", "附加需求（可多选）"),
        minus: t("減少", "減らす", "Decrease", "减少"),
        plus: t("增加", "増やす", "Increase", "增加"),
        previewEyebrow: t("LIVE PREVIEW", "LIVE PREVIEW", "LIVE PREVIEW", "LIVE PREVIEW"),
        previewTitle: t("詢價文案預覽", "問い合わせ文プレビュー", "Message preview", "询价文案预览"),
        copy: t("一鍵複製詢價文案", "問い合わせ文をコピー", "Copy inquiry text", "一键复制询价文案"),
        copied: t("已複製 ✓", "コピーしました ✓", "Copied ✓", "已复制 ✓"),
        copiedStatus: t("已複製，請貼到 LINE / Messenger 對話框。", "コピーしました。LINE / Messenger のトークに貼り付けてください。", "Copied — paste it into your LINE / Messenger chat.", "已复制，请粘贴到 LINE / Messenger 对话框。"),
        copyFail: t("無法自動複製，請長按預覽文字手動複製。", "自動コピーできませんでした。プレビューを長押しして手動でコピーしてください。", "Could not copy automatically — please select the text and copy manually.", "无法自动复制，请长按预览文字手动复制。"),
        reset: t("重置條件", "条件をリセット", "Reset", "重置条件"),
        open: t("打開 LINE / Messenger 聯繫", "LINE / Messenger で連絡する", "Open LINE / Messenger", "打开 LINE / Messenger 联系"),
        disclaimer: t("正式報價與車況將由專人於 LINE / Messenger 核實回覆，本工具不產生自動即時報價。", "正式なお見積りと車両の空き状況は、担当者が LINE / Messenger で確認のうえご返信します。本ツールは自動で即時見積りを出すものではありません。", "Official quotes and vehicle availability are confirmed by our staff and replied to on LINE / Messenger. This tool does not generate automatic instant quotes.", "正式报价与车辆情况将由专人在 LINE / Messenger 核实后回复，本工具不会自动生成即时报价。"),
        modalLabel: t("目前的詢價文案（可複製）", "現在の問い合わせ文（コピー可）", "Your current inquiry text (copyable)", "当前的询价文案（可复制）"),
        modalCtx: t("行程快速詢價單", "旅程かんたん見積依頼", "Quick inquiry builder", "行程快速询价单"),
        fill: t("帶入詢價單", "見積依頼に反映", "Add to builder", "填入询价单"),
        filled: t("已帶入詢價單：", "見積依頼に反映しました：", "Added to the builder: ", "已填入询价单："),
        /* v5 新增：摘要語言切換、其他需求、複製印章、參考容量提示 */
        outLang: t("摘要語言", "文面の言語", "Summary in", "文案语言"),
        outLangHint: t("可產生繁中／簡中／日文／英文四種版本，方便直接傳給日方司機或旅伴", "繁体字・簡体字・日本語・英語の4通りで作成できます", "Generate the message in Traditional or Simplified Chinese, Japanese or English", "可生成繁中／简中／日文／英文四种版本，方便直接发给日方司机或同行旅伴"),
        note: t("其他需求（選填）", "その他のご要望（任意）", "Other requests (optional)", "其他需求（选填）"),
        notePh: t("例如：航班號、上車地點、想去的餐廳……", "例：便名・乗車場所・行きたいお店など", "e.g. flight number, pickup point, restaurants you'd like", "例如：航班号、上车地点、想去的餐厅……"),
        noteHint: t("最多 160 字，會一併寫進詢價文案", "160文字まで。問い合わせ文に反映されます", "Up to 160 characters — added to your message", "最多 160 字，会一并写进询价文案"),
        seal: t("已複製", "コピー済", "COPIED", "已复制"),
        /* 參考容量提示：{car}{pax}{lug} 會自動換成車型與上面 capacity 的數字；只是參考，不是保證 */
        capHint: t("參考：{car} 約可載 {pax} 位、{lug} 件大行李；超出時建議改選更大車型或「請專員推薦」（以實際派車為準）。", "参考：{car} は約{pax}名・大型荷物{lug}個まで。超える場合は大きめの車種か「おまかせ」をご検討ください（実際の配車により異なります）。", "For reference, the {car} takes about {pax} guests and {lug} large suitcases. For more, pick a larger vehicle or let us recommend one (subject to the actual vehicle).", "参考：{car} 约可载 {pax} 位乘客、{lug} 件大行李；超出时建议改选更大的车型或“请专员推荐”（以实际派车为准）。")
      },
      days: [
        { id: "d1", label: t("1日", "1日", "1 day", "1天"), text: t("1 日", "1日間", "1 day", "1 天") },
        { id: "d2", label: t("2日", "2日", "2 days", "2天"), text: t("2 日", "2日間", "2 days", "2 天") },
        { id: "d3", label: t("3日", "3日", "3 days", "3天"), text: t("3 日", "3日間", "3 days", "3 天") },
        { id: "d45", label: t("4–5日", "4〜5日", "4–5 days", "4–5天"), text: t("4–5 日", "4〜5日間", "4–5 days", "4–5 天") },
        { id: "d6", label: t("6日以上", "6日以上", "6+ days", "6天以上"), text: t("6 日以上", "6日以上", "6+ days", "6 天以上") }
      ],
      cars: [
        { id: "alphard", label: t("Alphard", "Alphard", "Alphard", "Alphard"), text: t("Toyota Alphard", "トヨタ アルファード（Alphard）", "Toyota Alphard", "Toyota Alphard（埃尔法）") },
        { id: "hiace", label: t("HiAce", "HiAce", "HiAce", "HiAce"), text: t("Toyota HiAce", "トヨタ ハイエース（HiAce）", "Toyota HiAce", "Toyota HiAce（海狮）") },
        { id: "bus", label: t("中型・大型巴士（籌備諮詢）", "中型・大型バス（準備中・ご相談）", "Midsize / large coach (in preparation)", "中型・大型巴士（筹备中可咨询）"), text: t("中型／大型巴士（籌備中，先行諮詢）", "中型・大型バス（準備中のため、まずはご相談）", "Midsize / large coach (in preparation — inquiry only)", "中型／大型巴士（筹备中，先行咨询）") },
        { id: "advisor", label: t("請專員推薦", "おまかせ（提案希望）", "Let you recommend", "请专员推荐"), text: t("請專員依人數與行李推薦", "人数・荷物に合わせておすすめをお願いします", "Please recommend one for our party and luggage", "请专员根据人数与行李推荐") }
      ],
      routes: [
        { id: "fuji", label: t("富士山・河口湖", "富士山・河口湖", "Mt. Fuji & Lake Kawaguchi", "富士山・河口湖"), text: t("富士山・河口湖", "富士山・河口湖", "Mt. Fuji & Lake Kawaguchi", "富士山・河口湖") },
        { id: "hakone", label: t("箱根溫泉", "箱根温泉", "Hakone onsen", "箱根温泉"), text: t("箱根溫泉", "箱根温泉", "Hakone onsen", "箱根温泉") },
        { id: "tokyo", label: t("東京市區", "東京市内", "Tokyo city", "东京市区"), text: t("東京市區", "東京市内", "Tokyo city", "东京市区") },
        { id: "airport", label: t("成田・羽田機場接送", "成田・羽田 空港送迎", "Narita / Haneda transfer", "成田・羽田机场接送"), text: t("成田・羽田機場接送", "成田・羽田 空港送迎", "Narita / Haneda airport transfer", "成田・羽田机场接送") },
        { id: "custom", label: t("其他客製行程", "その他オーダーメイド", "Other custom trip", "其他定制行程"), text: t("其他客製行程", "その他オーダーメイドの行程", "Other custom itinerary", "其他定制行程") }
      ],
      extras: [
        { id: "meet", label: t("機場舉牌接機", "空港でのお出迎え", "Airport name-board pickup", "机场举牌接机"), text: t("機場舉牌接機", "空港での名前ボードお出迎え", "Airport name-board pickup", "机场举牌接机") },
        { id: "child", label: t("兒童安全座椅", "チャイルドシート", "Child safety seat", "儿童安全座椅"), text: t("兒童安全座椅", "チャイルドシート", "Child safety seat", "儿童安全座椅") },
        { id: "dining", label: t("餐廳預約代訂", "レストラン予約代行", "Restaurant booking", "餐厅预订代办"), text: t("餐廳預約代訂", "レストラン予約代行", "Restaurant booking", "餐厅预订代办") },
        { id: "onsen", label: t("溫泉旅館對接", "温泉旅館の手配", "Onsen ryokan arrangement", "温泉旅馆对接"), text: t("溫泉旅館對接", "温泉旅館の手配", "Onsen ryokan arrangement", "温泉旅馆对接") },
        { id: "ticket", label: t("景點門票代訂", "観光チケット手配", "Attraction tickets", "景点门票代订"), text: t("景點門票代訂", "観光チケットの手配", "Attraction tickets", "景点门票代订") },
        { id: "cantonese", label: t("粵語司機優先", "広東語ドライバー希望", "Cantonese-speaking driver", "优先安排粤语司机"), text: t("粵語司機優先", "広東語ドライバー希望", "Cantonese-speaking driver preferred", "优先安排粤语司机") }
      ],
      /* 預覽文案（逐行組合；{n} {y} {m} {d} 會自動替換）。這裡不要放價格。 */
      preview: {
        greet: t("您好，想向貴司詢問日本包車服務，我的條件如下：", "お世話になります。日本での貸切（チャーター）について、下記の条件でお見積りをお願いしたくご連絡しました。", "Hello, I would like to ask about a private charter in Japan. My details are below:", "您好，想向贵公司咨询日本包车服务，我的需求如下："),
        closing: t("請協助安排報價，謝謝！", "お見積りのご手配をお願いいたします。どうぞよろしくお願いいたします。", "Could you please arrange a quote? Thank you!", "请帮忙安排报价，谢谢！"),
        sep: t("：", "：", ": ", "："),
        listSep: t("、", "、", ", ", "、"),
        bullet: t("・", "・", "- ", "・"),
        lDate: t("出發日期", "出発日", "Departure date", "出发日期"),
        lDays: t("行程天數", "日数", "Trip length", "行程天数"),
        lPax: t("乘車人數", "人数", "Passengers", "乘车人数"),
        lLug: t("28 吋大件行李", "28インチ大型荷物", "28-inch large suitcases", "28 寸大件行李"),
        lCar: t("偏好車型", "希望車種", "Preferred vehicle", "偏好车型"),
        lRoutes: t("想去的地方", "行きたい場所", "Destinations", "想去的地方"),
        lExtras: t("附加需求", "追加手配", "Extras", "附加需求"),
        lNote: t("其他需求", "その他のご要望", "Other requests", "其他需求"),     // v5：「其他需求」有填才會出現這一行
        tbd: t("待定", "未定", "To be decided", "待定"),
        routeNone: t("待定（想請專員建議）", "未定（ご提案をお願いします）", "To be decided (your suggestions welcome)", "待定（希望专员给建议）"),
        extraNone: t("暫無", "特になし", "None", "暂无"),
        paxFmt: t("{n} 位", "{n}名", "{n}", "{n} 位"),
        pax9: t("9 位以上（10 人以上請洽）", "9名以上（10名様以上はご相談ください）", "9 or more (10+: please advise)", "9 位以上（10 人以上请咨询）"),
        lugFmt: t("{n} 件", "{n}個", "{n}", "{n} 件"),
        dateFmt: t("{y}年{m}月{d}日", "{y}年{m}月{d}日", "{mon} {d}, {y}", "{y}年{m}月{d}日"),
        monthsEn: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
      }
    },

    /* ---------- v1 線上詢價（彈窗表單 → 標準詢價摘要；純前端，不送出、不儲存任何資料） ----------
       · 摘要最後一段固定是派車網站可直接貼上的【景和标准线路 v1】，欄位名稱一律簡體（起点／途经／终点…），不要改。
       · 想改按鈕或欄位文字：改下面的 t("繁中","日文","英文","簡中")。選項 id（如 "line"）不要改。 */
    quote: {
      cta: t("線上詢價", "お問い合わせ・見積", "Get a Quote", "在线询价"),
      ctaShort: t("線上詢價", "お見積り", "Get a Quote", "在线询价"),        // 手機版頂部導航用的短字
      eyebrow: t("ONLINE QUOTE", "ONLINE QUOTE", "ONLINE QUOTE", "ONLINE QUOTE"),
      title: t("線上詢價", "オンライン見積依頼", "Request a quote", "在线询价"),
      intro: t("填好行程，網頁會立刻整理成「標準詢價摘要」，複製後貼到 LINE／微信，或用 Email 寄給我們即可。", "旅程を入力すると、その場で「見積依頼のまとめ」を作成します。コピーして LINE／WeChat に貼り付けるか、メールでお送りください。", "Fill in your trip and we'll instantly turn it into a tidy quote summary — copy it into LINE / WeChat, or send it to us by email.", "填好行程，网页会立即整理成“标准询价摘要”，复制后粘贴到 LINE／微信，或用 Email 发给我们即可。"),
      req: t("必填", "必須", "Required", "必填"),
      opt: t("選填", "任意", "Optional", "选填"),
      secTrip: t("行程", "旅程", "Trip", "行程"),
      secRoute: t("路線", "ルート", "Route", "路线"),
      secContact: t("聯絡方式", "連絡先", "Contact", "联系方式"),
      date: t("出發日期", "出発日", "Departure date", "出发日期"),
      days: t("天數", "日数", "Number of days", "天数"),
      daysNone: t("未定", "未定", "Not sure yet", "未定"),
      dayFmt: t("{n} 天", "{n}日間", "{n} days", "{n} 天"),
      dayFmt1: t("1 天", "1日", "1 day", "1 天"),
      dayMore: t("8 天以上", "8日以上", "8 days or more", "8 天以上"),
      start: t("開始時間", "開始時刻", "Start time", "开始时间"),
      end: t("結束時間", "終了時刻", "End time", "结束时间"),
      timeHint: t("不確定可留空", "未定なら空欄で", "Leave blank if unsure", "不确定可留空"),
      pax: t("人數", "人数", "Passengers", "人数"),
      paxUnit: t("位", "名", "guests", "位"),
      vehicle: t("期望車型", "ご希望の車種", "Preferred vehicle", "期望车型"),
      vehicleAdvisor: t("請專員推薦", "おまかせ（ご提案希望）", "Please recommend", "请专员推荐"),
      vehicleReserved: t("籌備中・可先諮詢", "準備中・ご相談可", "in preparation", "筹备中・可先咨询"),
      origin: t("起點", "出発地", "Pickup point", "起点"),
      originPh: t("例如：成田機場第 2 航廈、新宿的飯店", "例：成田空港 第2ターミナル、新宿のホテル", "e.g. Narita Airport Terminal 2, your hotel in Shinjuku", "例如：成田机场 2 号航站楼、新宿的酒店"),
      via: t("途經景點", "立ち寄り先", "Stops along the way", "途经景点"),
      viaPh: t("例如：河口湖 → 忍野八海（可多個，用「→」或逗號分隔）", "例：河口湖 → 忍野八海（複数可。「→」または読点で区切り）", "e.g. Lake Kawaguchi → Oshino Hakkai (several allowed, separate with → or commas)", "例如：河口湖 → 忍野八海（可填多个，用“→”或逗号分隔）"),
      dest: t("終點", "到着地", "Drop-off point", "终点"),
      destPh: t("例如：箱根湯本的溫泉旅館", "例：箱根湯本の温泉旅館", "e.g. your ryokan in Hakone-Yumoto", "例如：箱根汤本的温泉旅馆"),
      contactType: t("聯絡管道", "連絡方法", "Contact via", "联系渠道"),
      contactId: t("帳號或號碼", "ID・アドレス・番号", "ID, address or number", "账号或号码"),
      contactPh: {
        line: t("您的 LINE ID", "LINE ID", "Your LINE ID", "您的 LINE ID"),
        wechat: t("您的微信號", "WeChat ID", "Your WeChat ID", "您的微信号"),
        email: t("name@example.com", "name@example.com", "name@example.com", "name@example.com"),
        whatsapp: t("含國碼，例如 +852 9123 4567", "国番号から（例：+852 9123 4567）", "With country code, e.g. +852 9123 4567", "含国家代码，例如 +852 9123 4567"),
        phone: t("含國碼，例如 +886 912 345 678", "国番号から（例：+886 912 345 678）", "With country code, e.g. +886 912 345 678", "含国家代码，例如 +86 138 0000 0000")
      },
      /* 聯絡管道選項：label＝畫面顯示；std＝寫進標準線路「备注」的簡體名稱（派車網站看） */
      contactTypes: [
        { id: "line", label: t("LINE ID", "LINE ID", "LINE ID", "LINE ID"), std: "LINE" },
        { id: "wechat", label: t("微信", "WeChat（微信）", "WeChat", "微信"), std: "微信" },
        { id: "email", label: t("Email", "メール", "Email", "Email"), std: "Email" },
        { id: "whatsapp", label: t("WhatsApp", "WhatsApp", "WhatsApp", "WhatsApp"), std: "WhatsApp" },
        { id: "phone", label: t("電話", "電話", "Phone", "电话"), std: "电话" }
      ],
      note: t("備註", "備考", "Notes", "备注"),
      notePh: t("例如：航班號、兒童座椅、行李件數、想去的餐廳……", "例：便名・チャイルドシート・荷物の数・行きたいお店など", "e.g. flight number, child seats, luggage, restaurants you'd like", "例如：航班号、儿童安全座椅、行李件数、想去的餐厅……"),
      privacy: t("隱私說明：這張表只在您的瀏覽器裡整理文字，不會自動送出或儲存任何資料。請勿填寫密碼、身分證字號、信用卡或銀行帳戶等資訊。", "プライバシー：このフォームはお使いのブラウザ内で文章をまとめるだけで、自動送信・保存は一切しません。パスワード、身分証番号、クレジットカード・銀行口座などは入力しないでください。", "Privacy: this form only arranges text inside your browser — nothing is sent or stored automatically. Please do not enter passwords, ID numbers, or card or bank details.", "隐私说明：这张表只在您的浏览器里整理文字，不会自动发送或保存任何数据。请勿填写密码、身份证号、银行卡或银行账户等信息。"),
      submit: t("產生詢價摘要", "見積依頼のまとめを作成", "Create my quote summary", "生成询价摘要"),
      errSummary: t("還有 {n} 個欄位需要補填，請檢查標紅的地方。", "未入力・要確認の項目が {n} 件あります。赤く表示された項目をご確認ください。", "{n} field(s) need your attention — please check the ones marked in red.", "还有 {n} 个栏位需要补填，请检查标红的地方。"),
      errRequired: t("這一欄必填", "この項目は必須です", "This field is required", "这一栏必填"),
      errDatePast: t("出發日期不能早於今天", "出発日は本日以降を選んでください", "Please choose today or a later date", "出发日期不能早于今天"),
      errPax: t("請填 1–60 之間的人數", "1〜60 の人数を入力してください", "Please enter a number from 1 to 60", "请填写 1–60 之间的人数"),
      errEmail: t("Email 格式看起來不正確", "メールアドレスの形式をご確認ください", "That email address doesn't look right", "Email 格式看起来不正确"),
      sumEyebrow: t("QUOTE SUMMARY", "QUOTE SUMMARY", "QUOTE SUMMARY", "QUOTE SUMMARY"),
      sumTitle: t("標準詢價摘要", "見積依頼のまとめ", "Your quote summary", "标准询价摘要"),
      sumIntro: t("請確認內容無誤，再一鍵複製貼到 LINE／微信，或用 Email 寄出。", "内容をご確認のうえ、コピーして LINE／WeChat に貼り付けるか、メールでお送りください。", "Check the details, then copy them into LINE / WeChat or send them by email.", "请确认内容无误，再一键复制粘贴到 LINE／微信，或用 Email 发送。"),
      sumDate: t("出發日期", "出発日", "Date", "出发日期"),
      sumDays: t("天數", "日数", "Days", "天数"),
      sumTime: t("時間", "時間", "Time", "时间"),
      sumPax: t("人數", "人数", "Passengers", "人数"),
      sumVehicle: t("車型", "車種", "Vehicle", "车型"),
      sumRoute: t("路線", "ルート", "Route", "路线"),
      sumContact: t("聯絡方式", "連絡先", "Contact", "联系方式"),
      sumNote: t("備註", "備考", "Notes", "备注"),
      none: t("（未填）", "（未記入）", "(not provided)", "（未填）"),
      textLabel: t("要傳給我們的完整文字", "送信用の全文", "Full text to send us", "要发给我们的完整文字"),
      stdNote: t("最後一段【景和标准线路 v1】是派車系統的標準格式，欄位名稱請勿修改。", "最後の【景和标准线路 v1】は配車システム用の標準書式です。項目名は変更しないでください。", "The final 【景和标准线路 v1】 block is our dispatch system's standard format — please don't edit its field names.", "最后一段【景和标准线路 v1】是派车系统的标准格式，栏位名称请勿修改。"),
      copy: t("一鍵複製（貼到 LINE／微信）", "コピーする（LINE／WeChat 用）", "Copy (for LINE / WeChat)", "一键复制（粘贴到 LINE／微信）"),
      copied: t("已複製！請貼到 LINE 或微信對話框", "コピーしました。LINE または WeChat に貼り付けてください", "Copied! Paste it into LINE or WeChat", "已复制！请粘贴到 LINE 或微信对话框"),
      copyFail: t("瀏覽器不允許自動複製，已幫您選取全文，請長按或按 Ctrl+C 手動複製。", "自動コピーできませんでした。全文を選択しましたので、長押しまたは Ctrl+C でコピーしてください。", "Your browser blocked automatic copying. The text is selected — long-press or press Ctrl+C to copy it.", "浏览器不允许自动复制，已为您选中全文，请长按或按 Ctrl+C 手动复制。"),
      mail: t("用 Email 寄送", "メールで送る", "Send by email", "用 Email 发送"),
      mailNoAddr: t("公司信箱尚未設定：開啟郵件程式後，請自行填寫收件人。", "当社のメールアドレスは準備中です。メールアプリで宛先をご入力ください。", "Our email address isn't set up yet — please add the recipient in your mail app.", "公司邮箱尚未设置：打开邮件程序后，请自行填写收件人。"),
      mailSubject: t("景和トラベル 線上詢價｜{date}｜{pax} 位", "景和トラベル お見積り依頼｜{date}｜{pax}名", "Jinghe Travel quote request | {date} | {pax} guests", "景和トラベル 在线询价｜{date}｜{pax} 位"),
      edit: t("返回修改", "修正する", "Edit details", "返回修改"),
      restart: t("清空重填", "最初から入力", "Start over", "清空重填"),
      close: t("關閉", "閉じる", "Close", "关闭"),
      /* 複製出去的文字開頭兩行（跟網頁語言走；不要用「人數：」「備註：」這類冒號開頭的寫法，以免被派車網站誤讀） */
      textHead: t("【景和トラベル｜線上詢價】", "【景和トラベル｜お見積り依頼】", "【Jinghe Travel | Quote request】", "【景和トラベル｜在线询价】"),
      textGreet: t("您好，我想詢問日本包車，以下是我的行程需求（最後一段為派車系統標準格式）。", "お世話になります。日本での貸切について、下記の内容でお見積りをお願いいたします（最後の段落は配車システム用の標準書式です）。", "Hello, I'd like a quote for a private charter in Japan. My trip details are below (the last block is in your dispatch system's standard format).", "您好，我想咨询日本包车，以下是我的行程需求（最后一段为派车系统标准格式）。"),
      weekdays: { zh: ["週日", "週一", "週二", "週三", "週四", "週五", "週六"], ja: ["日", "月", "火", "水", "木", "金", "土"], en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], cn: ["周日", "周一", "周二", "周三", "周四", "周五", "周六"] },
      dateFmt: t("{y}年{m}月{d}日（{w}）", "{y}年{m}月{d}日（{w}）", "{w}, {mon} {d}, {y}", "{y}年{m}月{d}日（{w}）")
    },

    /* ---------- 8. 底部轉化區、聯絡方式、法定資訊 ---------- */
    cta: {
      eyebrow: t("BEGIN YOUR JOURNEY", "BEGIN YOUR JOURNEY", "BEGIN YOUR JOURNEY", "BEGIN YOUR JOURNEY"),
      title: t("告訴我們您想去的地方，\n其餘交給我們。", "行きたい場所を教えてください。\n残りはお任せください。", "Tell us where you wish to go.\nLeave the rest to us.", "告诉我们您想去的地方，\n其余交给我们。"),
      desc: t("加入 LINE 或 Messenger，用中文或粵語直接詢價。", "LINE または Messenger から、中国語・広東語でお気軽にご相談を。", "Message us on LINE or Messenger in Chinese or Cantonese.", "添加 LINE 或 Messenger，用中文或粤语直接询价。")
    },

    /* 聯絡管道：url 留空 = 按鈕會提示「連結尚未設定」。填上真實連結即自動生效。 */
    contact: {
      line: { label: "LINE", url: "", handle: "{TBD}", qr: IMG + "qr-line.svg" },
      messenger: { label: "Messenger", url: "", handle: "{TBD}", qr: IMG + "qr-messenger.svg" },
      whatsapp: { label: "WhatsApp", url: "", handle: "{TBD}" },
      email: { label: "Email", url: "", handle: "{TBD}", address: "" },   // address＝公司收件信箱（例如 "info@example.jp"）；填了之後「線上詢價」的 Email 按鈕會自動帶入收件人，留空＝不帶收件人
      hours: t("營業時間 {TBD}", "営業時間 {TBD}", "Hours {TBD}", "营业时间 {TBD}"),
      legal: [
        { k: t("公司名稱（日本法人名）", "会社名(法人名)", "Company name (legal)", "公司名称（日本法人名称）"), v: "{TBD}" },
        { k: t("所在地", "所在地", "Address", "所在地"), v: "{TBD}" },
        { k: t("一般乗用旅客自動車運送事業 許可編號", "一般乗用旅客自動車運送事業 許可番号", "General passenger vehicle transport license no.", "一般乘用旅客汽车运输事业 许可编号"), v: "{TBD}" },
        { k: t("運行管理者", "運行管理者", "Operations manager", "运行管理者"), v: "{TBD}" },
        { k: t("電話", "電話", "Phone", "电话"), v: "{TBD}" }
      ]
    },

    /* ---------- 詢價話術範本（{ctx} 會自動換成車型或路線名稱） ---------- */
    inquiry: {
      template: t(
        "您好，我想詢價包車。\n・詢價項目：{ctx}\n・日期：\n・人數（大人／小孩）：\n・行李件數：\n・上車與下車地點：\n・其他需求（粵語司機、兒童座椅等）：",
        "お世話になります。貸切の見積りをお願いします。\n・内容：{ctx}\n・日付：\n・人数(大人／子ども)：\n・荷物の数：\n・乗車・降車場所：\n・その他(広東語ドライバー、チャイルドシートなど)：",
        "Hello, I would like a private charter quote.\n- Inquiry: {ctx}\n- Date:\n- Guests (adults / children):\n- Luggage:\n- Pickup and drop-off:\n- Other needs (Cantonese driver, child seat, etc.):", "您好，我想咨询包车报价。\n・咨询项目：{ctx}\n・日期：\n・人数（成人／儿童）：\n・行李件数：\n・上车与下车地点：\n・其他需求（粤语司机、儿童安全座椅等）：")
    }
  };
})();

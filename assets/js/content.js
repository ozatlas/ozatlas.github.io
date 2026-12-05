/* =========================================================
   OzAtlas content registry — 内容登记表
   Register every analysis and tool here ONCE.
   Home page, list pages, filters and "related" links are built from this file.
   每篇分析 / 每个工具在这里登记一次，首页、列表、筛选、相关链接都会自动生成。
   ========================================================= */
window.OZ = {

  /* Topic labels 主题标签 */
  topics: {
    housing:     { en: "Housing",            zh: "住房" },
    population:  { en: "Population",         zh: "人口" },
    transport:   { en: "Transport",          zh: "交通" },
    education:   { en: "Education",          zh: "教育" },
    work:        { en: "Work & Income",      zh: "就业与收入" },
    health:      { en: "Health & Services",  zh: "健康与服务" },
    environment: { en: "Environment",        zh: "环境" },
    community:   { en: "Community",          zh: "社区生活" }
  },

  /* Region labels 地区标签 */
  regions: {
    australia: { en: "Australia", zh: "全澳" },
    nsw: { en: "NSW", zh: "新南威尔士" }, vic: { en: "VIC", zh: "维多利亚" }, qld: { en: "QLD", zh: "昆士兰" },
    wa:  { en: "WA",  zh: "西澳" },        sa:  { en: "SA",  zh: "南澳" },        tas: { en: "TAS", zh: "塔斯马尼亚" },
    act: { en: "ACT", zh: "首都领地" },    nt:  { en: "NT",  zh: "北领地" },
    sydney: { en: "Sydney", zh: "悉尼" }, melbourne: { en: "Melbourne", zh: "墨尔本" }, brisbane: { en: "Brisbane", zh: "布里斯班" }
  },

  /* Tool platform labels 工具平台 */
  platforms: {
    windows: { en: "Windows", zh: "Windows" },
    mac:     { en: "macOS",   zh: "macOS" },
    web:     { en: "Web",     zh: "网页版" },
    mobile:  { en: "Mobile",  zh: "手机" }
  },

  /* ---------- Analyses 分析 ----------
     id       = folder name under /analysis/ (and /zh/analysis/)
     featured = true → shown in the home page "Featured" block
     tools    = ids of related tools (the tool page links back automatically)  */
  analyses: [
    /* Add analyses here — see templates/analysis/ in the project folder. */
  ],

  /* ---------- Tools 工具 ----------
     id       = folder name under /tools/ (and /zh/tools/)
     download = GitHub Releases link (upload the file in Releases first)  */
  tools: [
    {
      id: "subtitle-display",
      iconImg: "icon.png",
      name:    { en: "Subtitle Display", zh: "字幕显示器" },
      summary: { en: "Shows a Sunflower session's live English transcript and translation as bilingual captions on top of any window.",
                 zh: "把 Sunflower 会场的英文识别和翻译实时显示成双语桌面字幕，显示在所有窗口之上。" },
      platforms: ["windows"],
      topics: ["community"],
      version: "1.2.0",
      date: "2026-12-04",
      download: "https://github.com/ozatlas/ozatlas.github.io/releases/download/subtitle-display-v1.2.0/SubtitleDisplay-Setup-1.2.0.exe"
    },
    {
      id: "live-subtitle",
      iconImg: "icon.png",
      name:    { en: "Live Subtitle", zh: "Live Subtitle 实时字幕" },
      summary: { en: "Offline, real-time English captions on top of any window — from a microphone or the computer's own sound.",
                 zh: "离线实时英文字幕，显示在所有窗口之上——支持麦克风和电脑播放的声音。" },
      platforms: ["windows"],
      topics: ["community"],
      version: "1.0.0",
      date: "2026-12-04",
      download: "https://github.com/ozatlas/ozatlas.github.io/releases/download/live-subtitle-v1.0.0/LiveSubtitle-Setup-1.0.0.exe"
    }
  ]
};

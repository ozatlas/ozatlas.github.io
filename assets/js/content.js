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

  /* ---------- Profile 个人信息 ---------- */
  profile: {
    name:     { en: "Philip", zh: "Philip" },
    orcid:    "https://orcid.org/0009-0008-1880-293X",
    github:   "https://github.com/lofophil",
    linkedin: "https://www.linkedin.com/in/fei-liu-766a013b2",
    datacite: "https://commons.datacite.org/orcid.org/0009-0008-1880-293X",
    email:    "lofocdut@gmail.com",    /* shown on Home, Research, About and in the footer; empty = hidden */
    kofi:     "https://ko-fi.com/ozatlas"     /* optional tips for the free tools — the only official support link */
  },

  /* ---------- Research themes 研究方向 ---------- */
  themes: {
    erosion:   { en: "Soil erosion & land degradation", zh: "土壤侵蚀与土地退化",
                 desc: { en: "How roads, grazing, construction and land cover drive soil loss — from the Qinghai–Tibet Plateau to New South Wales.",
                         zh: "道路、放牧、工程建设和地表覆盖如何影响土壤流失——从青藏高原到新南威尔士。" } },
    ecology:   { en: "Ecological assessment", zh: "生态评估",
                 desc: { en: "Ecological resilience, habitat quality and landscape connectivity in fragile mountain and plateau regions.",
                         zh: "脆弱山区和高原地区的生态韧性、生境质量与景观连通性。" } },
    rsai:      { en: "Remote sensing & AI", zh: "遥感与人工智能",
                 desc: { en: "Image segmentation, deep learning and Earth-observation foundation models.",
                         zh: "影像分割、深度学习和地球观测基础模型。" } },
    ecosystem: { en: "Ecosystem modelling", zh: "生态系统模型",
                 desc: { en: "Testing where vegetation models go wrong — and finding out why.",
                         zh: "检验植被模型在哪里出错，并找出原因。" } },
    education: { en: "Education research & NLP", zh: "教育研究与自然语言处理",
                 desc: { en: "Open tools that apply language models and bibliometrics to Chinese education data.",
                         zh: "用大语言模型和文献计量方法分析中文教育数据的开源工具。" } }
  },

  /* ---------- Study areas 研究区 (home-page globe + research filter) ----------
     research items carry area = key below; items without a mapped study area have none  */
  studyAreas: {
    qtp: { en: "Qinghai–Tibet Plateau", zh: "青藏高原", note: { en: "Three-River Source · northern Qinghai · Qilian Mountains · south-eastern margin", zh: "三江源 · 青海北部 · 祁连山 · 高原东南缘" } },
    nsw: { en: "New South Wales", zh: "新南威尔士州", note: { en: "Eastern NSW · Sydney", zh: "新州东部 · 悉尼" } },
    qld: { en: "Queensland", zh: "昆士兰州", note: { en: "OzFlux towers · AusEFlux", zh: "OzFlux 通量塔 · AusEFlux" } },
    chengdu: { en: "Chengdu, Sichuan", zh: "四川成都", note: { en: "Education research data", zh: "教育研究数据" } }
  },

  /* ---------- Research outputs 研究成果 ----------
     type  = paper (journal article) | software (archived with a DOI) | code (GitHub repository)
     theme = key in themes · area = key in studyAreas · first = true when Fei Liu (Philip) is first author
     featured = true → shown in the home page "Featured research" block  */
  research: [
    {
      id: "ldd2026-roads", type: "paper", theme: "erosion", area: "qtp", date: "2026-08-06", first: true, featured: true,
      title: "Impact of Road Network Development on the Spatiotemporal Soil Erosion in the Three-River Source Region",
      titleZh: "道路网络发展对三江源区土壤侵蚀时空变化的影响",
      authors: "Fei Liu, Longxi Cao, Lilei Wu, Yunqi Zeng",
      venue: "Land Degradation & Development", cite: "37(15): 11207–11222",
      doi: "10.1002/ldr.70829",
      methods: ["RUSLE", "SOM", "PLS-SEM"],
      summary: { en: "Soil loss for 2014–2022 (RUSLE), five erosion clusters along the road network (self-organising map) and structural equation modelling show that road expansion and grazing amplified erosion at first, while slope protection, drainage, fencing and rotational grazing later offset it.",
                 zh: "用 RUSLE 估算 2014–2022 年土壤侵蚀，用自组织映射划分路网区五类侵蚀格局，再用结构方程模型分析驱动机制：道路扩张和放牧在前期共同加剧侵蚀，护坡、排水、围栏和轮牧等措施在中后期明显抵消了这种影响。" }
    },
    {
      id: "sust2025-resilience", type: "paper", theme: "ecology", area: "qtp", date: "2025-06-12", first: true, featured: true,
      title: "Ecological Resilience Assessment and Scenario Simulation Considering Habitat Suitability, Landscape Connectivity, and Landscape Diversity",
      titleZh: "考虑生境适宜性、景观连通性与景观多样性的生态韧性评估及情景模拟",
      authors: "Fei Liu, Hong Huang, Fangsen Lei, Ning Liang, Longxi Cao",
      venue: "Sustainability", cite: "17(12): 5436",
      doi: "10.3390/su17125436",
      methods: ["Grid assessment", "FLUS"],
      summary: { en: "A resilience framework built from habitat suitability, landscape connectivity and diversity finds a 6% decline in northern Qinghai over 2000–2020. FLUS land-use scenarios project a further fall by 2030 of 23% if trends continue, but only 14% with ecological protection.",
                 zh: "以生境适宜性、景观连通性和景观多样性构建生态韧性评估框架：青海北部 2000–2020 年生态韧性下降 6%。FLUS 土地利用情景模拟显示，到 2030 年惯性发展情景下再降 23%，生态保护情景下只降 14%。" }
    },
    {
      id: "land2024-parcels", type: "paper", theme: "rsai", area: "qtp", date: "2024-01-30", first: true,
      title: "Automatic Extraction for Land Parcels Based on Multi-Scale Segmentation",
      titleZh: "基于多尺度分割的地块自动提取",
      authors: "Fei Liu, Huizhong Lu, Lilei Wu, Rui Li, Xinjun Wang, Longxi Cao",
      venue: "Land", cite: "13(2): 158",
      doi: "10.3390/land13020158",
      methods: ["Multi-scale segmentation", "Hydrological analysis"],
      summary: { en: "In Xinghai County, Qinghai, multi-scale segmentation separates slopes from channels, unlike catchment units from hydrological analysis — giving 5 parcel types at meso scale and 15 at micro scale, for erosion and landslide-risk analysis.",
                 zh: "以青海兴海县为例：与水文分析得到的汇水单元不同，多尺度分割能把坡面和沟道分成独立单元——中尺度划分出 5 类地块、微尺度 15 类，可用于土壤侵蚀和滑坡风险分析。" }
    },
    {
      id: "land2024-sediment", type: "paper", theme: "erosion", area: "qtp", date: "2024-08-19",
      title: "Spatiotemporal Variations in Fingerprinting Sediment Sources in a Watershed Disturbed by Construction",
      titleZh: "工程建设扰动流域泥沙来源指纹识别的时空变化",
      authors: "Baicheng Zhu, Longxi Cao, Sen Yang, Heping Pan, Fei Liu, Yaping Kong",
      venue: "Land", cite: "13(8): 1314",
      doi: "10.3390/land13081314",
      methods: ["Sediment fingerprinting"],
      summary: { en: "Sediment fingerprinting (Na₂O, Li, Sr, Ce) shows the share of sediment from spoil heaps and exposed slopes rising from 27% to 41% between 2022 and 2023, although they cover less than 0.3% of the catchment.",
                 zh: "泥沙指纹识别（Na₂O、Li、Sr、Ce）显示：弃土堆和裸露边坡面积不到流域的 0.3%，但其泥沙贡献率在 2022–2023 年从 27% 上升到 41%。" }
    },
    {
      id: "land2023-habitat", type: "paper", theme: "ecology", area: "qtp", date: "2023-01-06",
      title: "Assessment of Topographic Effect on Habitat Quality in Mountainous Area Using InVEST Model",
      titleZh: "基于 InVEST 模型的山区地形对生境质量影响评估",
      authors: "Qing Xiang, Aike Kan, Xiaoxiang Yu, Fei Liu, Hong Huang, Wei Li, Rong Gao",
      venue: "Land", cite: "12(1): 186",
      doi: "10.3390/land12010186",
      methods: ["InVEST", "Mann–Kendall"],
      summary: { en: "Habitat quality for 2000–2020 declined significantly on 22% of the area, mostly at high elevation; low-lying land improved under natural-forest protection and farmland-to-forest programmes.",
                 zh: "2000–2020 年 22% 的区域生境质量显著下降，主要在高海拔地区；低海拔地区受天然林保护、退耕还林等工程带动明显改善。" }
    },
    {
      id: "lpj-guess-gpp-bias", type: "software", theme: "ecosystem", area: "qld", date: "2026-08-24", first: true, featured: true,
      title: "Diagnosing GPP Prediction Bias in LPJ-GUESS (C–N) over Queensland, Australia: analysis pipeline",
      titleZh: "诊断 LPJ-GUESS（碳氮版）在昆士兰的 GPP 预测偏差：分析流程",
      authors: "Fei Liu",
      venue: "Zenodo", cite: "v1.1.0",
      doi: "10.5281/zenodo.21509525",
      code: "https://github.com/lofophil/lpj-guess-gpp-bias",
      methods: ["SHAP", "Causal discovery (FCI)", "Double ML"],
      summary: { en: "Compares the vegetation model's gross primary productivity with AusEFlux and 7 OzFlux towers, attributes the bias with stratified SHAP, then traces it inside the model: the signal breaks at plant nitrogen uptake, so productive forests are under-predicted.",
                 zh: "把植被模型模拟的总初级生产力与 AusEFlux 和 7 个 OzFlux 通量塔对比，用分层 SHAP 归因偏差，再在模型内部追踪原因：信号在植物氮吸收环节断开，导致高生产力森林被低估。" }
    },
    {
      id: "nsw-cfactor-ai", type: "code", theme: "erosion", area: "nsw", date: "2026-05-21", first: true, featured: true,
      title: "NSW C-Factor AI: deep-learning downscaling of the RUSLE C-factor to 10 m with Sentinel-2",
      titleZh: "NSW C 因子 AI：用 Sentinel-2 和深度学习把 RUSLE C 因子降尺度到 10 米",
      authors: "Fei Liu",
      venue: "GitHub",
      code: "https://github.com/lofophil/C-NSW-factor-AI",
      methods: ["U-Net", "Sentinel-2", "RUSLE"],
      summary: { en: "A U-Net (ResNet-34) maps the RUSLE cover-management factor from 500 m MODIS-based products to 10 m Sentinel-2 across eastern New South Wales — R² 0.82 on test data, against 0.60 for random forest.",
                 zh: "用 U-Net（ResNet-34）把 RUSLE 覆盖与管理因子从 500 米（MODIS）降尺度到 10 米（Sentinel-2），覆盖新南威尔士东部——测试集 R² 0.82，随机森林为 0.60。" }
    },
    {
      id: "geo-foundation-experiments", type: "code", theme: "rsai", area: "nsw", date: "2025-12-01", first: true,
      title: "Earth-observation foundation models: Prithvi, Clay and SAM2 on Sydney imagery",
      titleZh: "地球观测基础模型实验：在悉尼影像上测试 Prithvi、Clay 和 SAM2",
      authors: "Fei Liu",
      venue: "GitHub",
      code: "https://github.com/lofophil/geo-foundation-experiments",
      methods: ["LoRA", "Few-shot", "Zero-shot"],
      summary: { en: "Three ways to use foundation models compared on Sentinel-2 imagery: LoRA fine-tuning of Prithvi for erosion segmentation (IoU 0.64 with 1.5% of parameters trained), Clay few-shot classification (90% with 10 samples) and SAM2 zero-shot segmentation.",
                 zh: "在 Sentinel-2 影像上比较基础模型的三种用法：Prithvi + LoRA 微调做侵蚀分割（只训练 1.5% 参数，IoU 0.64）、Clay 少样本分类（10 个样本准确率 90%）、SAM2 零样本分割。" }
    },
    {
      id: "edu-interview-nlp", type: "software", theme: "education", area: "chengdu", date: "2026-07-23", first: true,
      title: "Chinese Education Interview Sentiment Analysis System: an NLP pipeline for curriculum reform research",
      titleZh: "中文教育访谈情感分析系统：面向课程改革研究的 NLP 流程",
      authors: "Fei Liu",
      venue: "Zenodo",
      doi: "10.5281/zenodo.21510064",
      code: "https://github.com/lofophil/edu-interview-nlp",
      methods: ["Qwen2.5-7B", "Rule engine", "Co-occurrence network"],
      summary: { en: "A locally run Qwen2.5-7B model plus a rule engine classifies interview text by dimension and sentiment for six respondent roles, and draws co-occurrence networks — no data leaves the computer.",
                 zh: "本地运行的 Qwen2.5-7B 加规则引擎，按六类受访者角色对访谈文本做维度分类和情感判断，并绘制共现网络——数据不离开本机。" }
    },
    {
      id: "edu-report-summarizer", type: "software", theme: "education", area: "chengdu", date: "2026-07-22", first: true,
      title: "EduReport-Summarizer: structured abstract extraction from Chinese educational research reports via QLoRA",
      titleZh: "EduReport-Summarizer：用 QLoRA 微调模型提取中文教育科研报告的结构化摘要",
      authors: "Fei Liu",
      venue: "Zenodo",
      doi: "10.5281/zenodo.21510448",
      code: "https://github.com/lofophil/edu-report-summarizer",
      methods: ["QLoRA", "Retrieval", "Qwen2.5-7B"],
      summary: { en: "A QLoRA fine-tuned Qwen2.5-7B with retrieval-based evidence selection writes five-section structured abstracts of Chinese education research reports.",
                 zh: "QLoRA 微调的 Qwen2.5-7B 结合检索式证据选择，为中文教育科研报告生成五段式结构化摘要。" }
    },
    {
      id: "teacher-research-analytics", type: "software", theme: "education", area: "chengdu", date: "2026-07-21", first: true,
      title: "Teacher Research Analytics Toolkit: bibliometric analysis of teacher research outputs in Chinese K-12 education",
      titleZh: "教师科研分析工具包：中国基础教育教师科研成果的文献计量分析",
      authors: "Fei Liu",
      venue: "Zenodo",
      doi: "10.5281/zenodo.21510361",
      code: "https://github.com/lofophil/teacher-research-analytics",
      methods: ["Bibliometrics", "Factor analysis", "Collaboration network"],
      summary: { en: "Converts teacher research records to Web of Science format, then maps topic evolution, topic factors and collaboration networks at regional and school level.",
                 zh: "把教师科研数据转换成 Web of Science 格式，在区域和学校两个层面分析主题演化、主题因子和合作网络。" }
    }
  ],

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
      id: "live-translate",
      iconImg: "icon.png",
      name:    { en: "Live Translate", zh: "实时翻译" },
      summary: { en: "Recognises English speech offline and translates it as the speaker talks — bilingual captions on screen and on phones via QR code.",
                 zh: "本机离线识别英文讲话，边说边翻译——双语字幕显示在大屏上，手机扫码也能看。" },
      platforms: ["windows"],
      topics: ["community"],
      version: "1.0.0",
      date: "2026-12-06",
      download: "https://github.com/ozatlas/ozatlas.github.io/releases/download/live-translate-v1.0.0/LiveTranslate-Setup-1.0.0.exe",
      highlights: { en: ["Fast draft while speaking, corrected final at each sentence end", "Phones scan a QR code — same Wi-Fi or from anywhere", "Claude, OpenAI, DeepSeek or DeepL — your own API key"],
                    zh: ["说话时先出草稿，每句结束后校正定稿", "手机扫码观看——同一 Wi-Fi 或任何地方", "Claude、OpenAI、DeepSeek 或 DeepL——使用你自己的 API 密钥"] }
    },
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
      download: "https://github.com/ozatlas/ozatlas.github.io/releases/download/subtitle-display-v1.2.0/SubtitleDisplay-Setup-1.2.0.exe",
      highlights: { en: ["English, translation or both — YouTube-style captions", "Keeps working with the browser minimised", "Stays above full-screen PowerPoint; runs from the tray"],
                    zh: ["英文、翻译或双语——YouTube 式字幕", "浏览器最小化后照常显示", "显示在全屏 PowerPoint 之上，在托盘后台运行"] }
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
      download: "https://github.com/ozatlas/ozatlas.github.io/releases/download/live-subtitle-v1.0.0/LiveSubtitle-Setup-1.0.0.exe",
      highlights: { en: ["Fully offline — audio never leaves the PC", "Microphone and/or the computer's own sound", "Stays above full-screen PowerPoint; runs from the tray"],
                    zh: ["完全离线——声音不离开电脑", "支持麦克风和/或电脑播放的声音", "显示在全屏 PowerPoint 之上，在托盘后台运行"] }
    }
  ]
};

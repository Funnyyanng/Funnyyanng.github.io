/* ==========================================================================
   Shawn Gong (龚煦洋) — Bilingual Content Dictionary & Research Memos
   All metrics and boundaries strictly verified against personal archive.
   ========================================================================== */

window.SITE_DATA = {
  i18n: {
    zh: {
      brandSub: "QUANT · AI WORKFLOWS",
      navRepos: "开源与报告",
      navResume: "履历与背景",
      navWorks: "研究与作品",
      navHonors: "竞赛与校园",
      navNotes: "思考与分享",
      navTop: "返回页首",
      primaryNav: "主要导航",
      sectionNav: "章节导航",
      switchLanguage: "Switch to English",
      switchLight: "切换为浅色主题",
      switchDark: "切换为深色主题",
      themeLight: "研报白",
      themeDark: "终端暗",

      heroKicker: "上海交通大学 · 金融学 & 计算机科学与技术双学位 · 2024–2028",
      heroTitle: "龚煦洋",
      heroSubtitle: "Shawn Gong — 策略与量化研究 · AI Agent 工作流",
      heroBio:
        "我关注量化因子、动态仓位和资本市场策略，也用 AI Agent 与 Codex Skills 整理投研和校园协作流程。这里收录我的实习经历、公开 GitHub 项目、研究报告和方法笔记。",
      btnGithub: "访问 GitHub 主页",
      btnCatl: "阅读宁德时代研报 PDF",
      btnCopyEmail: "复制联系邮箱",
      metaLocLabel: "常驻",
      metaLocVal: "上海",
      metaLangLabel: "语言",
      metaLangVal: "TOEFL 102 · 中/英",
      metaFocusLabel: "方向",
      metaFocusVal: "量化研究 / 策略研究 / AI 投研工程",

      surfaceLabel: "SVI IMPLIED VOLATILITY SURFACE · 交互示意",
      surfaceHint: "移动鼠标扰动偏度与曲率",
      surfaceDescription: "交互式三维隐含波动率曲面",

      kpi1Label: "紫杰私募 · 样本外回测",
      kpi1Val: "+41.33%",
      kpi1Note: "2023.01–2026.07 沪深300 ETF 动态仓位｜Sharpe 1.118｜最大回撤 7.01%（买入持有 24.24%）",
      kpi2Label: "中银香港 × 港大挑战赛",
      kpi2Val: "Top 20",
      kpi2Note: "AmplifyME 模拟 1 年多资产配置组合收益约 30%，全球前 20",
      kpi3Label: "抖音财经多模态数据管线",
      kpi3Val: "95,556",
      kpi3Note: "股票-视频关联记录批量清洗与筛选，60条并发测试吞吐提升约 98%",
      kpi4Label: "国泰海通 · AI 周报工作流",
      kpi4Val: "半天 → 1h",
      kpi4Note: "串联数据拉取、绘图、Word/PPT 与数据库汇总的可复用自动化流程",

      secReposIdx: "01 / EXTERNAL LINKS & ARTIFACTS",
      secReposTitle: "开源仓库与研究报告",
      secReposDesc: "这里可以查阅公开仓库、在线演示和本站托管的完整 PDF 报告。",

      repoCatlTitle: "第十届“安泰杯”团队金奖｜宁德时代投资分析报告",
      repoCatlDesc:
        "围绕宁德时代（300750.SZ）开展研究，分析动力电池与储能业务的销量、价格和毛利结构，建立动态 FCFE 估值模型，并检验关键假设的敏感性。本站提供完整提交版 PDF。",
      repoCatlBtn1: "在线阅读 PDF 报告 ↗",
      repoCatlBtn2: "查看研究摘要",

      repoSkillTitle: "A 股多阶段投研 Codex Skill",
      repoSkillDesc:
        "面向 Codex 的 A 股市场研究 Skill（Python），覆盖盘前预案、盘中跟踪、盘后报告生成和下一交易日的观点验证。",
      repoUniTitle: "Uni｜面向交大学生的学习 AI Agent",
      repoUniDesc:
        "基于开源框架二次开发与定制的校园学习 AI Agent 助手（TypeScript），提供公开源码仓库与在线演示站点。",
      repoUniteamTitle: "UniTeam｜高校竞赛与课题跨专业组队平台原型",
      repoUniteamDesc:
        "为方便高校学生跨专业组队，借助 AI 开发了 Vue 3 / TypeScript + Spring Boot 全栈原型，支持竞赛浏览、招募、技能筛选与申请审核。",
      repoLiubaiTitle: "留白｜模块化个人规划工具原型",
      repoLiubaiDesc:
        "探索“大模型任务草案生成 + 本地依赖与时间冲突规则校验”混合排程架构的桌面原型（Rust / Mac），包含动态重排与执行反馈设计。",
      repoProfileTitle: "GitHub 个人主页与本站开源仓库",
      repoProfileDesc:
        "查看我在 GitHub 的全部公开仓库、研究工具，以及本站的完整源代码与 GitHub Actions 自动部署配置。",

      linkRepo: "GitHub 仓库 ↗",
      linkLive: "在线演示 ↗",
      linkProfile: "GitHub 主页 ↗",
      linkSiteSource: "本站源码 ↗",
      linkMemo: "展开摘要",

      secResumeIdx: "02 / RESUME & EXPERIENCE",
      secResumeTitle: "实习履历与教育背景",
      secResumeDesc: "实习涉及卖方策略、买方量化和衍生品定价。我也在这些工作中尝试把重复的投研任务整理为自动化流程。",

      tl1Org: "国泰海通证券",
      tl1Date: "2026.09 — 至今",
      tl1Role: "策略研究实习生 · 流动性、大类资产配置与 AI 周报自动化",
      tl1B1: "海内外流动性与大类资产协作：按周负责海内外流动性报告指定板块数据更新、图表编制与汇编（覆盖 EPFR 跨境资金、全球流动性与股票 ETF 高频资金流），配合维护微观流动性数据库，协助参与跨组大类资产配置文件编写。",
      tl1B2: "险资权益与资金面专项研究：独立测算沪深 300 全收益指数 3 个月至 10 年滚动持有收益，对比强贝塔行情下绝对与相对收益策略的排名和回撤；跟踪主动管理 ETF 持仓变化及股指期货领先信号，搭建融资余额与维持担保比例强平风险看板。",
      tl1B3: "AI 周报工作流自动化：独立将固定模板周报的更新步骤梳理为自动化流程，串联数据下载、表格与图表更新、Word/PPT 生成及数据库汇总，将熟练人员原需约半天的任务缩短至约 1 小时。",

      tl2Org: "上海紫杰私募基金",
      tl2Date: "2026.06 — 2026.07",
      tl2Role: "量化研究员 · 市场状态动态仓位与因子复现",
      tl2B1: "沪深 300 ETF 动态仓位模型：融合 9:25 集合竞价、股指期货会员持仓与基差信号，并加入事前波动率约束生成目标仓位。",
      tl2B2: "样本外验证：采用年度扩展窗口、字段滞后、标签隔离与 embargo 控制信息泄露，对比 Ridge、LightGBM 与 XGBoost；在 2023.01–2026.07 样本外回测取得累计收益 41.33%、Sharpe 1.118、最大回撤 7.01%（同期买入持有最大回撤 24.24%），并检验交易成本与参数扰动。",
      tl2B3: "研报因子复现与组合研究：复现研报中的因子，并开展因子组合优化与回测验证。",

      tl3Org: "中信期货",
      tl3Date: "2026.01 — 2026.03",
      tl3Role: "AI 算法研究员 · 新型组保系统期权定价 & 客户沟通风控审查",
      tl3B1: "商品期权数据标准化：用 Python 采集并清洗国内商品期权行情与合约要素数据，统一不同交易所字段口径，构建标准化研究数据集。",
      tl3B2: "期权定价与波动率曲面：结合二叉树、BAW 与 SVI 方法开展期权定价与波动率曲面研究，基于市场价格反解隐含波动率，为新型组合保证金计算提供风险度量输入。",
      tl3B3: "大模型合规审查：面向客户沟通中的潜在违规言论，设计提示词与判定逻辑，对齐历史人工评级口径。",

      eduHeading: "教育背景",
      eduSchool: "上海交通大学",
      eduMajor: "金融学 — 计算机科学与技术双学位",
      eduDate: "2024.09 — 2028.06 · 上海",
      eduCourses: "核心课程：机器学习、数据结构与算法、C++ 程序设计、计量经济学、公司金融学、证券投资分析、AI 商业数据分析、高等数学",
      skillsHeading: "研究工具与技术",
      aiSkillNote: "围绕投研和校园场景开发自动化工作流、Codex Skills 和独立 AI 应用原型。",

      secWorksIdx: "03 / RESEARCH & WORKS",
      secWorksTitle: "精选研究与个人作品",
      secWorksDesc: "可按量化、AI 工具或多模态金融研究筛选项目，展开摘要可查看研究方法与细节。",
      fAll: "全部",
      fQuant: "量化与策略",
      fAi: "AI 与产品",
      fResearch: "多模态与数据",
      filterProjects: "筛选项目",
      projectLead: "大创组长",
      scriptCount: "50+ 脚本",
      recordCount: "95,556 记录",
      throughputGain: "+98% 并发吞吐",

      w1Cat: "量化 × AI AGENT",
      w1Title: "量化策略因子质量评价与 LLM 树搜索因子挖掘（交大大创）",
      w1Desc: "担任上海交大大创项目组长，设计多维因子质量评价体系（单因子预测力、适用环境、入池样本外增量与冗余度），将 LLM 引入树搜索，用于生成、回测和迭代候选因子。",
      w2Cat: "量化工程",
      w2Title: "A 股多因子选股策略研究与回测系统",
      w2Desc: "基于 Tushare Pro 与 PostgreSQL 搭建 raw/features 分层研究库，编写 50+ 脚本、迭代 5 代策略；修复收盘价止盈止损前视偏差及 Amihud 的 ST 代理问题，重构 T+1 开盘买入与交易成本模拟。",
      w3Cat: "多模态金融",
      w3Title: "抖音财经短视频多模态数据处理与金融研究",
      w3Desc: "负责数据清洗与多源对齐（股票代码+视频ID），串联 faster-whisper 转写与大模型筛选，支撑约 9.56 万条关联记录；参与 99 只股票 5,061 行多模态特征对齐、PCA 与回归分析。",
      w4Cat: "跨市场量化",
      w4Title: "全球股票市场量化策略与多空组合研究",
      w4Desc: "处理 2005–2025 年全球股票月度数据，横向对比 Ridge、LightGBM 与 ResNet 模型，采用 5 年滚动训练窗口构建 Top/Bottom 75 等权多空组合并开展样本外回测。",
      w5Cat: "AI 投研工作流",
      w5Title: "AI 主观投研、多角色辩论与投研 PPT Skills",
      w5Desc: "在实习之外独立开发模块化投研 Skills，用于 A 股复盘、主观研究资料梳理和投研 PPT 排版，并编写多空双方交叉提问的提示词。",
      w6Cat: "AI 独立部署",
      w6Title: "六爻 AI 解读网站（独立部署实践）",
      w6Desc: "从个人兴趣出发，希望降低使用门槛，让解读更易读。我设计了交互网页，接入大模型并编写结构化提示词，完成从前端到阿里云的部署。",

      secHonorsIdx: "04 / HONORS & CAMPUS",
      secHonorsTitle: "竞赛成绩与校园经历",
      secHonorsDesc: "参加的竞赛涉及全球多资产交易模拟、公司估值、机器学习风控和市场调研。",

      h1Title: "首届中银香港 × 香港大学经管学院财富管理挑战赛",
      h1Detail: "依托 AmplifyME 机构级仿真平台，在模拟 1 年（4 季度）跨股/债/黄金/大宗商品配置中实现约 30% 组合收益。",
      h1Badge: "全球 Top 20 · 2026.11",
      h2Title: "第十届“安泰杯”上市公司投资分析挑战赛",
      h2Detail: "参与撰写宁德时代投资分析报告，分析动力电池与储能业务的销量、价格和毛利，并完成 FCFE 估值与敏感性分析。",
      h2Badge: "团队金奖 · 2026",
      h3Title: "正大杯市场调查与分析大赛（腐皮鸡肉卷渠道策略）",
      h3Detail: "担任队长统筹全流程，结合京东评论 LDA 主题建模、SOR/SEM 结构方程、K-means 聚类与 IPA 优先级矩阵形成渠道建议。",
      h3Badge: "上海市一等奖 · 2026",
      h4Title: "“智享杯”数据分析大赛（企业 ESG 环境风险预测）",
      h4Detail: "担任队长并负责主要算法工作，基于 2007–2022 年 A 股面板数据构建特征并优化不平衡分类阈值，测试集 AUC 0.85、F1 0.416，结合 SHAP 归因。",
      h4Badge: "AUC 0.85 · 2025.11",
      h5Title: "PandaAI 量化模拟赛（“稳健价值”策略）",
      h5Detail: "借助 AI 辅助因子挖掘并提交策略，2026 年 9 月、10 月相较中证全指分别取得 4.65% 与 2.52% 月度超额收益。",
      h5Badge: "连续超额 · 2026",
      h6Title: "CrunchDAO DataCrunch Equity Market Neutral #2",
      h6Detail: "基于美股匿名横截面特征对比 LightGBM 与深度学习方案后，选用树模型。该模型在 2026 年第 32–33 周表现较好。",
      h6Badge: "最高全球 Top 50",

      campusLabel: "校园与体育",
      campusText: "安泰学院体育部部长（首届“纵横杯”足/篮/乒赛事统筹） · 2410 班班长 · 校学生会联络部干事 · 校体育总会干事 · 校阳光排球队队员 · 阳光田径队队员",

      secNotesIdx: "05 / NOTES & SHARING",
      secNotesTitle: "研究与实践笔记",
      secNotesDesc: "三篇笔记记录了回测偏差排查、AI 投研工作流和另类数据处理中的做法。点击可阅读全文。",

      n1Title: "回测中的前视偏差与代理变量",
      n1Excerpt: "结合 A 股多因子回测的 5 代迭代，回顾收盘价触发止盈止损的偏差、Amihud 指标对 ST 状态的代理问题，以及如何用年度扩展窗口和 embargo 做样本外验证。",
      n2Title: "投研周报从半天缩短至 1 小时的做法",
      n2Excerpt: "以卖方策略周报和个人 A 股复盘 Skill 为例，说明如何固定数据口径，并把脚本计算与模型归纳、校验分开。",
      n3Title: "9.56 万条另类数据记录的清洗、续跑与吞吐优化",
      n3Excerpt: "记录抖音财经短视频研究中的联合主键去重、faster-whisper 哈希缓存、滑动窗口限速与异常排查。",

      readNote: "阅读全文 →",
      closeMemo: "关闭详情",
      footerNote: "本网站由 Codex 与 Antigravity 协同构建，托管于 GitHub Pages（自动部署）。",
      toastCopied: "已复制邮箱：gx-yanng@sjtu.edu.cn",
      toastCopyFailed: "可手动复制邮箱 gx-yanng@sjtu.edu.cn"
    },

    en: {
      brandSub: "QUANT · AI WORKFLOWS",
      navRepos: "Repos & Reports",
      navResume: "Experience",
      navWorks: "Research & Works",
      navHonors: "Honors",
      navNotes: "Notes",
      navTop: "Back to top",
      primaryNav: "Primary navigation",
      sectionNav: "Section navigation",
      switchLanguage: "切换为中文",
      switchLight: "Switch to light theme",
      switchDark: "Switch to dark theme",
      themeLight: "Ivory Paper",
      themeDark: "Terminal Dark",

      heroKicker: "Shanghai Jiao Tong University · B.A. Finance & B.E. Computer Science · 2024–2028",
      heroTitle: "Shawn Gong",
      heroSubtitle: "龚煦洋 — Quantitative & Strategy Research · AI Agent Workflows",
      heroBio:
        "I study finance and computer science at SJTU. I work on quantitative factors, dynamic positioning, and equity strategy, and I use AI agents and Codex Skills to organize research and campus workflows. This site collects my internship experience, public GitHub projects, research reports, and technical notes.",
      btnGithub: "GitHub Profile",
      btnCatl: "Read CATL Report PDF",
      btnCopyEmail: "Copy Email",
      metaLocLabel: "Based in",
      metaLocVal: "Shanghai",
      metaLangLabel: "Language",
      metaLangVal: "TOEFL 102 · ZH / EN",
      metaFocusLabel: "Focus",
      metaFocusVal: "Quant Research / Strategy / AI Workflows",

      surfaceLabel: "SVI IMPLIED VOLATILITY SURFACE · INTERACTIVE",
      surfaceHint: "Move cursor to perturb skew & curvature",
      surfaceDescription: "Interactive 3D implied volatility surface",

      kpi1Label: "Zijie Quant · OOS Backtest",
      kpi1Val: "+41.33%",
      kpi1Note: "2023.01–2026.07 CSI 300 ETF dynamic positioning | Sharpe 1.118 | Max DD 7.01% vs 24.24% B&H",
      kpi2Label: "BOCHK × HKU Wealthathon",
      kpi2Val: "Top 20",
      kpi2Note: "~30% simulated 1-year multi-asset return on AmplifyME, ranked Global Top 20",
      kpi3Label: "Multimodal Finance Pipeline",
      kpi3Val: "95,556",
      kpi3Note: "Stock-video records cleaned & screened; ~98% throughput gain in 60-sample concurrency test",
      kpi4Label: "Guotai Haitong · AI Workflow",
      kpi4Val: "0.5d → 1h",
      kpi4Note: "Reusable weekly reporting workflow for data, charts, Word/PPT, and database updates",

      secReposIdx: "01 / EXTERNAL LINKS & ARTIFACTS",
      secReposTitle: "Open-Source Repositories & Research Report",
      secReposDesc: "Public GitHub repositories, live demos, and the full research report in PDF.",

      repoCatlTitle: "10th Antai Cup Gold Award | CATL Equity Investment Report",
      repoCatlDesc:
        "Analyzes CATL (300750.SZ), focusing on volumes, prices, and margins in EV batteries and energy storage. The report includes a dynamic FCFE valuation and sensitivity analysis. The full submitted PDF is available here.",
      repoCatlBtn1: "Open PDF Report ↗",
      repoCatlBtn2: "Read Abstract",

      repoSkillTitle: "A-Share Market Research Skill for Codex",
      repoSkillDesc:
        "Modular Python skill for Codex covering pre-market briefings, intraday tracking, post-close summaries, and next-session thesis verification for China A-shares.",
      repoUniTitle: "Uni | Campus Learning AI Agent for SJTU Students",
      repoUniDesc:
        "A campus learning assistant (TypeScript) adapted from an open-source framework, with public source code and a live demo.",
      repoUniteamTitle: "UniTeam | Campus Competition & Research Team Platform",
      repoUniteamDesc:
        "An AI-assisted full-stack prototype (Vue 3 / TypeScript + Spring Boot) for cross-disciplinary teams, with competition listings, recruitment, skill filters, and application review.",
      repoLiubaiTitle: "Liubai | Modular Personal Planning Prototype",
      repoLiubaiDesc:
        "Hybrid scheduling architecture (Rust / macOS prototype) combining LLM draft planning with deterministic local dependency and time-conflict rules.",
      repoProfileTitle: "GitHub Profile & Website Source Repository",
      repoProfileDesc:
        "Browse my public repositories, including AI and quantitative research tools, and the source code and GitHub Actions workflow for this site.",

      linkRepo: "GitHub Repo ↗",
      linkLive: "Live Demo ↗",
      linkProfile: "GitHub Profile ↗",
      linkSiteSource: "Site Source ↗",
      linkMemo: "View Memo",

      secResumeIdx: "02 / RESUME & EXPERIENCE",
      secResumeTitle: "Internships & Education",
      secResumeDesc: "My internships covered sell-side equity strategy, buy-side quantitative research, and derivatives pricing.",

      tl1Org: "Guotai Haitong Securities",
      tl1Date: "2026.09 — Present",
      tl1Role: "Equity Strategy Research Intern · Liquidity, Asset Allocation & AI Automation",
      tl1B1: "Global & Domestic Liquidity Tracking: Weekly updates, charting, and commentary for assigned liquidity report modules (EPFR cross-border flows, global liquidity, high-frequency equity ETF flows), supporting micro-liquidity DB maintenance and cross-team asset allocation documents.",
      tl1B2: "Independent Thematic Studies: Computed 3M–10Y rolling CSI 300 Total Return distributions for insurer absolute vs. relative return comparisons; tracked active ETF holdings, index futures lead signals, and margin-trading liquidation risk dashboards.",
      tl1B3: "AI Weekly Report Workflow: Automated updates to a fixed-template weekly report, from data retrieval and charting to Word/PPT generation and database updates. A task that took an experienced analyst ~half a day took ~1 hour.",

      tl2Org: "Shanghai Zijie Private Fund",
      tl2Date: "2026.06 — 2026.07",
      tl2Role: "Quantitative Research Intern · Market-Regime Positioning & Factor Research",
      tl2B1: "CSI 300 ETF Dynamic Positioning: Integrated 9:25 call auction, index-futures member positions, and basis signals with ex-ante volatility targeting.",
      tl2B2: "Leakage-Controlled OOS Backtest: Built expanding-window validation with feature lags, label isolation, and embargo across Ridge, LightGBM, and XGBoost; achieved 41.33% cumulative return, 1.118 Sharpe, and 7.01% max drawdown (vs 24.24% buy-and-hold) over 2023.01–2026.07.",
      tl2B3: "Factor Replication & Combination: Replicated institutional factor papers and evaluated incremental portfolio contribution under transaction costs and parameter perturbations.",

      tl3Org: "CITIC Futures",
      tl3Date: "2026.01 — 2026.03",
      tl3Role: "AI Algorithm Researcher · Commodity Option Pricing & Compliance NLP",
      tl3B1: "Derivatives Data Infrastructure: Built Python pipelines to collect and standardize domestic commodity option market data and contract specifications across exchanges.",
      tl3B2: "Pricing & Volatility Surface: Applied Binomial Tree, BAW, and SVI models to invert implied volatility surfaces as risk inputs for portfolio margining.",
      tl3B3: "LLM Compliance Screening: Designed structured prompts and classification logic aligned with historical human compliance ratings for client communications.",

      eduHeading: "Education",
      eduSchool: "Shanghai Jiao Tong University",
      eduMajor: "Dual Degree: Finance & Computer Science",
      eduDate: "2024.09 — 2028.06 · Shanghai",
      eduCourses: "Coursework: Machine Learning, Data Structures & Algorithms, C++, Econometrics, Corporate Finance, Equity Valuation, AI Business Analytics, Calculus",
      skillsHeading: "Research Tools & Methods",
      aiSkillNote: "I build research automation workflows, modular Codex Skills, and full-stack AI prototypes for research and campus use.",

      secWorksIdx: "03 / RESEARCH & WORKS",
      secWorksTitle: "Selected Research & Projects",
      secWorksDesc: "Filter projects by quantitative research, AI tools, or multimodal data. Open a memo for the methods and details.",
      fAll: "All",
      fQuant: "Quant & Strategy",
      fAi: "AI & Products",
      fResearch: "Multimodal & Data",
      filterProjects: "Filter projects",
      projectLead: "PRP Project Lead",
      scriptCount: "50+ scripts",
      recordCount: "95,556 records",
      throughputGain: "+98% concurrent throughput",

      w1Cat: "QUANT × AI AGENT",
      w1Title: "Factor Quality Evaluation & LLM Tree-Search Factor Mining (SJTU PRP)",
      w1Desc: "Project lead designing a multi-dimensional factor quality framework (standalone power, regime fit, OOS marginal contribution, redundancy) coupled with an LLM-guided tree-search discovery loop.",
      w2Cat: "QUANT ENGINEERING",
      w2Title: "China A-Share Multi-Factor Strategy & Backtesting Engine",
      w2Desc: "Built a raw/features PostgreSQL research warehouse via Tushare Pro (50+ scripts, 5 strategy iterations); fixed close-price stop-loss lookahead bias and Amihud ST proxy leakage under realistic T+1 execution costs.",
      w3Cat: "MULTIMODAL FINANCE",
      w3Title: "Douyin Financial Short-Video Multimodal Data & Empirical Study",
      w3Desc: "Led data cleaning & composite-key entity alignment across ~95,556 stock-video pairs with faster-whisper transcription and LLM scoring; contributed to 99-stock / 5,061-row multimodal alignment, PCA, and regressions.",
      w4Cat: "GLOBAL QUANT",
      w4Title: "Global Equities Quantitative Long-Short Study",
      w4Desc: "Processed 2005–2025 global monthly equity data with cross-sectional standardization; compared Ridge, LightGBM, and ResNet using 5-year rolling windows for Top/Bottom 75 equal-weight OOS portfolios.",
      w5Cat: "AI RESEARCH OPS",
      w5Title: "Subjective Equity Research, Multi-Agent Debate & Slide Skills",
      w5Desc: "Outside my internships, I developed reusable Codex Skills for A-share reviews, research synthesis, and slide layout, along with prompts for a bull-and-bear roundtable.",
      w6Cat: "AI WEB DEPLOYMENT",
      w6Title: "Liuyao AI Interpretation Web App",
      w6Desc: "I designed an interactive web app with an LLM API and structured prompts for clearer explanations, then deployed it on Alibaba Cloud.",

      secHonorsIdx: "04 / HONORS & CAMPUS",
      secHonorsTitle: "Competitions & Campus Activities",
      secHonorsDesc: "My competitions have covered global trading simulations, equity valuation, machine learning for risk modeling, and market research.",

      h1Title: "1st BOCHK × HKU Business School Wealthathon Challenge",
      h1Detail: "Managed a simulated 1-year (4-quarter) multi-asset portfolio across equities, bonds, gold, and commodities on AmplifyME, delivering ~30% return.",
      h1Badge: "Global Top 20 · 2026.11",
      h2Title: "10th Antai Cup Listed Company Investment Analysis Challenge",
      h2Detail: "Co-authored a CATL investment report on EV battery and energy-storage volumes, pricing, and margins, with FCFE valuation and sensitivity analysis.",
      h2Badge: "Team Gold · 2026",
      h3Title: "Chia Tai Cup Market Research & Analysis Competition",
      h3Detail: "Team lead integrating e-commerce LDA topic modeling, SOR/SEM structural equations, K-means segmentation, and IPA channel prioritization.",
      h3Badge: "Shanghai 1st Prize · 2026",
      h4Title: "Zhixiang Cup Data Analytics — Corporate ESG Environmental Risk",
      h4Detail: "Captain & ML lead on 2007–2022 A-share panel data; optimized imbalanced classification thresholds (Test AUC 0.85, F1 0.416) with SHAP interpretability.",
      h4Badge: "AUC 0.85 · 2025.11",
      h5Title: "PandaAI Quantitative Simulation ('Steady Value' Strategy)",
      h5Detail: "Applied AI-assisted factor discovery, outperforming CSI All Share benchmark by 4.65% (Sep 2026) and 2.52% (Oct 2026) in monthly simulation.",
      h5Badge: "Monthly Alpha · 2026",
      h6Title: "CrunchDAO DataCrunch Equity Market Neutral #2",
      h6Detail: "Compared LightGBM with deep learning on anonymized US equity features and selected a tree model based on the comparison. The entry performed well in weeks 32–33 of 2026 and reached a peak Global Top 50 ranking.",
      h6Badge: "Peak Top 50",

      campusLabel: "Campus & Athletics",
      campusText: "Head of Sports Dept., Antai College (Zongheng Cup Organizer) · Class 2410 Monitor · SJTU Student Union Liaison · SJTU Sports Federation · University Volleyball & Track Teams",

      secNotesIdx: "05 / NOTES & SHARING",
      secNotesTitle: "Research & Engineering Notes",
      secNotesDesc: "Three notes on backtest bias, AI workflows for weekly research reports, and processing alternative data.",

      n1Title: "Lookahead Bias and Proxy Variables in Backtests",
      n1Excerpt: "Across five iterations of an A-share multi-factor backtest, I revisited stop execution, Amihud as a proxy for ST status, and expanding windows with an embargo.",
      n2Title: "Reducing Weekly Reporting Time from Half a Day to One Hour",
      n2Excerpt: "The weekly report workflow and A-share Codex Skill use scripts for calculations, the model for synthesis, and explicit checks along the way.",
      n3Title: "Cleaning 95,556 Alternative Data Records",
      n3Excerpt: "Engineering notes from the Douyin financial short-video study: composite keys, faster-whisper hash caching, sliding-window rate limits, and exception closure.",

      readNote: "Read Note →",
      closeMemo: "Close details",
      footerNote: "Co-built with Codex & Antigravity · Automated deployment via GitHub Pages.",
      toastCopied: "Email copied: gx-yanng@sjtu.edu.cn",
      toastCopyFailed: "Copy this address manually: gx-yanng@sjtu.edu.cn"
    }
  },

  memos: {
    catl: {
      kicker: { zh: "投资分析报告 · 安泰杯团队金奖", en: "EQUITY RESEARCH · ANTAI CUP GOLD" },
      title: { zh: "宁德时代（300750.SZ）投资分析报告", en: "CATL (300750.SZ) Equity Investment Analysis" },
      sections: {
        zh: [
          { h: "研究范围与方法", items: [
            "梳理全球动力电池与储能行业的竞争格局，分析宁德时代主要业务的销量、价格走势与单位毛利的影响因素。",
            "构建动态 FCFE 现金流折现估值模型，并围绕核心销量、毛利率与折现率假设开展多维敏感性分析。",
            "作为第十届“安泰杯”上市公司投资分析挑战赛团队正式提交作品，获团队金奖。"
          ]},
          { h: "交付与查阅", items: [
            "完整提交版 PDF（1.5 MB）可在本站阅读或下载。"
          ]}
        ],
        en: [
          { h: "Scope & Methods", items: [
            "Analyzed global EV battery and energy-storage market structure, decomposing CATL's volume, pricing, and unit margin drivers.",
            "Built a dynamic FCFE discounted cash flow valuation model accompanied by multi-factor sensitivity testing.",
            "Co-authored and submitted for the 10th Antai Cup Listed Company Investment Analysis Challenge, earning the Team Gold Award."
          ]},
          { h: "Deliverable", items: [
            "The complete submitted PDF (1.5 MB) is available here to read or download."
          ]}
        ]
      },
      links: [
        { label: { zh: "打开完整 PDF 报告 ↗", en: "Open Full PDF Report ↗" }, href: "./docs/catl-investment-report.pdf", primary: true }
      ]
    },

    dachuang: {
      kicker: { zh: "上海交大大创项目 · 组长（进行中）", en: "SJTU PRP RESEARCH · PROJECT LEAD (ONGOING)" },
      title: { zh: "量化策略中的因子质量评价与 LLM 树搜索因子挖掘", en: "Factor Quality Evaluation & LLM Tree-Search Factor Mining" },
      sections: {
        zh: [
          { h: "核心问题", items: [
            "传统单因子回测容易忽略因子在已有组合中的边际增量与共线性冗余，导致入池后表现衰减。",
            "探索如何将大语言模型的假设生成能力与结构化树搜索结合，形成可反复评估与更新的因子研究流程。"
          ]},
          { h: "系统框架", items: [
            "因子质量评价体系：同时刻画单因子预测力、市场状态适用性、样本外边际贡献与因子冗余度。",
            "LLM 树搜索流程：衔接候选因子生成、代码实现、批量回测与评价反馈，持续筛选低冗余有效因子。"
          ]}
        ],
        en: [
          { h: "Research Motivation", items: [
            "Standalone factor backtests frequently overlook collinearity and out-of-sample marginal contribution once added to an existing alpha pool.",
            "Explores combining LLM hypothesis generation with tree-search feedback to automate iterative factor discovery."
          ]},
          { h: "System Design", items: [
            "Multi-dimensional quality scoring covering standalone power, regime robustness, OOS marginal lift, and redundancy.",
            "Closed-loop LLM tree search connecting hypothesis drafting, code synthesis, batch backtesting, and evaluation feedback."
          ]}
        ]
      },
      links: [
        { label: { zh: "查看 GitHub 主页 ↗", en: "Visit GitHub Profile ↗" }, href: "https://github.com/Funnyyanng" }
      ]
    },

    ashare: {
      kicker: { zh: "独立量化研究 · 2026.01–2026.05", en: "INDEPENDENT QUANT STUDY · 2026.01–2026.05" },
      title: { zh: "A 股多因子选股策略研究与回测系统", en: "China A-Share Multi-Factor Strategy & Backtest Engine" },
      sections: {
        zh: [
          { h: "数据基建", items: [
            "基于 Tushare Pro 与 PostgreSQL 搭建 raw / features 分层研究库，完成交易日对齐、复权、字段滞后、ST/停牌剔除与截面标准化。",
            "为数据入库、因子计算与组合回测编写 50 余个模块化脚本。"
          ]},
          { h: "偏差排查与迭代", items: [
            "围绕 Amihud 非流动性、实现波动率、短期回撤与换手率迭代 5 代策略，叠加 6 因子 LightGBM、市值倾斜与波动率择时。",
            "识别并修复收盘价止盈止损的前视偏差及 Amihud 对 ST 状态的代理问题，重构为 T+1 开盘买入、盘中高低价触发，并计入佣金、印花税与滑点。"
          ]}
        ],
        en: [
          { h: "Data Warehouse", items: [
            "Engineered a raw/features PostgreSQL research store using Tushare Pro with trading-day alignment, split adjustments, field lags, ST/halt filters, and cross-sectional standardization.",
            "Accumulated 50+ modular scripts covering ingestion, factor computation, and portfolio simulation."
          ]},
          { h: "Bias Remediation & Iteration", items: [
            "Iterated across 5 generations of liquidity/volatility/drawdown signals blended with a 6-factor LightGBM model, size tilt, and volatility timing.",
            "Identified and resolved close-price stop-loss lookahead bias and Amihud ST proxy leakage, migrating to T+1 open execution with intraday triggers and full trading costs."
          ]}
        ]
      },
      links: [
        { label: { zh: "A 股投研 Skill 仓库 ↗", en: "A-Share Research Skill Repo ↗" }, href: "https://github.com/Funnyyanng/a-share-market-research-skill", primary: true }
      ]
    },

    douyin: {
      kicker: { zh: "多模态与金融研究 · 2026.07–至今", en: "MULTIMODAL EMPIRICAL STUDY · 2026.07–PRESENT" },
      title: { zh: "抖音财经短视频多模态数据处理与金融研究", en: "Douyin Financial Short-Video Multimodal Pipeline & Study" },
      sections: {
        zh: [
          { h: "数据工程与质量治理（主要负责）", items: [
            "按「股票代码 + 视频 ID」联合主键关联原视频、标题、语音转写与分类结果，处理同名股票误匹配、多股票归属与缺失文本。",
            "采用 faster-whisper 逐句时间戳转写与内容哈希/SQLite 断点续跑；支撑 101–500 批次共 95,556 条股票-视频关联记录处理，并处理了 62 条运行异常。",
            "通过 24 线程并发、共享滑动窗口限速与 429 全局冷却，在固定 60 条真实样本测试中实现约 54 条/分钟吞吐（较同批 RPM30 配置提升约 98%）。"
          ]},
          { h: "多模态金融实证（参与）", items: [
            "将技术面/基本面评分匹配至 99 只股票、5,061 行早期多模态特征表并校验字段与行数。",
            "参与音视频与文本按句对齐、模态存在性处理、PCA 降维及按股票聚类标准误的回归分析。"
          ]}
        ],
        en: [
          { h: "Data Engineering & Quality (Primary Role)", items: [
            "Aligned videos, titles, transcripts, and labels by composite (ticker + video ID) keys, resolving homonym mismatches and multi-stock attribution.",
            "Built faster-whisper sentence-timestamp transcription with hash caching and SQLite checkpoints, supporting 95,556 stock-video records and closing 62 runtime exceptions.",
            "Implemented 24-thread concurrency with shared sliding-window throttling, increasing throughput by ~98% in the 60-sample benchmark (~54 records/min)."
          ]},
          { h: "Multimodal Empirical Analysis (Contributor)", items: [
            "Merged technical/fundamental content scores onto a 99-stock, 5,061-row multimodal feature dataset with row-level integrity checks.",
            "Contributed to timestamp alignment across audio/visual/text features, PCA dimensionality reduction, and stock-clustered regressions."
          ]}
        ]
      },
      links: []
    },

    globalquant: {
      kicker: { zh: "跨市场量化研究", en: "CROSS-MARKET QUANT STUDY" },
      title: { zh: "全球股票市场量化策略与多空组合研究", en: "Global Equities Quantitative Long-Short Study" },
      sections: {
        zh: [
          { h: "研究设计", items: [
            "处理 2005–2025 年全球股票月度数据，完成异常收益过滤与截面标准化预处理。",
            "构建 Ridge 与 LightGBM 复合模型，并与 ResNet 残差网络模型横向对比。",
            "基于 5 年滚动训练窗口构建做多前 75 只、做空后 75 只的等权多空组合，开展滚动样本外回测。"
          ]}
        ],
        en: [
          { h: "Methodology", items: [
            "Processed 2005–2025 global monthly stock data with outlier filtering and cross-sectional standardization.",
            "Compared Ridge + LightGBM hybrid models against ResNet architectures.",
            "Constructed equal-weighted Top 75 / Bottom 75 long-short portfolios via 5-year rolling out-of-sample windows."
          ]}
        ]
      },
      links: []
    },

    aiskills: {
      kicker: { zh: "个人独立开发 · AI AGENT SKILLS", en: "INDEPENDENT BUILD · AI AGENT SKILLS" },
      title: { zh: "AI 主观投研、多角色辩论与投研 PPT Skills", en: "AI Equity Research, Multi-Agent Debate & Slide Skills" },
      sections: {
        zh: [
          { h: "核心模块", items: [
            "A 股投研 Codex Skill（已开源）：覆盖盘前预案、盘中跟踪、盘后总结与次日观点验证。",
            "主观投研与投研 PPT Skills（个人独立开发，与实习工作独立分开）：标准化资料梳理、逻辑拆解与演示文稿排版交付。",
            "多角色辩论 AI 投研工作流让多空双方通过提示词交叉提问，检查各自论点的遗漏。"
          ]}
        ],
        en: [
          { h: "Core Modules", items: [
            "A-Share Market Research Codex Skill (Open Source): Pre-market, midday, close briefs plus next-session thesis verification.",
            "Subjective Equity Research & Presentation Skills (Independent): Modular pipelines for document synthesis and structured slide generation.",
            "Bull-vs-Bear AI Debate Workflow: Prompts guide bull and bear cases through several rounds of questions to test the assumptions behind an investment thesis."
          ]}
        ]
      },
      links: [
        { label: { zh: "查看开源 Skill 仓库 ↗", en: "Open-Source Skill Repo ↗" }, href: "https://github.com/Funnyyanng/a-share-market-research-skill", primary: true }
      ]
    },

    liuyao: {
      kicker: { zh: "个人部署实践 · 2026.03", en: "END-TO-END WEB DEPLOYMENT · 2026.03" },
      title: { zh: "六爻 AI 解读网站", en: "Liuyao AI Interpretation Web App" },
      sections: {
        zh: [
          { h: "产品与工程实践", items: [
            "从个人兴趣出发独立设计交互网页，希望降低使用门槛，让解读更直观。",
            "接入大模型 API，用结构化提示词组织分步解读，并完成前端开发、模型接入和阿里云服务器部署。"
          ]}
        ],
        en: [
          { h: "Product & Engineering", items: [
            "I started the project out of curiosity and wanted to offer structured explanations that were easier to follow and access.",
            "Designed the web UI, integrated LLM APIs with structured prompting, and completed end-to-end deployment on Alibaba Cloud."
          ]}
        ]
      },
      links: []
    },

    note1: {
      kicker: { zh: "方法论笔记 01 · 量化回测", en: "NOTE 01 · BACKTESTING DISCIPLINE" },
      title: { zh: "回测中的前视偏差与代理变量", en: "Lookahead Bias and Proxy Variables in Backtests" },
      sections: {
        zh: [
          { h: "1. 收盘价触发止盈止损时的前视偏差", items: [
            "在早期日频回测中，用当日收盘价判断止盈止损并按同日价格成交，会把收盘时才能得知的信息用于模拟成交。我改用 T+1 开盘买入、盘中高低价触发，并计入佣金、印花税与滑点。"
          ]},
          { h: "2. Amihud 指标与 ST 股票的重合", items: [
            "非流动性指标在极端分位上往往高度重合 ST 或临近停牌标的。收益估计可能受无法成交的极端样本影响，因此需要做时点对齐和可交易性筛选。"
          ]},
          { h: "3. 样本外验证的做法", items: [
            "在紫杰私募的沪深 300 ETF 动态仓位研究中，采用年度扩展窗口、字段滞后、标签隔离与 embargo，并通过交易成本和参数扰动检验评估信号是否适合纳入策略池。"
          ]}
        ],
        en: [
          { h: "1. Hidden Lookahead in Close-Price Stops", items: [
            "Evaluating and executing stops at the same day's close leaks future information. I switched to T+1 open entry and intraday high/low triggers, and included commission, stamp duty, and slippage in the simulation."
          ]},
          { h: "2. Proxy Leakage: Amihud & ST Stocks", items: [
            "Extreme illiquidity buckets heavily overlap with ST or halted names. Without point-in-time eligibility filters, estimated excess returns can reflect positions that could not have been traded."
          ]},
          { h: "3. Out-of-Sample Validation", items: [
            "In my CSI 300 ETF dynamic positioning work, I used annual expanding windows, lagged features, label isolation, embargo periods, and tests for transaction costs and parameter sensitivity before considering a signal for the strategy."
          ]}
        ]
      },
      links: []
    },

    note2: {
      kicker: { zh: "方法论笔记 02 · AI 投研工程", en: "NOTE 02 · AI WORKFLOW ENGINEERING" },
      title: { zh: "投研周报从半天缩短至 1 小时的做法", en: "Reducing Weekly Reporting Time from Half a Day to One Hour" },
      sections: {
        zh: [
          { h: "1. 用脚本计算，用模型归纳", items: [
            "我用 Python 脚本拉取数据、计算指标、更新表格和绘图，再用 LLM 按固定结构总结变化、组织文字并核对口径。"
          ]},
          { h: "2. 明确 Skill 的输入、输出与核验步骤", items: [
            "无论是国泰海通的流动性周报自动化，还是个人开源的 A 股盘前/盘中/盘后投研 Skill，我都把输入来源、字段口径、输出模板和核验清单写清楚，让流程可以重复运行。"
          ]},
          { h: "3. 保留人工复核和次日验证", items: [
            "把重复步骤交给自动化流程，可以把更多时间留给关键假设的推敲和异常数据的复核。"
          ]}
        ],
        en: [
          { h: "1. Deterministic Code for Math, LLMs for Synthesis", items: [
            "I use Python scripts to retrieve data, calculate metrics, and update tables and charts. The model drafts the structured commentary and summarizes anomalies."
          ]},
          { h: "2. Document Inputs, Outputs, and Checks", items: [
            "Both my sell-side weekly report pipeline and open-source A-share Codex skill formalize data schemas, templates, and verification checklists so workflows repeat reliably."
          ]},
          { h: "3. Keep Human Review & Next-Session Checks", items: [
            "Automating repeated steps leaves time to review key assumptions and check anomalous data."
          ]}
        ]
      },
      links: [
        { label: { zh: "查看 A 股投研 Skill 源码 ↗", en: "Inspect A-Share Skill Source ↗" }, href: "https://github.com/Funnyyanng/a-share-market-research-skill", primary: true }
      ]
    },

    note3: {
      kicker: { zh: "方法论笔记 03 · 另类数据治理", en: "NOTE 03 · ALTERNATIVE DATA ENGINEERING" },
      title: { zh: "9.56 万条另类数据记录的清洗、续跑与吞吐优化", en: "Cleaning 95,556 Alternative Data Records" },
      sections: {
        zh: [
          { h: "1. 复合主键先于模型调用", items: [
            "处理财经短视频时，我先用「股票代码 + 视频 ID」作为联合主键，排查同名误匹配、跨股票归属和重复计入，再调用模型。"
          ]},
          { h: "2. 用哈希缓存和断点恢复长批处理", items: [
            "结合 faster-whisper 逐句时间戳转写、内容哈希去重和 SQLite 状态表，网络或限流中断后可以从已保存的断点续跑，减少重复计算和 API 调用。"
          ]},
          { h: "3. 吞吐测试与异常排查", items: [
            "通过 24 线程并发 + 共享滑动窗口限速 + 429 全局冷却，在固定 60 条样本测试中吞吐提升约 98%；同时将无法评分、超长分段与运行异常隔离留痕，最终逐条处理了 62 条运行异常。"
          ]}
        ],
        en: [
          { h: "1. Composite Keys Before Model Calls", items: [
            "With noisy financial video feeds, defining a strict (ticker + video ID) primary key first prevents duplicate counting and homonym ticker mismatches."
          ]},
          { h: "2. Hashing and Checkpoints", items: [
            "Pairing faster-whisper timestamps with content hashes and SQLite checkpoints lets multi-hour jobs resume from saved checkpoints after network or API interruptions."
          ]},
          { h: "3. Concurrency Testing and Error Tracking", items: [
            "A 24-thread worker pool with shared sliding-window rate limiting and 429 cooldown increased throughput by ~98% in a 60-sample test. Categorizing errors helped track and resolve 62 runtime anomalies."
          ]}
        ]
      },
      links: []
    }
  }
};

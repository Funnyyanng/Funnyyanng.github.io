window.CATALOG = {
  "version": 1,
  "entries": [
    {
      "scene": "research",
      "id": "catl",
      "legacy": 0,
      "tag": "300750.SZ",
      "topics": [
        "估值",
        "电池"
      ],
      "zh": {
        "title": "宁德时代投资研究",
        "summary": "一块动力电池和一套储能系统，如何分别走进宁德时代的估值模型？",
        "body": [
          "我参与撰写安泰杯团队报告。我们分别预测动力电池和储能电池的销量、价格与毛利，并用股权自由现金流模型估算公司价值。"
        ]
      },
      "en": {
        "title": "CATL equity research",
        "summary": "How do EV and storage batteries enter CATL’s valuation?",
        "body": [
          "I co-authored our Antai Cup report on CATL. We forecast sales volumes, prices and gross profit for EV and storage batteries and valued the company using a free cash flow to equity model."
        ]
      },
      "links": [
        {
          "url": "./docs/catl-investment-report.pdf",
          "label": "阅读完整报告",
          "en": "Read the report"
        }
      ],
      "related": [
        "awards/antai"
      ]
    },
    {
      "scene": "research",
      "id": "etf-allocation",
      "legacy": 1,
      "tag": "CSI 300 ETF",
      "topics": [
        "ETF",
        "回测"
      ],
      "zh": {
        "title": "沪深 300 ETF 动态仓位",
        "summary": "最大回撤少了 17.23 个百分点，多少来自择时，多少来自更低的仓位？",
        "body": [
          "我用 9:25 集合竞价数据、股指期货会员持仓和基差构建调仓信号，根据事前估计的波动率调整 ETF 仓位。",
          "2023 年 1 月至 2026 年 7 月的样本外回测中，动态仓位策略收益为 41.33%，夏普比率为 1.118。最大回撤比买入持有低 17.23 个百分点。",
          "回测未单独区分择时和平均仓位差异对回撤的影响。"
        ]
      },
      "en": {
        "title": "CSI 300 ETF strategy",
        "summary": "Drawdown fell by 17.23 percentage points. How much came from timing, and how much from lower exposure?",
        "body": [
          "I built allocation signals from the 9:25 opening auction, index futures positions and the futures basis. I sized ETF positions using volatility estimates available before trading.",
          "The January 2023 to July 2026 out-of-sample backtest returned 41.33% with a Sharpe ratio of 1.118. Maximum drawdown fell by 17.23 percentage points versus buy and hold.",
          "The backtest did not isolate the effects of market timing and lower average exposure on drawdown."
        ]
      },
      "links": [],
      "related": [
        "notes/execution"
      ],
      "figure": "drawdowns"
    },
    {
      "scene": "research",
      "id": "factor-evaluation",
      "legacy": 2,
      "tag": "FACTOR SELECTION",
      "topics": [
        "因子",
        "选股"
      ],
      "zh": {
        "title": "因子增量评价",
        "summary": "一个因子单独表现很好，加入已有组合后还能带来多少增量？",
        "body": [
          "我在大创项目中负责设计因子评价体系，分别检验候选因子在不同市场环境下的选股表现及其对现有组合的贡献。",
          "我固定已有因子池和样本外区间，对比加入候选因子前后的组合表现。",
          "项目仍在进行，当前工作是验证筛选方法。"
        ]
      },
      "en": {
        "title": "Factor evaluation",
        "summary": "What does a strong standalone factor add to an existing portfolio?",
        "body": [
          "I lead the design of our undergraduate project’s factor evaluation framework. I test stock selection across market conditions and measure each factor’s contribution to an existing portfolio.",
          "I compare portfolios with and without each candidate, keeping the original factor pool and test period fixed.",
          "The project is ongoing. I am validating the selection method."
        ]
      },
      "links": [],
      "related": [
        "engineering/factor-search"
      ]
    },
    {
      "scene": "research",
      "id": "stock-selection",
      "legacy": 3,
      "tag": "A-SHARES",
      "topics": [
        "选股",
        "回测"
      ],
      "zh": {
        "title": "A 股多因子选股",
        "summary": "因子检验与交易成本测算",
        "body": [
          "我在五轮回测中检验了量价、非流动性和回撤因子。按 Amihud 指标分组后，非流动性最高的组别中常出现 ST 股和临近停牌的股票。",
          "我按信号生成时的可交易状态筛选股票，调整成交时点，计入手续费和滑点，再比较六因子 LightGBM 模型与波动率择时策略的回测结果。"
        ]
      },
      "en": {
        "title": "A-share stock selection",
        "summary": "Factor tests and trading costs",
        "body": [
          "I tested price, volume, illiquidity and drawdown factors across five strategy versions. The highest Amihud illiquidity group often included ST stocks and stocks nearing suspension.",
          "I screened for stocks tradable at signal time, adjusted execution timing and included fees and slippage. I then compared a six-factor LightGBM model with a volatility timing strategy."
        ]
      },
      "links": [],
      "related": [
        "notes/execution"
      ],
      "figure": "diagram2"
    },
    {
      "scene": "research",
      "id": "financial-video",
      "legacy": 4,
      "tag": "ALT DATA",
      "topics": [
        "财经视频",
        "数据处理"
      ],
      "zh": {
        "title": "财经视频与个股",
        "summary": "视频特征与股票数据的时间对齐",
        "body": [
          "我参与清洗财经视频数据，按股票代码和发布时间将视频特征与股票数据匹配。",
          "原始数据包含 95,556 条股票与视频关联记录。研究样本覆盖 99 只股票，共 5,061 行。我们用主成分分析降维，并在回归中按股票聚类计算标准误。"
        ]
      },
      "en": {
        "title": "Financial video data",
        "summary": "Matching video features to stock data",
        "body": [
          "I helped clean financial video data and matched video features to stock data by ticker and publication time.",
          "The raw data contained 95,556 stock–video links. The research sample comprised 5,061 rows across 99 stocks. We used principal component analysis and regression with standard errors clustered by stock."
        ]
      },
      "links": [],
      "related": [
        "engineering/video-pipeline",
        "notes/video-dedup"
      ]
    },
    {
      "scene": "research",
      "id": "insurance",
      "legacy": 5,
      "tag": "CSI 300 TR",
      "topics": [
        "险资",
        "资产配置"
      ],
      "zh": {
        "title": "险资权益组合",
        "summary": "把持有期从三个月拉长到十年，再看回撤与相对排名如何变化。",
        "body": [
          "我以沪深 300 全收益指数为基准，比较保险资金权益组合在不同持有期内的回撤和相对排名。",
          "滚动窗口从 3 个月到 10 年，重点分析市场快速上涨期间的组合表现。"
        ]
      },
      "en": {
        "title": "Insurance portfolios",
        "summary": "How do drawdowns and peer rankings change over three months to ten years?",
        "body": [
          "I used the CSI 300 Total Return Index as a benchmark to compare drawdowns and relative rankings for insurers’ equity portfolios.",
          "I tested rolling periods from three months to ten years, focusing on market rallies."
        ]
      },
      "links": [],
      "related": [
        "journey/guotai-haitong"
      ]
    },
    {
      "scene": "research",
      "id": "margin-risk",
      "legacy": 6,
      "tag": "MARGIN RISK",
      "topics": [
        "融资",
        "风险管理"
      ],
      "zh": {
        "title": "融资风险看板",
        "summary": "融资余额上升、担保资产缩水，哪一种变化在推高风险？",
        "body": [
          "我搭建了融资风险看板，跟踪融资余额与维持担保比例，分析融资增加和担保资产市值下降对担保比例的影响。",
          "看板使用市场汇总数据，无法据此精确估算账户强平规模。"
        ]
      },
      "en": {
        "title": "Margin risk dashboard",
        "summary": "Is borrowing rising, or is the value of collateral falling?",
        "body": [
          "I built a dashboard to track margin debt and collateral coverage and examine the effects of higher borrowing and falling collateral values.",
          "Aggregate data cannot establish the exact amount of forced selling across individual accounts."
        ]
      },
      "links": [],
      "related": [
        "journey/guotai-haitong"
      ]
    },
    {
      "scene": "research",
      "id": "global-long-short",
      "legacy": 7,
      "tag": "GLOBAL EQUITIES",
      "topics": [
        "选股",
        "机器学习"
      ],
      "zh": {
        "title": "全球股票多空组合",
        "summary": "Ridge、LightGBM 与 ResNet 对比",
        "body": [
          "用 2005 至 2025 年的全球股票月度数据，我比较了 Ridge、LightGBM 和 ResNet。每轮只用此前五年的窗口训练，按预测结果排序。",
          "各模型均等权做多排名最高的 75 只股票，等权做空排名最低的 75 只。"
        ]
      },
      "en": {
        "title": "Global long–short",
        "summary": "Ridge, LightGBM and ResNet",
        "body": [
          "I compared Ridge, LightGBM and ResNet on monthly global equity data from 2005 to 2025. Each model trained on a rolling five-year window and ranked the stock universe.",
          "Each model held the top 75 stocks long and the bottom 75 short, equally weighted on each side."
        ]
      },
      "links": [],
      "related": [
        "research/stock-selection"
      ]
    },
    {
      "scene": "engineering",
      "id": "market-review",
      "legacy": 0,
      "tag": "MARKET.EXE",
      "topics": [
        "复盘",
        "A股"
      ],
      "zh": {
        "title": "A 股复盘工具",
        "summary": "每日行情整理与题材重叠分析",
        "body": [
          "我用 Python 汇总行情、涨跌停记录、题材成分和公开消息。程序分别统计不同题材的共有股票和独有股票。",
          "工具生成 HTML 图表和 Markdown 报告，并将当日观察名单和对照组保存为 JSON，供次日复核。"
        ]
      },
      "en": {
        "title": "A-share market review",
        "summary": "Daily market data and theme overlap",
        "body": [
          "I built a Python tool that combines prices, daily limit events, theme constituents and news. It separates stocks shared across themes from those unique to each theme.",
          "The tool generates HTML charts and a Markdown report. It saves the watchlist and comparison groups as JSON for review the next day."
        ]
      },
      "links": [
        {
          "url": "https://github.com/Funnyyanng/a-share-market-research-skill",
          "label": "GitHub",
          "en": "GitHub"
        }
      ],
      "related": [
        "skills/a-share-market",
        "notes/limit-up"
      ]
    },
    {
      "scene": "engineering",
      "id": "uni",
      "legacy": 1,
      "tag": "UNI.EXE",
      "topics": [
        "校园",
        "AI"
      ],
      "zh": {
        "title": "Uni 校园学习助手",
        "summary": "课件管理、课堂转写与视频定位",
        "body": [
          "我在 Uni 中整合了 Canvas 课件、章节笔记和课堂录像。用户可以点击转写稿中的时间戳，跳转到对应的视频片段。",
          "Uni 基于 Pi 开发，通过学校接口读取课程、课表和作业。任务进度保存在本地，重启后可继续处理。"
        ]
      },
      "en": {
        "title": "Uni for SJTU",
        "summary": "Course files, transcripts and playback",
        "body": [
          "I integrated Canvas materials, chapter notes and lecture recordings in Uni. Students can select a timestamp in a transcript to play the corresponding video segment.",
          "Built on Pi, Uni retrieves courses, timetables and assignments through university APIs. A persistent queue lets tasks resume after a restart."
        ]
      },
      "links": [
        {
          "url": "https://github.com/Funnyyanng/uni",
          "label": "GitHub",
          "en": "GitHub"
        },
        {
          "url": "https://dela.changyo.me",
          "label": "体验 Uni",
          "en": "Try Uni"
        }
      ],
      "related": []
    },
    {
      "scene": "engineering",
      "id": "factor-search",
      "legacy": 2,
      "tag": "FACTOR.EXE",
      "topics": [
        "因子",
        "AI"
      ],
      "zh": {
        "title": "因子搜索与剪枝",
        "summary": "大模型生成因子与回测验证",
        "body": [
          "我正在搭建因子挖掘系统。大模型提出假设并生成因子代码，回测程序使用相同的数据和样本区间检验各个候选因子。",
          "我正在将单因子表现、适用的市场环境和组合增量贡献接入树搜索，用于调整下一轮的搜索顺序。"
        ]
      },
      "en": {
        "title": "Factor search and pruning",
        "summary": "Factor generation and backtesting",
        "body": [
          "I am building a factor discovery system. A language model proposes hypotheses and writes factor code. The system tests candidates on the same data and sample periods.",
          "I am using standalone performance, market conditions and portfolio contributions to prioritize branches in the next search round."
        ]
      },
      "links": [],
      "related": [
        "research/factor-evaluation"
      ],
      "figure": "diagram1"
    },
    {
      "scene": "engineering",
      "id": "video-pipeline",
      "legacy": 3,
      "tag": "PIPELINE.EXE",
      "topics": [
        "财经视频",
        "自动化"
      ],
      "zh": {
        "title": "财经视频批处理",
        "summary": "一条视频只转写一次。任务中断后，从上次停下的地方继续。",
        "body": [
          "先按内容哈希复用已有的 faster-whisper 转写，再把任务进度保存到 SQLite。任务中断后，只需要恢复还没完成的部分。",
          "24 个线程共用一个滑动窗口限速器，收到 429 响应后统一暂停。使用 60 条样本测试时，吞吐量约为每分钟 54 条。"
        ]
      },
      "en": {
        "title": "Financial video pipeline",
        "summary": "Transcribe each clip once and resume interrupted jobs at the last checkpoint.",
        "body": [
          "The pipeline reuses faster-whisper transcripts by content hash and saves checkpoints in SQLite. After an interruption, it resumes unfinished work.",
          "All 24 threads share a sliding-window rate limiter and pause on HTTP 429 responses. The pipeline processed about 54 items per minute in a 60-item test."
        ]
      },
      "links": [],
      "related": [
        "notes/video-dedup",
        "research/financial-video"
      ],
      "figure": "diagram3"
    },
    {
      "scene": "engineering",
      "id": "weekly-liquidity",
      "legacy": 4,
      "tag": "REPORT.EXE",
      "topics": [
        "流动性",
        "自动化"
      ],
      "zh": {
        "title": "流动性周报自动化",
        "summary": "把半天的例行更新缩短到约一小时，把异常数据留给人判断。",
        "body": [
          "我把每周重复更新的 EPFR 跨境资金、全球流动性和股票 ETF 数据接入固定模板。脚本统一日期和单位，更新表格与图表，再把同一批结果写到 Word、PPT 和数据库。",
          "模型根据指标起草说明，我负责核对异常数据。固定模板的每周更新耗时从半天缩短到约一小时，不含专题研究。"
        ]
      },
      "en": {
        "title": "Liquidity report automation",
        "summary": "Weekly updates went from half a day to about an hour, with unusual data left for manual review.",
        "body": [
          "I connected weekly EPFR flows, global liquidity and equity ETF data to a fixed template. Scripts align dates and units, refresh charts and tables, then write the same results to Word, presentation slides and the database.",
          "A language model drafts the commentary and I check anomalies. The weekly template update went from half a day to about an hour, excluding separate research assignments."
        ]
      },
      "links": [],
      "related": [
        "notes/liquidity-checks"
      ]
    },
    {
      "scene": "engineering",
      "id": "portfolio",
      "legacy": 5,
      "tag": "GRAVITY.JS",
      "topics": [
        "交互设计",
        "开发"
      ],
      "zh": {
        "title": "个人网站开发",
        "summary": "三维粒子渲染与交互导航",
        "body": [
          "我用同一组粒子绘制五个板块。选中板块后，每颗粒子都会移向新的坐标，重组成曲面、网络、山脉、书页或排球。",
          "章节和项目序号保存在网址里，方便分享单篇笔记。开启系统的减少动态效果选项后，画面会直接切换，键盘导航仍然可用。"
        ]
      },
      "en": {
        "title": "Portfolio website",
        "summary": "3D particle rendering and navigation",
        "body": [
          "I use a single set of particles for all five sections. Each particle moves to a new position to form a surface, network, mountain range, book or volleyball.",
          "Section and project numbers are part of each URL, so individual notes can be shared. With reduced motion enabled, the scene changes instantly and keyboard navigation remains available."
        ]
      },
      "links": [
        {
          "url": "https://github.com/Funnyyanng/Funnyyanng.github.io",
          "label": "GitHub",
          "en": "GitHub"
        }
      ],
      "related": []
    },
    {
      "scene": "archive",
      "id": "uniteam",
      "legacy": 0,
      "tag": "VUE / SPRING",
      "topics": [
        "校园",
        "开发"
      ],
      "zh": {
        "title": "UniTeam",
        "summary": "跨专业组队",
        "body": [
          "UniTeam｜校园竞赛与课题组队平台原型（2025.11）",
          "我用 Vue 3、TypeScript 和 Spring Boot 开发了校园组队原型，支持发布招募信息、按技能筛选和站内私信。"
        ]
      },
      "en": {
        "title": "UniTeam",
        "summary": "Form a team",
        "body": [
          "UniTeam | Campus Competition & Research Team Prototype (2025.11)",
          "I built a team formation prototype with Vue 3, TypeScript and Spring Boot. It supports recruitment posts, skill filters and direct messages."
        ]
      },
      "links": [
        {
          "url": "https://github.com/Funnyyanng/campus-team-platform",
          "label": "GitHub",
          "en": "GitHub"
        }
      ],
      "related": []
    },
    {
      "scene": "archive",
      "id": "liubai",
      "legacy": 1,
      "tag": "RUST / MAC",
      "topics": [
        "效率",
        "开发"
      ],
      "zh": {
        "title": "留白",
        "summary": "本地排程",
        "body": [
          "留白｜模块化个人规划工具原型（2026.09）",
          "模型先把计划拆成任务，Mac 上的程序再检查先后顺序和时间冲突。原型和源码已归档。"
        ]
      },
      "en": {
        "title": "Liubai",
        "summary": "Local scheduling",
        "body": [
          "Liubai | Modular Personal Planning Prototype (2026.09)",
          "A language model drafts tasks. The macOS app checks dependencies and scheduling conflicts. The prototype and source code are archived."
        ]
      },
      "links": [
        {
          "url": "https://github.com/Funnyyanng/liubai-planner",
          "label": "GitHub",
          "en": "GitHub"
        }
      ],
      "related": []
    },
    {
      "scene": "archive",
      "id": "research-tools",
      "legacy": 2,
      "tag": "AI SKILLS",
      "topics": [
        "投研",
        "AI"
      ],
      "zh": {
        "title": "投研助手",
        "summary": "多空观点交叉检验",
        "body": [
          "投研资料整理、多空分析与演示文稿制作",
          "我开发了三个投研工具，分别用于整理资料、对比多空双方的论据和生成演示文稿。"
        ]
      },
      "en": {
        "title": "Research skills",
        "summary": "Bull and bear cases",
        "body": [
          "Research tools for evidence review, analysis and presentations",
          "I developed three tools to organize research, compare bull and bear cases and generate presentations."
        ]
      },
      "links": [],
      "related": [
        "skills/evidence"
      ]
    },
    {
      "scene": "archive",
      "id": "liuyao",
      "legacy": 3,
      "tag": "WEB DEPLOY",
      "topics": [
        "AI",
        "开发"
      ],
      "zh": {
        "title": "六爻 AI",
        "summary": "提示词与网站部署",
        "body": [
          "六爻 AI 解读网站（2026.03）",
          "我用结构化提示词将用户输入接入大模型，并将网站部署到阿里云。"
        ]
      },
      "en": {
        "title": "Liuyao AI",
        "summary": "Prompts and deployment",
        "body": [
          "Liuyao AI Interpretation Web App (2026.03)",
          "I connected structured prompts to a language model and deployed the site on Alibaba Cloud."
        ]
      },
      "links": [],
      "related": []
    },
    {
      "scene": "journey",
      "id": "sjtu",
      "legacy": 0,
      "tag": "2024.09",
      "topics": [
        "校园",
        "金融"
      ],
      "zh": {
        "title": "上海交通大学",
        "summary": "金融学与计算机科学与技术双学位",
        "body": [
          "2024.09 — 2028.06 · 上海",
          "我在上海交通大学攻读金融学与计算机科学与技术双学位。主修课程包括公司金融、计量经济学、数据结构、C++ 和机器学习。"
        ]
      },
      "en": {
        "title": "Shanghai Jiao Tong University",
        "summary": "Dual Degree: Finance & Computer Science",
        "body": [
          "2024.09 — 2028.06 · Shanghai",
          "I study finance and computer science at Shanghai Jiao Tong University. My coursework includes corporate finance, econometrics, data structures, C++ and machine learning."
        ]
      },
      "links": [],
      "related": [
        "about/campus"
      ]
    },
    {
      "scene": "journey",
      "id": "citic-futures",
      "legacy": 1,
      "tag": "2026.01",
      "topics": [
        "期权",
        "风险管理"
      ],
      "zh": {
        "title": "中信期货",
        "summary": "AI 算法研究员 · 商品期权",
        "body": [
          "2026.01 — 2026.03",
          "我负责把不同交易所的商品期权行情和合约字段整理成可比较的数据集。统一口径后，我用二叉树和 BAW 方法研究定价，并用 SVI 拟合波动率曲面，为组合保证金测算提供输入。",
          "另一项任务是把客户沟通中的合规判断写成可复核的提示词，再对照历史人工评级检查判定逻辑。"
        ]
      },
      "en": {
        "title": "CITIC Futures",
        "summary": "AI research · Commodity options",
        "body": [
          "2026.01 — 2026.03",
          "I reconciled commodity option quotes and contract specifications across exchanges. With consistent inputs, I worked on binomial and BAW pricing and fitted SVI volatility surfaces for portfolio margin calculations.",
          "I also translated compliance criteria for client communication into prompts and checked the resulting decisions against historical human reviews."
        ]
      },
      "links": [],
      "related": []
    },
    {
      "scene": "journey",
      "id": "zijie",
      "legacy": 2,
      "tag": "2026.06",
      "topics": [
        "ETF",
        "因子"
      ],
      "zh": {
        "title": "上海紫杰私募基金",
        "summary": "量化研究员 · ETF 仓位管理",
        "body": [
          "2026.06 — 2026.07",
          "我负责沪深 300 ETF 动态仓位研究，也复现研报里的选股因子。为了公平比较 Ridge、LightGBM 和 XGBoost，我按年扩展训练窗口，隔离标签重叠的样本，再逐项改变交易成本和模型参数。"
        ]
      },
      "en": {
        "title": "Shanghai Zijie Private Fund",
        "summary": "Quant research · ETF exposure",
        "body": [
          "2026.06 — 2026.07",
          "I studied dynamic CSI 300 ETF exposure and replicated published equity factors. To compare Ridge, LightGBM and XGBoost fairly, I expanded training windows annually, separated overlapping labels and varied trading costs and model parameters."
        ]
      },
      "links": [],
      "related": [
        "research/etf-allocation"
      ]
    },
    {
      "scene": "journey",
      "id": "video-study",
      "legacy": 3,
      "tag": "2026.07",
      "topics": [
        "财经视频",
        "数据处理"
      ],
      "zh": {
        "title": "财经短视频课题",
        "summary": "数据清洗与多源对齐",
        "body": [
          "我主要负责数据清洗、转写任务和异常排查。处理完 62 条异常后，我还参与了视频特征与股票数据的时间对齐、主成分分析和回归检验。"
        ]
      },
      "en": {
        "title": "Financial video study",
        "summary": "Data preparation and alignment",
        "body": [
          "I was responsible for cleaning data, running transcription jobs and investigating exceptions. I resolved 62 exceptions and helped align video features with stock data, run principal component analysis and test regressions."
        ]
      },
      "links": [],
      "related": [
        "engineering/video-pipeline"
      ]
    },
    {
      "scene": "journey",
      "id": "guotai-haitong",
      "legacy": 4,
      "tag": "2026.09",
      "topics": [
        "流动性",
        "资产配置"
      ],
      "zh": {
        "title": "国泰海通证券",
        "summary": "策略研究实习生 · 流动性与资产配置",
        "body": [
          "2026.09 — 至今",
          "每周我负责海内外流动性周报的部分图表和文字，维护股票微观流动性数据库，并协助跨组整理大类资产配置材料。",
          "常规更新之外，我研究保险资金的权益组合、跟踪主动管理 ETF 持仓与股指期货信号，并搭建融资风险看板。"
        ]
      },
      "en": {
        "title": "Guotai Haitong Securities",
        "summary": "Strategy intern · Liquidity and allocation",
        "body": [
          "2026.09 — Present",
          "Each week I prepare charts and commentary for sections of the liquidity report, help maintain an equity liquidity database and contribute to cross-team asset allocation materials.",
          "Alongside recurring coverage, I studied insurers’ equity portfolios, tracked actively managed ETF holdings and index futures signals, and built a margin risk dashboard."
        ]
      },
      "links": [],
      "related": [
        "research/insurance",
        "research/margin-risk",
        "engineering/weekly-liquidity"
      ]
    },
    {
      "scene": "journey",
      "id": "wealthathon",
      "legacy": 5,
      "tag": "2026.11",
      "topics": [
        "资产配置",
        "竞赛"
      ],
      "zh": {
        "title": "多资产组合模拟",
        "summary": "中银香港 × 港大财富管理挑战赛",
        "body": [
          "团队在 AmplifyME 平台管理模拟投资组合，连续四个季度调整股票、债券、黄金及其他大宗商品的配置比例。"
        ]
      },
      "en": {
        "title": "Multi-asset simulation",
        "summary": "BOCHK × HKU Wealthathon",
        "body": [
          "Our team managed a simulated portfolio on AmplifyME, adjusting allocations to equities, bonds, gold and other commodities over four quarters."
        ]
      },
      "links": [],
      "related": [
        "awards/wealthathon"
      ]
    },
    {
      "scene": "journey",
      "id": "factor-project",
      "legacy": 6,
      "tag": "进行中",
      "tagEn": "Now",
      "topics": [
        "因子",
        "AI"
      ],
      "zh": {
        "title": "大学生创新项目",
        "summary": "项目组长 · AI 因子挖掘",
        "body": [
          "我担任项目组长，负责设计股票因子评价体系，并将评价结果用于大模型辅助的因子搜索与剪枝。"
        ]
      },
      "en": {
        "title": "Undergraduate research",
        "summary": "Project lead · Factor discovery",
        "body": [
          "I lead the project and design the equity factor evaluation framework. I use the results to guide factor search and pruning with a language model."
        ]
      },
      "links": [],
      "related": [
        "research/factor-evaluation",
        "engineering/factor-search"
      ]
    },
    {
      "scene": "awards",
      "id": "wealthathon",
      "legacy": 0,
      "tag": "BOCHK × HKU",
      "topics": [
        "资产配置",
        "竞赛"
      ],
      "zh": {
        "title": "财富管理挑战赛",
        "summary": "全球 Top 20 · 2026.11",
        "body": [
          "首届中银香港 × 香港大学经管学院财富管理挑战赛",
          "团队在 AmplifyME 平台管理股票、债券、黄金和其他商品，四个季度的模拟组合收益约为 30%。"
        ]
      },
      "en": {
        "title": "Wealthathon",
        "summary": "Global Top 20 · 2026.11",
        "body": [
          "1st BOCHK × HKU Business School Wealthathon Challenge",
          "Our team managed equities, bonds, gold and other commodities on AmplifyME. The simulated portfolio returned approximately 30% across four quarters."
        ]
      },
      "links": [],
      "related": [
        "journey/wealthathon"
      ]
    },
    {
      "scene": "awards",
      "id": "antai",
      "legacy": 1,
      "tag": "ANTAI",
      "topics": [
        "估值",
        "电池"
      ],
      "zh": {
        "title": "安泰杯",
        "summary": "团队金奖 · 2026",
        "body": [
          "第十届“安泰杯”上市公司投资分析挑战赛",
          "我参与撰写宁德时代投资分析报告，和队友一起研究动力电池与储能业务，完成财务预测和估值。"
        ]
      },
      "en": {
        "title": "Antai Cup",
        "summary": "Team Gold · 2026",
        "body": [
          "10th Antai Cup Listed Company Investment Analysis Challenge",
          "I co-authored our CATL report. Together we studied the EV battery and storage businesses, built forecasts and valued the company."
        ]
      },
      "links": [],
      "related": [
        "research/catl"
      ]
    },
    {
      "scene": "awards",
      "id": "chia-tai",
      "legacy": 2,
      "tag": "MARKET RESEARCH",
      "topics": [
        "市场调研",
        "竞赛"
      ],
      "zh": {
        "title": "正大杯",
        "summary": "上海市一等奖 · 2026",
        "body": [
          "正大杯市场调查与分析大赛（腐皮鸡肉卷渠道策略）",
          "我担任队长，带队分析京东评论，结合消费者分群与购买意愿分析，为腐皮鸡肉卷的销售渠道排出优先顺序。"
        ]
      },
      "en": {
        "title": "Chia Tai Cup",
        "summary": "Shanghai 1st Prize · 2026",
        "body": [
          "Chia Tai Cup Market Research & Analysis Competition",
          "I led the team in analyzing JD.com reviews, identifying customer groups and studying purchase intent to prioritize sales channels for a chicken wrap product."
        ]
      },
      "links": [],
      "related": []
    },
    {
      "scene": "awards",
      "id": "zhixiang",
      "legacy": 3,
      "tag": "ESG",
      "topics": [
        "ESG",
        "竞赛"
      ],
      "zh": {
        "title": "智享杯",
        "summary": "环境风险预测 · 2025.11",
        "body": [
          "“智享杯”数据分析大赛（企业 ESG 环境风险预测）",
          "我担任队长，负责模型训练和分类阈值选择。我们用 2007 至 2022 年的 A 股公司数据研究企业环境风险，并用 SHAP 分析哪些变量影响预测。"
        ]
      },
      "en": {
        "title": "Zhixiang Cup",
        "summary": "Environmental risk · Nov 2025",
        "body": [
          "Zhixiang Cup Data Analytics — Corporate ESG Environmental Risk",
          "I led the team and handled model training and threshold selection. We studied environmental risk using A-share company data from 2007 to 2022 and used SHAP to interpret the predictions."
        ]
      },
      "links": [],
      "related": []
    },
    {
      "scene": "other",
      "id": "pandaai",
      "legacy": 0,
      "tag": "QUANT SIM",
      "topics": [
        "量化",
        "竞赛"
      ],
      "zh": {
        "title": "PandaAI",
        "summary": "量化模拟赛",
        "body": [
          "PandaAI 量化模拟赛 · “稳健价值”策略（2026.09–10）",
          "我用 AI 辅助筛选因子并提交策略。2026 年 9 月和 10 月，模拟组合分别跑赢中证全指 4.65 和 2.52 个百分点。"
        ]
      },
      "en": {
        "title": "PandaAI",
        "summary": "Quant simulation",
        "body": [
          "PandaAI Quant Simulation · 'Steady Value' Strategy (2026.09–10)",
          "Applied AI-assisted factor discovery, outperforming CSI All Share by 4.65% (Sep 2026) and 2.52% (Oct 2026) in monthly simulation."
        ]
      },
      "links": [],
      "related": []
    },
    {
      "scene": "other",
      "id": "crunchdao",
      "legacy": 1,
      "tag": "ML COMP",
      "topics": [
        "选股",
        "机器学习"
      ],
      "zh": {
        "title": "CrunchDAO",
        "summary": "美股市场中性建模",
        "body": [
          "CrunchDAO DataCrunch Equity Market Neutral #2（2026.08）",
          "我在匿名化的美股数据上比较 LightGBM 和深度学习模型。参赛期间，模型的最高排名进入全球前 50。"
        ]
      },
      "en": {
        "title": "CrunchDAO",
        "summary": "Market-neutral modeling",
        "body": [
          "CrunchDAO DataCrunch Equity Market Neutral #2 (2026.08)",
          "Benchmarked LightGBM vs deep learning on anonymized US cross-sectional features, reaching a peak Global Top 50 ranking during weeks 32–33."
        ]
      },
      "links": [],
      "related": []
    },
    {
      "scene": "other",
      "id": "fish-oil",
      "legacy": 2,
      "tag": "MARKET STUDY",
      "topics": [
        "市场调研",
        "消费"
      ],
      "zh": {
        "title": "鱼油市场调研",
        "summary": "年轻人的养生消费",
        "body": [
          "正大杯市场调查与分析大赛 · 鱼油市场与年轻养生消费",
          "我带队收集、清洗消费数据，用 SPSS 分析年轻人购买鱼油的习惯，再结合行业竞争情况讨论产品定位。"
        ]
      },
      "en": {
        "title": "Fish oil survey",
        "summary": "Young consumers",
        "body": [
          "Chia Tai Cup Market Survey · Fish Oil & Youth Wellness",
          "Team captain running SPSS statistical analysis alongside PEST and Porter's Five Forces on youth health-supplement consumption."
        ]
      },
      "links": [],
      "related": []
    },
    {
      "scene": "other",
      "id": "think-tank",
      "legacy": 3,
      "tag": "SJTU THINK TANK",
      "topics": [
        "校园",
        "市场调研"
      ],
      "zh": {
        "title": "交大青智项目",
        "summary": "新生数字适应性",
        "body": [
          "上海交通大学 2024 年度“青智”大学生智库研究项目",
          "我参与了新生数字工具使用情况调研，分析学生从高中进入大学后的使用习惯和支持需求。"
        ]
      },
      "en": {
        "title": "SJTU Think Tank",
        "summary": "First-year digital skills",
        "body": [
          "SJTU 2024 'Qingzhi' Student Think Tank Research Project",
          "Team member on an approved study examining SJTU freshmen's digital adaptation and educational support needs transitioning from high school."
        ]
      },
      "links": [],
      "related": []
    },
    {
      "scene": "notes",
      "id": "execution",
      "legacy": 0,
      "tag": "01 · BACKTESTING",
      "topics": [
        "回测",
        "交易成本"
      ],
      "zh": {
        "title": "回测成交时点",
        "summary": "收盘才确认的信号，还能按当天收盘价成交吗？",
        "body": [
          [
            "原始设置",
            "早期回测同时用当天收盘价触发止盈止损并模拟成交，未考虑信号确认与下单之间的时间差。"
          ],
          [
            "调整方法",
            "我将入场时点移至下一交易日开盘，用日内最高价和最低价检查触发条件，并计入佣金、印花税和滑点。"
          ],
          [
            "数据限制",
            "同一天触及止盈和止损价时，日线数据无法确定先后顺序。"
          ]
        ]
      },
      "en": {
        "title": "Trade execution",
        "summary": "Can you fill an order at the closing price if you need that price to generate the signal?",
        "body": [
          [
            "Original setup",
            "My initial backtest used the closing price both to trigger and fill exits. It did not allow for the time between confirming a signal and placing an order."
          ],
          [
            "Revised setup",
            "I moved entries to the next open, checked triggers against daily highs and lows and included commissions, stamp duty and slippage."
          ],
          [
            "Data limitation",
            "Daily bars cannot establish which threshold was reached first if both were hit on the same day."
          ]
        ]
      },
      "links": [],
      "related": [
        "research/stock-selection"
      ]
    },
    {
      "scene": "notes",
      "id": "liquidity-checks",
      "legacy": 1,
      "tag": "02 · AUTOMATION",
      "topics": [
        "流动性",
        "自动化"
      ],
      "zh": {
        "title": "流动性周报复核",
        "summary": "一张图突然跳升，先查市场，还是先查数据？",
        "body": [
          [
            "数据核对",
            "我核对原始表格的统计区间、单位和图表引用的数据列。"
          ],
          [
            "制图与初稿",
            "脚本计算指标并生成图表，模型根据计算结果起草每周变化说明。"
          ],
          [
            "异常处理",
            "我对照原始数据检查异常波动，区分市场变化、数据错误和统计口径调整，删除缺少数据支持的判断。"
          ]
        ]
      },
      "en": {
        "title": "Weekly report review",
        "summary": "When a chart spikes, do you check the market or the data first?",
        "body": [
          [
            "Data checks",
            "I check the reporting period, units and source columns for each chart."
          ],
          [
            "Charts and draft",
            "Scripts calculate the indicators and generate charts. A language model drafts a summary of weekly changes."
          ],
          [
            "Reviewing anomalies",
            "I check unusual movements against the source tables, distinguish market changes from errors or changes in definitions, and remove unsupported claims."
          ]
        ]
      },
      "links": [],
      "related": [
        "engineering/weekly-liquidity"
      ]
    },
    {
      "scene": "notes",
      "id": "video-dedup",
      "legacy": 2,
      "tag": "03 · DATA QUALITY",
      "topics": [
        "财经视频",
        "数据处理"
      ],
      "zh": {
        "title": "财经视频去重",
        "summary": "同一条视频提到三家公司，应该保留几条记录？",
        "body": [
          [
            "记录单位",
            "一条视频可能提到多家公司，同一家公司也可能出现在多条视频中。"
          ],
          [
            "去重方法",
            "我用股票代码和视频编号组成联合键，保留每组股票与视频的关联。音频内容相同的记录共用一份转写稿。"
          ],
          [
            "样本统计",
            "原始数据共 95,556 条股票与视频关联记录。同一视频可对应多条记录。"
          ]
        ]
      },
      "en": {
        "title": "Video deduplication",
        "summary": "If a clip mentions three companies, how many records should we keep?",
        "body": [
          [
            "Unit of observation",
            "One video may cover several companies, and each company may appear in several videos."
          ],
          [
            "Matching rules",
            "I use a composite key of ticker and video ID to retain each stock–video pair. Identical audio shares a single transcript."
          ],
          [
            "Record count",
            "The raw data contains 95,556 stock–video links. A single video may account for multiple links."
          ]
        ]
      },
      "links": [],
      "related": [
        "engineering/video-pipeline"
      ]
    },
    {
      "scene": "notes",
      "id": "limit-up",
      "legacy": 3,
      "tag": "04 · MARKET REPLAY",
      "topics": [
        "复盘",
        "A股"
      ],
      "zh": {
        "title": "二板股次日表现",
        "summary": "次日涨幅中位数为 3.43%，为什么仍然跑输市场？",
        "body": [
          [
            "样本选择",
            "我保留前一交易日全部二板股，统计它们在下一交易日的收盘涨跌幅。"
          ],
          [
            "当日收益",
            "2026 年 11 月 27 日，样本股票收盘涨幅的中位数为 3.43%。"
          ],
          [
            "相对收益",
            "以全市场等权收益和同一上市板块收益为基准，样本超额收益的中位数分别为 −3.89 和 −1.38 个百分点。"
          ]
        ]
      },
      "en": {
        "title": "Next-day returns",
        "summary": "How did a 3.43% median gain still lag the market?",
        "body": [
          [
            "Sample",
            "I tracked next-day close-to-close returns for all stocks that had closed at their daily upper limit for two consecutive sessions."
          ],
          [
            "Daily return",
            "On 27 November 2026, the median close-to-close return was 3.43%."
          ],
          [
            "Relative returns",
            "Median excess returns were −3.89 percentage points against the equal-weight market and −1.38 points against stocks on the same listing board."
          ]
        ]
      },
      "links": [
        {
          "url": "https://github.com/Funnyyanng/a-share-market-research-skill",
          "label": "GitHub",
          "en": "GitHub"
        }
      ],
      "related": [
        "engineering/market-review"
      ]
    },
    {
      "scene": "about",
      "id": "shawn",
      "legacy": 0,
      "tag": "SJTU · 2024 — 2028",
      "topics": [
        "校园",
        "金融"
      ],
      "zh": {
        "title": "龚煦洋",
        "summary": "我在上海交通大学攻读金融学与计算机科学与技术双学位，参与了宁德时代估值、ETF 仓位管理和股票因子研究。",
        "body": []
      },
      "en": {
        "title": "Shawn Gong",
        "summary": "I study finance and computer science at Shanghai Jiao Tong University. My projects include CATL valuation, ETF allocation and equity factor research.",
        "body": []
      },
      "links": [],
      "related": [
        "journey/sjtu"
      ]
    },
    {
      "scene": "about",
      "id": "software",
      "legacy": 1,
      "tag": "INTERESTS",
      "topics": [
        "自动化",
        "开发"
      ],
      "zh": {
        "title": "工具开发",
        "summary": "我开发了 Uni 校园学习助手和 A 股复盘工具，也编写了更新流动性周报的脚本。",
        "body": []
      },
      "en": {
        "title": "Software projects",
        "summary": "I developed Uni, a campus study assistant, and an A-share market review tool. I also wrote scripts to update weekly liquidity reports.",
        "body": []
      },
      "links": [],
      "related": [
        "engineering/uni"
      ]
    },
    {
      "scene": "about",
      "id": "campus",
      "legacy": 2,
      "tag": "ON CAMPUS",
      "topics": [
        "校园",
        "体育"
      ],
      "zh": {
        "title": "学生工作",
        "summary": "我担任安泰学院 2410 班班长和学院体育部部长，参与筹办首届“纵横杯”，负责协调足球、篮球和乒乓球三项赛事。",
        "body": []
      },
      "en": {
        "title": "Campus roles",
        "summary": "I represent Class 2410 and head the sports department at Antai. I coordinated football, basketball and table tennis for the first Zongheng Cup.",
        "body": []
      },
      "links": [],
      "related": [
        "journey/sjtu"
      ]
    },
    {
      "scene": "about",
      "id": "sports",
      "legacy": 3,
      "tag": "OFF SCREEN",
      "topics": [
        "体育",
        "排球"
      ],
      "zh": {
        "title": "排球与田径",
        "summary": "我在上海交通大学阳光排球队打副攻，也参加校田径队的训练。",
        "body": []
      },
      "en": {
        "title": "Volleyball and athletics",
        "summary": "I play middle blocker for SJTU’s Sunshine volleyball team and train with the university’s track and field team.",
        "body": []
      },
      "links": [],
      "related": []
    },
    {
      "scene": "skills",
      "id": "a-share-market",
      "legacy": 0,
      "tag": "MARKET",
      "topics": [
        "复盘",
        "A股"
      ],
      "zh": {
        "title": "A 股市场复盘",
        "summary": "几个题材一起上涨，背后是同一批股票吗？",
        "body": [
          [
            "输入材料",
            "交易日行情、涨跌停事件、题材成分和公开消息。"
          ],
          [
            "预期产出",
            "离线 HTML 复盘页、Markdown 报告和 JSON 快照，便于次日核对。"
          ]
        ],
        "prompt": "复盘今天的 A 股市场。把领涨题材中的重叠成分单独列出，再看各自剩下的股票表现如何。"
      },
      "en": {
        "title": "A-share market review",
        "summary": "Are the same stocks driving several themes?",
        "body": [
          [
            "Inputs",
            "Daily prices, limit events, theme constituents and public news."
          ],
          [
            "Expected output",
            "An offline HTML review, a Markdown report and a JSON snapshot for the next trading day."
          ]
        ],
        "prompt": "Review today’s A-share market. Separate stocks shared by leading themes and compare the remaining stocks in each theme."
      },
      "links": [
        {
          "url": "https://github.com/Funnyyanng/a-share-market-research-skill",
          "label": "GitHub",
          "en": "GitHub"
        }
      ],
      "related": [
        "notes/limit-up"
      ]
    },
    {
      "scene": "skills",
      "id": "evidence",
      "legacy": 1,
      "tag": "RESEARCH",
      "topics": [
        "投研",
        "数据处理"
      ],
      "zh": {
        "title": "投研资料整理",
        "summary": "同一个指标，两份报告为什么给出不同的数字？",
        "body": [
          [
            "输入材料",
            "需要对照的研报或公告，以及想核实的指标。"
          ],
          [
            "预期产出",
            "示例表格按来源并排展示数据，将口径不一致的数值留给人工核对。"
          ]
        ],
        "prompt": "对照两份电池行业报告，把储能电池出货量的统计时间、地区和单位标在数字旁边。"
      },
      "en": {
        "title": "Evidence review",
        "summary": "Why do two reports give different numbers for the same metric?",
        "body": [
          [
            "Inputs",
            "Reports or filings to compare, plus the metric to check."
          ],
          [
            "Expected output",
            "The example table groups figures by source and flags incompatible definitions for review."
          ]
        ],
        "prompt": "Compare two battery reports. Annotate each storage battery shipment figure with its period, region and unit."
      },
      "links": [],
      "related": [
        "research/catl"
      ]
    },
    {
      "scene": "skills",
      "id": "bull-bear",
      "legacy": 2,
      "tag": "ANALYSIS",
      "topics": [
        "投研",
        "估值"
      ],
      "zh": {
        "title": "多空观点交叉检验",
        "summary": "什么证据会让我改变判断？",
        "body": [
          [
            "输入材料",
            "一个具体的投资判断，以及支持或质疑它的材料。"
          ],
          [
            "预期产出",
            "示例对照表把双方的关键假设、现有证据和待验证的数据放在一起。"
          ]
        ],
        "prompt": "围绕“出货增长能否抵消降价”分别写出看多和看空的依据，指出哪项数据能区分两种判断。"
      },
      "en": {
        "title": "Bull and bear cases",
        "summary": "What evidence would change my mind?",
        "body": [
          [
            "Inputs",
            "An investment thesis and evidence for or against it."
          ],
          [
            "Expected output",
            "A sample comparison of assumptions, supporting evidence and outstanding questions."
          ]
        ],
        "prompt": "Build both sides of the case for shipment growth offsetting price cuts. Which data could distinguish them?"
      },
      "links": [],
      "related": [
        "archive/research-tools"
      ]
    },
    {
      "scene": "skills",
      "id": "slides",
      "legacy": 3,
      "tag": "PRESENTATION",
      "topics": [
        "投研",
        "演示文稿"
      ],
      "zh": {
        "title": "研究汇报制作",
        "summary": "十分钟答辩里，哪些图值得留在正文？",
        "body": [
          [
            "输入材料",
            "已有报告、图表、汇报对象与时间限制。"
          ],
          [
            "预期产出",
            "示例演示文稿按核心判断、证据和风险展开，测算细节留在附录。"
          ]
        ],
        "prompt": "把这份研究报告整理成十分钟的答辩稿。每页只讲一个判断，旁边放最有说服力的一张图。"
      },
      "en": {
        "title": "Research slides",
        "summary": "Which charts belong in a ten-minute pitch?",
        "body": [
          [
            "Inputs",
            "A report, charts, intended audience and time limit."
          ],
          [
            "Expected output",
            "The example presentation covers the thesis, evidence and risks, with detailed calculations in the appendix."
          ]
        ],
        "prompt": "Turn this research report into a ten-minute pitch. Pair each claim with its strongest chart."
      },
      "links": [],
      "related": [
        "awards/antai"
      ]
    },
    {
      "scene": "about",
      "id": "now",
      "tag": "NOW · 2026.12",
      "topics": [
        "因子",
        "开发",
        "排球"
      ],
      "zh": {
        "title": "最近在做什么",
        "summary": "一个选股因子单独看很出色，放进已有的组合，还能带来多少新信息？这是我最近在研究的问题。我也在把每天复盘 A 股的步骤写成工具。训练时，我在交大阳光排球队打副攻。",
        "body": []
      },
      "en": {
        "title": "Now",
        "summary": "I’m studying how much information a new equity factor adds to an existing portfolio. I’m also turning my daily A-share review into a tool. Off screen, I play middle blocker for SJTU’s Sunshine volleyball team.",
        "body": []
      },
      "links": [],
      "related": [
        "research/factor-evaluation",
        "skills/a-share-market"
      ]
    }
  ]
};

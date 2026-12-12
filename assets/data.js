// Curated references only. Each project keeps its original content and address.
window.SITE_DATA = {
  featured: [
    'research/catl',
    'research/etf-allocation',
    'engineering/factor-search',
    'engineering/uni',
    'skills/a-share-market'
  ],
  i18n:{
  "zh": {
    "switchLanguage": "Switch to English",
    "heroTitle": "龚煦洋 · Shawn Gong",
    "btnCopyEmail": "复制邮箱",
    "c1Cap": "FIG 01 · LLM TREE-SEARCH FACTOR LOOP",
    "c2Cap": "FIG 02 · LEAKAGE-CONTROLLED BACKTEST PIPELINE",
    "c3Cap": "FIG 03 · MULTIMODAL DATA PIPELINE",
    "ddCaption": "2023.01–2026.07 样本外回测最大回撤对比（非实盘收益）",
    "footerNote": "由 Codex 与 Antigravity 协同构建 · GitHub Pages 自动部署",
    "toastCopied": "已复制邮箱：gx-yanng@sjtu.edu.cn",
    "toastCopyFailed": "无法复制，请手动复制：gx-yanng@sjtu.edu.cn",
    "sections": [
      [
        "research",
        "drawdown",
        "投资研究",
        "RESEARCH",
        "估值、选股与组合风险"
      ],
      [
        "engineering",
        "terminal",
        "工程项目",
        "ENGINEERING",
        "工具、应用与实验原型"
      ],
      [
        "skills",
        "nodes",
        "Skills",
        "WORKFLOWS",
        "可复用的 AI 工作流与示例指令"
      ],
      [
        "notes",
        "book",
        "研究笔记",
        "NOTES",
        "回测、数据处理与复盘"
      ],
      [
        "journey",
        "peaks",
        "个人经历",
        "JOURNEY",
        "教育、实习与竞赛"
      ],
      [
        "about",
        "ball",
        "关于我",
        "ABOUT",
        "专业、项目与校园生活"
      ]
    ]
  },
  "en": {
    "switchLanguage": "切换中文",
    "heroTitle": "Shawn Gong · 龚煦洋",
    "btnCopyEmail": "Copy Email",
    "c1Cap": "FIG 01 · LLM TREE-SEARCH FACTOR LOOP",
    "c2Cap": "FIG 02 · LEAKAGE-CONTROLLED BACKTEST PIPELINE",
    "c3Cap": "FIG 03 · MULTIMODAL DATA PIPELINE",
    "ddCaption": "2023.01–2026.07 OOS Backtest Max Drawdown Comparison (Non-Live)",
    "footerNote": "Co-built with Codex & Antigravity · Automated via GitHub Pages",
    "toastCopied": "Email copied: gx-yanng@sjtu.edu.cn",
    "toastCopyFailed": "Couldn’t copy. Copy manually: gx-yanng@sjtu.edu.cn",
    "sections": [
      [
        "research",
        "drawdown",
        "Research",
        "RESEARCH",
        "Valuation, stocks & risk"
      ],
      [
        "engineering",
        "terminal",
        "Engineering",
        "ENGINEERING",
        "Tools, apps and prototypes"
      ],
      [
        "skills",
        "nodes",
        "Skills",
        "WORKFLOWS",
        "Reusable AI workflows and sample prompts"
      ],
      [
        "notes",
        "book",
        "Notes",
        "NOTES",
        "Backtests, data & market reviews"
      ],
      [
        "journey",
        "peaks",
        "Journey",
        "JOURNEY",
        "Education, work & competitions"
      ],
      [
        "about",
        "ball",
        "About me",
        "ABOUT",
        "Studies, projects & sports"
      ]
    ]
  }
}};
window.SITE_DATA.diagrams = [
`<svg viewBox="0 0 360 156" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="LLM Tree Search Factor Loop Diagram">
                <rect x="12" y="18" width="96" height="40" rx="4" stroke="currentColor" stroke-opacity="0.35"/>
                <text x="60" y="36" text-anchor="middle" fill="currentColor" font-size="10" font-family="ui-monospace, monospace">LLM Hypothesis</text>
                <text x="60" y="49" text-anchor="middle" fill="currentColor" fill-opacity="0.6" font-size="9" font-family="ui-monospace, monospace">Factor Code</text>

                <path d="M108 38H132" stroke="var(--accent)" stroke-width="1.4"/>
                <polygon points="132,38 126,34.5 126,41.5" fill="var(--accent)"/>

                <rect x="134" y="18" width="96" height="40" rx="4" stroke="var(--accent)" stroke-width="1.3"/>
                <text x="182" y="36" text-anchor="middle" fill="var(--accent)" font-size="10" font-family="ui-monospace, monospace">Quality Eval</text>
                <text x="182" y="49" text-anchor="middle" fill="currentColor" fill-opacity="0.6" font-size="9" font-family="ui-monospace, monospace">IC / Regime / Lift</text>

                <path d="M230 38H254" stroke="var(--accent)" stroke-width="1.4"/>
                <polygon points="254,38 248,34.5 248,41.5" fill="var(--accent)"/>

                <rect x="256" y="18" width="92" height="40" rx="4" stroke="currentColor" stroke-opacity="0.35"/>
                <text x="302" y="36" text-anchor="middle" fill="currentColor" font-size="10" font-family="ui-monospace, monospace">Pool Filter</text>
                <text x="302" y="49" text-anchor="middle" fill="currentColor" fill-opacity="0.6" font-size="9" font-family="ui-monospace, monospace">Low Redundancy</text>

                <!-- Feedback Loop -->
                <path d="M182 58V96H60V64" stroke="currentColor" stroke-opacity="0.45" stroke-dasharray="4 3"/>
                <polygon points="60,59 56.5,65 63.5,65" fill="currentColor" fill-opacity="0.6"/>
                <rect x="78" y="84" width="92" height="22" rx="3" fill="var(--bg)" stroke="currentColor" stroke-opacity="0.25"/>
                <text x="124" y="98" text-anchor="middle" fill="currentColor" fill-opacity="0.72" font-size="9" font-family="ui-monospace, monospace">Tree Expansion</text>

                <path d="M302 58V124H200" stroke="var(--accent)" stroke-opacity="0.7"/>
                <rect x="196" y="110" width="152" height="28" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-opacity="0.5"/>
                <text x="272" y="128" text-anchor="middle" fill="var(--accent)" font-size="10" font-family="ui-monospace, monospace">Selected Alpha Set</text>
              </svg>`,
`<svg viewBox="0 0 360 156" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A-Share Backtest Pipeline Diagram">
                <rect x="14" y="16" width="102" height="36" rx="4" stroke="currentColor" stroke-opacity="0.35"/>
                <text x="65" y="32" text-anchor="middle" fill="currentColor" font-size="10" font-family="ui-monospace, monospace">Tushare Pro</text>
                <text x="65" y="44" text-anchor="middle" fill="currentColor" fill-opacity="0.6" font-size="9" font-family="ui-monospace, monospace">PostgreSQL raw</text>

                <path d="M116 34H142" stroke="currentColor" stroke-opacity="0.45"/>
                <rect x="142" y="16" width="106" height="36" rx="4" stroke="currentColor" stroke-opacity="0.35"/>
                <text x="195" y="32" text-anchor="middle" fill="currentColor" font-size="10" font-family="ui-monospace, monospace">Point-in-Time</text>
                <text x="195" y="44" text-anchor="middle" fill="currentColor" fill-opacity="0.6" font-size="9" font-family="ui-monospace, monospace">Lag · ST/Halt Filter</text>

                <path d="M248 34H268V74" stroke="var(--accent)" stroke-width="1.3"/>
                <rect x="14" y="74" width="150" height="64" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-opacity="0.55"/>
                <text x="89" y="95" text-anchor="middle" fill="var(--accent)" font-size="10" font-family="ui-monospace, monospace">Bias Remediation</text>
                <text x="89" y="111" text-anchor="middle" fill="currentColor" font-size="9.2" font-family="ui-monospace, monospace">T+1 Open Entry</text>
                <text x="89" y="125" text-anchor="middle" fill="currentColor" font-size="9.2" font-family="ui-monospace, monospace">Intraday Stops + Costs</text>

                <rect x="184" y="74" width="162" height="64" rx="4" stroke="currentColor" stroke-opacity="0.35"/>
                <text x="265" y="95" text-anchor="middle" fill="currentColor" font-size="10" font-family="ui-monospace, monospace">5-Gen Alpha Engine</text>
                <text x="265" y="111" text-anchor="middle" fill="currentColor" fill-opacity="0.7" font-size="9.2" font-family="ui-monospace, monospace">6-Factor LightGBM</text>
                <text x="265" y="125" text-anchor="middle" fill="currentColor" fill-opacity="0.7" font-size="9.2" font-family="ui-monospace, monospace">Size Tilt · Vol Timing</text>

                <path d="M184 106H166" stroke="var(--accent)" stroke-width="1.3"/>
              </svg>`,
`<svg viewBox="0 0 360 156" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Douyin Multimodal Data Pipeline Diagram">
                <rect x="12" y="18" width="104" height="44" rx="4" stroke="currentColor" stroke-opacity="0.35"/>
                <text x="64" y="37" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="700" font-family="ui-monospace, monospace">95,556</text>
                <text x="64" y="52" text-anchor="middle" fill="currentColor" fill-opacity="0.65" font-size="9" font-family="ui-monospace, monospace">(Ticker, VideoID)</text>

                <path d="M116 40H136" stroke="currentColor" stroke-opacity="0.45"/>
                <rect x="136" y="18" width="106" height="44" rx="4" stroke="currentColor" stroke-opacity="0.35"/>
                <text x="189" y="36" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="ui-monospace, monospace">faster-whisper</text>
                <text x="189" y="50" text-anchor="middle" fill="currentColor" fill-opacity="0.65" font-size="8.8" font-family="ui-monospace, monospace">Hash + SQLite Resume</text>

                <path d="M242 40H262" stroke="var(--accent)" stroke-width="1.3"/>
                <rect x="262" y="18" width="86" height="44" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-opacity="0.6"/>
                <text x="305" y="37" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="700" font-family="ui-monospace, monospace">+98%</text>
                <text x="305" y="51" text-anchor="middle" fill="currentColor" fill-opacity="0.7" font-size="8.5" font-family="ui-monospace, monospace">24T Throughput</text>

                <path d="M305 62V86H180V94" stroke="currentColor" stroke-opacity="0.4"/>
                <rect x="34" y="94" width="292" height="44" rx="4" stroke="currentColor" stroke-opacity="0.35"/>
                <text x="180" y="113" text-anchor="middle" fill="currentColor" font-size="10" font-family="ui-monospace, monospace">99 Stocks · 5,061 Multimodal Rows</text>
                <text x="180" y="128" text-anchor="middle" fill="currentColor" fill-opacity="0.65" font-size="9" font-family="ui-monospace, monospace">Sentence Alignment → PCA → Stock-Clustered Regression</text>
              </svg>`
];

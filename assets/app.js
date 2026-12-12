(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const main=$('main'), reader=$('reader'), nav=$('nav');
  const github='https://github.com/Funnyyanng';
  const mail='gx-yanng@sjtu.edu.cn';
  const pdf='./docs/catl-investment-report.pdf';
  const num=n=>String(n+1).padStart(2,'0');
  const img=art=>`<canvas width="96" height="60" data-art-canvas="${art}" aria-hidden="true"></canvas>`;
  const draw=root=>root.querySelectorAll('canvas').forEach(Stage.draw);
  const ext=(url,label)=>`<a class="action" href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
  const btn=(action,label,cls='')=>`<button class="${cls}" data-act="${action}">${label}</button>`;
  const jump=(path,label)=>`<a class="action" href="#${path}">${label} →</a>`;
  const t=(zh,en)=>lang==='en'?en:zh;
  let lang='zh',audio,enabled=false,scene='home',index=0,sets,sections,d,hover=-1;
  let lastOpener,toastTimer;
  try {if(localStorage.getItem('shawn-site-lang')==='en')lang='en';}catch{}
  function content(){
    d=SITE_DATA.i18n[lang];
    sections=[
      ['research','drawdown',t('投资与量化','Research'),'RESEARCH',t('估值、因子与回测','Valuation, factors & backtests')],
      ['engineering','terminal',t('AI 与工程','Engineering'),'ENGINEERING',t('从数据到可用的工具','From data to tools')],
      ['journey','peaks',t('成长轨迹','Journey'),'JOURNEY',t('交大、实习与竞赛','SJTU, internships & awards')],
      ['notes','book',t('研究手稿','Notes'),'NOTES',t('三次研究复盘','Three field notes')],
      ['about','orbit',t('关于我','About me'),'ABOUT',t('从金融到排球场','From finance to volleyball')]
    ];
    const repo=path=>ext(github+'/'+path,'GitHub');
    const item=(art,tag,title,sub,body=[],links='',extra='')=>({art,tag,title,sub,body,links,extra});
    const diagram=n=>`<figure>${SITE_DATA.diagrams[n-1]}<figcaption>${d['c'+n+'Cap']}</figcaption></figure>`;
    const valuation=`<figure class="sensitivity"><figcaption>${t('交互示例 · 单位毛利不变时的销量敏感性','Illustration · volume sensitivity at constant unit gross profit')}</figcaption>
      <label>${t('销量变化','Volume change')} <output id="change">0%</output>
      <input aria-label="${t('销量变化','Volume change')}" id="volume" type="range" min="-20" max="20" step="1" value="0"></label>
      <div>${t('毛利指数','Gross profit index')} <b id="profit">100</b></div>
      <div class="meter"><i id="profitBar"></i></div>
      <figcaption>${t('基期毛利设为 100，仅演示量价关系，不代表报告预测或目标价。','Base gross profit = 100. A mechanical illustration, separate from the report forecast and price target.')}</figcaption></figure>`;
    const drawdowns=`<figure class="comparison"><figcaption>${d.ddCaption}</figcaption>${[[t('动态仓位','Dynamic'),7.01],[t('买入持有','Buy & hold'),24.24]].map(([label,value])=>`<div>${label} <b>${value}%</b><span style="width:${value/24.24*100}%"></span></div>`).join('')}</figure>`;
    const market=repo('a-share-market-research-skill');
    const campus=repo('uni')+ext('https://dela.changyo.me',t('在线体验','Live demo'));
    const short=['UniTeam',t('留白','Liubai'),'AI Skills',t('全球股票多空组合','Global long–short'),t('六爻 AI','Liuyao AI')];
    const awardNames=['BOCHK × HKU',t('安泰杯','Antai Cup'),t('正大杯','Chia Tai Cup'),t('智享杯','ESG prediction')];
    const titles=[t('回测为何失效？','Why do backtests fail?'),t('半天如何缩成一小时？','Half a day to one hour?'),t('如何清洗 95,556 条记录？','How to clean 95,556 records?')];
    sets={
      research:[
        item('catl','300750.SZ',d.card1Title,d.featStat1V,[d.featDesc],ext(pdf,t('阅读完整报告','Read report'))+jump('awards/1',t('竞赛','Award')),valuation),
        item('drawdown','CSI 300 ETF',d.card2Title,t('样本外回测 · +41.33%','Out-of-sample · +41.33%'),[d.tl2B1,d.tl2B2,d.p1Short],jump('notes/0/read',t('读回测笔记','Backtest notes')),drawdowns),
        item('tree','LLM × FACTORS',d.card6Title,d.card6Metric,[d.c1B1,d.c1B2],jump('engineering/2',t('工程实现','Engineering')),diagram(1)),
        item('flow','A-SHARES',t('多因子选股系统','Multi-factor selection'),t('五代策略迭代','Five model iterations'),[d.c2B1,d.c2B2],jump('notes/0/read',t('偏差复盘','Bias review')),diagram(2)),
        item('wave','ALT DATA',d.card7Title,t('95,556 条关联记录','95,556 records'),[d.c3B1,d.c3B2],jump('notes/2/read',t('清洗笔记','Pipeline notes')),diagram(3)),
        item('orbit','CSI 300 TR',t('险资权益组合','Insurance portfolios'),t('绝对与相对收益','Absolute & relative returns'),[t('以沪深 300 全收益指数为基准，测算 3 个月至 10 年的滚动持有表现。强贝塔行情中，追求绝对收益和相对收益的组合，在排名与回撤上会产生怎样的差异？','I studied rolling holding periods from three months to ten years using the CSI 300 Total Return Index. How do rankings and drawdowns diverge for absolute and relative return strategies during strong market rallies?')],jump('journey/4',d.tl1Org)),
        item('terminal','RISK MONITOR',t('融资风险看板','Margin risk monitor'),t('融资余额 × 维持担保比例','Margin balances & collateral'),[t('在国泰海通策略研究实习期间，我将融资余额和维持担保比例放在同一个看板里，观察杠杆规模与担保缓冲的变化。汇总数据不能直接给出单个账户的强平点。','At Guotai Haitong, I tracked margin balances alongside collateral ratios to study changes in leverage and collateral buffers. These aggregates do not reveal individual liquidation thresholds.')],jump('journey/4',d.tl1Org))
      ],
      engineering:[
        item('terminal','MARKET.EXE',d.os1Title,'Python · Codex',[d.os1Desc,d.e2P2],market+jump('notes/1/read',t('设计笔记','Design notes'))),
        item('agent','UNI.EXE',d.os2Title,'TypeScript · SJTU',[d.os2Desc],campus),
        item('tree','FACTOR.EXE',d.card6Title,'LLM · Tree search',[d.c1B2,d.c1B1],jump('research/2',t('因子研究','Research')),diagram(1)),
        item('wave','PIPELINE.EXE',d.card7Title,'Whisper · SQLite',[d.c3B1,d.c3B2],jump('notes/2/read',t('工程复盘','Field notes')),diagram(3)),
        item('flow','REPORT.EXE',t('流动性周报自动化','Liquidity report automation'),'Python · EPFR',[d.tl1B3,d.e2P1],jump('notes/1/read',t('工作流笔记','Workflow notes'))),
        item('orbit','GRAVITY.JS',t('这个网站','This portfolio'),'JavaScript · Canvas',[t('逐像素计算球面的明暗和纹理，用有序抖动生成黑白颗粒。环绕星球的波形来自数学函数，和研究中的实际回测数据相互独立。','The globe samples light and texture pixel by pixel with ordered dithering. Its orbital trace comes from a mathematical function and contains no performance data.')],repo('Funnyyanng.github.io'))
      ],
      archive:short.map((s,i)=>item(['agent','terminal','flow','drawdown','orbit'][i],d['mp'+(i+1)+'Tag'],s,t('原型与探索','Experiments'),[d['mp'+(i+1)+'Title'],d['mp'+(i+1)+'Desc']],i<2?repo(['campus-team-platform','liubai-planner'][i]):'')),
      journey:[
        item('peaks','2024.09',d.eduSchool,d.eduMajor,[d.eduDate,d.eduCourses,d.campusDetail],jump('about/3',t('球场之外','Beyond'))),
        item('terminal','2026.01',d.tl3Org,d.tl3Role,[d.tl3Date,d.tl3B1,d.tl3B2,d.tl3B3]),
        item('drawdown','2026.06',d.tl2Org,d.tl2Role,[d.tl2Date,d.tl2B1,d.tl2B2],jump('research/1/read',t('样本外结果','Results'))),
        item('wave','2026.07',d.card7Title,d.c3Kicker,[d.c3B1,d.c3B2],jump('research/4/read',t('研究架构','Architecture'))),
        item('flow','2026.09',d.tl1Org,d.tl1Role,[d.tl1Date,d.tl1B1,d.tl1B2,d.tl1B3],jump('engineering/4',t('周报工具','Report tooling'))),
        item('medal','2026.11',awardNames[0],d.h1Badge,[d.h1Title,d.h1Desc],jump('awards',t('其他竞赛','More awards'))),
        item('tree','2026',d.card6Title,d.card6Metric,[d.c1Kicker,d.c1B1,d.c1B2],jump('research/2',t('查看研究','Research')))
      ],
      awards:awardNames.map((s,i)=>item('medal',['HKU','ANTAI','SURVEY','ESG'][i],s,d['h'+(i+1)+'Badge'],[d['h'+(i+1)+'Title'],d['h'+(i+1)+'Desc']],i===1?jump('research/0/read',d.card1Title):'')),
      other:['PandaAI','CrunchDAO',t('鱼油市场调研','Fish oil survey'),t('交大青智项目','SJTU Think Tank')].map((s,i)=>item(['drawdown','tree','wave','book'][i],d['me'+(i+1)+'Tag'],s,t('模拟赛与调研','Projects & simulations'),[d['me'+(i+1)+'Title'],d['me'+(i+1)+'Desc']])),
      notes:titles.map((s,i)=>{
        const k='e'+(i+1);
        return item(['drawdown','flow','wave'][i],d[k+'Meta'],s,d[k+'Title'],[1,2,3].map(n=>[d[k+'H'+n],d[k+'P'+n]]),i===1?market:jump('research/'+(i===0?3:4),t('相关研究','Related work')));
      }),
      about:[
        item('catl','FINANCE',t('从一块电池开始','Starting with a battery'),t('我在上海交大学习金融和计算机。研究宁德时代时，我最想弄明白的是，一块电池的售价变了，股东能拿到的现金会怎么变？','I study finance and computer science at SJTU. Researching CATL made me ask how a change in the price of a battery affects cash available to shareholders.'),[],jump('research',d.card1Title)),
        item('drawdown','QUANT',t('把时间拨回下单前','Before the trade'),t('研究一条漂亮的回测曲线时，我会先问，做交易决定的那一刻，我真的能看到这个数据吗？','When a backtest looks good, I ask whether I actually had that information when the trade was made.'),[],jump('notes/0/read',titles[0])),
        item('agent','AI',t('把重复的事写成工具','Building tools'),t('我把数据更新、计算与制图交给脚本，用语言模型整理变化，自己复核最值得追问的异常。','Scripts update data and charts. A language model summarizes changes. I review the surprises.'),[],jump('engineering',t('探索工程','View tools'))),
        item('ball','BEYOND',t('离开屏幕，走上球场','Away from the screen'),t('我是上海交大阳光排球队和阳光田径队的一员，也在安泰学院体育部参与组织校园赛事。','I play volleyball and compete in track and field at SJTU. I also help organize campus sports at Antai.'),[],jump('journey/0/read',t('校园经历','Campus life')))
      ]
    };
  }

  const group=()=>({archive:'engineering',awards:'journey',other:'journey'})[scene]||scene;
  const total=()=>scene==='home'?sections.length:sets[scene].length;
  const current=()=>sets[scene][index];
  const wrap=i=>(i+total())%total();
  function header(){
    document.documentElement.lang=t('zh-CN','en');
    nav.innerHTML=sections.map(([id,,name])=>`<a href="#${id}" ${group()===id?'aria-current="page"':''}>${name}</a>`).join('');
    $('lang').textContent=t('EN','中文');
    $('lang').ariaLabel=d.switchLanguage;
    $('sound').ariaLabel=t('交互音效','Interaction sounds');
    $('menu').ariaLabel=t('导航','Navigation');
    $('hint').textContent=scene==='home'?t('选择一张卡片，进入探索','Choose a card to explore'):t('← → 切换　·　Esc 返回','← → Browse   ·   Esc Back');
    document.title=(scene==='home'?t('龚煦洋','Portfolio'):current().title)+' · Shawn Gong';
  }
  function home(){
    return `<div class="system">
      <svg class="orbits" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
        <ellipse cx="500" cy="300" rx="485" ry="289"/>
        <ellipse cx="500" cy="300" rx="452" ry="265" stroke-dasharray="2 7"/>
        <path d="M 12 300 h 14 M 19 293 v 14 M 974 300 h 14 M 981 293 v 14 M 493 589 h 14 M 500 582 v 14"/>
      </svg>
      <div id="identity"></div>
      ${sections.map(([id,art,name,code],i)=>`<a class="sat s${i}" data-sector="${i}" href="#${id}">
        <span class="pass"><span class="ticket"><small>SG<span>${num(i)}</span></small>${img(art)}<b class="barcode"></b></span>
        <span class="ticket reverse"><strong>${num(i)}</strong><small>${code} ↗</small></span></span>
        <span class="sectorLabel">${name}</span>
      </a>`).join('')}
    </div>`;
  }
  function preview(i){
    const root=$('identity');
    if(!root)return;
    hover=i;
    root.innerHTML=i<0?`<small>SHANGHAI JIAO TONG UNIVERSITY</small><h1>${t('龚煦洋','Shawn Gong')}</h1><b>${t('SHAWN GONG','龚煦洋')}</b><p>${t('金融学 × 计算机科学与技术','Finance × Computer Science')}</p>`:
      `<small>${num(i)} / ${sections[i][3]}</small><h1 class="selected">${sections[i][2]}</h1><p>${sections[i][4]}</p>`;
    main.querySelectorAll('.sat').forEach((el,j)=>el.classList.toggle('lit',i===j));
  }
  function fan(){
    const limit=scene==='notes'?1:2;
    return `<div class="fan">${sets[scene].map((item,i)=>{
      let n=wrap(i-index);
      if(n>total()/2)n-=total();
      const order=Math.abs(n);
      if(order>limit)return '';
      return `<button data-act="${n?'pick-'+i:'read'}" class="file f${n+2}" style="--order:${order};--n:${n}" aria-label="${item.title}">
        <span class="file-top">${scene==='notes'?'FIELD NOTES':item.tag} <b>${num(i)}</b></span>
        ${img(item.art)}
        <strong>${item.title}</strong>
        <span class="subtitle">${scene==='notes'?item.tag.split('·').pop():item.sub}</span>
        <span class="stamp">SHAWN GONG <span>${n?'＋':'↗'}</span></span>
      </button>`;
    }).join('')}</div>`;
  }
  function consoleView(item){
    return `<button class="terminal" data-act="read">
      <span class="shell-head">SG / ${scene==='archive'?'ARCHIVE':'WORKSPACE'} <span>−　□　×</span></span>
      <span class="screen">${img(item.art)}<span><small>~/shawn/ ${num(index)}</small>
        <strong>&gt; ${item.tag}<i></i></strong><b>${item.title}</b><em>${item.sub}</em></span></span>
    </button>`;
  }
  function journey(item){
    return `<div class="path">
      <div class="rail">${sets[scene].map((a,i)=>`<button data-act="pick-${i}" aria-label="${a.title}" aria-pressed="${index===i}"><i></i><span>${a.tag}</span></button>`).join('')}</div>
      <button class="moment" data-act="read">${img(item.art)}<span><small>${item.tag}</small><strong>${item.title}</strong><span>${item.sub}</span></span></button>
    </div>`;
  }
  function about(item){
    return `<article class="story">${img(item.art)}<div><small>${num(index)} / ${item.tag}</small>
      <h1>${item.title}</h1><p>${item.sub}</p>${item.links}</div></article>`;
  }
  function chapter(){
    const item=current(),root=group();
    const tabs=root==='engineering'?[['engineering',t('程序','Programs')],['archive',t('早期原型','Archive')]]:
      root==='journey'?[['journey',t('时间轴','Timeline')],['awards',t('竞赛','Awards')],['other',t('更多探索','More')]]:[];
    const body=scene==='about'?about(item):scene==='journey'?journey(item):root==='engineering'?consoleView(item):fan();
    const more=scene==='notes'?t('翻开手稿','Read notes'):root==='engineering'?t('打开项目','Open project'):t('查看详情','View details');
    return `<div class="topline"><a class="back" href="#home">← <span>${t('星系','Home')}</span></a>
      <div class="tabs">${tabs.length?tabs.map(([id,l])=>`<a href="#${id}" aria-pressed="${id===scene}">${l}</a>`).join(''):sections.find(a=>a[0]===root)[3]}</div>
      <small>${num(index)} / ${num(total()-1)}</small></div>
      <div class="stage">${body}</div>
      <div class="controls">
        ${btn('prev','←','arrow')}
        ${scene==='about'?btn(index===3?'contact':'next',index===3?t('联系我','Contact'):t('下一章','Next chapter'),'primary'):btn('read',more+' ↗','primary')}
        ${btn('next','→','arrow')}
      </div><div class="dots">${sets[scene].map((a,i)=>`<button data-act="pick-${i}" aria-label="${a.title}" aria-pressed="${i===index}"></button>`).join('')}</div>
      <span class="sr" aria-live="polite">${item.title}</span>`;
  }
  reader.addEventListener('input',e=>{
    if(e.target.id!=='volume')return;
    const value=Number(e.target.value);
    $('change').value=(value>0?'+':'')+value+'%';
    $('profit').textContent=100+value;
    $('profitBar').style.width=(100+value)/120*100+'%';
  });
  function paper(contact=false){
    const close=btn('close','×','close');
    const item=contact?null:current();
    const text=contact?`<small>SHANGHAI / UTC+8</small><h2 id="paperTitle">${d.heroTitle}</h2>
      <p>${d.heroKicker} · TOEFL 102</p><a class="address" href="mailto:${mail}">${mail}</a>
      <div class="actions">${btn('copy',d.btnCopyEmail,'action')}${ext(github,'GitHub')}</div>
      <p class="credit">${d.footerNote}<br>《生成式人工智能及编程实践 2026年秋学期》</p>`:
      `<small>${item.tag} / ${num(index)}</small><h2 id="paperTitle">${scene==='notes'?item.sub:item.title}</h2>
      ${scene==='notes'?'':`<b>${item.sub}</b>`}
      ${item.body.map(v=>Array.isArray(v)?`<h3>${v[0]}</h3><p>${v[1]}</p>`:`<p>${v}</p>`).join('')}
      ${item.extra}<div class="actions">${item.links}</div>`;
    reader.innerHTML=`<div class="paper-head">SG / ${contact?'CONTACT':scene.toUpperCase()} ${close}</div><article>${text}</article>`;
    reader.querySelector('.close').ariaLabel=t('关闭','Close');
    if(!reader.open){lastOpener=document.activeElement;reader.showModal();}
    reader.scrollTop=0;
  }
  function route(){
    const [name,n,mode]=location.hash.slice(1).split('/');
    const next=Object.hasOwn(sets,name)?name:'home';
    const i=next!=='home'&&Number.isInteger(+n)&&+n>=0&&+n<sets[next].length?+n:0;
    const same=scene===next&&index===i&&main.firstElementChild;
    if(reader.open){document.body.append($('toast'));reader.close();}
    closeMenu();
    scene=next;index=i;
    if(!same){
      const prior=main.querySelector(':focus')?.dataset.act;
      const oldFiles=new Map(Array.from(main.querySelectorAll('.file'),file=>[file.getAttribute('aria-label'),file.getBoundingClientRect()]));
      main.className=scene;
      header();
      main.innerHTML=scene==='home'?home():chapter();
      if(scene==='home')preview(-1);
      else{
        main.querySelector('[data-act="prev"]').ariaLabel=t('上一项','Previous');
        main.querySelector('.arrow[data-act="next"]').ariaLabel=t('下一项','Next');
      }
      if(oldFiles.size&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
        main.querySelectorAll('.file').forEach(file=>{
          const old=oldFiles.get(file.getAttribute('aria-label'));
          if(!old||!file.animate)return;
          file.style.animation='none';
          const box=file.getBoundingClientRect();
          file.animate([{translate:(old.x-box.x)+'px '+(old.y-box.y)+'px'},{translate:'0 0'}],
            {duration:440,easing:'cubic-bezier(.2,.65,.18,1)'});
        });
      }
      draw(main);
      Stage.set(scene);
      if(prior){
        const focus=prior.startsWith('pick-')?main.querySelector('.primary'):main.querySelector(`[data-act="${prior}"]`);
        (focus||main).focus({preventScroll:true});
      }
    }
    if(mode==='read'&&scene!=='home'&&scene!=='about')paper();
    else if(mode==='contact')paper(true);
    else if(same&&lastOpener?.isConnected)lastOpener.focus({preventScroll:true});
  }
  function go(hash,replace=false){
    if(replace){history.replaceState(null,'','#'+hash);route();}
    else {
      history.pushState({detail:hash.endsWith('/read')||hash.endsWith('/contact')},'','#'+hash);
      route();
    }
  }
  function turnTo(i){
    if(scene==='home')preview(wrap(i));
    else go(scene+'/'+wrap(i),true);
  }
  function step(delta){
    turnTo((scene==='home'?(hover<0?(delta>0?-1:0):hover):index)+delta);
  }
  function dismiss(){
    if(reader.open){
      if(history.state?.detail)history.back();
      else go(scene+'/'+index,true);
    }
    else if(nav.classList.contains('open'))closeMenu();
    else if(scene!=='home')go('home');
    else preview(-1);
  }
  function closeMenu(){
    nav.classList.remove('open');
    $('menu').setAttribute('aria-expanded','false');
  }
  function beep(){
    if(!enabled||!audio)return;
    const osc=audio.createOscillator(),gain=audio.createGain();
    osc.type='sine';osc.frequency.value=490+index*35;
    gain.gain.setValueAtTime(.035,audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.085);
    osc.connect(gain).connect(audio.destination);osc.start();osc.stop(audio.currentTime+.09);
  }
  async function copy(){
    let msg=d.toastCopied;
    try{await navigator.clipboard.writeText(mail);}catch{msg=d.toastCopyFailed;}
    const toast=$('toast');
    if(reader.open)reader.append(toast);toast.textContent=msg;
    clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.textContent='',2600);
  }
  $('lang').onclick=()=>{
    lang=t('en','zh');
    try{localStorage.setItem('shawn-site-lang',lang);}catch{}
    content();main.replaceChildren();route();
  };
  $('sound').onclick=()=>{
    if(!window.AudioContext)return;
    audio??=new AudioContext();audio.resume();
    enabled=!enabled;
    $('sound').setAttribute('aria-pressed',String(enabled));
  };
  $('menu').onclick=()=>$('menu').setAttribute('aria-expanded',String(nav.classList.toggle('open')));
  $('email').onclick=()=>go(scene+'/'+index+'/contact');
  reader.addEventListener('cancel',e=>{e.preventDefault();dismiss();});

  document.addEventListener('click',e=>{
    if(e.target===reader){dismiss();return;}
    const el=e.target.closest('a,button');
    if(!el)return;
    if(nav.contains(el))closeMenu();
    if(el.matches('a[href^="#"]')&&reader.open&&el.hash===location.hash){
      e.preventDefault();dismiss();return;
    }
    beep();
    const act=el.dataset.act;
    if(act==='prev'||act==='next')step(act==='next'?1:-1);
    if(act?.startsWith('pick-'))turnTo(Number(act.slice(5)));
    if(act==='read'||act==='contact')go(scene+'/'+index+'/'+act);
    if(act==='close')dismiss();
    if(act==='copy')copy();
  });
  for(const kind of ['pointerover','focusin'])main.addEventListener(kind,e=>{
    const sector=e.target.closest('.sat');
    if(sector&&e.pointerType!=='touch'&&hover!==+sector.dataset.sector)preview(+sector.dataset.sector);
  });
  for(const kind of ['pointerout','focusout'])main.addEventListener(kind,e=>{
    const sector=e.target.closest('.sat');
    if(sector&&!sector.contains(e.relatedTarget))preview(-1);
  });
  addEventListener('keydown',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||reader.open)return;
    if(e.key==='Escape')dismiss();
    if(nav.classList.contains('open'))return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();step(e.key==='ArrowRight'?1:-1);
      if(scene==='home')main.querySelectorAll('.sat')[hover].focus({preventScroll:true});
    }
    if(e.key==='Enter'&&!e.target.closest('button,a')){
      if(scene==='home'&&hover>=0)go(sections[hover][0]);
      else main.querySelector('.primary')?.click();
    }
  });
  let pointer,blockUntil=0,wheelAt=-Infinity;
  main.addEventListener('pointerdown',e=>{
    if(e.isPrimary)pointer={id:e.pointerId,x:e.clientX,y:e.clientY};
    else pointer=null;
  });
  main.addEventListener('dragstart',e=>e.preventDefault());
  addEventListener('pointercancel',()=>pointer=null);
  addEventListener('pointerup',e=>{
    if(pointer?.id!==e.pointerId)return;
    const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
    pointer=null;
    if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.3){
      blockUntil=performance.now()+350;step(dx<0?1:-1);
    }
  });
  document.addEventListener('click',e=>{
    if(e.detail&&performance.now()<blockUntil){e.preventDefault();e.stopImmediatePropagation();}
  },true);
  main.addEventListener('wheel',e=>{
    if(reader.open||e.ctrlKey||scene==='home')return;
    const horizontal=Math.abs(e.deltaX)>Math.abs(e.deltaY);
    if(!horizontal&&document.documentElement.scrollHeight>innerHeight+2)return;
    const drift=horizontal?e.deltaX:e.deltaY;
    if(Math.abs(drift)<12||e.timeStamp-wheelAt<480)return;
    wheelAt=e.timeStamp;step(Math.sign(drift));
  },{passive:true});
  const timer=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Shanghai',hour:'2-digit',minute:'2-digit',second:'2-digit'});
  function updateClock(){$('clock').textContent=timer.format(new Date());}
  updateClock();setInterval(updateClock,1000);
  addEventListener('hashchange',route);
  content();route();
})();

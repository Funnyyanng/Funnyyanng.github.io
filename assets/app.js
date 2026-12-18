(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const main=$('main'), reader=$('reader'), nav=$('nav');
  const github='https://github.com/Funnyyanng';
  const mail='gx-yanng@sjtu.edu.cn';
  const {esc,groups}=PortfolioCatalog;
  const num=n=>String(n+1).padStart(2,'0');
  const ext=(url,label)=>`<a class="action" href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
  const btn=(action,label,cls='')=>`<button class="${cls}" data-act="${action}">${label}</button>`;
  const t=(zh,en)=>lang==='en'?en:zh;
  let lang='zh',audio,enabled=false,scene='home',index=0,sets,sections,d,hover=-1;
  let lastOpener,toastTimer;
  try {if(localStorage.getItem('shawn-site-lang')==='en')lang='en';}catch{}
  function portfolio(language){
    const d=SITE_DATA.i18n[language],t=(zh,en)=>language==='en'?en:zh;
    const diagram=n=>`<figure>${SITE_DATA.diagrams[n-1]}<figcaption>${d['c'+n+'Cap']}</figcaption></figure>`;
    const drawdowns=`<figure class="comparison"><figcaption>${d.ddCaption}</figcaption>${[[t('动态仓位','Dynamic'),7.01],[t('买入持有','Buy & hold'),24.24]].map(([label,value])=>`<div>${label} <b>${value}%</b><span style="width:${value/24.24*100}%"></span></div>`).join('')}</figure>`;
    return PortfolioCatalog.compile(CATALOG,language,{drawdowns,diagram1:diagram(1),diagram2:diagram(2),diagram3:diagram(3)});
  }
  function content(){
    d=SITE_DATA.i18n[lang];
    ({sections,sets}=portfolio(lang));
    finder?.language(lang);
  }

  // The five content sections drive the dock and exploration map.
  // About keeps its address and volleyball scene, separate from the five.
  const chapters=()=>sections.filter(([id])=>id!=='about');
  const artwork={research:0,engineering:1,skills:1,notes:3,journey:2,about:4};
  const group=()=>groups[scene]||scene;
  const total=()=>scene==='home'?chapters().length:sets[scene].length;
  const current=()=>sets[scene][index];
  const pathFor=i=>scene+'/'+(sets[scene]?.[i]?.id??i);
  // Group large collections into balanced spreads, avoiding a sparse last page.
  function spread(){
    const size=({notes:4,journey:7,research:8})[scene]||6;
    const pages=Math.ceil(total()/size),width=Math.ceil(total()/pages);
    const start=Math.floor(index/width)*width;
    return {start,count:Math.min(width,total()-start)};
  }
  const nodeStart=()=>spread().start,nodeCount=()=>spread().count;
  const wrap=i=>(i+total())%total();
  function header(){
    document.documentElement.lang=t('zh-CN','en');
    $('toLife').lastElementChild.textContent=t('生活','Life');
    nav.innerHTML=`<a href="#home" ${scene==='home'?'aria-current="page"':''}>${t('精选项目','Featured projects')}</a>`+sections.map(([id,,name])=>`<a href="#${id}" ${group()===id?'aria-current="page"':''}>${name}</a>`).join('');
    nav.innerHTML+='<a href="#life">'+t('生活','Life')+'</a>';
    $('email').textContent=t('联系我','Contact')+' ↗';
    nav.ariaLabel=t('主导航','Main navigation');
    $('lang').textContent=t('EN','中文');
    $('lang').ariaLabel=d.switchLanguage;
    $('sound').ariaLabel=t('交互音效','Interaction sounds');
    $('menu').ariaLabel=t('导航','Navigation');
    $('hint').textContent=scene==='home'?t('横拖发射行星　·　长按蓄力','Drag sideways to launch · Hold to charge'):t('← → 切换　·　Esc 返回','← → Browse   ·   Esc Back');
    document.title=(scene==='home'?t('龚煦洋','Portfolio'):current().title)+' · Shawn Gong';
  }
  const marks=[
    '<path d="M2 24 12 14 18 19 30 5M2 19 12 9 18 14 26 5M5 26 12 19 18 24 30 10"/>',
    '<path d="m16 2 13 7v14l-13 7-13-7V9zm0 0v28M3 9l26 14M3 23 29 9"/><circle cx="16" cy="16" r="5"/>',
    '<path d="M4 8h8m8 0h8M4 24h8m8 0h8m-12-12v8"/><circle cx="16" cy="8" r="4"/><circle cx="16" cy="24" r="4"/>',
    '<path d="M2 8q7-1 14 5 7-6 14-5v16q-9-1-14 4-6-5-14-4zm14 5v15M6 4q5 0 10 5 5-5 10-5"/>',
    '<path d="m1 25 10-17 5 8 5-11 10 20H1Zm9 0 6-9 6 9M6 25l7-12m6-2 7 14"/>',
    '<circle cx="16" cy="16" r="13"/><path d="M16 3c7 6 7 20 0 26-7-6-7-20 0-26ZM3 16h26M5 9q11 5 22 0M5 23q11-5 22 0"/>'
  ];
  const glyph=i=>`<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round">${marks[i]||Beyond.sun}</svg>`;
  const arrow='<svg class="diagonal" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><path d="M3 17 17 3M4 3h13v13"/></svg>';
  function featured(){
    const cards=SITE_DATA.featured.map(path=>{
      const [section,id]=path.split('/');
      const item=sets[section]?.find(x=>x.id===id);
      if(!item)return '';
      const label=sections.find(([k])=>k===(groups[section]||section))[2];
      return `<a href="#${path}/read" class="pick"><span>${esc(item.title)}</span><small>${label}</small>${arrow}</a>`;
    }).join('');
    return `<section class="featured" aria-labelledby="picks-title">
      <div class="pick-head"><h2 id="picks-title">${t('精选项目','Featured projects')}</h2>
        <button data-act="directory" aria-haspopup="dialog" aria-controls="finder">${t('全部内容','All content')} <span>${CATALOG.entries.length+Beyond.items.length}</span> →</button></div>
      ${cards}
    </section>`;
  }
  function home(){
    return `<div class="scene">
      <div class="intro"><div id="identity" class="copy"></div>${featured()}</div>
      <div class="art"><button class="spin" data-act="spin" aria-label="${t('拖动星体，甩动改变速度。按回车添星，空格暂停，R 重置','Drag or flick bodies. Enter to add, Space to pause, R to reset')}"></button><small id="flight" aria-live="polite"></small>
        <div class="skies" role="group" aria-label="${t('引力场','Gravity')}">
          <button data-sky="0">${t('黑洞','Black hole')}</button>
          <button data-sky="1">${t('双星','Binary')}</button>
          <button data-sky="2">${t('三体','Three-body')}</button>
          <button id="skyPause" aria-label="${t('暂停','Pause')}">Ⅱ</button>
          <button id="skyUndo" aria-label="${t('撤销上一次操作','Undo')}" title="${t('撤销 · Z','Undo · Z')}"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 3 2 8l5 5M2 8h10a5 5 0 0 1 0 10H9"/></svg></button>
          <button id="skyReset"  aria-label="${t('重置当前轨道','Reset orbits')}" title="${t('重置轨道','Reset orbits')}"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 2v6h6M3 8a7 7 0 1 1 0 5"/></svg></button>
        </div></div>
    </div>
    <div class="dock">${chapters().map(([id,,name,code],i)=>`
      <a class="sat s${i}" href="#${id}" data-sector="${i}" aria-label="${name}">
        ${glyph(i)}<span><small>${num(i)}${t('　'+code,'')}</small><strong>${name}</strong></span>${arrow}
      </a>`).join('')}</div>`;
  }
  function preview(i){
    const root=$('identity');
    if(!root)return;
    main.classList.toggle('inspecting',i>=0);hover=i;
    Stage.focus(i<0?-1:artwork[sections[i][0]],i<0?0:sets[sections[i][0]].length);
    root.innerHTML=i<0?`
      <small class="kicker">${t('上海交通大学　/　2028 届','SJTU　/　CLASS OF 2028')}<a class="now-link" href="#about/now">${t('近况','Now')} ↗</a></small>
      <h1 class="wordmark">Shawn<br><em>Gong</em></h1>
      <p class="byline"><a class="profile" href="#about" aria-label="${t('关于龚煦洋','About Shawn Gong')}"><b>龚煦洋</b> ↗</a><span>${t('金融学 × 计算机科学与技术','Finance × Computer Science')}</span></p>`:
      `<small class="kicker">${num(i)}　/　${sections[i][3]}</small>
      <h1 class="selected">${sections[i][2]}</h1><p>${sections[i][4]}</p>`;
    main.querySelectorAll('.sat').forEach((el,j)=>el.classList.toggle('lit',i===j));
  }
  function chapter(){
    const item=current(),root=group(),i=sections.findIndex(a=>a[0]===root);
    const tabs=root==='engineering'?[['engineering',t('工具与应用','Tools')],['archive',t('实验原型','Prototypes')]]:
      root==='journey'?[['journey',t('学习与实践','Experience')],['awards',t('竞赛','Awards')],['other',t('模拟与调研','Studies')]]:[];
    const notes=root==='notes', bio=root==='about', shape=artwork[root];
    const action=scene==='skills'?t('查看用法','View example'):[t('研究简介','Overview'),t('打开项目','Open project'),t('查看经历','Read more'),t('阅读笔记','Read note'),t('联系我','Contact')][shape];
    const tips=[t('选择曲线上的研究点','Pick a point on the curve'),t('选择节点切换项目','Select a project node'),t('沿山脊探索经历','Explore the ridge'),t('选择书签翻页','Pick a bookmark'),t('点排球开始垫球挑战','Tap the ball to play')];
    const sectionTitle=sections[i][2];
    const markers=bio?'':sets[scene].slice(nodeStart(),nodeStart()+nodeCount()).map((a,j)=>{
      const k=j+nodeStart();
      const [x,y]=Stage.anchor(shape,j,nodeCount());
      return `<button class="marker" data-act="pick-${k}" aria-pressed="${index===k}" aria-label="${esc(a.title)}" data-title="${esc(a.title)}" style="left:${50+x*50}%;top:${50+y*50}%">
        <span>${notes?num(k):''}</span>${scene==='journey'?`<small>${esc(a.date?a.date.slice(0,7).replace('-','.'):a.tag)}</small>`:''}</button>`;
    }).join('');
    return `<div class="topline">
      <a class="back" href="#home" aria-label="${t('返回首页','Return home')}">←　${sectionTitle}</a>
      <div class="tabs">${tabs.map(([id,l])=>`<a href="#${id}" ${id===scene?'aria-current="page"':''}>${l}</a>`).join('')}</div></div>
      <div class="scene">
        <article class="copy">
          <small class="kicker">${esc(item.tag)}${item.date?'　/　'+esc(item.date):''}</small>
          <h1 class="${item.title.length>(lang==='zh'?12:28)?'long-title':''}">${esc(item.title)}</h1><p>${esc(item.sub)}</p>
          <div class="links">${bio&&item.id==='now'?item.related.map(r=>'<a class="action" href="#'+r.path+'">'+esc(r.title)+' ↗</a>').join('')+'<a class="action" href="#life/volleyball">'+t('球场相册','Volleyball')+' ↗</a>':bio?item.links+(item.related[0]?'<a class="action" href="#'+item.related[0].path+'">'+esc(item.related[0].title)+' →</a>':''):''}<button class="primary" data-act="${bio?'contact':'read'}">${action} ${arrow}</button></div>
        </article>
        <div class="art">${bio?'<button class="spin" data-act="ball" aria-label="'+tips[shape]+'"></button>':markers}
          ${bio?btn('ball',tips[shape]+' ↗','tip serve'):'<small class="tip">'+tips[shape]+'</small>'}
        </div>
      </div>
      <div class="controls">
        ${btn('prev','←','arrow')}
        <small>${num(index)} <span>/ ${num(total()-1)}</span></small>
        ${btn('next','→','arrow')}
        <button data-act="browse" class="browse"><svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" fill="none" aria-hidden="true"><path d="M1 3h2m2 0h10M1 8h2m2 0h10M1 13h2m2 0h10"/></svg>${scene==='skills'?t('查找 Skill','Find a skill'):t('本栏目录','Browse')}</button>
      </div><span class="sr" aria-live="polite">${esc(item.title)}</span>`;
  }
  function study(item){
    const table=(caption,rows)=>`<section class="sample"><div class="sample-head">${esc(caption)}</div>${rows.map(([label,detail])=>`<div class="sample-row"><strong>${esc(label)}</strong><span>${esc(detail)}</span></div>`).join('')}</section>`;
    if(scene==='skills'){
      const demos={
        'a-share-market':[
          [t('题材 A','Theme A'),t('甲、乙、丙','A, B, C')],
          [t('题材 B','Theme B'),t('乙、丙、丁','B, C, D')],
          [t('去重结果','Breakdown'),t('共同成分为乙、丙。剔除后，分别观察甲和丁。','Both include B and C. Compare A and D separately.')]],
        evidence:[
          [t('报告 A','Report A'),t('上半年 · 全球 · 储能电池出货量','First half · Global · Storage battery shipments')],
          [t('报告 B','Report B'),t('第二季度 · 中国 · 储能电池装机量','Q2 · China · Installed storage capacity')],
          [t('核对结果','Finding'),t('时间、地区、指标均不同，暂不计算差值。','Period, region and measure differ. Do not subtract these figures.')]],
        'bull-bear':[
          [t('看多','Bull'),t('销量增长可能抵消单价下降。','Unit growth could offset lower prices.')],
          [t('看空','Bear'),t('若成本降得更慢，单价下跌会压缩单位毛利。','If costs fall more slowly than prices, unit gross profit will shrink.')],
          [t('如何验证','Test'),t('比较两期销量与单位毛利的乘积。','Compare volume × gross profit per unit across periods.')]],
        slides:[
          [t('第 1–2 分钟','Minutes 1–2'),t('研究结论与关键分歧','Thesis and key disagreement')],
          [t('第 3–7 分钟','Minutes 3–7'),t('分业务预测与证据','Segment forecasts and supporting evidence')],
          [t('第 8–10 分钟','Minutes 8–10'),t('估值区间、敏感性与风险','Valuation range, sensitivity and risk')]]
      };
      const demo=demos[item.id];
      if(!demo)return '';
      return `<div class="skill-mode"><span>${item.links?t('公开仓库','Public repository'):t('提示词模板','Prompt template')}</span> / ${esc(item.tag)}</div>
      ${table(t('输出示例 · 示意内容','Illustrative output'),demo)}
      <details class="prompt"><summary>${t('查看示例指令','Show example prompt')}</summary><p>${esc(item.task)}</p></details>`;
    }
    if(scene==='research'&&item.id==='catl'){
      return `<figure class="model">
        <figcaption>${t('安泰杯 · 2026 团队金奖','Antai Cup · 2026 Team Gold')}</figcaption>
        <div class="branches"><strong>${t('动力电池','EV batteries')}</strong><strong>${t('储能电池','Storage batteries')}</strong></div>
        <span>${t('分业务预测销量、单价与毛利率','Forecast volume, price and gross margin by segment')}</span>
        <b>${t('股权自由现金流折现','Discounted free cash flow to equity')}</b>
      </figure>`
    }
    if(scene==='research'&&item.id==='factor-evaluation')return table(t('对照设计 · 固定样本外区间','Test design · Same holdout period'),[
      [t('组合 A','Portfolio A'),t('已有因子池','Existing factors')],
      [t('组合 B','Portfolio B'),t('已有因子池 + 候选因子','Existing factors + candidate')],
      [t('增量贡献','Contribution'),t('对比 B 与 A，并分市场环境复核差异。','Compare B against A, then repeat by market regime.')]])
    if(scene==='research'&&item.id==='financial-video')return `<div class="sample"><div class="sample-head">${t('研究样本','Research sample')}</div><div class="study-numbers">${[['95,556',t('原始关联记录','Links')],['99',t('股票','Stocks')],['5,061',t('样本行','Sample rows')]].map(([n,s])=>`<div><b>${n}</b><small>${s}</small></div>`).join('')}</div></div>`;
    if(scene==='research'&&item.id==='insurance')return table(t('滚动观察窗口','Rolling windows'),[
      [t('基准','Benchmark'),t('沪深 300 全收益指数','CSI 300 Total Return')],
      [t('持有期','Horizon'),t('3 个月 → 10 年','3 months → 10 years')],
      [t('观察指标','Measures'),t('回撤与相对排名','Drawdown and relative rank')]])
    return ''
  }
  function paper(contact=false){
    const close=btn('close','×','close');
    const item=contact?null:current();
    const paperLabel=contact?'CONTACT':({other:'STUDIES',archive:'PROTOTYPES',journey:'EXPERIENCE',awards:'COMPETITIONS'})[scene]||scene.toUpperCase();
    const adjacent=contact?'':`<div class="turn-page">
      <button data-act="before">← ${t('上一页','Previous')}</button>
      <small>${num(index)} / ${num(total()-1)}</small>
      <button data-act="after">${t('下一页','Next')} →</button>
    </div>`;
    const related=contact||!item.related.length?'':`<section class="related"><small>${t('继续探索','Explore further')}</small>
      ${item.related.map(r=>`<a href="#${r.path}"><span>${esc(r.label)}</span><strong>${esc(r.title)}</strong>${arrow}</a>`).join('')}</section>`;
    const visual=contact?'':study(item);
    const text=contact?`<small>SHANGHAI / UTC+8</small><h2 id="paperTitle">${d.heroTitle}</h2>
      <p>${t('联系邮箱','Email')}</p><a class="address" href="mailto:${mail}">${mail}</a>
      <div class="actions">${btn('copy',d.btnCopyEmail,'action')}${ext(github,'GitHub')}</div>
      <p class="credit">${t('《生成式人工智能及编程实践》 · 2026 年秋','Generative AI and Programming · Fall 2026')}<br>${d.footerNote}</p>`:
      `<div class="meta"><small>${esc(item.tag)}${item.date?'　/　'+esc(item.date):''}</small>
      ${item.topics.map((word,i)=>btn('topic-'+i,esc(word),'topic')).join('')}</div>
      <h2 id="paperTitle">${esc(item.title)}</h2><b>${esc(item.sub)}</b>
      ${visual}
      ${item.body.slice(scene==='skills'&&visual?1:0).map(v=>Array.isArray(v)?`<h3>${esc(v[0])}</h3><p>${esc(v[1])}</p>`:`<p>${esc(v)}</p>`).join('')}
      ${item.extra}<div class="actions">${item.task?btn('copyTask',t('复制指令','Copy prompt'),'action'):''}${item.links}</div>${related}`;
    const share=contact?'':btn('share',t('复制链接','Copy link'),'share');
    reader.innerHTML=`<div class="paper-head">SG / ${paperLabel} ${share}${close}</div><article>${text}</article>${adjacent}`;
    reader.querySelector('.close').ariaLabel=t('关闭','Close');
    if(!reader.open){
      lastOpener=document.activeElement===document.body?main.querySelector('.primary'):document.activeElement;
      reader.showModal();
    }
    reader.scrollTop=0;
  }
  const finder=window.SiteSearch?.mount({portfolio,glyph,closeMenu,mail,select(path){
    // Search links directly to the reader. Closing it reveals the matched chapter.
    history.pushState(null,'','#'+path);
    route();
    if(!reader.open&&scene!=='life')main.focus({preventScroll:true});
  }});
  // Only cross the horizon on a deliberate switch between Work and Life.
  let transition;
  function route(){
    const life=location.hash.split('/')[0]==='#life';
    const crossing=life!==(scene==='life');
    if(transition){transition.skipTransition();transition=null;delete document.documentElement.dataset.horizon}
    if(!crossing||!document.startViewTransition||!document.body.dataset.ready||
       document.visibilityState!=='visible'||matchMedia('(prefers-reduced-motion: reduce)').matches){
      renderRoute();document.body.dataset.ready='1';return
    }
    const doc=document.documentElement;
    doc.dataset.horizon=life?'day':'night';
    const tr=transition=document.startViewTransition(renderRoute);
    tr.finished.finally(()=>{if(transition===tr){transition=null;delete doc.dataset.horizon}});
  }
  // Local colour in the alternate orbital scenes, independent of the guest clock.
  const shanghaiHour=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Shanghai',hour:'2-digit',hourCycle:'h23'});
  function tintSky(){
    const hour=Number(shanghaiHour.format(new Date()));
    const warm=(hour>=5&&hour<8)||(hour>=16&&hour<19);
    const tone=warm?'sepia(.23) saturate(1.16)':hour>=8&&hour<16?'saturate(1.08) brightness(1.04)':'hue-rotate(9deg) saturate(.96)';
    document.documentElement.style.setProperty('--sky-tone',tone)
  }
  tintSky();setInterval(tintSky,60000);
  function renderRoute(){
    finder?.close();
    window.Playground?.leave();
    const [name,n,mode,photo]=location.hash.slice(1).split('/');
    const next=Object.hasOwn(sets,name)?name:'home';
    const named=next==='home'?-1:sets[next].findIndex(x=>x.id===n||x.legacy!=null&&String(x.legacy)===n);
    const i=named>=0?named:next!=='home'&&Number.isInteger(+n)&&+n>=0&&+n<sets[next].length?+n:0;
    const same=scene===next&&index===i&&main.firstElementChild;
    if(reader.open){
      const toast=$('toast');
      toast.textContent='';
      document.body.append(toast);
      reader.close();
    }
    closeMenu();
    if(name==='life'){
      scene='life';hover=-1;
      document.documentElement.lang=t('zh-CN','en');
      Beyond.show(n,lang,mode,photo);
      return;
    }
    Beyond.hide();
    scene=next;index=i;
    if(!same){hover=-1;window.scrollTo(0,0);}
    if(!same){
      const prior=main.querySelector(':focus')?.dataset.act;
      main.className=scene;
      if(scene==='home'&&window.Playground?.effects.free)main.classList.add('multi');
      header();
      main.innerHTML=scene==='home'?home():chapter();
      if(scene==='home')preview(-1);
      else{
        main.querySelector('[data-act="prev"]').ariaLabel=t('上一项','Previous');
        main.querySelector('.arrow[data-act="next"]').ariaLabel=t('下一项','Next');
      }
      Stage.set(scene,artwork[group()]??-1,index-nodeStart(),nodeCount());
      window.Playground?.visit(chapters().findIndex(s=>s[0]===group()));
      if(prior&&scene!=='home'){
        const focus=prior.startsWith('pick-')?main.querySelector('.marker[aria-pressed=true], .primary'):main.querySelector(`[data-act="${prior}"]`);
        (focus||main).focus({preventScroll:true});
      }
    }
    if(scene!=='home')document.title=current().title+' · Shawn Gong';
    if(scene==='home'&&history.state?.pick){
      main.querySelectorAll('.pick').forEach(a=>{if(a.hash===history.state.pick)a.focus({preventScroll:true});});
    }
    if(mode==='read'&&scene!=='home'&&scene!=='about')paper();
    else if(mode==='contact')paper(true);
    else if(same&&lastOpener?.isConnected)lastOpener.focus({preventScroll:true});
    else if(same&&scene!=='home')main.querySelector('.primary')?.focus({preventScroll:true});
  }
  function go(hash,replace=false){
    if(replace){history.replaceState(null,'','#'+hash);route();}
    else {
      history.pushState({detail:hash.endsWith('/read')||hash.endsWith('/contact')},'','#'+hash);
      route();
    }
  }
  function turnPage(delta){
    const i=wrap(index+delta);
    // The open reader and the card beneath it always share the same index.
    history.replaceState(null,'','#'+pathFor(i)+'/read');
    route();
    const el=reader.querySelector(delta>0?'[data-act="after"]':'[data-act="before"]');
    el?.focus({preventScroll:true});
  }
  function turnTo(i){
    if(scene==='home'){
      const chosen=wrap(i);
      main.querySelectorAll('.sat')[chosen].focus({preventScroll:true});
      if(hover!==chosen)preview(chosen);
    }
    else go(pathFor(wrap(i)),true);
  }
  function step(delta){
    turnTo((scene==='home'?(hover<0?(delta>0?-1:0):hover):index)+delta);
  }
  function dismiss(){
    if(reader.open){
      if(history.state?.detail)history.back();
      else go(pathFor(index),true);
    }
    else if(nav.classList.contains('open')){closeMenu();$('menu').focus();}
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
  async function copy(task,share=false){
    let msg=share?t('已复制链接','Link copied'):task?t('已复制示例指令','Prompt copied'):d.toastCopied;
    try{await navigator.clipboard.writeText(task||mail);}catch{msg=share?task:task?t('请手动复制示例指令','Select and copy the prompt manually'):d.toastCopyFailed;}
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
  $('menu').onclick=e=>{
    const open=nav.classList.toggle('open');
    $('menu').setAttribute('aria-expanded',String(open));
    if(open&&!e.detail)nav.querySelector('a')?.focus();
  };
  $('email').onclick=()=>go(pathFor(index)+'/contact');
  reader.addEventListener('cancel',e=>{e.preventDefault();dismiss();});

  document.addEventListener('click',e=>{
    if(e.target.closest('#arcade,#finder'))return;
    if(e.target===reader){dismiss();return;}
    const el=e.target.closest('a,button');
    if(!el){if(!e.target.closest('nav'))closeMenu();return;}
    if(nav.classList.contains('open')&&el.id!=='menu')closeMenu();
    if(el.matches('a[href="#home"]')&&scene==='home'&&!reader.open)preview(-1);
    if(el.matches('a[href^="#"]')&&reader.open&&el.hash===location.hash){
      e.preventDefault();dismiss();return;
    }
    beep();
    const act=el.dataset.act;
    if(el.matches('.pick')&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
      e.preventDefault();
      history.replaceState({...history.state,pick:el.hash},'',location.href);
      go(el.hash.slice(1));
      return;
    }
    if(act==='spin'&&!e.detail)Playground.demo();
    if(act==='ball'&&(!e.detail||!el.matches('.spin')||!Stage.dragged()))Playground.open('volley');
    if(act==='prev'||act==='next')step(act==='next'?1:-1);
    if(act?.startsWith('pick-')){
      const n=Number(act.slice(5));
      if(index===n&&scene!=='about')go(pathFor(index)+'/read');
      else turnTo(n);
    }
    if(act==='read'||act==='contact')go(pathFor(index)+'/'+act);
    if(act==='close')dismiss();
    if(act==='before'||act==='after')turnPage(act==='after'?1:-1);
    if(act==='copy')copy();
    if(act==='copyTask')copy(current().task);
    if(act==='directory')finder.open();
    if(act==='browse')finder.open(scene,'',true);
    if(act?.startsWith('topic-'))finder.open('',current().topics[+act.slice(6)]);
    if(act==='share'){
      const base=/^https?:$/.test(location.protocol)?location.href.split('#')[0]:'https://funnyyanng.github.io/index.html';
      copy(base+'#'+pathFor(index)+'/read',true);
    }
  });
  for(const kind of ['pointerover','focusin'])main.addEventListener(kind,e=>{
    const sector=e.target.closest('.sat');
    if(sector&&e.pointerType!=='touch'&&!(kind==='pointerover'&&e.buttons)&&hover!==+sector.dataset.sector)preview(+sector.dataset.sector);
  });
  for(const kind of ['pointerout','focusout'])main.addEventListener(kind,e=>{
    const sector=e.target.closest('.sat');
    if(sector&&!sector.contains(e.relatedTarget)&&e.pointerType!=='touch'&&hover===+sector.dataset.sector)preview(-1);
  });
  addEventListener('keydown',e=>{
    if(scene==='life'||$('finder').open||$('arcade')?.open||e.defaultPrevented)return;
    if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
    if(reader.open){
      if(reader.querySelector('.turn-page')&&['ArrowLeft','ArrowRight'].includes(e.key)){
        e.preventDefault();turnPage(e.key==='ArrowRight'?1:-1);
      }
      return;
    }
    if(e.key==='Escape'){dismiss();if(scene==='home'&&e.target.closest('.sat'))main.focus();return;}
    if(nav.classList.contains('open'))return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();step(e.key==='ArrowRight'?1:-1);

    }
    if(e.key==='Enter'&&!e.target.closest('button,a')){
      if(scene==='home'&&hover>=0)go(sections[hover][0]);
      else main.querySelector('.primary')?.click();
    }
  });
  let pointer,blockUntil=0,wheelAt=-Infinity;
  main.addEventListener('pointerdown',e=>{
    if(e.target.closest('[data-act=spin]')&&hover>=0)preview(-1);
    if(e.isPrimary&&!e.target.closest('.spin,.wordmark,.skies'))pointer={id:e.pointerId,x:e.clientX,y:e.clientY};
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
    if($('arcade')?.open||reader.open||nav.classList.contains('open')||e.ctrlKey||scene==='home')return;
    const horizontal=Math.abs(e.deltaX)>Math.abs(e.deltaY);
    if(!horizontal&&document.documentElement.scrollHeight>innerHeight+2)return;
    const drift=horizontal?e.deltaX:e.deltaY;
    if(Math.abs(drift)<12||e.timeStamp-wheelAt<480)return;
    wheelAt=e.timeStamp;step(Math.sign(drift));
  },{passive:true});
  window.Playground?.init({t,go,beep,closeMenu,sections:chapters,home:()=>scene==='home',clear:()=>{if(hover>=0)preview(-1);}});
  addEventListener('hashchange',route);
  content();route();
})();

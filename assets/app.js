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
    const repo=path=>ext(github+'/'+path,'GitHub');
    const item=(art,tag,title,sub,body=[],links='',extra='')=>({art,tag,title,sub,body,links,extra});
    const diagram=n=>`<figure>${SITE_DATA.diagrams[n-1]}<figcaption>${d['c'+n+'Cap']}</figcaption></figure>`;
    const drawdowns=`<figure class="comparison"><figcaption>${d.ddCaption}</figcaption>${[[t('动态仓位','Dynamic'),7.01],[t('买入持有','Buy & hold'),24.24]].map(([label,value])=>`<div>${label} <b>${value}%</b><span style="width:${value/24.24*100}%"></span></div>`).join('')}</figure>`;
    ({sections,sets}=SITE_DATA.portfolio({t,d,item,ext,jump,repo,diagram,pdf,drawdowns}));
  }

  const group=()=>({archive:'engineering',awards:'journey',other:'journey'})[scene]||scene;
  const total=()=>scene==='home'?sections.length:sets[scene].length;
  const current=()=>sets[scene][index];
  const wrap=i=>(i+total())%total();
  function header(){
    document.documentElement.lang=t('zh-CN','en');
    nav.innerHTML=sections.map(([id,,name])=>`<a href="#${id}" ${group()===id?'aria-current="page"':''}>${name}</a>`).join('');
    $('email').textContent=t('联系我','Contact')+' ↗';
    nav.ariaLabel=t('主导航','Main navigation');
    $('lang').textContent=t('EN','中文');
    $('lang').ariaLabel=d.switchLanguage;
    $('sound').ariaLabel=t('交互音效','Interaction sounds');
    $('menu').ariaLabel=t('导航','Navigation');
    $('hint').textContent=scene==='home'?t('拖动星球旋转　·　点选卡片探索','Drag to spin　·　Pick a card to explore'):t('← → 切换　·　Esc 返回','← → Browse   ·   Esc Back');
    document.title=(scene==='home'?t('龚煦洋','Portfolio'):current().title)+' · Shawn Gong';
  }
  function home(){
    return `<div class="system">
      <svg class="orbits" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
        <ellipse cx="500" cy="300" rx="485" ry="289"/>
        <ellipse cx="500" cy="300" rx="452" ry="265" stroke-dasharray="2 7"/>
        <path d="M 12 300 h 14 M 19 293 v 14 M 974 300 h 14 M 981 293 v 14 M 493 589 h 14 M 500 582 v 14"/>
      </svg>
      <button class="spin" aria-label="${t('旋转星球','Spin the planet')}" data-act="spin"></button>
      <div id="identity"></div>
      ${sections.map(([id,art,name,code],i)=>`<a class="sat s${i}" aria-label="${name}" data-sector="${i}" href="#${id}">
        <span class="pass" aria-hidden="true"><span class="ticket"><small>SG<span>${num(i)}</span></small>${img(art)}<b class="barcode"></b></span>
        <span class="ticket reverse"><strong>${num(i)}</strong><small>${code} ↗</small></span></span>
        <span class="sectorLabel">${name}</span>
      </a>`).join('')}
    </div>`;
  }
  function preview(i){
    const root=$('identity');
    if(!root)return;
    hover=i;
    Stage.focus(i,i<0?null:main.querySelector('.s'+i));
    root.innerHTML=i<0?`<small>${t('上海交通大学　/　2028 届','SJTU　/　CLASS OF 2028')}</small><h1>${t('龚煦洋','Shawn Gong')}</h1><b>${t('SHAWN GONG','龚煦洋')}</b><p>${t('金融学 × 计算机科学与技术','Finance × Computer Science')}</p>`:
      `<small>${num(i)} / ${sections[i][3]}</small><h1 class="selected">${sections[i][2]}</h1><p>${sections[i][4]}</p>`;
    main.querySelectorAll('.sat').forEach((el,j)=>el.classList.toggle('lit',i===j));
  }
  for(const kind of ['pointerover','focusin','pointerout','focusout'])nav.addEventListener(kind,e=>{
    const link=e.target.closest('a');
    if(scene!=='home'||!link||e.pointerType==='touch'||link.contains(e.relatedTarget))return;
    preview(kind==='pointerover'||kind==='focusin'?sections.findIndex(s=>link.hash==='#'+s[0]):-1);
  });
  function fan(){
    const limit=scene==='notes'?1:2;
    return `<div class="fan">${sets[scene].map((item,i)=>{
      let n=wrap(i-index);
      if(n>total()/2)n-=total();
      const order=Math.abs(n);
      if(order>limit)return '';
      return `<button data-act="${n?'pick-'+i:'read'}" class="file f${n+2}" style="--order:${order};--n:${n}" aria-label="${item.title}">
        <span class="file-top">${scene==='notes'?t('研究笔记','FIELD NOTES'):item.tag} <b>${num(i)}</b></span>
        ${img(item.art)}
        <strong>${item.title}</strong>
        <span class="subtitle">${scene==='notes'?item.tag.split('·').pop():item.sub}</span>
        <span class="stamp">SHAWN GONG <span>${n?'＋':'↗'}</span></span>
      </button>`;
    }).join('')}</div>`;
  }
  function consoleView(item){
    return `<button class="terminal" data-act="read">
      <span class="shell-head">SG / ${scene==='archive'?'ARCHIVE':'WORKSPACE'} <span>${num(index)} / ${num(total()-1)}</span></span>
      <span class="screen">${img(item.art)}<span><small>${scene==='archive'?t('个人实验','EXPERIMENT'):t('作品','PROJECT')}</small>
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
    const tabs=root==='engineering'?[['engineering',t('工具与应用','Tools')],['archive',t('实验原型','Prototypes')]]:
      root==='journey'?[['journey',t('学习与实践','Experience')],['awards',t('竞赛','Awards')],['other',t('模拟与调研','Studies')]]:[];
    const kicker=sections.find(a=>a[0]===root);
    const body=scene==='about'?about(item):scene==='journey'?journey(item):root==='engineering'?consoleView(item):fan();
    const more=scene==='notes'?t('阅读笔记','Read notes'):root==='engineering'?t('打开项目','Open project'):scene==='research'?t('研究简介','Read overview'):scene==='journey'?t('了解经历','My role'):t('查看详情','View details');
    return `<div class="topline"><a class="back" aria-label="${t('返回首页','Return home')}" href="#home">← <span>${t('首页','Home')}</span></a>
      <div class="tabs">${tabs.length?tabs.map(([id,l])=>`<a href="#${id}" ${id===scene?'aria-current="page"':''}>${l}</a>`).join(''):kicker[3]}</div>
      <small>${num(index)} / ${num(total()-1)}</small></div>
      <div class="stage">${body}</div>
      <div class="controls">
        ${btn('prev','←','arrow')}
        ${scene==='about'?btn(index===total()-1?'contact':'next',index===total()-1?t('联系我','Contact'):t('下一项','Next'),'primary'):btn('read',more,'primary')}
        ${btn('next','→','arrow')}
      </div><div class="dots" ${scene==='journey'?'hidden':''}>${sets[scene].map((a,i)=>`<button data-act="pick-${i}" aria-label="${a.title}" aria-pressed="${i===index}"></button>`).join('')}</div>
      <span class="sr" aria-live="polite">${item.title}</span>`;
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
    const text=contact?`<small>SHANGHAI / UTC+8</small><h2 id="paperTitle">${d.heroTitle}</h2>
      <p>${t('联系邮箱','Email')}</p><a class="address" href="mailto:${mail}">${mail}</a>
      <div class="actions">${btn('copy',d.btnCopyEmail,'action')}${ext(github,'GitHub')}</div>
      <p class="credit">${t('《生成式人工智能及编程实践》 · 2026 年秋','Generative AI and Programming · Fall 2026')}<br>${d.footerNote}</p>`:
      `<small>${item.tag}</small><h2 id="paperTitle">${scene==='notes'?item.sub:item.title}</h2>
      ${scene==='notes'?'':`<b>${item.sub}</b>`}
      ${item.body.map(v=>Array.isArray(v)?`<h3>${v[0]}</h3><p>${v[1]}</p>`:`<p>${v}</p>`).join('')}
      ${item.extra}<div class="actions">${item.links}</div>`;
    reader.innerHTML=`<div class="paper-head">SG / ${paperLabel} ${close}</div><article>${text}</article>${adjacent}`;
    reader.querySelector('.close').ariaLabel=t('关闭','Close');
    if(!reader.open){
      lastOpener=document.activeElement===document.body?main.querySelector('.primary'):document.activeElement;
      reader.showModal();
    }
    reader.scrollTop=0;
  }
  function route(){
    const [name,n,mode]=location.hash.slice(1).split('/');
    const next=Object.hasOwn(sets,name)?name:'home';
    const i=next!=='home'&&Number.isInteger(+n)&&+n>=0&&+n<sets[next].length?+n:0;
    const same=scene===next&&index===i&&main.firstElementChild;
    if(reader.open){
      const toast=$('toast');
      toast.textContent='';
      document.body.append(toast);
      reader.close();
    }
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
      Stage.set(scene,sections.findIndex(s=>s[0]===group()));
      if(prior){
        const focus=prior.startsWith('pick-')?main.querySelector('.primary'):main.querySelector(`[data-act="${prior}"]`);
        (focus||main).focus({preventScroll:true});
      }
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
    history.replaceState(null,'','#'+scene+'/'+i+'/read');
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
    if(nav.classList.contains('open')&&el.id!=='menu')closeMenu();
    if(el.matches('a[href^="#"]')&&reader.open&&el.hash===location.hash){
      e.preventDefault();dismiss();return;
    }
    beep();
    const act=el.dataset.act;
    if(act==='spin'&&!e.detail)Stage.pulse();
    if(act==='prev'||act==='next')step(act==='next'?1:-1);
    if(act?.startsWith('pick-'))turnTo(Number(act.slice(5)));
    if(act==='read'||act==='contact')go(scene+'/'+index+'/'+act);
    if(act==='close')dismiss();
    if(act==='before'||act==='after')turnPage(act==='after'?1:-1);
    if(act==='copy')copy();
  });
  for(const kind of ['pointerover','focusin'])main.addEventListener(kind,e=>{
    const sector=e.target.closest('.sat');
    if(sector&&e.pointerType!=='touch'&&!(kind==='pointerover'&&e.buttons)&&hover!==+sector.dataset.sector)preview(+sector.dataset.sector);
  });
  for(const kind of ['pointerout','focusout'])main.addEventListener(kind,e=>{
    const sector=e.target.closest('.sat');
    if(sector&&!sector.contains(e.relatedTarget))preview(-1);
  });
  addEventListener('keydown',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
    if(reader.open){
      if(reader.querySelector('.turn-page')&&['ArrowLeft','ArrowRight'].includes(e.key)){
        e.preventDefault();turnPage(e.key==='ArrowRight'?1:-1);
      }
      return;
    }
    if(e.key==='Escape'){dismiss();return;}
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
    if(e.target.closest('.spin')&&hover>=0)preview(-1);
    if(e.isPrimary&&!e.target.closest('.spin'))pointer={id:e.pointerId,x:e.clientX,y:e.clientY};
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

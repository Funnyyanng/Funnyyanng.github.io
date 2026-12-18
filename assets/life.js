(()=>{
'use strict';
const sun='<circle cx="16" cy="16" r="7"/><path d="M16 1v5m0 20v5M1 16h5m20 0h5M5 5l4 4m14 14 4 4M5 27l4-4M23 9l4-4"/>';
const $=id=>document.getElementById(id), root=$('beyond');
const P='#f6f1e5',W='#fffbef',K='#172d35',O='#ee5732',Y='#f3b044',T='#538c88',L='#adc7b9',D='#204f5e';
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const circle=(x,y,r,c,attr='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${attr}/>`;
const path=(d,c,stroke='none',width=1,opt='')=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${width}" ${opt}/>`;
const line=(d,c=K,w=1,opt='')=>path(d,'none',c,w,opt);
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const g=(t,a,id='')=>`<g transform="${t}" ${id?'id="'+id+'"':''}>${a}</g>`;
const label=(x,y,s,c=K,size=12)=>`<text x="${x}" y="${y}" font-size="${size}" letter-spacing="2" fill="${c}" font-family="monospace">${s}</text>`;
const star=(x,y,r,c=K)=>g('translate('+x+' '+y+') scale('+r/10+')',path('M0-12Q0 0 9 0Q0 0 0 12Q0 0-9 0Q0 0 0-12Z',c));
const birds=(x,y)=>g('translate('+x+' '+y+')',line('M0 2q10-6 19 1 7-10 21-11m9-8q5-4 13-1 4-7 13-7M33 18q5-5 12-2 3-6 10-7',K,2.8));
const dots='url(#l-halftone)', cut=s=>'<g clip-path="url(#l-mask)">'+s+'</g>';
function defs(){return `<defs>
 <clipPath id="l-mask"><circle cx="348" cy="271" r="225"/></clipPath>
 <pattern id="l-halftone" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(25)"><circle cx="2" cy="2" r="1.24" fill="${K}" opacity=".45"/></pattern>
 <pattern id="l-diag" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0v5" stroke="${P}" stroke-width="2"/></pattern>
 </defs>`}
const ring=()=>circle(348,271,240,'none',`stroke="${K}" stroke-dasharray="1 6" opacity=".58"`)+star(133,114,14,O)+star(585,381,12)+star(604,364,5,O);
function sea(height=342){
 return rect(85,height,530,180,D)+rep(42,i=>rect(100+(i*123)%421,height+4+(i*17)%146,12+(i*47)%106,i%5?1.4:3,i%3?L:W))+rep(14,i=>rect(401+(i*41)%72,height+i*6,55-i*3,3,Y));
}
const cloud=(x,y,s=1,c=P)=>g(`translate(${x} ${y}) scale(${s})`,path('M0 0h176l-23-5q-8-9-26-6-23-33-62-9-16-5-29 11L0 0',c)+rect(35,6,94,2,c));
function volleyball(){
 const panels=rep(3,i=>g('rotate('+120*i+')',path('M0 0 Q-63-34-96-28A100 100 0 0 1 70-71Q11-57 0 0Z',[W,Y,T][i],K,1.8)+path('M-75-66Q-19-70 8-30Q23-53 39-62Q7-83-42-90A100 100 0 0 0-75-66Z',[O,W,W][i],K,1.8)));
 const ball=circle(0,0,101,K)+panels+path('M-90 44Q14 125 83-56A100 100 0 0 1-90 44',dots)+circle(0,0,100,'none',`stroke="${K}" stroke-width="3"`);
 let mesh=rep(26,i=>line(`M${i*22} 0l-5 141`,K,2.3))+rep(8,i=>line('M0 '+(5+i*19)+'h580',K,2.1));
 return ring()+cut(rect(95,40,525,458,O)+circle(450,186,75,Y)+cloud(414,227,.98)+cloud(99,139,.92)+path('M85 335l87-31 44 6 112-33 97 29 37-4 132-25v110H80Z',T)+sea(329)+path('M100 444Q249 402 367 421T610 402V526H100Z',Y)+path('M110 443L593 390 590 400 130 454Z',W)+path('M322 510l126-87 15-2-108 89Z',W)+g('translate(90 336) rotate(-13) skewX(-12) scale(1 .7)',mesh+rect(0,0,565,15,W)+rect(0,15,565,3,K)+rect(0,138,565,6,P))+rect(510,166,12,296,K)+rect(507,151,18,119,W,3)+rep(4,i=>rect(507,151+30*i,18,15,O)))+
 birds(419,127)+line('M51 398Q146 118 385 122',K,1.65,'stroke-dasharray="6 7"')+line('M104 349Q144 257 233 214',W,4)+line('M129 355Q161 291 237 242',Y,6)+circle(51,398,4,K)+star(117,328,13,K)+g('translate(279 195) rotate(-21) scale(1.19)',ball,'l-ball')+star(204,137,18,W);
}
function fitness(){
 const plate=(x,s,color)=>g(`translate(${x} 0) scale(${s})`,rect(-25,-122,51,244,K)+`<ellipse cx="24" cy="0" rx="70" ry="122" fill="${K}"/>`+rep(4,i=>`<ellipse cx="${11-i*12}" rx="69" ry="121" fill="${color}" stroke="${K}" stroke-width="2"/>`)+`<ellipse cx="-31" rx="56" ry="108" fill="${K}"/><ellipse cx="-35" rx="49" ry="97" fill="${color}"/><ellipse cx="-38" rx="20" ry="36" fill="${K}"/>`+g('translate(-43 -55) scale(.59 1)',label(-16,0,'SG',P,23))+line('M-73 40Q-39 140 4 40',P,3));
 const bar=plate(178,.88,T)+rect(-218,-15,451,30,K)+rect(-218,-11,450,5,P)+rect(-99,-12,176,22,'url(#l-diag)')+plate(-142,1.17,O)+rect(-257,-20,84,40,K)+rect(-257,-14,82,5,L)+`<ellipse cx="-257" rx="12" ry="20" fill="${T}" stroke="${K}" stroke-width="3"/>`;
 return ring()+cut(rect(100,42,510,460,Y)+rep(11,i=>rect(105,150+i*25,500,2+i/2,P))+path('M110 450L590 210V530H100Z',T)+path('M150 490L520 340V540H150Z',dots))+g('translate(350 286) rotate(-25)',bar,'l-bar')+star(276,129,24,W)+star(307,124,9,K)+star(492,389,18,K);
}
function photo(){
 const scene=rect(-130,-110,1000,760,'#f3c883')+circle(423,194,69,O)+cloud(122,150,1.1,W)+cloud(453,187,.77)+path('M50 346L243 134 320 218 355 195 471 282 546 207 680 336Z',T)+path('M180 204L243 134 304 200 257 177 247 192 230 164Z',P)+path('M243 134L320 218 355 195 471 282 443 309 291 281Z',dots)+path('M0 240L123 224 245 302 334 321 501 271 624 215 686 384H0Z',D)+sea(327)+path('M39 335L346 396 128 408 456 492 5 500Z',K)+rep(14,i=>g('translate('+(120+i*13)+' '+(349+i*2.8)+') scale('+(0.8-i*.035)+')',path('M-14 0L0-78 14 0Z',K)))+birds(371,160);
 return ring()+cut(g('',scene,'l-frame'))+line('M138 164v-42h45m329 0h45v42M138 378v42h45m329 0h45v-42',K,4)+line('M323 259v-12h12m26 0h12v12m0 24v12h-12m-26 0h-12v-12M340 271h16m-8-8v16',W,2)+circle(157,143,5,O)+'';
}
function food(){
 const bowl=path('M124 291Q153 478 347 480Q531 480 571 291Z',W,K,4)+path('M129 314Q357 383 564 314L546 354Q332 423 143 354Z',T)+path('M158 377Q347 458 529 377Q465 482 347 480Q227 480 158 377Z',dots)+line('M160 371Q346 458 535 371',K,4)+rect(283,466,128,20,K,5);
 const noodle=rep(8,i=>line('M'+(288+10*i)+' 86q-13 30 0 53t-4 51t0 55t-5 60',Y,7));
 const chop=line('M256 93L614 20M257 96L624 55',K,8,'stroke-linecap="round"');
 return ring()+cut(circle(348,271,226,O)+circle(348,271,184,Y)+circle(348,271,174,O)+circle(348,271,172,dots))+bowl+`<ellipse cx="347" cy="290" rx="224" ry="54" stroke="${K}" stroke-width="4" fill="${P}"/><ellipse cx="347" cy="294" rx="207" ry="40" fill="${D}"/>`+
 rep(12,i=>line('M210 '+(279+i*4)+'q42-18 104-1t102 0t81-2',Y,2.5))+g('rotate(14 433 285)',`<ellipse cx="433" cy="284" rx="51" ry="36" fill="${W}"/>`+circle(438,281,24,Y)+circle(441,286,17,O))+
 rep(17,i=>g('translate('+(204+i*19)+' '+(280+i*37%40)+') rotate('+(i*123)+')',rect(0,0,14,6,i%2?T:'#83b575')))+
 '<clipPath id="l-noodle-cut"><path d="M50 0H650V313H50Z"/></clipPath><g clip-path="url(#l-noodle-cut)">'+g('translate(0 70)',noodle+chop,'l-chop')+'</g>'+rep(3,i=>line('M'+(210+i*19)+' 250q21-23 0-46t2-41',W,4))+star(506,196,17,W);
}
const icon=paths=>`<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true">${paths}</svg>`;
function texture(){
 const c=document.createElement('canvas'),p=c.getContext('2d');
 c.width=c.height=168;
 const grain=p.createImageData(c.width,c.height);
 for(let i=0;i<grain.data.length;i+=4)grain.data[i+3]=Math.random()**3*81;
 p.putImageData(grain,0,0);root.style.setProperty('--grain','url('+c.toDataURL()+')');
}
const icons={"volleyball": "<circle cx=\"16\" cy=\"16\" r=\"13\"/><path d=\"M16 16Q24 13 23 5M16 16Q10 11 3 15M16 16Q14 25 21 28M11 3Q11 8 8 13M16 3Q17 9 12 14M4 20Q9 17 16 20M7 25Q12 22 18 25M29 16Q24 16 20 14M27 23Q20 22 16 17\"/>", "fitness": "<g transform=\"rotate(-38 16 16)\"><path d=\"M2 16H0m32 0h-2M9 14h14v4H9zM2 10h3v12H2zM5 7h4v18H5zm18 0h4v18h-4zm4 3h3v12h-3z\"/></g>", "photography": "<path d=\"M2 9h7l2-4h10l2 4h7v17H2zM5 6h3M24 12h3\"/><circle cx=\"16\" cy=\"17\" r=\"6\"/>", "games": "<path d=\"M4 11Q5 6 11 8L16 9l5-1q6-2 7 3l2 11q-1 6-6 1l-3-3H11l-3 3q-5 5-6-1zM7 14h6m-3-3v6\"/><circle cx=\"21\" cy=\"16\" r=\"1\"/><circle cx=\"25\" cy=\"13\" r=\"1\"/>", "travel": "<circle cx=\"16\" cy=\"16\" r=\"13\"/><path d=\"m23 9-4.5 9.5L9 23l4.5-9.5zM14 14l4 4M16 3v3m0 20v3M3 16h3m20 0h3\"/>", "food": "<path d=\"M2 15h28q-2 10-14 10T2 15zM11 25v3h10v-3M6 11l23-8M6 12l24-5M10 10v5m3-6v6m3-7v7\"/>"};

const data=JSON.parse($('lifeSeed').textContent),esc=PortfolioCatalog.esc;
const cats={all:['全部','All'],street:['街头','Street'],nature:['风景','Landscape'],daily:['日常','Everyday'],food:['美食','Food']};
const items=[
 {id:'travel',zh:'旅行',en:'Travel',name:'Atlas',title:'旅行足迹',copy:'从上海出发，记下走过的地方。',english:'Places I’ve visited, starting from Shanghai.',tags:'地图|足迹|城市|Atlas|map|上海|Shanghai'},
 {id:'volleyball',zh:'排球',en:'Volleyball',title:'球场相册',copy:'我在上海交通大学阳光排球队打副攻。',english:'I play middle blocker for SJTU’s Sunshine volleyball team.',tags:'运动|阳光排球队|比赛|训练|副攻|副攻手|middle blocker|middle hitter'},
 {id:'fitness',zh:'健身',en:'Fitness',title:'训练记录',copy:'健身成果与训练数据',english:'Progress photos and training log',tags:'训练|重量|运动|力量|数据|gym'},
 {id:'photography',zh:'摄影',en:'Photography',title:'摄影集',copy:'街头、风景、日常与美食。',english:'Street photography, landscapes, daily life and food.',tags:'照片|摄影集|美食|料理|餐饮|街头|风景|日常|Food|Photos'},
 {id:'games',zh:'游戏',en:'Gaming',title:'我玩的游戏',copy:'我的游戏清单',english:'Games I play',tags:'游戏清单|games'}
];
if(!data.games.length)items.splice(items.findIndex(a=>a.id==='games'),1);
let index=0,locale='zh',filter='all',atlas=null;
const t=(a,b)=>locale==='en'?b:a,num=i=>String(i+1).padStart(2,'0');
const field=()=>items[index].id;
const modal=document.createElement('dialog');modal.className='lifebox';modal.id='lifeDialog';document.body.append(modal);
const closeBtn=()=>`<button class="lx" aria-label="${t('关闭','Close')}" data-dismiss>×</button>`;
modal.addEventListener('click',e=>{if(e.target.closest('[data-dismiss]'))modal.close()});
modal.onclose=()=>{if(modal.open)return;lightbox=null;modal.replaceChildren();modal.className='lifebox'};
// City keys are stable across language switches. Only explicit place keys link photos.
const homeCity={name:'上海',en:'Shanghai',area:'上海',zone:'中国',key:'310000',base:true};
const places=[homeCity,...data.places];
let destination='',pendingPhoto='',atlasRequest;
function loadAtlas(){
 if(window.LifeAtlas)return Promise.resolve();
 if(atlasRequest)return atlasRequest;
 atlasRequest=new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src=$('lifeSeed').dataset.atlas;
  script.onload=()=>window.LifeAtlas?resolve():reject(new Error('Atlas not ready'));
  script.onerror=()=>{script.remove();reject(new Error('Atlas unavailable'))};
  document.head.append(script)
 }).catch(error=>{atlasRequest=null;throw error});
 return atlasRequest
}
function waitForMap(){
 const journal=$('journal');
 journal.className='l-stage travel';
 journal.innerHTML='<section class="l-copy"><div class="l-label">BEYOND</div><h1>Atlas</h1><h2>'+t('旅行足迹','Places I’ve been')+'</h2></section><section class="map-loading" role="status"><span>'+t('正在展开地图…','Opening the atlas…')+'</span></section>';
 const panel=journal.lastElementChild;
 const active=()=>panel.isConnected&&!root.hidden&&field()==='travel';
 loadAtlas().then(()=>{if(active())render()},()=>{
  if(!active())return;
  panel.firstElementChild.textContent=t('地图暂时无法加载。','Map unavailable.');
  const retry=document.createElement('button');
  retry.textContent=t('重新加载','Try again');retry.onclick=render;panel.append(retry)
 })
}
function selectPlace(place){
 const slot=$('place-album');
 destination=place?String(place.key):'';
 const hash='#life/travel'+(destination?'/'+encodeURIComponent(destination):'');
 if(location.hash!==hash)history.replaceState(history.state,'',hash);
 slot.replaceChildren();
 if(!place)return;
 const photos=data.pictures.filter(p=>p.placeKey===destination);
 if(photos.length){
  const btn=document.createElement('button'),image=new Image();
  image.src=photos[0].thumb||photos[0].url;image.alt='';
  btn.append(image,t(place.name+' · '+photos.length+' 张照片',place.en+' · '+photos.length+' photos')+' ↗');
  btn.onclick=()=>light(photos,0);slot.append(btn)
 }
 if(place.base){
  const link=document.createElement('a');link.href='#life/volleyball';
  link.textContent=t('交大球场相册','SJTU volleyball')+' ↗';slot.append(link)
 }
}
const photoId=p=>p.id||p.url.split('/').pop().split('.')[0];
function photoHash(p){
 return '#life/'+p.section+'/'+(p.cat||'all')+'/'+encodeURIComponent(photoId(p))
}
async function sharePhoto(p,button){
 const link=location.href.split('#')[0]+photoHash(p);
 try{
  await navigator.clipboard.writeText(link);
  button.textContent=t('已复制','Copied');
  clearTimeout(button.resetLabel);
  button.resetLabel=setTimeout(()=>button.textContent=t('复制链接','Copy link'),1800)
 }catch{window.prompt(t('复制照片链接','Copy photo link'),link)}
}
function tags(){
 return items.map(a=>{
  const names=data.pictures.filter(v=>v.section===a.id).map(v=>v.caption);
  if(a.id==='travel')names.push(...new Set(data.places.map(v=>v.area)));
  if(a.id==='games')names.push(...data.games);
  if(a.id==='fitness')names.push(...data.stats.map(v=>[v.name,v.en].filter(Boolean).join('|')));
  return {...a,tags:[a.tags,...names].join('|')};
 })
}
function setup(){
 root.innerHTML=`<div class="l-top"><a class="brand" href="#home" aria-label="Shawn Gong">${document.querySelector('header .brand').innerHTML}</a>
 <div class="l-switch"><a href="#home">${t('作品','Work')}</a><b></b><a href="#life" aria-current="page">${icon(sun)}${t('生活','Life')}</a></div>
 <div class="l-controls"><button id="l-find" aria-label="${t('全站搜索','Search')}" aria-haspopup="dialog">${$('find').querySelector('svg').outerHTML}</button><button id="l-lang">${t('EN','中文')}</button></div></div>
 <div id="journal"></div>
 <div class="l-tabs" style="grid-template-columns:repeat(${items.length},minmax(0,1fr))" role="group" aria-label="${t('生活栏目','Sections')}">${items.map((v,j)=>`<button data-idx="${j}">${icon(icons[v.id])}<span><small>${num(j)}${t(' '+v.en,'')}</small>${t(v.zh,v.en)}</span></button>`).join('')}</div>
 <div class="l-foot"><div id="localActions"></div><a href="#home">${t('返回作品','Back to work')} ↗</a></div>`;
 $('l-find').onclick=()=>$('find').click();
 $('l-lang').onclick=()=>{$('lang').click();$('l-lang').focus({preventScroll:true})};
 root.querySelectorAll('[data-idx]').forEach(b=>b.onclick=()=>change(+b.dataset.idx));
}
const photoAlt=(v,i)=>v.caption||t(v.alt,v.altEn)||t('照片 ','Photo ')+num(i);
// Each collection remembers its own position across language and section changes.
const positions=new Map();
function swipePhotos(node,step){
 let start;
 node.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
 node.ontouchcancel=()=>{start=null};
 node.ontouchend=e=>{
  const first=start;start=null;
  if(!first||e.touches.length||!e.changedTouches.length)return;
  const dx=e.changedTouches[0].clientX-first.clientX,dy=e.changedTouches[0].clientY-first.clientY;
  if(Math.abs(dx)>45&&Math.abs(dx)>1.6*Math.abs(dy)){
   if(e.cancelable)e.preventDefault();
   step(dx<0?1:-1)
  }
 }
}
function mountAlbum(book,photos,key){
 const total=photos.length,spread=key.startsWith('photography/')?3:2;
 const state=positions.get(key)||{at:0,sheet:false};
 const storageKey='shawn.album.v1.'+key;
 if(!positions.has(key)){
  try{
   const saved=localStorage.getItem(storageKey);
   const found=photos.findIndex(p=>photoId(p)===saved);
   if(found>=0)state.at=found
  }catch{}
 }
 const remember=()=>{try{localStorage.setItem(storageKey,photoId(photos[state.at]))}catch{}};
 const openAt=pendingPhoto?photos.findIndex(p=>encodeURIComponent(photoId(p))===pendingPhoto):-1;
 pendingPhoto='';
 if(openAt>=0){state.at=openAt;state.sheet=false}
 positions.set(key,state);
 state.at=Math.min(state.at,total-1);
 if(total<=spread)state.sheet=false;
 book.innerHTML=`<div class="album-frame"></div>
 <div class="album-nav"><span aria-live="polite" aria-atomic="true"></span><i></i>
 <button class="album-switch"></button>
 <button aria-label="${t('上一组','Previous group')}">←</button>
 <button aria-label="${t('下一组','Next group')}">→</button></div>`;
 const frame=book.firstElementChild,nav=book.lastElementChild;
 const [toggle,prev,next]=nav.querySelectorAll('button');
 const size=()=>state.sheet?21:spread;
 nav.hidden=total<=spread;
 function draw(){
  const from=Math.floor(state.at/size())*size(),end=Math.min(from+size(),total),n=end-from;
  frame.className='album-frame '+(state.sheet?'contact-sheet':n===3?'triptych':n===2?'diptych':'single');
  frame.replaceChildren();
  if(state.sheet){
   const count=Math.min(total,21);
   const cols=count===21?7:Math.round(Math.sqrt(count*1.85)),small=Math.ceil(Math.sqrt(count));
   frame.classList.toggle('full-sheet',n===21);
   frame.style.setProperty('--cols',cols);
   frame.style.setProperty('--small',small);
   frame.style.setProperty('--rows',Math.ceil(count/cols));
   frame.style.setProperty('--mobile-rows',Math.ceil(count/small))
  }
  for(let k=from;k<end;k++){
   const p=photos[k],b=document.createElement('button'),img=new Image();
   b.dataset.photo=k;
   img.draggable=false;
   img.alt=photoAlt(p,k);
   if(p.w&&p.h){img.width=p.w;img.height=p.h;b.style.flexGrow=2*p.w/p.h}
   const preview=state.sheet||(n===3&&k!==from);
   img.src=preview&&p.thumb?p.thumb:p.url;
   b.setAttribute('aria-label',t('放大查看','Enlarge')+' · '+img.alt);
   b.append(img);
   if(state.sheet){
    const tag=document.createElement('small');
    tag.textContent=num(k);b.append(tag)
   }
   b.onclick=()=>{
    light(photos,k,i=>{
     state.at=i;remember();
     if(openAt>=0)history.replaceState(history.state,'',photoHash(photos[i]))
    });
    modal.addEventListener('close',()=>{
     if(!book.isConnected||root.hidden||modal.open)return;
     if(openAt>=0&&location.hash===photoHash(photos[state.at]))history.replaceState(history.state,'',location.hash.split('/').slice(0,3).join('/'));
     if(state.at<from||state.at>=end)draw();
     frame.querySelector('[data-photo="'+state.at+'"]')?.focus({preventScroll:true})
    },{once:true})
   };
   frame.append(b)
  }
  nav.firstElementChild.textContent=num(from)+(n>1?' – '+num(end-1):'')+' / '+num(total-1);
  nav.querySelector('i').style.setProperty('--read',end/total*100+'%');
  toggle.textContent=state.sheet?t('返回画廊','Back to gallery'):t('全部照片','All photos');
  prev.hidden=next.hidden=total<=size()
 }
 function turn(step){
  const pages=Math.ceil(total/size());
  if(pages<2)return;
  state.at=((Math.floor(state.at/size())+step+pages)%pages)*size();
  remember();draw()
 }
 toggle.onclick=()=>{state.sheet=!state.sheet;draw()};
 prev.onclick=()=>turn(-1);next.onclick=()=>turn(1);
 book.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.stopPropagation();e.preventDefault();
  const step=e.key==='ArrowLeft'?-1:1;
  if(frame.contains(e.target)){
   const k=Number(e.target.closest('button').dataset.photo);
   state.at=(k+step+total)%total;
   if(Math.floor(k/size())!==Math.floor(state.at/size()))draw();
   frame.querySelector('[data-photo="'+state.at+'"]').focus({preventScroll:true})
  }else turn(step)
 };
 swipePhotos(frame,turn);
 draw();
 if(openAt>=0)frame.querySelector('[data-photo="'+openAt+'"]').click()
}
let lightbox=null;
function light(photos,i,onMove){
 const move=step=>{
  i=(i+step+photos.length)%photos.length;
  onMove?.(i);
  share.textContent=t('复制链接','Copy link');
  const a=photos[i];
  modal.querySelector('img').src=a.url;
  modal.querySelector('img').alt=photoAlt(a,i);
  modal.querySelector('.l-cap').textContent=[a.caption,num(i)+' / '+String(photos.length).padStart(2,'0')].filter(Boolean).join('　');
 };
 modal.className='lifebox light';modal.ariaLabel=t('照片浏览','Photo viewer');
 modal.innerHTML=closeBtn()+'<button class="photo-link">'+t('复制链接','Copy link')+'</button><img alt=""><div class="l-view"><button id="lp" aria-label="Previous">←</button><span class="l-cap" aria-live="polite"></span><button id="ln" aria-label="Next">→</button></div>';
 const share=modal.querySelector('.photo-link');
 share.onclick=()=>sharePhoto(photos[i],share);
 $('lp').onclick=()=>move(-1);$('ln').onclick=()=>move(1);
 if(photos.length===1)$('lp').hidden=$('ln').hidden=true;
 const image=modal.querySelector('img');
 swipePhotos(image,move);
 lightbox=move;move(0);modal.showModal()
}
function fitnessSummary(){
 const group=rows=>'<dl>'+rows.map(r=>`<div><dt>${esc(t(r.name,r.en||r.name))}</dt><dd>${esc(String(r.value))} <span>${esc(r.unit)}</span></dd></div>`).join('')+'</dl>';
 return '<div class="training-data">'+['body','strength'].map(k=>group(data.stats.filter(r=>r.group===k))).join('')+'</div>'
}
function stats(){
 const groups=new Map();
 for(const row of data.stats){const k=row.name+' ('+row.unit+')';if(!groups.has(k))groups.set(k,[]);groups.get(k).push(row)}
 return Array.from(groups.values(),rows=>{
  rows.sort((a,b)=>a.date.localeCompare(b.date));
  const v=rows.at(-1),vals=rows.map(r=>r.value),hi=Math.max(...vals),lo=Math.min(...vals);
  const start=Date.parse(rows[0].date),span=Date.parse(v.date)-start;
  const pts=vals.map((v,j)=>[4+212*(span?(Date.parse(rows[j].date)-start)/span:j/Math.max(1,rows.length-1)),hi===lo?27:48-42*(v-lo)/(hi-lo)]);
  const delta=v.value-rows[0].value;
  return `<div class="l-metric"><div><strong>${esc(v.name)}</strong><div class="l-number">${v.value} <small>${esc(v.unit)}</small></div><small>${v.date}</small></div>
  ${rows.length>1?`<div class="trend"><svg viewBox="0 0 220 54" aria-hidden="true"><polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#296565" stroke-width="2"/>${pts.map(p=>circle(...p,2.7,'#296565')).join('')}</svg><small>${t('较首次','Since start')} ${delta>0?'+':''}${+delta.toFixed(3)} ${esc(v.unit)}</small></div>`:''}</div>
  ${rows.length>1?`<details><summary>${t('查看记录','History')} (${rows.length})</summary>${rows.map(a=>`<div class="l-record">${a.date}　${a.value} ${esc(a.unit)}</div>`).join('')}</details>`:''}`
 }).join('')
}
function cover(pic){
 return `<div class="album-cover"><svg viewBox="0 0 680 540" aria-hidden="true">${defs()}${pic()}</svg><small>${t('插画封面','Illustrated cover')}</small></div>`
}
function render(){
 atlas?.destroy();atlas=null;
 const a=items[index],id=a.id;
 document.title=t(a.zh,a.en)+' · '+t('生活','Life')+' · Shawn Gong';
 root.querySelectorAll('[data-idx]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
 let left='',right='',pics=data.pictures.filter(v=>v.section===id);
 if(id==='travel'){
  if(!window.LifeAtlas){waitForMap();return}
  const all=[LifeAtlas.base,...data.places];
  left=`<small class="visited-count">${t(data.places.length+' 个地点',data.places.length+(data.places.length===1?' place':' places'))}</small><button class="place-toggle" aria-controls="region-index" aria-expanded="false">${t('按地区浏览','Browse by region')}</button><div id="region-index"></div><div class="atlas-select"><select aria-label="${t('选择国家或地区','Select country or region')}" id="atlas-area"></select><span>⌄</span></div><div class="place-menu">${all.map((p,i)=>`<button data-place="${i}"><span>${esc(t(p.name,p.en||p.name))}</span>${i===0?'<small>'+t('常住地','Home')+'</small>':''}</button>`).join('')}</div>`;
  right=`<div class="atlas-bar"><div class="globe-views" role="group" aria-label="${t('地图模式','Map mode')}"><button data-map="sphere">${t('3D 地球','Globe')}</button><button data-map="flat">${t('平面地图','Map')}</button></div><button class="atlas-return" data-map="home">${t("全部足迹","All places")}</button><div class="atlas-views" role="group" aria-label="${t('范围','Detail')}"><button data-map="prov">${t('省份','Provinces')}</button><button data-map="city">${t('城市','Cities')}</button></div><span class="atlas-summary"></span></div><div class="atlas"><canvas aria-label="${t('旅行足迹地图，拖动平移','Travel map, drag to pan')}"></canvas>
  <div class="l-north">N<svg viewBox="0 0 44 48"><path d="M22 1L27 19L43 24L27 28L22 47L17 28L1 24L17 19Z" fill="none" stroke="currentColor"/><path d="M22 1V24L17 19ZM22 47V24L27 28ZM1 24H22L17 28ZM43 24H22L27 19Z" fill="currentColor"/></svg></div>
  <div class="globe-tip">${t('拖动旋转 · 点击标签','Drag to rotate · Select a label')}</div><div class="map-buttons"><button data-map="in" aria-label="${t('放大','Zoom in')}">+</button><button data-map="out" aria-label="${t('缩小','Zoom out')}">−</button><button data-map="reset" aria-label="${t('恢复概览','Reset view')}">◎</button></div>
  <button data-map="world" class="l-world">${t('世界地图','World map')} ↗</button></div>
  <div id="place-album"></div><div class="map-cap"><span class="coords"></span><button class="map-credit" data-map="credit">${t('地图来源','Map credits')} ↗</button></div>`
 }else if(id==='games'){
  left=data.games.length?`<p class="play-titles">${data.games.map(esc).join(t('、',', '))}</p>`:`<p>${t('游戏清单还没更新。','No titles added yet.')}</p>`;
 }else{
  if(id==='photography'){
   const choices=Object.entries(cats).filter(([k])=>k==='all'||k===filter||pics.some(p=>p.cat===k));
   if(choices.length>2||(filter!=='all'&&!pics.some(p=>p.cat===filter)))left=`<div class="l-filters">${choices.map(([k,v])=>`<button aria-pressed="${filter===k}" data-cat="${k}">${t(...v)}</button>`).join('')}</div>`;
   if(filter!=='all')pics=pics.filter(p=>p.cat===filter);
   if(pics.length){
    const label=choices.length===2?'<b>'+t(...choices[1][1])+'</b>':'';
    left+='<div class="photo-total">'+label+t(pics.length+' 张照片',pics.length+(pics.length===1?' photograph':' photographs'))+'</div>'
   }
  }
  if(id==='volleyball')left=`<p>${t(a.copy,a.english)}</p>`;
  if(id==='fitness'&&!data.stats.length&&!pics.length)left=`<p>${t('还没有公开的训练记录。','No training records shared yet.')}</p>`;
  if(!pics.length&&id!=='fitness')left+=`<small class="l-empty">${t('相册里还没有照片。','No photos in this album yet.')}</small>`;

  const compact=id==='fitness'&&data.stats.length&&data.stats.every(r=>!r.date&&['body','strength'].includes(r.group));
  if(compact)left+=fitnessSummary();
  const numbers=id==='fitness'&&!compact?stats():'';
  right=numbers+(pics.length?'<div class="photo-book"></div>':numbers?'':cover(id==='fitness'?fitness:id==='volleyball'?volleyball:filter==='food'?food:photo))
 }
 $('journal').className='l-stage '+id;
 $('journal').innerHTML=`<section class="l-copy"><div class="l-label">BEYOND <span>✳</span> ${num(index)} / ${num(items.length-1)}</div>
 <h1>${a.name||a.en}</h1><h2>${t(a.title,id==='travel'?'Places I’ve been':id==='games'?'What I play':'')}</h2>${left}</section><section id="l-body">${right}</section>`;
 if(id==='travel'){
  const buttons=root.querySelectorAll('[data-place]');
  const opener=root.querySelector('.place-toggle');
  opener.onclick=()=>{
   const expanded=opener.getAttribute('aria-expanded')!=='true';
   opener.setAttribute('aria-expanded',String(expanded));
   opener.textContent=expanded?t('收起地点','Hide places'):t('按地区浏览','Browse by region');
   if(expanded)$('region-index').scrollIntoView({block:'nearest'})
  };
  const wanted=places.findIndex(p=>String(p.key)===destination);
  atlas=LifeAtlas.mount($('l-body'),data.places,locale==='en',j=>{
   selectPlace(places[j]);
   if(j>=0&&window.scrollY>80)window.scrollTo(0,0);
   buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===j)));
   if(j>=0){
    const b=buttons[j],list=b.parentElement,r=b.getBoundingClientRect(),v=list.getBoundingClientRect();
    if(r.left<v.left||r.right>v.right)list.scrollLeft+=r.left-v.left-(v.width-r.width)/2;
    if(r.top<v.top||r.bottom>v.bottom)list.scrollTop+=r.top-v.top-(v.height-r.height)/2;
   }
  });
  buttons.forEach((b,i)=>b.onclick=()=>atlas.focus(i));
  if(wanted>=0)atlas.focus(wanted);
  root.querySelector('.map-credit').onclick=()=>{
   modal.className='lifebox edit';
   modal.innerHTML=`<div class="edit-top"><strong>${t('地图来源','Map credits')}</strong>${closeBtn()}</div>
    <p>${t('总览按到访国家着色，中国按到访省份着色。选取国家后显示当地足迹。区域轮廓经过简化。伊豆半岛按周边市町合并示意。乌镇按桐乡范围展示，马累按所在岛屿示意。没有详细轮廓的新增地点只显示地名。','The overview shades visited countries, with China shown by province. Select a country for local places. Simplified outlines. The Izu Peninsula is approximated by combined municipal boundaries. Wuzhen is shown within Tongxiang, and Malé by a generalized island outline. New locations without boundary data are labeled only.')}</p>
    <p><a href="https://www.geonames.org/" target="_blank" rel="noopener">GeoNames</a> · cities15000 (<a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>) · <a href="https://github.com/jamaaldev/cities15000" target="_blank" rel="noopener">jamaaldev/cities15000</a> · ${t('已筛选、去重和补充中文名','Filtered, deduplicated and supplemented with Chinese names')}</p>
    <p>Natural Earth · 1:50m Land &amp; Admin 0<br>longwosion / geojson-map-china<br>国土交通省 国土数値情報（行政区域）2020 · niiyz / JapanCityGeoJson<br>apisit / thailand.json · georgique / world-geojson</p>
    <p>Source: Office for National Statistics licensed under the Open Government Licence v.3.0. Contains OS data © Crown copyright and database right 2024, 2025. Derived from Justice-For-Tenants / uk-administrative-boundaries.</p>`;
   modal.showModal();
  };
 }
 root.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{
  filter=b.dataset.cat;history.replaceState(null,'','#life/photography/'+filter);
  render();root.querySelector('[data-cat][aria-pressed=true]').focus({preventScroll:true})
 });
 const book=root.querySelector('.photo-book');
 if(book){
  const collection=id==='photography'&&pics.every(p=>p.cat===pics[0].cat)?pics[0].cat:filter;
  mountAlbum(book,pics,id+'/'+collection)
 }
 window.LifeEditor?.controls();
}
function show(id,language,mode,photo){
 destination=id==='travel'?mode||'':'';
 pendingPhoto=photo||'';
 if(modal.open)modal.close();
 if(id==='food'){id='photography';mode='food'}
 const fresh=root.hidden;
 index=Math.max(0,items.findIndex(a=>a.id===id));
 filter=Object.hasOwn(cats,mode)?mode:'all';
 document.body.classList.add('inLife');
 document.querySelector('meta[name=theme-color]').content=P;
 root.hidden=false;
 if(!root.style.getPropertyValue('--grain'))texture();
 if(!root.firstElementChild||language!==locale){locale=language;setup()}
 if(fresh||!root.contains(document.activeElement)){window.scrollTo(0,0);root.focus({preventScroll:true})}
 render()
}
function change(i){
 const j=(i+items.length)%items.length;
 if(j===index)return;
 const id=items[j].id;history.replaceState(null,'','#life/'+id);
 show(id,locale);root.querySelector('[data-idx][aria-pressed=true]').focus({preventScroll:true});
 if($('journal').getBoundingClientRect().top<0)window.scrollTo(0,0)
}
function hide(){
 if(root.hidden)return;
 if(modal.open)modal.close();
 atlas?.destroy();atlas=null;
 root.hidden=true;document.body.classList.remove('inLife');document.querySelector('meta[name=theme-color]').content='#070707'
}
window.addEventListener('keydown',e=>{
 if(root.hidden||$('finder').open||e.isComposing||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;
 if(modal.open){
  if(modal.classList.contains('light')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();lightbox(e.key==='ArrowLeft'?-1:1)}
  return
 }
 if(e.key==='Escape'){e.preventDefault();location.hash='home'}
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();change(index+(e.key==='ArrowLeft'?-1:1))}
});
window.Beyond={places,photoHash,get items(){return tags()},sun,show,hide,field,data,cats,render,t,modal,closeBtn,get filter(){return filter}};
})();


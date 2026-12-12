(() => {
  'use strict';
  const $=id=>document.getElementById(id),modal=$('arcade'),main=$('main');
  const {sin,cos,PI,hypot,min,max,abs}=Math, tau=2*PI;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=(x,a=0,b=1)=>min(b,max(a,x));
  const fx={x:0,y:0,pull:0,shake:0,diffuse:0,wave:0,charge:0,gravity:1,paused:false,blocked:false};
  let api,cleanup=()=>{},noticeTimer,idleTimer,resetTimer,zone=0;
  let rock=null,aim=null,flightTime=0,ripple=0,lastMouse,clicks=[],logos=[],saver=false,secret='',night=false;
  const read=(key,def=0)=>{try{return Number(localStorage.getItem('sg-play-'+key))||def;}catch{return def;}};
  const save=(key,val)=>{try{localStorage.setItem('sg-play-'+key,String(val));}catch{}};
  let mask=read('chapters')&31,best=read('rally'),won=!!read('orbit');
  const t=(zh,en)=>api.t(zh,en);
  const count=()=>mask.toString(2).replaceAll('0','').length;
  const button=(task,label,cls='')=>`<button class="${cls}" data-play="${task}">${label}</button>`;
  const cities=[['SHANGHAI','Asia/Shanghai'],['NEW YORK','America/New_York'],['LONDON','Europe/London'],['HONG KONG','Asia/Hong_Kong']];
  const clocks=cities.map(([,timeZone])=>new Intl.DateTimeFormat('en-GB',{timeZone,hour:'2-digit',minute:'2-digit',second:'2-digit'}));
  function clock(){
    $('clock').textContent=clocks[zone].format(new Date());
    $('city').textContent=cities[zone][0];
    const h=new Date().getHours();night=h>=22||h<5;
  }
  function signal(msg,ms=2300){
    clearTimeout(noticeTimer);$('signal').textContent=msg;
    noticeTimer=setTimeout(()=>$('signal').textContent='',ms);
  }
  function meter(){
    const el=$('explore');
    el.innerHTML=Array.from({length:5},(_,i)=>'<i class="'+(mask&(1<<i)?'found':'')+'"></i>').join('')+'<span>'+count()+'/5</span>';
    el.title=el.ariaLabel=t('探索记录与小游戏','Explore and play')+' · '+count()+'/5';
    el.classList.toggle('unlocked',mask===31);
    main.querySelectorAll('.sat').forEach((a,i)=>a.classList.toggle('collected',!!(mask&(1<<i))));
    $('world').title=t('切换城市时间','Change time zone');
  }
  function visit(i){
    const fresh=i>=0&&!(mask&(1<<i));
    if(fresh){
      mask|=1<<i;save('chapters',mask);
      signal(mask===31?t('✦　五枚碎片已集齐，点右上角 5/5 查看结局','✦　All five collected. Open 5/5 for the finale'):t('✦　收集到「'+api.sections()[i][2]+'」碎片','✦　'+api.sections()[i][2]+' collected')+'　'+count()+'/5',mask===31?4800:2100);
    }
    meter();wake();
    if(i>=0){aim=rock=null;fx.charge=fx.wave=fx.pull=0;}
  }
  function status(s,ms=0){
    const f=$('flight');if(!f)return;
    clearTimeout(resetTimer);f.textContent=s;
    if(ms)resetTimer=setTimeout(()=>f.textContent='',ms);
  }
  // Velocity Verlet integration in units of the home sculpture radius.
  function gravityAt(x,y){
    const f=-6.4*fx.gravity/max(.045,hypot(x,y)**3);
    return [x*f,y*f];
  }
  function integrate(b,dt){
    const [ax,ay]=gravityAt(b.x,b.y);
    const x=b.x+b.vx*dt+.5*ax*dt*dt,y=b.y+b.vy*dt+.5*ay*dt*dt;
    const [bx,by]=gravityAt(x,y);
    b.arc+=Math.atan2(b.x*y-b.y*x,b.x*x+b.y*y);
    b.vx+=.5*(bx+ax)*dt;b.vy+=.5*(by+ay)*dt;
    b.x=x;b.y=y;
    const d=hypot(x,y);
    return d<.585?-1:d>1.4?1:0;
  }
  function trajectory(dx,dy){
    const speed=sqrtGravity(),v=abs(dx);
    const assist=v>.34&&v<.72&&abs(dy)<.22;
    return {x:0,y:-.835,vx:Math.sign(dx)*speed*(assist?1+(v-.53)*.24:clamp(v/.52,.12,1.65)),vy:speed*dy*(assist?.24:1.32),arc:0,trail:[],laps:0};
  }
  function sqrtGravity(){return Math.sqrt(6.4*max(.45,abs(fx.gravity))/.835);}
  function launch(b){
    rock=b;flightTime=0;fx.paused=false;
    status(t('绕行','ORBIT')+'　0 / 3');Stage.play();
  }
  function demo(){if(api.home()){api.clear();launch(trajectory(.53,0));}}
  function explode(size=1){
    if(fx.paused)fx.paused=false;
    fx.wave=reduced.matches?0:size;ripple=reduced.matches?0:1;Stage.play();
  }
  function tick(dt){
    fx.shake*=Math.exp(-3.1*dt);fx.wave*=Math.exp(-3.4*dt);ripple=max(0,ripple-dt*.91);
    fx.diffuse+=((fx.gravity<=0?1:0)-fx.diffuse)*min(1,dt*1.8);
    fx.charge=aim&&!aim.moved?clamp((performance.now()-aim.time-130)/920):0;
    if(!rock)return;
    const b=rock;
    flightTime+=dt;
    const steps=Math.ceil(dt*180);
    let exit=0;
    for(let j=0;j<steps&&!exit;j++)exit=integrate(b,dt/steps);
    b.trail.push([b.x,b.y]);if(b.trail.length>52)b.trail.shift();
    if(exit||flightTime>15){
      rock=null;
      status(exit<0?t('落入黑洞 · 横向拉得再远一点','Captured · Drag farther sideways'):t('飞离轨道 · 试试更短的水平拖动','Drifted away · Try a shorter drag'),2900);return;
    }
    const laps=Math.floor(abs(b.arc)/tau);
    if(laps!==b.laps){
      b.laps=laps;api.beep();status(t('绕行','ORBIT')+'　'+laps+' / 3');
      if(laps>=3){
        rock=null;won=true;save('orbit',1);explode(1.45);
        status(t('✦　三圈达成　·　双星轨道已解锁','✦　3 orbits · Twin stars unlocked'),3800);
      }
    }
  }
  function dot(ctx,x,y,r){
    ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();
  }
  function draw(ctx,cx,cy,r,shape){
    if(shape>=0)return;
    ctx.save();ctx.translate(cx,cy);ctx.scale(r,r);
    ctx.strokeStyle=ctx.fillStyle='#fff';ctx.lineWidth=.005;
    if(won){
      const a=reduced.matches?0:performance.now()*.0006;
      for(let j=0;j<2;j++)dot(ctx,.88*cos(a+j*PI),.88*sin(a+j*PI),.011);
    }
    if(ripple>0){
      ctx.globalAlpha=ripple*.72;ctx.beginPath();ctx.arc(0,0,.6+(1-ripple)*1.94,0,tau);ctx.stroke();ctx.globalAlpha=1;
    }
    if(aim){
      if(aim.moved){
        const b=trajectory(aim.dx,aim.dy);
        for(let j=0;j<240;j++){
          const exit=integrate(b,.008);
          if(exit)break;
          if(j%5===0){ctx.globalAlpha=1-j/300;dot(ctx,b.x,b.y,.007);}
        }
        ctx.globalAlpha=1;dot(ctx,0,-.835,.025);
      }else{
        ctx.lineWidth=.011;ctx.beginPath();ctx.arc(0,0,.51,-PI/2,tau*fx.charge-PI/2);ctx.stroke();
      }
    }
    if(rock){
      rock.trail.forEach(([x,y],j)=>{ctx.globalAlpha=(j+1)/rock.trail.length;dot(ctx,x,y,.011*ctx.globalAlpha);});
      ctx.shadowBlur=14;ctx.shadowColor='white';dot(ctx,rock.x,rock.y,.025);
    }
    ctx.restore();
  }
  function spinDown(e){
    if(!e.isPrimary||e.button!==0||!e.target.matches('[data-act=spin]'))return;
    api.clear();fx.paused=false;rock=null;status('');
    e.target.setPointerCapture(e.pointerId);
    aim={id:e.pointerId,time:performance.now(),x:e.clientX,y:e.clientY,r:e.target.offsetWidth/2,dx:0,dy:0,moved:false};
    Stage.play();
  }
  function spinMove(e){
    if(aim?.id===e.pointerId){
      aim.dx=(e.clientX-aim.x)/aim.r;aim.dy=(e.clientY-aim.y)/aim.r;
      aim.moved=hypot(aim.dx,aim.dy)>.065;
    }
    if(!api.home()||modal.open||reduced.matches)return;
    const spin=main.querySelector('[data-act=spin]');
    if(!spin)return;
    const b=spin.getBoundingClientRect();
    fx.x=(e.clientX-b.left)/b.width*2-1;fx.y=(e.clientY-b.top)/b.height*2-1;
    fx.pull=clamp(2-hypot(fx.x,fx.y));
    if(lastMouse&&e.timeStamp-lastMouse.time<95){
      const dx=e.clientX-lastMouse.x;
      if(dx*lastMouse.dx<0&&abs(dx)>8)fx.shake=min(1,fx.shake+.24);
      lastMouse.dx=dx;
    }else lastMouse={dx:0};
    lastMouse.time=e.timeStamp;lastMouse.x=e.clientX;
  }
  function spinUp(e){
    if(e.pointerId!==aim?.id)return;
    const a=aim;aim=null;fx.charge=0;
    if(e.type==='pointercancel'){Stage.paint();return;}
    if(a.moved){launch(trajectory(a.dx,a.dy));return;}
    const now=performance.now();
    clicks=clicks.filter(x=>now-x<950);clicks.push(now);
    const nova=clicks.length>=3;
    explode(nova?2.6:clamp((now-a.time)/600,.24,1.55));
    if(nova){clicks=[];status(t('✧　超新星','✧　SUPERNOVA'),1300);}
    else if(now-a.time<300)status(t('向右平拖半径的一半，试试绕行三圈','Drag sideways half a radius · Aim for 3 orbits'),3000);
  }
  function leave(){
    cleanup();cleanup=()=>{};fx.blocked=false;
    if(modal.open)modal.close();
    fx.paused=false;aim=null;fx.charge=0;
    if(api)Stage.play();
  }
  function panel(name,title,body){
    api.closeMenu();api.clear();
    cleanup();cleanup=()=>{};fx.blocked=true;
    modal.className=name;
    modal.innerHTML=`<div class="arcbar"><span id="arcTitle">${title}</span>${button('exit','×','arcx')}</div>${body}`;
    modal.querySelector('.arcx').ariaLabel=t('关闭','Close');
    if(!modal.open)modal.showModal();
    modal.scrollTop=0;
  }
  function open(name){
    if($('reader').open)return;
    if(name==='volley')return volleyball();
    if(name==='terminal')return terminal();
    if(name==='final'&&mask===31)return finale();
    const stars=api.sections().map(([id,,title],i)=>{
      const a=i*tau/5-PI/2;
      return `<button data-play="go-${id}" class="node ${mask&(1<<i)?'on':''}" style="left:${50+cos(a)*37}%;top:${48+sin(a)*39}%"><b>${mask&(1<<i)?'✦':'◇'}</b>${title}</button>`;
    }).join('');
    panel('map',t('探索轨迹','EXPLORATION')+'　 /　0'+count()+' OF 05',`
      <div class="starmap"><div class="orbit-line"></div>${stars}
      ${mask===31?button('final',t('第六章　↗','VI　↗'),'sixth'):`<span class="sixth">${count()} / 5</span>`}</div>
      <p>${mask===31?t('五枚碎片已集齐。点亮中心，打开隐藏结局。','All five fragments found. Open the center for the finale.'):t('每到访一个章节就点亮一颗星。五颗星会拼出第六章。','Visit each chapter to light a star. All five reveal a sixth chapter.')}</p>
      <div class="games">
      ${button('orbit','◌　'+t('三圈引力挑战','Orbit challenge')+'<small>'+(won?'✦':'↗')+'</small>')}
      ${button('volley','◉　'+t('粒子排球','Volley')+'<small>'+(best?'× '+best:'↗')+'</small>')}
      ${button('terminal','›_　'+t('终端','Terminal')+'<small>~</small>')}
      </div>
      <div class="arcshort">${button('gravity',t('反转引力','Reverse gravity'))}${button('pixel',t('像素模式','Pixel mode'))}${button('zen',t('星空','Starfield'))}${button('world',cities[zone][0]+' '+clocks[zone].format(new Date()).slice(0,5))}</div>`);
  }
  function goHome(){leave();if(!api.home())api.go('home');else api.clear();}
  function gravity(n){
    goHome();fx.gravity=n;Stage.play();signal(t('引力　','Gravity　')+Math.round(n*100)+'%');
  }
  function pixel(){document.body.classList.toggle('retro');Stage.resize();signal(t('像素模式','Pixel mode')+'　'+(document.body.classList.contains('retro')?'ON':'OFF'));}
  function terminal(){
    panel('terminal', 'SG　 /　 TERMINAL',`<div id="log" role="log"></div>
      <form id="prompt"><label for="cmd">sg ~ $</label><input id="cmd" autocomplete="off" spellcheck="false" maxlength="90" aria-label="${t('输入命令','Command')}" autocapitalize="off"><button>↵</button></form>
      <div class="arcshort">${['help','gravity 0','explode','play volleyball','secret'].map(s=>button('cmd-'+s,s)).join('')}</div>`);
    const history=[];let cur=0;
    const print=msg=>{const p=document.createElement('div');p.textContent=msg;$('log').append(p);$('log').scrollTop=$('log').scrollHeight;};
    print(t('输入 help 查看指令。Esc 退出。','Type help for commands. Esc to exit.'));
    const run=raw=>{
      const cmd=raw.toLowerCase().trim();if(!cmd)return;
      history.push(cmd);cur=history.length;print('› '+cmd);
      const actions={'play volleyball':'volley','play orbit':'orbit','secret':'map','explode':'explode','stars':'zen','pixel':'pixel','exit':'exit','finale':'final'};
      if(Object.hasOwn(actions,cmd))return act(actions[cmd]);
      const pages={'education':'journey','projects':'engineering','research':'research','notes':'notes','about':'about'};
      if(Object.hasOwn(pages,cmd))return act('go-'+pages[cmd]);
      if(/^gravity -?\d{1,3}$/.test(cmd))return gravity(clamp(Number(cmd.slice(8)),-300,300)/100);
      if(cmd==='clear'){$('log').replaceChildren();return;}
      if(cmd==='whoami')print('龚煦洋  /  Shawn Gong  /  SJTU 2028');
      else if(cmd==='skills')print(t('金融建模 · 量化研究 · 工具开发','Financial modeling · Quant research · Software'));
      else if(cmd==='help')print('whoami · skills · education · projects · research · notes · about\nplay volleyball · play orbit · stars · pixel · explode\ngravity -300…300   /   gravity 100 = reset\nsecret · finale · clear · exit\n\n'+t('首页按 G 反转引力，空格暂停，连点三次 SG 切换像素。','Home: G reverses gravity, Space pauses, triple-click SG for pixels.'));
      else print(t('未识别的命令。输入 help 查看可用指令。','Unknown command. Try help.'));
    };
    $('prompt').onsubmit=e=>{e.preventDefault();const raw=$('cmd').value;$('cmd').value='';run(raw);};
    $('cmd').onkeydown=e=>{
      if(['ArrowUp','ArrowDown'].includes(e.key)){
        e.preventDefault();cur=clamp(cur+(e.key==='ArrowUp'?-1:1),0,history.length);$('cmd').value=history[cur]||'';
      }
    };
    $('cmd').focus();
  }
  function act(task){
    if(task.startsWith('go-')){leave();api.go(task.slice(3));return;}
    if(task.startsWith('cmd-')){$('cmd').value=task.slice(4);$('prompt').requestSubmit();return;}
    switch(task){
      case 'exit':leave();break;
      case 'world':$('world').click();open('map');break;
      case 'pixel':leave();pixel();break;
      case 'gravity':gravity(fx.gravity>0?-1:1);break;
      case 'orbit':goHome();fx.gravity=1;status(t('平拖约半个半径，沿虚线发射 · 回车试射','Drag sideways half a radius · Enter to try'),6500);main.querySelector('.spin').focus({preventScroll:true});break;
      case 'explode':goHome();explode(2.6);break;
      case 'zen':goHome();idle();break;
      case 'map':case 'terminal':case 'volley':case 'final':open(task);break;
    }
  }
  // The court uses normalized coordinates so a rally survives a resize.
  function volleyball(){
    panel('volley','SG　 /　 '+t('垫球挑战','VOLLEY'),`
      <div class="rallyBar"><span>${t('连续垫球','RALLY')} <b id="rally">00</b></span>
        <span>${t('最佳','BEST')} <b id="record">${String(best).padStart(2,'0')}</b></span>
        ${button('hold','Ⅱ','hold')}</div>
      <canvas id="court" tabindex="0" aria-label="${t('左右移动，点击或按空格垫球','Move left or right and click or press Space to pass')}"></canvas>
      <div id="umpire" role="status"></div>
      <div class="courtbar">${button('start',t('发球','Serve'),'start')}${button('campus',t('校园彩蛋','Campus')+'　'+(best>=10?'✦':'0 / 10'),'campus')}${button('map',t('探索','Explore'))}</div>`);
    const court=$('court'),c=court.getContext('2d'),hold=modal.querySelector('.hold'),start=modal.querySelector('.start'),gift=modal.querySelector('.campus');
    const ball={x:.5,y:.19,vx:0,vy:0},keys=new Set(),sparks=[],trail=[];
    const stars=Array.from({length:135},()=>[Math.random(),Math.random()*.75,Math.random()]);
    let score=0,mode='ready',hand=.5,elapsed=0,angle=0,hitGlow=0,last=0,raf,timeLeft=0,notice='',zone=.10,force=1.32;
    hold.ariaLabel=t('暂停或继续','Pause or resume');
    const text=(s)=>{$('umpire').textContent=s;};
    const help=t('左右移动接球点，球落入光带时点击或按空格。','Move under the ball. Tap or press Space in the band.');
    text(help);
    const update=()=>{
      $('rally').textContent=String(score).padStart(2,'0');
      if(score>best){best=score;save('rally',score);}
      $('record').textContent=String(best).padStart(2,'0');
      gift.textContent=t('校园彩蛋','Campus')+'　'+(best>=10?'✦':best+' / 10');
      gift.disabled=best<10;hold.disabled=mode==='ready'||mode==='over';
    };
    function serve(){
      if(mode==='paused'){pause();return;}
      if(mode==='live'){hit();return;}
      api.beep();
      score=0;mode='live';force=1.32;elapsed=0;timeLeft=0;zone=.10;hand=.5;
      Object.assign(ball,{x:.5,y:.19,vx:0,vy:0});
      trail.length=sparks.length=0;update();start.textContent=t('垫球','Pass');text(help);court.focus({preventScroll:true});
    }
    function pause(){
      if(mode!=='live'&&mode!=='paused')return;
      const paused=mode==='live';mode=paused?'paused':'live';keys.clear();
      start.textContent=paused?t('继续','Resume'):t('垫球','Pass');
      hold.textContent=paused?'▷':'Ⅱ';text(paused?t('暂停','Paused'):help);timeLeft=0;
    }
    function hit(){
      if(mode!=='live'||ball.vy<=0)return;
      const miss=abs(hand-ball.x);
      if(ball.y<.71-zone){text(t('再等一下，让球落进光带','Wait for the ball to enter the band'));return;}
      if(ball.y>.71+zone||miss>.144){text(t('把接球点移到球下方','Move under the ball'));return;}
      const precise=abs(ball.y-.71)<.033&&miss<.062;
      score++;api.beep();update();
      force=1.32+min(score,24)*.076;zone=max(.073,.10-.0015*score);
      hitGlow=1;timeLeft=.7;
      const side=ball.x>.68?-1:ball.x<.32?1:score%3===0?-1:1;
      ball.vx=clamp((ball.x-hand)*1.18+side*(.096+min(score,20)*.008),-.52,.52);
      ball.vy=-Math.sqrt(2*force*(ball.y-(precise?.115:.18)));
      for(let j=0;j<54;j++){
        const a=Math.random()*tau,mag=.12+Math.random()*.38;
        sparks.push({x:ball.x,y:ball.y,dx:cos(a)*mag,dy:sin(a)*mag-.18,t:.62});
      }
      notice=score===10?t('✦　校园彩蛋已解锁','✦　Campus unlocked'):precise?t('好球！','Perfect!'):t('接住了','Nice pass');
      text(notice);
    }
    function step(dt){
      if(mode!=='live')return;
      elapsed+=dt;
      hand=clamp(hand+dt*.87*(Number(keys.has('ArrowRight'))-Number(keys.has('ArrowLeft'))),.05,.95);
      angle+=dt*(1.1+ball.vx*6);
      ball.x+=ball.vx*dt;ball.y+=ball.vy*dt+.5*force*dt*dt;ball.vy+=force*dt;
      if(ball.x<.06||ball.x>.94){ball.x=clamp(ball.x,.06,.94);ball.vx*=-.92;}
      hitGlow=max(0,hitGlow-dt*2.3);
      if(timeLeft>0&&(timeLeft-=dt)<=0)text(help);
      for(const p of sparks){p.x+=dt*p.dx;p.y+=dt*p.dy;p.dy+=dt*.66;p.t-=dt;}
      while(sparks.length&&sparks[0].t<=0)sparks.shift();
      if(ball.y>.92){
        mode='over';hold.disabled=true;start.textContent=t('再来一局','Again');
        text(score>=10?t('达成十连击，打开校园彩蛋吧。','Ten passes! Open Campus.'):t('本局 '+score+' 次，连续 10 次点亮校园彩蛋。',score+' passes. Reach 10 to unlock Campus.'));
      }
    }
    function render(){
      const w=court.clientWidth,h=court.clientHeight,dpr=min(2,devicePixelRatio||1);
      if(!w||!h)return;
      if(court.width!==Math.round(w*dpr)||court.height!==Math.round(h*dpr)){
        court.width=Math.round(w*dpr);court.height=Math.round(h*dpr);
      }
      c.setTransform(dpr,0,0,dpr,0,0);
      c.fillStyle='#08090a';c.fillRect(0,0,w,h);
      for(const [x,y,d] of stars){c.fillStyle='rgba(255,255,255,'+(.12+d*.42)+')';dot(c,x*w,y*h,d+.3);}
      c.strokeStyle='#ffffff25';c.lineWidth=1;
      c.beginPath();
      for(let i=0;i<11;i++){
        const x=i/10;
        c.moveTo((.28+x*.44)*w,.52*h);c.lineTo((x*1.52-.26)*w,h);
        const y=.52+x*x*.48;
        c.moveTo(0,h*y);c.lineTo(w,h*y);
      }
      c.stroke();
      const inZone=mode==='live'&&ball.vy>0&&abs(ball.y-.71)<zone;
      c.fillStyle=inZone?'#ffffff32':'#ffffff0c';c.fillRect(0,(.71-zone)*h,w,zone*2*h);
      c.setLineDash([3,5]);c.strokeStyle='#ffffff62';c.strokeRect(-1,(.71-zone)*h,w+2,zone*2*h);c.setLineDash([]);
      c.fillStyle='#ffffff60';c.font='10px monospace';c.fillText('PASS',10,.71*h+3);
      c.fillStyle='#fff';c.shadowBlur=16;c.shadowColor='#fff';
      c.fillRect((hand-.11)*w,.79*h,.22*w,3);
      if(hitGlow>0){c.globalAlpha=hitGlow;c.beginPath();c.arc(hand*w,.79*h,10+(1-hitGlow)*.19*h,PI,tau);c.stroke();c.globalAlpha=1;}
      c.shadowBlur=0;
      for(const p of sparks){c.globalAlpha=clamp(p.t*1.9);dot(c,p.x*w,p.y*h,1.4);}
      if(mode==='live'){trail.push([ball.x,ball.y]);if(trail.length>16)trail.shift();}
      trail.forEach(([x,y],i)=>{c.globalAlpha=i*.016;dot(c,x*w,y*h,i*.003*h);});
      c.globalAlpha=1;
      const R=min(h*.064,w*.071);
      c.save();c.translate(w*ball.x,h*ball.y);c.rotate(angle);
      c.shadowColor='#fff8';c.shadowBlur=19;c.fillStyle='#f7f7f0';dot(c,0,0,R);c.shadowBlur=0;
      c.clip();
      // A fixed spiral keeps the halftone shading attached to the rotating ball.
      c.fillStyle='#151820';
      for(let i=0;i<380;i++){
        const r=Math.sqrt((i+.5)/380),a=i*2.399963;
        const x=r*cos(a),y=r*sin(a);
        c.globalAlpha=clamp(.13+.32*r*r+.24*y+.12*x);
        dot(c,R*x,R*y,R*.036);
      }
      c.globalAlpha=1;c.strokeStyle='#131518';c.lineWidth=R*.052;
      for(let n=0;n<3;n++){
        c.rotate(tau/3);
        for(let j=0;j<3;j++){
          c.beginPath();c.moveTo(-R*.26*j,0);c.quadraticCurveTo(R*(.51-.29*j),-R*.46,R*(.16-.31*j),-R*1.14);c.stroke();
        }
      }
      c.restore();
      c.fillStyle='#fff';c.font='12px monospace';c.textAlign='center';
      if(mode!=='live'){c.fillText(mode==='paused'?'Ⅱ':mode==='over'?'END　/　'+score:t('连续垫球 10 次','10 PASSES'),w/2,h*.42);}
      c.textAlign='start';
    }
    function loop(now){
      step(min(.042,(now-last)/1000));last=now;render();raf=requestAnimationFrame(loop);
    }
    const follow=e=>{const b=court.getBoundingClientRect();hand=clamp((e.clientX-b.left)/b.width,.05,.95);};
    court.onpointermove=follow;
    court.onpointerdown=e=>{e.preventDefault();court.focus({preventScroll:true});follow(e);if(mode==='live')hit();else serve();};
    start.onclick=serve;hold.onclick=pause;gift.onclick=campus;
    const controls=e=>{
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault();if(e.type==='keydown')keys.add(e.key);else keys.delete(e.key);
      }
      if(e.type!=='keydown'||e.repeat)return;
      if(e.code==='Space'){e.preventDefault();serve();}
      if(e.code==='KeyP'){e.preventDefault();pause();}
    };
    const background=()=>{if(document.hidden&&mode==='live')pause();};
    document.addEventListener('visibilitychange',background);
    modal.addEventListener('keydown',controls);modal.addEventListener('keyup',controls);
    update();raf=requestAnimationFrame(loop);
    cleanup=()=>{
      cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',background);
      modal.removeEventListener('keydown',controls);modal.removeEventListener('keyup',controls);
    };
  }
  function campus(){
    if(best<10)return;
    panel('campusScene','SJTU　 /　 OFF SCREEN',`
      <div class="campusArt"><svg viewBox="0 0 480 220" fill="none" stroke="currentColor" stroke-width="1.3">
      <circle cx="342" cy="70" r="45" fill="#eee"/><path d="M0 160H480 M0 175H480M0 193H480M0 215H480M80 160 0 220M400 160 480 220M240 160V220"/>
      <path d="M99 161V93L183 88V64L240 46L297 64V88L381 93V161M82 89Q138 94 183 79M398 89Q342 94 297 79M169 55Q186 62 240 39Q294 62 311 55" fill="#111"/>
      <path d="M116 161V106H161V161M319 161V106H364V161M205 161V90H275V161M184 161V64H296V161M0 158H480"/>
      <path d="M5 133Q132 -26 261 122" stroke-dasharray="3 6"/><circle cx="261" cy="122" r="9" fill="white"/></svg></div>
      <h2>${t('球场见。','See you on court.')}</h2>
      <p>${t('我在上海交大阳光排球队打球，也参加校田径队训练。这里的第十次垫球，留给屏幕外的队友。','I play volleyball at SJTU and train with the track team. The tenth pass is for my teammates beyond this screen.')}</p>
      <div class="arcshort">${button('volley',t('再来一局','Play again'))}${button('go-about/3',t('排球与田径 ↗','Sports ↗'))}</div>`);
  }
  // Sample the site's own SG mark. Five streams of particles settle into its silhouette.
  function finale(){
    panel('finale',t('第六章　/　交汇','VI　/　CONVERGENCE'),`<canvas id="signature"></canvas>
      <p>${t('五条轨迹，一个签名。','Five paths, one signature.')}</p>
      <div class="arcshort">${button('final',t('重播','Replay'))}${button('go-home',t('返回首页','Home'))}</div>`);
    const surface=$('signature'),ctx=surface.getContext('2d');
    const sample=document.createElement('canvas');sample.width=204;sample.height=156;
    const sc=sample.getContext('2d');sc.scale(6,6);
    sc.fill(new Path2D(document.querySelector('.brand path').getAttribute('d')));
    const data=sc.getImageData(0,0,204,156).data,particles=[];
    for(let y=0;y<156;y+=2)for(let x=0;x<204;x+=2){
      if(data[(y*204+x)*4+3]>80)particles.push([x-102,y-78,Math.random(),Math.random()]);
    }
    let start=performance.now(),id,ax=0,ay=0;
    surface.onpointermove=e=>{
      const b=surface.getBoundingClientRect();ax=(e.clientX-b.left)/b.width-.5;ay=(e.clientY-b.top)/b.height-.5;
    };
    function show(now){
      const w=surface.clientWidth,h=surface.clientHeight;
      const ratio=min(devicePixelRatio||1,2);
      if(surface.width!==Math.round(w*ratio)||surface.height!==Math.round(h*ratio)){
        surface.width=Math.round(w*ratio);surface.height=Math.round(h*ratio);
      }
      const scale=min(w/354,h/248)*ratio;
      ctx.setTransform(scale,0,0,scale,w*ratio/2,h*ratio/2);
      ctx.clearRect(-w*ratio/scale,-h*ratio/scale,2*w*ratio/scale,2*h*ratio/scale);
      ctx.fillStyle='#fff';
      const time=reduced.matches?5:(now-start)/1000;
      particles.forEach(([x,y,p,q],i)=>{
        let s=clamp((time-.55*q-.25)/2.25);s=s*s*(3-2*s);
        const a=tau*(i%5)/5-PI/2+s*4.6+(p-.5)*.48;
        const r=99+(q-.5)*26+sin(6*p+time*2)*7;
        const dx=cos(a)*r*(1-s)+x*s+(q-.5)*ax*18;
        const dy=sin(a)*r*(1-s)+y*s+(q-.5)*ay*18;
        ctx.globalAlpha=.62+.37*sin(p*44+time*2);
        ctx.fillRect(dx,dy,1.4+q*.67,1.4+q*.67);
      });
      if(!reduced.matches)id=requestAnimationFrame(show);
    }
    id=requestAnimationFrame(show);cleanup=()=>cancelAnimationFrame(id);
  }
  function idle(){
    if(modal.open||$('reader').open||!api.home()||aim||rock)return;
    saver=true;document.body.classList.add('stargaze');
    signal(t('移动或轻触返回','Move or tap to return'),1800);
  }
  function wake(){
    if(saver){saver=false;document.body.classList.remove('stargaze');}
    clearTimeout(idleTimer);
    if(!reduced.matches)idleTimer=setTimeout(idle,90000);
  }
  function scatterName(e){
    const el=e.target.closest('.wordmark');
    if(!el||!e.isPrimary||e.button!==0||reduced.matches)return;
    const b=el.getBoundingClientRect();
    const name=document.createElement('canvas');
    const width=name.width=Math.ceil(b.width),height=name.height=Math.ceil(b.height*1.24);
    const pen=name.getContext('2d'),fs=getComputedStyle(el).fontSize;
    pen.fillStyle='white';pen.font=fs+' "Times New Roman",serif';
    pen.fillText('Shawn',0,parseFloat(fs)*.8);
    const single=getComputedStyle(el.querySelector('br')).display==='none';
    pen.font='italic '+fs+' "Times New Roman",serif';
    pen.fillText('Gong',single?width*.54:width*.12,single?parseFloat(fs)*.8:parseFloat(fs)*1.6);
    const pixels=pen.getImageData(0,0,width,height).data,points=[];
    for(let x=0;x<width;x+=2)for(let y=0;y<height;y+=2){
      if(pixels[(y*width+x)*4+3])points.push([x,y,Math.random()-.5,Math.random()-.5]);
    }
    const overlay=document.createElement('canvas');overlay.width=innerWidth;overlay.height=innerHeight;
    overlay.className='letters';document.body.append(overlay);
    const c=overlay.getContext('2d');c.fillStyle='white';
    el.setPointerCapture(e.pointerId);
    let x=0,y=0,last=0,release=0,dispersed=false;
    function loop(now){
      if(!el.isConnected||release&&now-release>=620){overlay.remove();el.classList.remove('dissolve');return;}
      c.clearRect(0,0,overlay.width,overlay.height);
      const k=release?(1-clamp((now-release)/620))**2:1;
      if(dispersed){
        for(const [a,b1,u,v] of points){
          c.fillRect(b.left+a+k*(x*(.65+u)+u*115+8*sin(now*.002+v*33)),b.top+b1+k*(y*(.72+v)+v*90),1.6,1.6);
        }
      }
      requestAnimationFrame(loop);
    }
    el.onpointermove=evt=>{
      if(evt.pointerId!==e.pointerId)return;
      x=evt.clientX-e.clientX;y=evt.clientY-e.clientY;
      if(hypot(x,y)>5){dispersed=true;el.classList.add('dissolve');}
    };
    el.onlostpointercapture=()=>{release=performance.now();el.onpointermove=el.onlostpointercapture=null;};
    requestAnimationFrame(loop);
  }
  function keys(e){
    if(e.metaKey||e.ctrlKey||e.altKey||e.isComposing||$('reader').open)return;
    if(modal.open)return;
    if(e.key==='~'||e.code==='Backquote'){e.preventDefault();open('terminal');return;}
    if(e.target.closest('input,textarea,[contenteditable]'))return;
    const key=e.key.toLowerCase();
    const token=({arrowup:'U',arrowdown:'D',arrowleft:'L',arrowright:'R',b:'B',a:'A'})[key];
    secret=(secret+(token||'-')).slice(-10);
    if(secret==='UUDDLRLRBA'){
      e.preventDefault();secret='';goHome();pixel();explode(2.1);signal(t('隐藏模式　✦　像素宇宙','SECRET　✦　Pixel universe'));return;
    }
    if(!api.home()||e.repeat)return;
    if(key==='g'){e.preventDefault();gravity(fx.gravity>0?-1:1);}
    if(e.code==='Space'&&(!e.target.closest('button,a')||e.target.closest('.spin'))){
      e.preventDefault();fx.paused=!fx.paused;signal(fx.paused?t('时间暂停 · 空格继续','Paused · Space to resume'):t('继续','Resumed'));
      if(!fx.paused)Stage.play();
    }
  }
  function init(options){
    api=options;clock();setInterval(clock,1000);
    $('explore').onclick=()=>open('map');
    $('world').onclick=()=>{zone=(zone+1)%cities.length;clock();};
    modal.addEventListener('cancel',e=>{e.preventDefault();leave();});
    modal.addEventListener('click',e=>{
      const el=e.target.closest('[data-play]');if(el)act(el.dataset.play);
      if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)leave();}
    });
    document.querySelector('.brand').addEventListener('click',()=>{
      const now=performance.now();logos=logos.filter(x=>now-x<1350);logos.push(now);
      if(logos.length>=3){logos=[];pixel();}
    });
    addEventListener('keydown',keys,true);
    main.addEventListener('pointerdown',spinDown);
    main.addEventListener('pointerdown',scatterName);
    addEventListener('pointermove',spinMove);
    addEventListener('pointerup',spinUp);addEventListener('pointercancel',spinUp);
    for(const name of ['pointermove','pointerdown','keydown','wheel'])addEventListener(name,wake,{passive:true});
    addEventListener('pointerdown',e=>{if(saver){e.stopImmediatePropagation();wake();}},true);
    document.addEventListener('pointerleave',()=>fx.pull=0);
    addEventListener('blur',()=>{fx.pull=0;aim=null;});
  }
  let meteorTime=0;
  function extra(ctx,cx,cy,r,shape){
    if(shape>=0)return;
    if((night||saver)&&!reduced.matches){
      const tm=performance.now()/1000;
      if(!meteorTime)meteorTime=tm+4+Math.random()*14;
      if(tm>=meteorTime){
        ctx.save();ctx.strokeStyle='white';ctx.lineWidth=1.5;
        for(let j=0;j<9;j++){
          const f=(tm-meteorTime-j*.31);
          if(f<=0||f>1)continue;
          ctx.globalAlpha=.65*sin(PI*f);
          const x=ctx.canvas.width*((j*.273)%1+.16)-f*r*1.4,y=f*r*1.05+j%3*r*.45;
          ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-r*.22,y+r*.165);ctx.stroke();
        }
        ctx.restore();if(tm-meteorTime>4)meteorTime=tm+(saver?4:37)+Math.random()*18;
      }
    }
    draw(ctx,cx,cy,r,shape);
  }
  window.Playground={init,open,leave,visit,draw:extra,tick,demo,effects:fx,moving:()=>!!(aim||rock||ripple>0)};
})();

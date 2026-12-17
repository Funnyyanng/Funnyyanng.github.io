(() => {
  'use strict';
  const $=id=>document.getElementById(id),modal=$('arcade'),main=$('main');
  const {sin,cos,PI,hypot,min,max,abs}=Math, tau=2*PI;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=(x,a=0,b=1)=>min(b,max(a,x));
  const fx={x:0,y:0,pull:0,shake:0,diffuse:0,wave:0,charge:0,gravity:1,paused:false,blocked:false};
  let api,cleanup=()=>{},noticeTimer,idleTimer,resetTimer,zone=0;
  let aim=null,ripple=0,lastMouse,clicks=[],logos=[],saver=false,secret='',night=false;
  const read=(key,def=0)=>{try{return Number(localStorage.getItem('sg-play-'+key))||def;}catch{return def;}};
  const save=(key,val)=>{try{localStorage.setItem('sg-play-'+key,String(val));}catch{}};
  // Keep progress for Research, Engineering, Notes and Journey after promoting Skills.
  const legacyMask=read('chapters');
  let mask=read('chapters-v2',legacyMask===31?31:(legacyMask&11)|((legacyMask&4)<<2))&31,best=read('rally');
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
      mask|=1<<i;save('chapters-v2',mask);
      signal(mask===31?t('✦　五枚碎片已集齐，点右上角 5/5 查看结局','✦　All five collected. Open 5/5 for the finale'):t('✦　收集到「'+api.sections()[i][2]+'」碎片','✦　'+api.sections()[i][2]+' collected')+'　'+count()+'/5',mask===31?4800:2100);
    }
    meter();wake();
    buttons();if(i>=0){rock=null;cancelHold();hovered=null;fx.charge=fx.wave=fx.pull=0;}
  }
  function status(s,ms=0){
    const f=$('flight');if(!f)return;
    clearTimeout(resetTimer);f.textContent=s;
    if(ms)resetTimer=setTimeout(()=>f.textContent='',ms);
  }
  let won=!!read('orbit'),rock=null,flightTime=0;
  // Retain the original homepage simulator and isolate it from the editable systems.
  const hole=(()=>{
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
    return {draw,tick,demo,explode,spinDown,spinMove,spinUp};
  })();

  // Gravity in art-radius units, with a fixed time step and a soft core at close range.
  const H=1/180,colors=['#ffce96','#a2d6ff','#f5f3eb','#d0b3ff','#90e7df'];
  let selected=null,cursor=null,hoverScale=.66;
  let mode=0,bodies=[],hovered=null,carry=0,sim=0,cycle=0,awake=0,serial=0,forecast=[],predicted=-1;
  const rad=b=>hypot(b.x,b.y);
  function body(x,y,vx,vy,mu,r,color){
    return {id:serial++,x,y,vx,vy,mu,r,color,ax:0,ay:0,trail:[]};
  }
  function initial(n){
    serial=0;if(!n)return [];
    if(n===2){
      // Equal-mass figure eight. The path is integrated, not animated from a curve.
      const L=.854,v=.63,m=v*v*L;
      return [body(.97000436*L,-.24308753*L,.466203685*v,.43236573*v,m,.062,colors[0]),
        body(-.97000436*L,.24308753*L,.466203685*v,.43236573*v,m,.062,colors[1]),
        body(0,0,-.93240737*v,-.86473146*v,m,.062,colors[2])];
    }
    if(n===1){
      const a=-.45,d=.51,m=.245,u=Math.sqrt(m/(d*2)),x=cos(a)*d/2,y=sin(a)*d/2;
      return [body(x,y,-sin(a)*u,cos(a)*u,m,.078,colors[0]),body(-x,-y,sin(a)*u,-cos(a)*u,m,.078,colors[1]),
        body(0,-.845,-.755,0,.00025,.033,colors[2]),body(0,.845,.755,0,.00025,.033,colors[3])];
    }
    return [];
  }
  function kick(list,h,pin){
    for(const b of list){b.ax=0;b.ay=0;}
    for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){
      const a=list[i],b=list[j],dx=b.x-a.x,dy=b.y-a.y;
      const soft=max(.065,(a.r+b.r)*.66);
      const f=fx.gravity/Math.pow(max(dx*dx+dy*dy,soft*soft),1.5);
      a.ax+=dx*f*b.mu;a.ay+=dy*f*b.mu;b.ax-=dx*f*a.mu;b.ay-=dy*f*a.mu;
    }
    for(const b of list)if(b!==pin){b.vx+=h*b.ax;b.vy+=h*b.ay;}
  }
  function advance(list,h,pin=null){
    kick(list,h/2,pin);
    for(const b of list)if(b!==pin){b.x+=h*b.vx;b.y+=h*b.vy;}
    kick(list,h/2,pin);
  }
  function trace(){
    for(const b of bodies)if(b!==aim?.b){
      b.trail.push([b.x,b.y,sim]);
      while(b.trail.length&&sim-b.trail[0][2]>8)b.trail.shift();
    }
  }
  const historySky=[];
  function snapshot(){
    return {picked:selected?.id,list:bodies.map(b=>({...b,trail:b.trail.slice()})),serial,sim,cycle,carry,mode,gravity:fx.gravity};
  }
  function remember(state=snapshot()){
    historySky.push(state);
    if(historySky.length>10)historySky.shift();
    buttons();
  }
  function restore(state){
    selected=fx.paused&&state.list.find(b=>b.id===state.picked)||null;cursor=null;hoverScale=.66;
    bodies=state.list;sim=state.sim;cycle=state.cycle;carry=state.carry;
    fx.free=!!state.mode;mode=state.mode;serial=state.serial;fx.gravity=state.gravity;
    aim=hovered=null;fx.pull=fx.wave=fx.charge=ripple=0;awake=25;
    predicted=-1;buttons();status('');Stage.paint();Stage.play();
  }
  function undo(){
    if(aim){cancelHold();return;}
    if(historySky.length)restore(historySky.pop());
  }
  function buttons(){
    const u=$('skyUndo');if(u)u.disabled=!historySky.length;
    main.querySelectorAll('[data-sky]').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.sky)===mode));
    if(api.home()){
      main.classList.toggle('multi',!!mode);
      const spin=main.querySelector('[data-act=spin]');
      if(spin?.style&&!mode)spin.style.cursor='';
      if(spin)spin.ariaLabel=mode?t('拖动星体或甩出变轨，暂停后拖动速度箭头','Drag or flick stars. Pause to edit velocity arrows.'):t('横拖发射，绕行三圈。按回车试射','Drag to orbit three times. Enter to try a launch');
    }
    const hint=$('hint');
    if(hint&&api.home())hint.textContent=!mode?t('横拖发射行星　·　长按蓄力','Drag sideways to launch · Hold to charge'):fx.paused?t('拖球调位置　·　拖箭头调速度','Drag stars to move · Arrows to steer'):t('拖动星体　·　空白处拖出新轨道','Move stars · Drag empty space to launch');
    if(api.home())main.classList.toggle('adjusting',!!mode&&fx.paused);
    const p=$('skyPause');
    if(p){p.textContent=fx.paused?'▷':'Ⅱ';p.ariaLabel=fx.paused?t('继续','Resume'):t('暂停','Pause');}
  }
  function reset(n=mode,explicit=true){
    if(aim)cancelHold();
    if(n!==mode)historySky.length=0;
    else if(explicit&&api&&mode)remember();
    selected=cursor=rock=lastMouse=null;clicks=[];hoverScale=.66;fx.shake=0;

    aim=hovered=null;fx.free=!!n;mode=n;fx.paused=false;fx.gravity=1;
    fx.pull=fx.charge=fx.wave=fx.diffuse=0;ripple=carry=cycle=sim=0;forecast=[];
    bodies=initial(n);awake=explicit?24:0;
    // Recover a short segment of the past from the same equations.
    const past=bodies.map(b=>({...b}));
    const samples=mode===2?280:mode===1?174:0;
    for(let j=1;j<=samples;j++){
      for(let k=0;k<5;k++)advance(past,-H);
      past.forEach((p,i)=>bodies[i].trail.unshift([p.x,p.y,-j*H*5]));
    }
    if(api){buttons();status('');if(explicit){Stage.resize();Stage.play();}}
  }
  reset(0,false);
  function pauseField(){
    if(aim)return;
    fx.paused=!fx.paused;predicted=-1;buttons();awake=24;
    if(mode&&fx.paused){
      selected=hovered||bodies.reduce((out,b)=>!out||rad(b)<rad(out)?b:out,null);
      status(t('点选星体，拖动箭头圆点','Select a star and drag the arrow tip'));
    }else if(mode){selected=null;status('');}
    if(fx.paused)Stage.paint();
    Stage.play();
  }
  function explode(size=1){
    if(!mode)return hole.explode(size);
    ripple=reduced.matches?0:1;fx.wave=reduced.matches?0:size;
    for(const b of bodies){
      const d=max(.1,rad(b)),v=.14*size/(.4+d);
      b.vx+=b.x*v/d;b.vy+=b.y*v/d;
    }
    awake=22;Stage.play();
  }
  const gone=b=>!Number.isFinite(b.x+b.y)||rad(b)>1.55;
  function tick(dt){
    if(!mode)return hole.tick(dt);
    ripple=max(0,ripple-dt*.91);
    if(!api.home()||fx.paused||main.classList.contains('inspecting'))return;
    awake=max(0,awake-dt);
    if(!aim&&cursor)hovered=nearest(cursor);
    const pace=aim?.b ? .05:hovered ? .15 : .66;
    hoverScale+=(pace-hoverScale)*(1-Math.exp(-dt*18));
    carry+=dt*(aim?.b ? .05:hoverScale);
    while(carry>=H){
      carry-=H;sim+=H;
      advance(bodies,H,aim?.b);
      for(let j=bodies.length-1;j>=0;j--){
        const b=bodies[j];
        if(b===aim?.b||!gone(b))continue;
        if(b===selected)selected=null;
        if(b===hovered)hovered=null;
        bodies.splice(j,1);
      }
      if(++cycle===5){cycle=0;trace();}
    }
    if(!aim&&fx.gravity===1&&(!bodies.length||bodies.every(b=>rad(b)>1.13)))reset(mode,false);
  }
  function dot(c,x,y,r){c.beginPath();c.arc(x,y,r,0,tau);c.fill();}
  // Remove common drift from unanchored systems after direct manipulation.
  function centerFrame(list,anchor=null){
    if(!mode||!list.length)return;
    let m=0,x=0,y=0;
    for(const b of list){if(b!==anchor)m+=b.mu;x+=b.vx*b.mu;y+=b.vy*b.mu;}
    if(m<.02&&anchor)return centerFrame(list);
    for(const b of list)if(b!==anchor){b.vx-=x/m;b.vy-=y/m;}
  }
  function launchVector(a){
    const dx=a.px-a.x,dy=a.py-a.y;
    const speed=min(2.75,1.75/max(.001,hypot(dx,dy)));
    return [dx*speed,dy*speed];
  }
  function injection(a,now){
    if(a.edit){
      const vx=a.orig.vx+(a.px-a.x)/.38,vy=a.orig.vy+(a.py-a.y)/.38;
      const scale=max(1,hypot(vx,vy)/1.8);
      return [vx/scale,vy/scale];
    }
    if(a.fresh&&a.moved)return launchVector(a);
    const b=a.b,d=max(.2,rad(b)),age=now-a.last;
    const vx=a.vx,vy=a.vy,s=hypot(vx,vy);
    let u=a.orig.vx,v=a.orig.vy;
    if(!a.moved&&!a.fresh)return [u,v];
    if(fx.paused&&!a.fresh)return [u,v];
    if(a.fresh){
      const k=(a.direction||1)*.96*Math.sqrt(.49*max(0,fx.gravity)/d)/d;
      u=-b.y*k;v=b.x*k;
      // Close to a massive primary, settle into its frame instead.
      const host=bodies.find(p=>p!==b&&p.mu>b.mu*5&&hypot(b.x-p.x,b.y-p.y)<(p.mu>.1?.32:.145));
      if(host){
        const x=b.x-host.x,y=b.y-host.y,R=max(.09,hypot(x,y));
        const w=Math.sqrt(host.mu*max(0,fx.gravity)/R)/R;
        u=host.vx+y*w;v=host.vy-x*w;
      }
    }
    const mix=clamp((s-.34)/1.75)*clamp((155-age)/95);
    const scale=min(.45,1.65/max(.001,s));
    return [u*(1-mix)+vx*scale*mix,v*(1-mix)+vy*scale*mix];
  }
  function predict(a,now){
    const copy=bodies.map(b=>({...b,path:[]}));
    if(a?.b){
      const b=copy.find(x=>x.id===a.b.id);if(!b)return;
      [b.vx,b.vy]=injection(a,now);centerFrame(copy,a.edit?b:null);
    }
    forecast=copy.slice();
    for(let j=0;j<450;j++){
      advance(copy,H);
      for(let k=copy.length-1;k>=0;k--){
        const p=copy[k];
        if(gone(p))copy.splice(k,1);
        else if(j%8===0)p.path.push([p.x,p.y]);
      }
    }
    predicted=now;
  }
  function ribbon(c,b){
    const trail=b.trail,N=trail.length;
    if(N<2)return;
    c.save();c.strokeStyle=b.color;c.lineCap='round';c.lineJoin='round';
    const step=max(1,Math.ceil(N/32));
    for(let i=0;i<N-1;i+=step){
      const k=clamp(1-(sim-trail[i][2])/8);
      if(!k)continue;
      c.globalAlpha=(fx.paused?.24:.86)*k*k;
      c.lineWidth=.006*(.5+k);
      c.beginPath();c.moveTo(trail[i][0],trail[i][1]);
      for(let j=i+1;j<=min(N-1,i+step);j++)c.lineTo(trail[j][0],trail[j][1]);
      c.stroke();
    }
    c.restore();
  }
  function sphere(c,b){
    const lit=b===hovered||b===aim?.b||b===selected,sz=b.r;
    c.save();c.translate(b.x,b.y);c.scale(sz,sz);
    const halo=c.createRadialGradient(0,0,.55,0,0,lit?4.6:3.5);
    halo.addColorStop(0,b.color+'95');halo.addColorStop(.34,b.color+'25');halo.addColorStop(1,b.color+'00');
    c.fillStyle=halo;dot(c,0,0,4.6);
    if(lit){
      c.beginPath();c.arc(0,0,1.52,0,tau);c.strokeStyle='#fffc';c.lineWidth=.0045/sz;c.stroke();
    }
    const theta=-2.12,x=cos(theta),y=sin(theta);
    const g=c.createRadialGradient(.58*x,.58*y,0,.18*x,.18*y,1.19);
    g.addColorStop(0,'#fff');g.addColorStop(.3,b.color);g.addColorStop(.78,'#49434d');g.addColorStop(1,'#08090d');
    c.fillStyle=g;dot(c,0,0,1);c.lineWidth=.003/b.r;c.strokeStyle=b.color+'ba';c.stroke();

    c.restore();
  }
  function tip(b){
    const [vx,vy]=aim?.edit&&aim.b===b?injection(aim,0):[b.vx,b.vy];
    const v=hypot(vx,vy),a=v>.005?Math.atan2(vy,vx):Math.atan2(-b.y,-b.x);
    // Keep the control inside the hit area, even on an outward orbit.
    const edge=(p,u)=>abs(u)<1e-7?Infinity:(.947-Math.sign(u)*p)/abs(u);
    const d=max(.055,min(clamp(v*.38,.15,.66),edge(b.x,cos(a)),edge(b.y,sin(a))));
    return {x:b.x+cos(a)*d,y:b.y+sin(a)*d,a,d};
  }
  function drawHandle(c,b){
    const {a,d}=tip(b);
    c.save();c.translate(b.x,b.y);c.rotate(a);
    c.strokeStyle=b.color;c.lineCap='round';c.lineJoin='round';
    c.beginPath();c.moveTo(b.r*1.6,0);c.lineTo(d,0);
    c.lineWidth=.018;c.strokeStyle='#000b';c.stroke();
    c.lineWidth=.008;c.strokeStyle=b.color;c.stroke();
    c.beginPath();c.moveTo(d-.08,-.023);c.lineTo(d-.048,0);c.lineTo(d-.08,.023);c.stroke();
    c.fillStyle='#0c0d12';dot(c,d,0,.045);c.stroke();c.fillStyle=b.color;dot(c,d,0,.021);
    c.restore();
  }
  function draw(c,cx,cy,r,shape){
    if(!mode)return hole.draw(c,cx,cy,r,shape);
    if(shape>=0)return;
    c.save();c.translate(cx,cy);c.scale(r,r);
    if(mode){
      c.save();c.rotate(mode===2?-.06:.15);
      for(let i=0;i<1250;i++){
        const a=i*2.39996,d=Math.sqrt(i/1250);
        c.fillStyle='#b7c1db';c.globalAlpha=(1-d)*(.14+.3*sin(i*37)**4);
        dot(c,1.36*d*cos(a),d*sin(a),.0028+.002*cos(i*3));
      }
      c.restore();
    }
    c.save();c.beginPath();c.ellipse(0,0,1.35,1.02,0,0,tau);c.clip();
    c.globalAlpha=1;for(const b of bodies)ribbon(c,b);
    if(aim?.b||fx.paused){
      if(aim?.fresh&&aim.moved){
        const [vx,vy]=launchVector(aim),d=hypot(vx,vy)/2.75;
        c.save();c.translate(aim.x,aim.y);c.rotate(Math.atan2(vy,vx));
        c.strokeStyle=aim.b.color;c.lineWidth=.006;c.lineCap='round';
        c.beginPath();c.moveTo(0,0);c.lineTo(d,0);c.lineTo(d-.045,.022);
        c.moveTo(d,0);c.lineTo(d-.045,-.022);c.stroke();c.restore();
      }
      const now=performance.now();
      if(predicted<0||(!fx.paused&&now-predicted>45))predict(aim,now);
      for(const p of forecast){
        const held=p.id===(aim?.b||selected||hovered)?.id;c.fillStyle=p.color;
        p.path.forEach(([x,y],i)=>{
          c.globalAlpha=(held?1:fx.paused?.86:.52)*(1-i/72);
          dot(c,x,y,held?.010:fx.paused?.007:.005);
        });
      }
      c.globalAlpha=1;
    }

    c.globalAlpha=1;c.restore();
    for(const b of bodies){
      c.globalAlpha=clamp((1.15-rad(b))/.19);
      sphere(c,b);
    }
    c.globalAlpha=1;c.strokeStyle='#fff';
    if(fx.paused&&selected&&!aim?.fresh)drawHandle(c,selected);
    if(ripple>0){c.globalAlpha=ripple*.65;c.lineWidth=.005;c.beginPath();c.arc(0,0,.22+(1-ripple)*1.22,0,tau);c.stroke();}
    c.restore();
  }

  function locate(e){
    const spin=main.querySelector('[data-act=spin]');if(!spin)return;
    const b=spin.parentElement.getBoundingClientRect(),r=b.width/2;
    return {x:(e.clientX-b.left)/r-1,y:(e.clientY-b.top)/r-1,r};
  }
  function nearest(p){
    let best=null,dist=Infinity;
    for(const b of bodies){
      const d=hypot(b.x-p.x,b.y-p.y);
      if(d<max(b.r+.05,23/p.r)&&d<dist){best=b;dist=d;}
    }
    return best;
  }
  function add(p){
    if(bodies.length>=9){
      const j=bodies.findIndex(b=>b.user);if(j<0)return;
      bodies.splice(j,1);
    }
    const b=body(p.x,p.y,0,0,.0011,.039,colors[serial%colors.length]);
    b.user=true;bodies.push(b);return b;
  }
  function spinDown(e){
    if(!mode)return hole.spinDown(e);
    if(!e.isPrimary||e.button!==0||aim||!e.target.matches('[data-act=spin]'))return;
    api.clear();status('');const p=locate(e);if(!p)return;
    let b=nearest(p),edit=false;
    if(fx.paused&&selected){
      const h=tip(selected),dist=hypot(h.x-p.x,h.y-p.y);
      if(dist<max(.086,18/p.r)&&(!b||dist<hypot(p.x-b.x,p.y-b.y))){
        b=selected;edit=true;
      }
    }
    const fresh=!b;
    const before=snapshot();cursor=null;
    if(fresh)b=add(p);
    if(fx.paused)selected=b;
    e.target.setPointerCapture(e.pointerId);
    const time=performance.now();
    aim={id:e.pointerId,time,last:time,b,edit,fresh,before,x:p.x,y:p.y,px:p.x,py:p.y,vx:0,vy:0,moved:false,
      orig:b?{x:b.x,y:b.y,vx:b.vx,vy:b.vy}:null,direction:b?Math.sign(b.x*b.vy-b.y*b.vx):1};
    hovered=b;predicted=-1;fx.pull=0;awake=22;
    if(b)status(edit?t('转动调方向　·　拉长加速','Rotate to steer · Pull to accelerate'):fx.paused&&!fresh?t('移动位置　·　保留原速度','Reposition · Keep velocity'):fresh?t('拖出箭头发射　·　轻点直接入轨','Drag to aim · Tap to orbit'):t('慢放入轨　·　快速甩出变轨','Place gently or flick to redirect'));
    Stage.play();if(fx.paused)Stage.paint();
  }
  function spinMove(e){
    if($('finder')?.open)return;
    if(!mode)return hole.spinMove(e);
    if(!api.home()||modal.open||$('reader').open)return;
    const p=locate(e);if(!p)return;
    if(aim?.id===e.pointerId){
      const a=aim,b=a.b;
      if(!b)return;
      if(hypot(p.x-a.x,p.y-a.y)*p.r<3&&!a.moved)return;
      const now=performance.now(),dt=max(.005,(now-a.last)/1000);
      const k=1-Math.exp(-dt*24);
      a.vx+=((p.x-a.px)/dt-a.vx)*k;a.vy+=((p.y-a.py)/dt-a.vy)*k;
      a.px=p.x;a.py=p.y;a.last=now;
      if(a.fresh||a.edit){
        a.moved=true;
        if(fx.paused){predicted=-1;Stage.paint();}
        return;
      }
      const x=p.x+a.orig.x-a.x,y=p.y+a.orig.y-a.y;
      const ratio=max(1,hypot(x,y)/.96);
      b.x=x/ratio;b.y=y/ratio;
      if(!a.moved)b.trail=[];
      a.moved=true;
      if(fx.paused){predicted=-1;Stage.paint();}
      return;
    }
    const prev=hovered;
    cursor=e.pointerType==='touch'||rad(p)>1.06?null:p;
    hovered=cursor?nearest(p):null;
    const spin=main.querySelector('[data-act=spin]');
    if(spin?.style)spin.style.cursor=hovered?'grab':'';
    if(fx.paused||reduced.matches){if(hovered!==prev)Stage.paint();return;}
    fx.x=p.x;fx.y=p.y;fx.pull=clamp(1.5-rad(p))*.37;
    if(lastMouse&&e.timeStamp-lastMouse.time<95){
      const dx=e.clientX-lastMouse.x;
      if(dx*lastMouse.dx<0&&abs(dx)>8)fx.shake=min(1,fx.shake+.24);
      lastMouse.dx=dx;
    }else lastMouse={dx:0};
    lastMouse.time=e.timeStamp;lastMouse.x=e.clientX;
  }
  function cancelHold(){
    if(!aim)return;
    if(!mode){aim=null;fx.charge=0;return;}
    restore(aim.before);
  }
  function spinUp(e){
    if(!mode)return hole.spinUp(e);
    if(e.pointerId!==aim?.id)return;
    if(e.type==='pointercancel'){cancelHold();Stage.paint();return;}
    const a=aim,b=a.b,now=performance.now();
    aim=hovered=null;fx.charge=0;status('');
    if(a.fresh||a.moved)remember(a.before);
    if(b&&(a.fresh||a.moved)){
      [b.vx,b.vy]=injection(a,now);centerFrame(bodies,a.edit?b:null);
    }
    predicted=-1;awake=30;Stage.play();if(fx.paused)Stage.paint();
  }
  function demo(){
    if(!mode)return hole.demo();
    if(!api.home()||aim)return;api.clear();remember();
    const a=serial*2.4,b=add({x:.846*cos(a),y:.846*sin(a)});
    if(b){b.vx=-.76*sin(a);b.vy=.76*cos(a);centerFrame(bodies);}
    predicted=-1;awake=25;Stage.play();if(fx.paused)Stage.paint();
  }
  function leave(){
    cleanup();cleanup=()=>{};fx.blocked=false;
    if(modal.open)modal.close();
    cancelHold();fx.paused=false;selected=null;buttons();fx.charge=0;
    if(api)Stage.play();
  }
  function panel(name,title,body){
    cancelHold();api.closeMenu();api.clear();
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
    goHome();if(mode&&n>0&&!bodies.length)reset(mode);fx.gravity=n;awake=24;Stage.play();signal(t('引力　','Gravity　')+Math.round(n*100)+'%');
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
      case 'orbit':goHome();reset(0);status(t('平拖约半个半径，沿虚线发射 · 回车试射','Drag sideways half a radius · Enter to try'),6500);main.querySelector('.spin').focus({preventScroll:true});break;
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
    if(modal.open||$('finder')?.open||$('reader').open||!api.home()||aim||rock||fx.paused)return;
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
    if(document.body.classList.contains('inLife'))return;
    if(e.metaKey||e.ctrlKey||e.altKey||e.isComposing||$('finder')?.open||$('reader').open)return;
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
    if(key==='escape'&&aim){e.preventDefault();cancelHold();return;}
    if(mode&&key==='z'){e.preventDefault();api.clear();undo();return;}
    if(mode&&key==='r'){e.preventDefault();api.clear();reset();return;}
    if(key==='g'){e.preventDefault();gravity(fx.gravity>0?-1:1);}
    if(e.code==='Space'&&(!e.target.closest('button,a')||e.target.closest('.spin,.skies'))){
      e.preventDefault();pauseField();signal(fx.paused?t('时间暂停 · 空格继续','Paused · Space to resume'):t('继续','Resumed'));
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
    main.addEventListener('click',e=>{
      const el=e.target.closest('[data-sky],#skyPause,#skyReset,#skyUndo');
      if(!el||!api.home())return;
      api.clear();
      if(el.id==='skyPause')pauseField();
      else if(el.id==='skyUndo')undo();
      else reset(el.id==='skyReset'?mode:Number(el.dataset.sky));
    });
    main.addEventListener('pointerdown',spinDown);
    main.addEventListener('pointerdown',scatterName);
    addEventListener('pointermove',spinMove);
    addEventListener('pointerup',spinUp);addEventListener('pointercancel',spinUp);
    for(const name of ['pointermove','pointerdown','keydown','wheel'])addEventListener(name,wake,{passive:true});
    addEventListener('pointerdown',e=>{if(saver){e.stopImmediatePropagation();wake();}},true);
    document.addEventListener('pointerleave',()=>{cursor=hovered=null;fx.pull=0;});
    main.addEventListener('lostpointercapture',e=>{if(aim?.id===e.pointerId)cancelHold();});
    addEventListener('blur',()=>{fx.pull=0;cancelHold();});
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
  window.Playground={init,open,leave,visit,draw:extra,tick,demo,effects:fx,moving:()=>!!(aim||rock||(mode&&awake>0)||ripple>0)};
})();

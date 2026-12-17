(() => {
  'use strict';
  const canvas=document.getElementById('space'), ctx=canvas.getContext('2d',{alpha:false});
  const main=document.getElementById('main'), media=matchMedia('(prefers-reduced-motion: reduce)');
  const {sin,cos,PI,pow,sqrt,abs,max,min}=Math, TAU=2*PI;
  const clamp=x=>max(0,min(1,x)), mix=(a,b,t)=>a+(b-a)*t;
  let seed=1297;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const count=innerWidth<760?18500:32000;
  const cloud=()=>new Float32Array(count*4);
  const stars=Array.from({length:720},()=>[rand(),rand(),rand(),rand()*TAU]);
  const A=cloud(),B=cloud(),saved=cloud(),dest=cloud(),pos=cloud();
  const layer=document.createElement('canvas'),lc=layer.getContext('2d');
  for(let j=0;j<count*4;j++){A[j]=rand();B[j]=rand();}
  let art,cx,cy,r,ratio,buffer,frame,last=0,time=0,morph=1,chapter=-1,shape=-1,idx=0,n=0;
  let active=false,drag=null,spin=0,rate=0,tx=0,ty=0,mx=0,my=0;
  let phase=0,flip=1,sign=1,burst=0,fromHole=1,skipClick=false;

  const market=x=>-.24*x+.16*sin(5.2*x+.6)+.08*sin(11*x)-.06;
  const ridge=x=>.26-.79*Math.exp(-3.3*x*x)+.127*sin(11*x)-.065*cos(18*x)+.035*sin(37*x);
  function anchor(id,k,total){
    const t=total===1?.5:k/max(1,total-1),x=(t-.5)*1.74;
    if(id===0)return [x,market(x)];
    if(id===1){const a=TAU*k/total-PI/2;return [.74*cos(a),.63*sin(a)];}
    if(id===2)return [x,ridge(x)];
    const offset=k-(total-1)/2;
    return [offset*.4,.48+.115*abs(offset)];
  }
  function point(a,i,x,y,z,c){
    a[i]=x;a[i+1]=y;a[i+2]=z;a[i+3]=c;
  }
  // Each particle keeps its identity throughout the scene, including interrupted transitions.
  function build(id,total){
    const hubs=Array.from({length:total},(_,k)=>anchor(id,k,total));
    for(let i=0;i<dest.length;i+=4){
      let a=A[i],b=A[i+1],c=A[i+2],d=A[i+3],u=B[i],v=B[i+1];
      let x=a*2-1,y=b*2-1,z=c*2-1,l=.25+d*d;
      if(id===0){
        // A decorative surface. The highlighted path is a chapter selector, not price data.
        z=Math.floor(b*54)/27-1;
        x=x*.94+z*.115;
        y=market(x)+z*.40+.16*sin(z*4+x*5)*abs(z)+.085*cos(7*x-4*z);
        l=(.2+u*.63)*(.8+.2*cos(9*z));
        if(c<.125){y=market(x)+(v-.5)*.018;z=0;l=1.16;}
        if(c>.95){y+=.12*(v-.5);l*=.4;}
      }else if(id===1){
        const k=Math.floor(a*total),[hx,hy]=hubs[k];
        if(c<.46){
          // Dense satellite nuclei and fine filaments.
          const t=b*TAU,rr=pow(u,1.7)*.163;
          x=hx+rr*cos(t);y=hy+rr*sin(t);z=rr*(2*v-1);
          l=(.18+.75*d)*(1-rr*4.3);
        }else if(c<.81){
          const [hx2,hy2]=c<.68?[0,0]:hubs[(k+1)%total];
          const t=b,dx=hx2-hx,dy=hy2-hy,curve=sin(t*PI)*(.042*(Math.floor(u*9)-4)+.012*v);
          x=hx+t*dx-dy*curve;y=hy+t*dy+dx*curve;z=curve*2;
          l=.14+d*.5;
        }else{
          const t=b*TAU,p=2*u-1,rad=.269*(1+.092*sin(7*t+p*5));
          x=cos(t)*sqrt(1-p*p)*rad;z=sin(t)*sqrt(1-p*p)*rad;y=p*rad;
          l=.46+.6*v;
        }
      }else if(id===2){
        x*=1.11;
        z=Math.floor(b*72)/72;
        y=ridge(x+.1*sin(5*z))+z*(.82-.52*ridge(x))+.17*sin(11*x+z*8)*z;
        y+=(u-.5)*.06*z;
        l=(.12+.94*pow(1-z,1.6))*(.44+d);
        if(c<.075){z=0;y=ridge(x)+(u-.5)*.013;l=1.25;}
        if(c>.96){y-=v*v*.29;l*=.45;}
      }else if(id===3){
        // Nested sheets curl toward the spine, with rows of type on the upper sheet.
        const side=a<.5?-1:1,t=abs(x),page=c<.62?0:1+Math.floor(u*6);
        z=b-.5;
        if(page===0&&v<.47){z=Math.floor(b*22)/22-.5;l*=1.8;}
        x=side*t*(.86+z*.23+.012*page);
        y=z*.86-.195*sin(t*PI*.85)+.046*page*t+.064*t;
        l*=page===0?.91:.43;
        if(page===0&&v>.91){x=side*(.86+z*.23);y=z*.86-.025;l=1.3;}
      }else if(id===4){
        // Project six panels onto the sphere and split each panel into three strips.
        const t=TAU*b,p=2*a-1,m=sqrt(1-p*p);
        const h=m*cos(t),j=m*sin(t),k=p;
        const ah=abs(h),aj=abs(j),ak=abs(k),edge=max(ah,aj,ak);
        const face=ah===edge?0:aj===edge?1:2;
        const line=face===0?j:face===1?k:h;
        const second=max(min(ah,aj),min(max(ah,aj),ak));
        const seam=min(edge-second,abs(abs(line)-edge*.33));
        l=seam<.037?.012:(.28+1.23*d)*(seam<.047?1.4:1);
        const rot=.32+.45*p;
        x=.77*(h*cos(rot)-j*sin(rot));
        const yy=h*sin(rot)+j*cos(rot);
        y=.77*(yy*.83-k*.558);
        z=.77*(k*.83+yy*.558);
      }
      point(dest,i,x,y,z,l);
    }
  }
  // A rotating disk with two apparent images of the far side around the central shadow.
  function accretion(i,a){
    const h=A[i],q=A[i+1],w=A[i+2],e=A[i+3],s=B[i];
    const phi=h*TAU+a*(.2+1.6*(1-q)**2);
    let x,y,z,l;
    if(w<.22){
      const rad=.607+.032*q+.08*q**6+.009*sin(phi*9);
      x=rad*cos(phi);y=rad*sin(phi);z=0;
      l=(.21+.73*e)*(.29+max(0,-y)*1.9)*(.44+.56*(1-q));
    }else{
      const rad=.71+q**1.7*1.47;
      const strip=(s-.5)*(.018+.105*q)+.016*sin(33*q+3*phi)+.009*cos(65*q-7*phi);
      x=rad*cos(phi);z=rad*sin(phi);
      const lens=sqrt(max(0,1-(x/(.685+q*.21))**2));
      y=z*(.104+.024*my)+strip;
      if(z<0){
        const secondary=w<.397;
        y=(secondary?1:-1)*(-y+lens*(.536+.096*q+strip));
        if(secondary)y*=.91;
      }else y+=.064*Math.exp(-x*x*2);
      l=(.21+e*1.2)*(1-.8*q)*(.71+.35*cos(92*q+3*phi))*(1-.34*x);
      if(w<.397&&z<0)l*=.48;
      if(w>.92){y+=(s-.5)*q*.64;l*=.46;}
    }
    point(dest,i,x,y,z,l);
  }
  function target(next,total){
    if(next===shape&&n===total)return;
    saved.set(pos);
    fromHole=mix(fromHole,shape<0?1:0,morph);
    n=total;shape=next;morph=media.matches?1:0;
    if(shape>=0)build(shape,total);
    spin=rate=0;
    if(media.matches&&buffer)paint();
  }
  function resize(){
    if(!ctx||!lc||!art||document.body.classList.contains('inLife'))return;
    const box=art.getBoundingClientRect();
    ratio=document.body.classList.contains("retro")?.35:min(1.5,devicePixelRatio||1,2070/innerWidth);
    canvas.width=Math.round(innerWidth*ratio);
    const pageHeight=document.body.offsetHeight;
    canvas.style.height=pageHeight+'px';
    canvas.height=Math.round(pageHeight*ratio);
    cx=(box.left+box.width/2)*ratio;cy=(box.top+scrollY+box.height/2)*ratio;
    r=box.width*ratio/2;
    const w=Math.ceil(r*4.7),h=Math.ceil(r*2.95);
    if(!buffer||w!==layer.width||h!==layer.height){
      layer.width=w;layer.height=h;
      buffer=lc.createImageData(w,h);
    }
    paint();
  }
  function halo(x,y,size,alpha){
    const g=ctx.createRadialGradient(x,y,0,x,y,size);
    g.addColorStop(0,'rgba(255,253,245,'+alpha+')');
    g.addColorStop(.26,'rgba(255,253,245,'+alpha*.3+')');
    g.addColorStop(1,'rgba(255,253,245,0)');
    ctx.fillStyle=g;ctx.fillRect(x-size,y-size,size*2,size*2);
  }
  function light(x,y,radius){
    halo(x,y,radius*8,.46);
    ctx.beginPath();ctx.moveTo(x-radius*4,y);ctx.lineTo(x,y-radius*.42);
    ctx.lineTo(x+radius*4,y);ctx.lineTo(x,y+radius*.42);
    ctx.moveTo(x,y-radius*2.4);ctx.lineTo(x+radius*.3,y);ctx.lineTo(x,y+radius*2.4);ctx.lineTo(x-radius*.3,y);
    ctx.fillStyle='#fff';ctx.fill();
  }
  function sky(hole,dispersion){
    const W=canvas.width,H=canvas.height;
    ctx.fillStyle='#070707';ctx.fillRect(0,0,W,H);
    ctx.fillStyle='#fff';
    for(let j=0;j<stars.length;j++){
      const [a,b,depth,p]=stars[j];
      const x=a*W+mx*depth*28,y=b*H+my*depth*22;
      const u=(x-cx)/r,v=(y-cy)/r;
      const d=u*u+v*v;
      if(hole>.5&&d<.38)continue;
      const k=hole*.062/(.09+d)+dispersion*depth*.16;
      const size=(.35+1.1*depth**3)*ratio;
      ctx.globalAlpha=(.18+.52*depth)*(.72+.28*cos(time*.72+p))*(a<.4&&innerWidth>=760?.43:1);
      ctx.fillRect(x+u*r*k,y+v*r*k,size,size);
    }
    ctx.globalAlpha=1;
    ctx.save();ctx.translate(cx,cy);ctx.scale(r,r);
    if(hole>.005){
      ctx.globalAlpha=hole;
      const haloRing=ctx.createRadialGradient(0,0,.54,0,0,1.62);
      for(const [stop,val] of [[0,0],[.067,.36],[.14,.13],[.38,.046],[1,0]])haloRing.addColorStop(stop,'rgba(246,244,238,'+val+')');
      ctx.fillStyle=haloRing;ctx.fillRect(-2,-2,4,4);
      ctx.rotate(-.31+mx*.13+spin*.2);
      ctx.fillStyle='#030303';ctx.beginPath();ctx.arc(0,0,.606,0,TAU);ctx.fill();
      ctx.lineWidth=.003;ctx.strokeStyle='#ffffffbe';ctx.stroke();
      ctx.scale(1,.1);halo(-.36,1.46,2.25,.51);
    }
    ctx.restore();
  }
  // Splat particles into one additive luminance buffer, avoiding thousands of canvas state changes.
  function paint(){
    if(!buffer)return;
    const W=layer.width,H=layer.height,data=buffer.data;
    const s=morph*morph*(3-2*morph),scatter=4*s*(1-s);
    const hole=mix(fromHole,shape<0?1:0,s);
    const fx=window.Playground?.effects;
    const force=fx?.gravity??1, diffuse=fx?.diffuse||0;
    if(shape<0&&fx?.free){
      sky(0,0);window.Playground.draw(ctx,cx,cy,r,shape);return;
    }
    sky(hole,scatter);
    data.fill(0);
    const theta=spin+(shape===4?phase*.26:.068*mx),co=cos(theta),si=sin(theta);
    const tilt=-.31+mx*.13+spin*.2,ct=cos(tilt),st=sin(tilt);
    const energy=clamp(r*r/(count*2.2))*.64+.55;
    const flipAngle=PI*flip;
    const orbitCos=cos(time*.34),orbitSin=sin(time*.34);
    for(let i=0;i<dest.length;i+=4){
      if(shape<0)accretion(i,phase+spin*2);
      let x=dest[i],y=dest[i+1],z=dest[i+2],l=dest[i+3];
      if(shape<0){
        const xx=x*ct-y*st;y=x*st+y*ct;x=xx;
      }else if(shape===4){
        const xx=x*co-z*si;z=x*si+z*co;x=xx;
        l*=clamp(z*12)*(.79-.4*x-.43*y+.24*z);
      }else{
        const depth=shape===2?z:z*.5;
        x+=depth*mx*.11;y+=depth*(my*.12+.036*sin(time*1.13+4*x+z*3));
        if(shape===1){
          l*=.84+.38*sin(5*x+time*2+9*y);
          if(abs(x)<.31&&abs(y)<.31){const t=x*orbitCos-z*orbitSin;z=x*orbitSin+z*orbitCos;x=t;}
        }
        if(shape===3&&flip<1&&sign*x>0&&A[i+2]<.31){
          y-=abs(x)*sin(flipAngle)*.75;x*=cos(flipAngle);
        }
      }
      if(s<1){
        const jump=scatter*(B[i+3]-.5);
        x=mix(saved[i],x,s)+jump*.66;
        y=mix(saved[i+1],y,s)+(B[i+2]-.5)*scatter*.57;
        l=mix(saved[i+3],l,s)*(1-.38*scatter);
      }
      pos[i]=x;pos[i+1]=y;pos[i+2]=z;pos[i+3]=l;
      if(fx&&shape<0){
        const dx=fx.x-x,dy=fx.y-y;
        const pull=fx.pull*force*.031/(dx*dx+dy*dy+.062);
        x+=dx*pull;y+=dy*pull;
        const disturbance=fx.shake*.22+diffuse;
        x+=disturbance*(B[i]-.5)*2;
        y+=disturbance*(B[i+1]-.5)*2;
        const scale=1+fx.wave*(.35+B[i]*.95)-fx.charge*.26;
        x*=scale;y*=scale;
      }
      const k=r*(1+burst*B[i+1]*.43);
      const px=W*.5+x*k,py=H*.5+y*k;
      const ix=Math.floor(px),iy=Math.floor(py);
      if(ix<1||ix>=W-2||iy<1||iy>=H-2)continue;
      const o=(iy*W+ix)*4+3,fracX=px-ix,fy=py-iy;
      const amp=energy*l*330;
      data[o]+=amp*(1-fracX)*(1-fy);
      data[o+4]+=amp*fracX*(1-fy);
      data[o+W*4]+=amp*(1-fracX)*fy;
      data[o+W*4+4]+=amp*fracX*fy;
    }
    // White with per-pixel alpha. Use a single upload for the whole point field.
    for(let j=3;j<data.length;j+=4)if(data[j])data[j-3]=data[j-2]=data[j-1]=255;
    lc.putImageData(buffer,0,0);
    ctx.save();ctx.translate(cx,cy);
    ctx.globalCompositeOperation='lighter';
    ctx.drawImage(layer,-W/2,-H/2);
    if(hole>.01){
      ctx.save();ctx.globalAlpha=hole;ctx.rotate(tilt);
      const flare=-.72+.09*sin(phase*1.7);
      halo(flare*r,.032*r,r*.29,.56);
      light(flare*r,.032*r,r*.026);
      light(.91*r,.10*r,r*.011);
      ctx.restore();
    }
    if(chapter>=0&&chapter!==4&&chapter!==3){
      const [x,y]=anchor(chapter,idx,n);
      halo(x*r,y*r,r*.24,.42*s);
      if(chapter===1){
        ctx.globalAlpha=s*.84;
        const t=(time*.62)%1;
        light(x*r*t,y*r*t,r*.015);
      }
    }
    ctx.restore();
    window.Playground?.draw(ctx,cx,cy,r,shape);
  }
  function loop(now){
    frame=0;
    const play=window.Playground;
    if(document.hidden||document.body.classList.contains('inLife')||play?.effects.blocked||(media.matches&&!play?.moving()))return;
    const elapsed=min(65,now-last);
    if(elapsed>=(morph<1||drag||burst>0||flip<1||play?.effects.free?15:31)){
      last=now;
      if(!document.getElementById('reader').open&&!document.getElementById('finder')?.open){
        const dt=elapsed/1000;
        if(!play?.effects.paused||(play?.effects.free&&(shape>=0||morph<1))){
        play?.tick(dt);
        if(!media.matches){
        time+=dt;phase+=dt*.40*(play?.effects.gravity??1);
        if(!drag){spin+=rate*dt;rate*=Math.exp(-4*dt);if(shape!==4)spin*=Math.exp(-1.75*dt);}
        morph=min(1,morph+dt*1.34);flip=min(1,flip+dt*1.6);
        burst=max(0,burst-dt*1.35);
        mx=mix(mx,tx,.12);my=mix(my,ty,.12);
        }
        paint();
        }
      }
    }
    frame=requestAnimationFrame(loop);
  }
  function play(){
    if(frame)cancelAnimationFrame(frame);
    if(media.matches){morph=flip=1;burst=spin=rate=0;paint();if(window.Playground?.moving())frame=requestAnimationFrame(loop);}
    else if(!document.hidden)frame=requestAnimationFrame(loop);
  }
  main.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0||!e.target.closest('.spin'))return;
    if(e.target.closest('[data-act=spin]'))return;
    skipClick=false;rate=0;
    e.target.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,start:e.clientX,x:e.clientX,t:e.timeStamp};
  });
  addEventListener('pointermove',e=>{
    if(drag?.id===e.pointerId){
      const dx=(e.clientX-drag.x)/max(1,r)*ratio;
      if(abs(e.clientX-drag.start)>4)skipClick=true;
      spin+=dx*1.6;
      rate=max(-5,min(5,1000*dx/max(12,e.timeStamp-drag.t)));
      drag.x=e.clientX;drag.t=e.timeStamp;
      if(media.matches)paint();
    }else if(e.pointerType==='mouse'){tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;}
  });
  for(const name of ['pointercancel','pointerup'])addEventListener(name,e=>{
    if(drag?.id===e.pointerId){if(e.timeStamp-drag.t>80)rate=0;drag=null;}
  });
  window.Stage={
    anchor,play,paint,resize,
    dragged:()=>skipClick,
    pulse(){if(!skipClick&&!media.matches){burst=1;rate=3;}},
    focus(i,total){if(active&&chapter<0){target(i,total);play();}},
    set(scene,id,index,total){
      art=main.querySelector('.art');
      if(!ctx||!lc||!art)return;
      const first=!active;
      if(id===3&&chapter===3&&idx!==index){sign=(index-idx+total)%total===1?1:-1;flip=media.matches?1:0;}
      else flip=1;
      chapter=id;idx=index;active=true;drag=null;
      target(id,id<0?0:total);
      if(first)morph=1;
      resize();play();
    }
  };
  addEventListener('resize',resize);
  document.addEventListener('visibilitychange',play);
  media.addEventListener('change',play);
})();

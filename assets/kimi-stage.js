(() => {
  "use strict";



  const bayer = [
    0, 8, 2, 10,
    12, 4, 14, 6,
    3, 11, 1, 9,
    15, 7, 13, 5
  ];
  const turn = Math.PI * 2;
  const isWhite = (value, x, y) => value * 16 > bayer[(y & 3) * 4 + (x & 3)] + 0.5;
  const mix = (a, b, weight) => a + (b - a) * weight;

  function randomSequence(seed) {
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function drawCardArt(canvas) {
    canvas.width = 96;
    canvas.height = 60;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const gray = tone => `rgb(${tone}, ${tone}, ${tone})`;
    function rect(x, y, width, height, tone) {
      ctx.fillStyle = gray(tone);
      ctx.fillRect(x, y, width, height);
    }
    function path(points) {
      ctx.beginPath();
      ctx.moveTo(...points[0]);
      for (const point of points.slice(1)) ctx.lineTo(...point);
    }
    function line(points, tone, width = 1) {
      path(points);
      ctx.strokeStyle = gray(tone);
      ctx.lineWidth = width;
      ctx.stroke();
    }
    function polygon(points, tone) {
      path(points);
      ctx.fillStyle = gray(tone);
      ctx.fill();
    }
    function node(x, y, size, tone) {
      polygon([[x, y - size], [x + size, y], [x, y + size], [x - size, y]], tone);
    }

    rect(0, 0, 96, 60, 0);
    for (let y = 5; y < 60; y += 6) {
      for (let x = 5; x < 96; x += 6) rect(x, y, 1, 1, 100);
    }

    const art = {
      campus() {
        // A campus gateway framed by two rows of trees.
        for (let side=0;side<2;side++) {
          ctx.save();
          if(side){ctx.translate(96,0);ctx.scale(-1,1);}
          for(const [x,h] of [[4,26],[11,18],[17,24]]){
            rect(x,48-h,1,h,150);
            for(let k=0;k<3;k++) polygon([[x,43-h+k*5],[x-6,54-h+k*5],[x+5,54-h+k*5]],90+40*k);
          }
          rect(19,26,16,23,163);rect(22,32,10,17,0);
          polygon([[14,19],[17,21],[30,19],[35,17],[39,25],[18,25]],235);
          rect(20,27,13,2,244);rect(32,16,6,34,230);
          rect(33,24,2,24,35);rect(30,48,10,3,255);
          ctx.restore();
        }
        polygon([[25,9],[32,11],[48,5],[64,11],[71,9],[64,16],[32,16]],247);
        rect(34,16,28,7,165);rect(36,17,24,5,10);
        for(let x=40;x<57;x+=5)rect(x,18,3,3,255);
        line([[3,51],[92,51]],255);
        for(let y=53;y<60;y+=3)rect(31-(y-53),y,34+(y-53)*2,1,148);
      },
      globe() {
        for(let j=-3;j<=3;j++){
          const a=j*.36;
          ctx.strokeStyle=gray(170);ctx.lineWidth=1;
          ctx.beginPath();ctx.ellipse(48,30+25*Math.sin(a),26*Math.cos(a),2.8*Math.cos(a),0,0,turn);ctx.stroke();
        }
        for(const r of [1,10,19,26]){
          ctx.beginPath();ctx.ellipse(48,30,r,26,0,0,turn);ctx.strokeStyle=gray(r===26?255:147);ctx.stroke();
        }
        line([[8,41],[37,18],[59,36],[87,13]],0,5);
        line([[8,41],[37,18],[59,36],[87,13]],255,1.5);
        for(const [x,y] of [[8,41],[37,18],[59,36],[87,13]]){node(x,y,5,0);node(x,y,3.5,255);}
      },
      track() {
        for(let n=0;n<6;n++){
          ctx.beginPath();
          if(ctx.roundRect)ctx.roundRect(6+n*4,5+n*4,84-n*8,50-n*8,25-n*4);
          else ctx.ellipse(48,30,42-n*4,25-n*4,0,0,Math.PI*2);
          ctx.strokeStyle=gray(n===0||n===5?255:165);ctx.lineWidth=1;ctx.stroke();
        }
        rect(60,34,2,22,255);
        for(let i=0;i<5;i++)for(let j=0;j<3;j++)if((i+j)%2===0)rect(62+i*2,34+j*2,2,2,255);
        for(const [x,y] of [[18,23],[32,15],[21,43],[42,49],[71,16]]){node(x,y,4,0);node(x,y,2.7,255);}
      },
      clock() {
        for(const r of [25,21,17]){
          ctx.beginPath();ctx.arc(46,30,r,0,turn);ctx.strokeStyle=gray(r===25?255:80);ctx.lineWidth=1.2;ctx.stroke();
        }
        for(let j=0;j<12;j++){
          const a=j*turn/12;
          node(46+20*Math.cos(a),30+20*Math.sin(a),j%3===0?2.5:1.4,255);
        }
        line([[46,13],[46,30],[57,36]],255,2.5);node(46,30,3,255);
        for(const x of [5,12,77,84]){const y=x%2?25:33;rect(x,y-8,1,21,155);rect(x-2,y,5,7,255);}
      },
      report() {
        polygon([[17,11],[61,11],[61,54],[17,54]],110);
        rect(23,6,47,46,252);rect(27,10,39,38,0);
        rect(30,14,17,2,255);rect(30,19,27,1,190);
        for(let i=0;i<5;i++)rect(31+i*6,41-[8,14,9,12,17][i],4,[8,14,9,12,17][i],112+i*34);
        rect(30,43,31,1,170);
        line([[58,43],[82,19]],0,7);
        line([[58,43],[82,19]],255,4);
        node(58,43,2,135);
      },
      balance() {
        rect(47,11,3,37,234);rect(35,49,27,3,240);rect(41,46,15,3,143);
        line([[12,21],[84,9]],245,2);
        node(48,15,5,245);node(48,15,2.5,0);
        for(const [x,y] of [[19,20],[77,10]]){
          line([[x-13,y+19],[x,y],[x+13,y+19]],230,1);
          polygon([[x-15,y+18],[x+15,y+18],[x+7,y+25],[x-7,y+25]],195);
          rect(x-14,y+18,28,2,255);
        }
      },
      replay() {
        for(const x of [3,68]){
          rect(x,16,25,29,195);rect(x+2,21,21,22,0);
          for(let j=0;j<3;j++)for(let k=0;k<3;k++)rect(x+4+j*6,24+k*6,4,4,(j+k)%2?130:255);
        }
        line([[30,24],[61,24],[55,18]],255,2);
        line([[64,36],[33,36],[39,42]],255,2);
      },

      orbit() {
        for(let y=-20;y<=20;y++) {
          const w=Math.sqrt(400-y*y);
          for(let x=-w;x<w;x++) rect(Math.round(48+x),30+y,1,1,180-x*4-y*2);
        }
        for(let a=0;a<Math.PI*2;a+=.012){
          const x=40*Math.cos(a), y=8*Math.sin(a)-x*.37;
          if(Math.sin(a)>0 || Math.hypot(x,y)>21)rect(Math.round(48+x),Math.round(30+y),1,2,255);
        }
      },
      book() {
        for (const flip of [false,true]) {
          ctx.save();
          if(flip){ctx.translate(96,0);ctx.scale(-1,1);}
          polygon([[6,13],[46,21],[46,52],[6,44]],155);
          polygon([[10,7],[46,16],[46,49],[10,40]],255);
          for(let j=0;j<5;j++)line([[15,14+j*5],[40,20+j*5]],20,1.5);
          ctx.restore();
        }
      },
      peaks() {
        polygon([[0,52],[26,20],[36,32],[57,7],[93,52]],150);
        polygon([[57,7],[44,39],[87,50]],55);
        polygon([[57,7],[42,25],[53,20],[59,25],[62,19],[74,28]],255);
        line([[0,54],[29,49],[40,37],[45,40],[62,30],[95,48]],255,2);
        rect(57,0,1,10,255);rect(58,0,10,5,255);
      },
      medal() {
        polygon([[23,2],[38,2],[54,28],[41,30]],205);
        polygon([[57,2],[72,2],[55,30],[43,27]],255);
        for(let r=18;r>0;r--){
          ctx.fillStyle=gray(r>16?255:r>14?0:178);
          ctx.beginPath();ctx.arc(48,37,r,0,turn);ctx.fill();
        }
        node(48,37,10,0);node(48,37,6,255);
      },
      ball() {
        ctx.save();ctx.translate(48,30);
        ctx.beginPath();ctx.arc(0,0,26,0,turn);ctx.fillStyle='#fff';ctx.fill();ctx.clip();
        for(let i=0;i<3;i++){
          ctx.rotate(turn/3);
          for(let d=0;d<3;d++){
            ctx.beginPath();ctx.moveTo(-d*7,0);ctx.quadraticCurveTo(13-d*8,-13,2-d*9,-31);
            ctx.strokeStyle='#000';ctx.lineWidth=2;ctx.stroke();
          }
        }
        ctx.restore();
      },
      catl() {
        for (let row = 2; row >= 0; row--) {
          for (let col = 0; col < 6; col++) {
            const x = 5 + col * 12 + (2 - row) * 5;
            const y = 17 + row * 11;
            const finish = Math.max(69, 229 - Math.abs(col - row * 1.6 - 0.7) * 42);
            polygon([[x, y], [x + 5, y - 6], [x + 16, y - 6], [x + 11, y]], finish);
            polygon([[x + 11, y], [x + 16, y - 6], [x + 16, y + 3], [x + 11, y + 9]], 78);
            rect(x, y, 11, 9, 103);
            rect(x + 2, y + 2, 7, 1, 245);
            rect(x + 2, y + 5, 4, 2, 0);
          }
        }
        line([[7, 51.5], [79, 51.5], [91, 38.5]], 150);
      },
      drawdown() {
        const equity = [[7, 43], [17, 38], [26, 39], [36, 28], [44, 31], [56, 22], [64, 23], [76, 13], [83, 16], [91, 8]];
        const shadow = equity.map(([x, y], i) => [x, y + (i % 2 ? 4 : 7)]);
        const benchmark = [[7, 43], [17, 39], [26, 41], [36, 29], [45, 52], [54, 57], [64, 45], [72, 48], [83, 31], [91, 29]];
        rect(6, 8, 1, 47, 93);
        rect(6, 54, 85, 1, 93);
        polygon([...equity, ...[...shadow].reverse()], 72);
        polygon([...benchmark, [91, 59], [7, 59]], 39);
        line(benchmark, 137, 1.6);
        line(shadow, 132, 1.2);
        line(equity, 255, 2);
      },
      terminal() {
        line([[6.5, 52.5], [6.5, 7.5], [89.5, 7.5], [89.5, 52.5], [6.5, 52.5]], 185);
        rect(7, 8, 82, 7, 184);
        for (let x = 11; x < 23; x += 5) rect(x, 10, 2, 3, 0);
        line([[12, 24], [18, 29], [12, 34]], 255, 2);
        rect(21, 33, 8, 2, 255);
        rect(12, 43, 15, 1, 133);
        const bars = [[37, 35, 43], [45, 30, 38], [53, 33, 40], [61, 26, 34], [69, 28, 35], [77, 21, 30]];
        for (const [x, top, bottom] of bars) {
          rect(x + 2, top - 3, 1, bottom - top + 6, 211);
          rect(x, top, 5, bottom - top, x % 3 === 1 ? 120 : 255);
        }
      },
      agent() {
        const hub = [48, 29];
        const satellites = [[14, 18], [27, 8], [70, 9], [82, 25], [74, 49], [35, 49], [12, 40]];
        line([...satellites, satellites[0]], 84);
        for (const satellite of satellites) line([hub, satellite], 177);
        node(...hub, 15, 113);
        node(...hub, 9, 255);
        node(...hub, 4, 0);
        satellites.forEach(([x, y], i) => {
          node(x, y, i % 2 ? 5 : 4, 255);
          rect(x - 1, y - 1, 2, 2, 0);
        });
      },
      flow() {
        for (let stageIndex = 0; stageIndex < 4; stageIndex++) {
          const x = 7 + stageIndex * 23;
          const y = stageIndex % 2 ? 25 : 16;
          rect(x, y, 15, 20, 159);
          rect(x + 1, y + 1, 13, 18, 18);
          rect(x + 2, y + 2, 11, 3, 255);
          for (let row = 0; row < 3; row++) rect(x + 3, y + 8 + row * 3, 9 - row * 2, 1, 198);
          if (stageIndex === 3) continue;
          const nextY = y === 16 ? 35 : 26;
          rect(x + 15, y + 10, 4, 1, 207);
          rect(x + 18, Math.min(y + 10, nextY), 1, 10, 207);
          polygon([[x + 19, nextY - 3], [x + 23, nextY + 0.5], [x + 19, nextY + 4]], 255);
        }
        rect(7, 52, 84, 1, 93);
        for (let x = 7; x < 87; x += 8) rect(x, 51, 4, 3, 206);
      },
      tree() {
        const levels = [[48], [26, 70], [15, 37, 59, 81], [9, 21, 31, 43, 53, 65, 75, 87]];
        levels.forEach((level, depth) => {
          const y = 9 + depth * 14;
          level.forEach((x, i) => {
            if (depth) {
              const parentX = levels[depth - 1][Math.floor(i / 2)];
              const selected = [0, 1, 2, 5][depth] === i;
              line([[parentX, y - 14], [parentX, y - 8], [x, y - 8], [x, y]], selected ? 255 : 140);
            }
            node(x, y, depth === 3 ? 3 : 4, 211);
          });
        });
        node(65, 51, 8, 91);
        node(65, 51, 5, 255);
        rect(64, 50, 2, 2, 0);
      },
      wave() {
        rect(5, 18, 86, 1, 105);
        for (let x = 6; x < 91; x += 2) {
          const envelope = Math.sin(Math.PI * (x - 3) / 90);
          const height = Math.round(2 + 15 * envelope * Math.abs(Math.sin(x * 0.31) * Math.cos(x * 0.12)));
          rect(x, 18 - height, 1, height * 2 + 1, x % 6 ? 255 : 153);
        }
        rect(5, 36, 86, 19, 146);
        for (let x = 7; x < 91; x += 5) {
          rect(x, 37, 2, 2, 0);
          rect(x, 52, 2, 2, 0);
        }
        for (let i = 0; i < 5; i++) {
          const x = 7 + i * 17;
          rect(x, 40, 14, 11, 13);
          polygon([[x, 50], [x + 4 + i, 42], [x + 10, 46], [x + 14, 43], [x + 14, 51], [x, 51]], 105 + i * 24);
        }
      }
    };
    art[canvas.dataset.artCanvas]?.();

    const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
    for (let y = 0; y < canvas.height; y++) {
      for (let x = 0; x < canvas.width; x++) {
        const offset = (y * canvas.width + x) * 4;
        const bit = isWhite(image.data[offset] / 255, x, y) ? 255 : 0;
        image.data[offset] = image.data[offset + 1] = image.data[offset + 2] = bit;
      }
    }
    ctx.putImageData(image, 0, 0);
  }

  function makeMoonTexture(width, height) {
    const random = randomSequence(7283);
    const layers = [6, 13, 29, 59, 113].map((size, i) => {
      const rows = Math.ceil(size / 2);
      const grid = Float32Array.from({ length: size * (rows + 1) }, random);
      return { size, rows, grid, strength: 0.49 ** i };
    });
    const craters = [[0.38, 0.39, 0.085], [0.56, 0.63, 0.073], [0.64, 0.37, 0.055], [0.46, 0.51, 0.035]];
    for (let i = 0; i < 29; i++) craters.push([random(), random() * 0.88 + 0.06, 0.013 + random() ** 2 * 0.057]);

    const texture = new Float32Array(width * height);
    const smooth = t => t * t * (3 - 2 * t);
    for (let y = 0; y < height; y++) {
      const v = y / height;
      const latitudeScale = 2 * Math.max(0.12, Math.sin(v * Math.PI));
      for (let x = 0; x < width; x++) {
        const u = x / width;
        let surface = 0;
        for (const { size, rows, grid, strength } of layers) {
          const column = Math.floor(u * size);
          const row = Math.floor(v * rows);
          const nextColumn = (column + 1) % size;
          const across = smooth(u * size - column);
          const down = smooth(v * rows - row);
          const top = mix(grid[row * size + column], grid[row * size + nextColumn], across);
          const bottom = mix(grid[(row + 1) * size + column], grid[(row + 1) * size + nextColumn], across);
          surface += (mix(top, bottom, down) - 0.5) * strength;
        }
        for (const [craterX, craterY, radius] of craters) {
          const dy = (v - craterY) / radius;
          if (Math.abs(dy) > 1.18) continue;
          const gap = Math.abs(u - craterX);
          const dx = Math.min(gap, 1 - gap) * latitudeScale / radius;
          const distance = Math.hypot(dx, dy);
          const rim = Math.max(0, 1 - Math.abs(distance - 0.92) * 4.6);
          const bowl = Math.max(0, 1 - distance * distance);
          surface += rim * (0.12 - dx * 0.08 + dy * 0.05) - bowl * 0.29;
        }
        texture[y * width + x] = surface;
      }
    }
    return texture;
  }

  const surface = document.getElementById('space');
  const ctx = surface.getContext('2d', {alpha:false});
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const texture = makeMoonTexture(512,256);
  const random = randomSequence(947);
  const moon = document.createElement('canvas');
  const ink = moon.getContext('2d');
  const stars = Array.from({length:740},()=>[random(),random(),random(),random()*turn]);
  // Radial density varies from a tight inner ribbon to loose particles in the outer belt.
  const dust = Array.from({length:3300},()=>[
    random()*turn, 1.31+random()**1.7*.65, (random()+random()-1)*.067, random()
  ]);
  const homeColor=[128,202,255];
  const colors=[[99,245,202],[116,184,255],[255,186,105],[192,154,255],[255,145,175]];
  const main=document.getElementById('main');
  let color=homeColor.slice(), goal=homeColor, rgb=color.join(',');
  let width,height,cx,cy,radius,buffer,mesh,frame,last=0,time=0,zoom=0,dest=0;
  let vx=0,vy=0,mx=0,my=0,angle=0,velocity=0,drag,lock,beam=0,surge=0;
  let prevScene='',focused=-1, flash=0;
  const clamp=n=>Math.min(1,Math.max(0,n));
  const tint=(amount=1)=>'rgba('+rgb+','+clamp(amount)+')';
  const smooth=n=>n*n*(3-2*n);
  function palette(i){
    goal=colors[i]||homeColor;
    document.documentElement.style.setProperty('--light',goal.join(' '));
    if(reduced.matches){color=goal.slice();if(buffer)paint();}
  }
  // Cache the sphere's projection. Only longitude, light and the palette change per frame.
  function project(size){
    moon.width=moon.height=size;
    buffer=ink.createImageData(size,size);
    mesh=[];
    for(let y=0;y<size;y++){
      const v=(y+.5)*2/size-1;
      const lat=Math.floor(256*(.5+Math.asin(v)/Math.PI))*512;
      for(let x=0;x<size;x++){
        const u=(x+.5)*2/size-1;
        if(u*u+v*v>1)continue;
        const z=Math.sqrt(1-u*u-v*v);
        const rim=(1-z)**3;
        const longitude=Math.floor(512*(.5+Math.atan2(u,z)/turn));
        const sun=Math.max(0,.27*z-.63*u-.72*v);
        const shade=.17+.83*smooth(clamp((Math.abs(v)+.45*u*u-.09)*1.6));
        mesh.push([4*(x+y*size),lat,longitude,sun,rim,shade,(bayer[(y&3)*4+(x&3)]+.5)/16]);
      }
    }
  }
  function renderMoon(R,Y){
    const data=buffer.data, offset=Math.floor(angle*512);
    // Chapter views expose only a sliver of the globe above the horizon.
    const visibleBytes=4*moon.width*Math.ceil(moon.height*(height-Y+R)/(2*R));
    for(let j=0;j<mesh.length;j++){
      const [i,lat,lon,sun,rim,shade,threshold]=mesh[j];
      if(i>=visibleBytes)break;
      const noise=texture[lat+((lon+offset)&511)];
      const value=clamp((.59+noise*1.4)*sun+.36*rim+.022);
      const grain=value>threshold?1:0;
      const light=(.44*value+.52*grain)*shade;
      const glow=(light*.86+rim*.81+.085*sun)*(1-zoom*.49);
      const white=light*light*171*(1-zoom*.7);
      data[i]=3+color[0]*glow+white;
      data[i+1]=5+color[1]*glow+white;
      data[i+2]=11+color[2]*glow+white;
      data[i+3]=255;
    }
    ink.putImageData(buffer,0,0,0,0,moon.width,Math.min(moon.height,visibleBytes/(4*moon.width)));
    ctx.imageSmoothingEnabled=false;
    ctx.drawImage(moon,-R,-R,2*R,2*R);
    ctx.imageSmoothingEnabled=true;
    ctx.beginPath();
    ctx.arc(0,0,R,0,turn);
    ctx.strokeStyle=tint(.66);
    ctx.lineWidth=1;
    ctx.stroke();
  }
  function resize(){
    const box=main.getBoundingClientRect();
    width=innerWidth;height=innerHeight;
    const ratio=Math.min(devicePixelRatio||1,1.6,2050/width);
    surface.width=Math.round(width*ratio);
    surface.height=Math.round(height*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    cx=width*.5;cy=box.top+box.height*.51;
    radius=Math.min(width*(width<720 ? .286 : .175),box.height*(width<720 ? .233 : .254),238);
    project(Math.round(Math.min(244,radius*1.38)));
    main.style.setProperty('--diameter',2*radius+'px');
    paint();
  }
  function glow(x,y,r,alpha){
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,tint(alpha));g.addColorStop(.23,tint(alpha*.39));g.addColorStop(1,tint(0));
    ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);
  }
  function glint(x,y,s){
    glow(x,y,7*s,.42);
    ctx.beginPath();
    ctx.moveTo(x-4*s,y);ctx.lineTo(x-s*.32,y-s*.33);ctx.lineTo(x,y-2.4*s);
    ctx.lineTo(x+s*.32,y-s*.33);ctx.lineTo(x+4*s,y);ctx.lineTo(x+s*.32,y+s*.33);
    ctx.lineTo(x,y+2.4*s);ctx.lineTo(x-s*.32,y+s*.33);ctx.closePath();
    ctx.fillStyle='#f4fcff';ctx.fill();
  }
  function space(warp){
    ctx.fillStyle='#04060b';ctx.fillRect(0,0,width,height);
    const count=width<720?330:stars.length;
    ctx.fillStyle='#daeaff';
    ctx.strokeStyle=tint(.6);
    for(let i=0;i<count;i++){
      const [a,b,d,p]=stars[i];
      const u=(a-.5)*width,v=(b-.5)*height;
      const scale=1+d*(.18*zoom+.34*warp);
      const x=cx+u*scale+mx*d*32,y=height/2+v*scale+my*d*32;
      const s=.55+d*d*1.28;
      ctx.globalAlpha=(.22+d*.62)*(.72+.27*Math.sin(p+time*d*1.6))*(1-.38*zoom);
      if(warp>.03){
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-u*warp*d*.17,y-v*warp*d*.17);
        ctx.lineWidth=s*.78;ctx.stroke();
      }
      ctx.fillRect(x,y,s,s);
      if(d>.982){ctx.fillRect(x-2.7,y+.5,7,1);ctx.fillRect(x+.5,y-2.7,1,7);}
    }
    ctx.globalAlpha=1;
  }
  // Draw the back and front halves separately, so the planet occludes the far side.
  function rings(R,front){
    const start=front?0:Math.PI;
    const end=start+Math.PI;
    const compression=.225+my*.082;
    const spin=time*.103+angle*1.25;
    ctx.save();
    ctx.rotate(-.305+mx*.136+.028*Math.sin(time*.42));
    ctx.globalAlpha=(1-zoom)**2*(front?1:.55);
    const alpha=ctx.globalAlpha;
    for(const [r,a] of [[1.24,.35],[1.31,.58],[1.42,.23],[1.76,.3],[1.98,.48],[2.055,.15]]){
      ctx.strokeStyle=tint(a);ctx.lineWidth=.8;
      ctx.beginPath();ctx.ellipse(0,0,R*r,R*r*compression,0,start,end);ctx.stroke();
    }
    ctx.fillStyle=tint();
    for(let i=0;i<dust.length;i+=width<720?2:1){
      const [initial,rad,thick,bright]=dust[i];
      const a=initial+spin*(2.4-rad);
      const z=Math.sin(a);
      if((z>0)!==front)continue;
      const u=Math.cos(a)*rad;
      ctx.globalAlpha=alpha*(.19+bright*.74)*(.12+.88*clamp(Math.abs(u)));
      const size=.65+bright**4*1.55;
      ctx.fillRect(u*R,(rad*compression*z+thick)*R,size,size);
    }
    // A running market trace with candlesticks on the second orbit.
    ctx.strokeStyle='#e1f6ff';ctx.lineWidth=1.15;
    ctx.beginPath();
    for(let i=0;i<=420;i++){
      const a=start+Math.PI*i/420,u=1.62*Math.cos(a);
      const n=a*8+time*.66;
      const v=1.62*compression*Math.sin(a)+.027*Math.sin(n)+.017*Math.sin(3*n);
      const x=R*u,y=R*v;
      ctx.globalAlpha=alpha;
      ctx.lineTo(x,y);
      if(i%4===0){
        const tick=R*(.012+.076*Math.sin(n*2.35)**2);
        ctx.fillRect(x,y-tick*.5,1,tick);
        ctx.fillRect(x-1,y-tick*.18,3,tick*.4);
      }
    }
    ctx.stroke();
    for(let i=0;i<3;i++){
      const a=(time*(.42+i*.13)+i*2.48+.76)%turn;
      if(a<start||a>end)continue;
      const r=R*[1.98,1.31,1.76][i];
      ctx.lineWidth=1.7;ctx.strokeStyle='white';
      for(let k=0;k<12;k++){
        ctx.globalAlpha=alpha*(1-k/12)**2;
        ctx.beginPath();ctx.ellipse(0,0,r,r*compression,0,a-(k+1)*.025,a-k*.025);ctx.stroke();
      }
      ctx.globalAlpha=alpha;
      glint(r*Math.cos(a),r*compression*Math.sin(a),3.2);
    }
    ctx.restore();
  }
  function connect(X,Y,R){
    if(!lock||beam<.01)return;
    const dx=lock.x-X,dy=lock.y-Y;
    const len=Math.hypot(dx,dy);
    ctx.save();ctx.translate(X,Y);ctx.rotate(Math.atan2(dy,dx));
    const start=R*.94,span=len-start;
    const arc=span*.24;
    ctx.globalAlpha=beam;
    ctx.beginPath();ctx.moveTo(start,0);ctx.quadraticCurveTo(start+span*.5,-arc,len,0);
    ctx.strokeStyle=tint(.63);ctx.lineWidth=1;ctx.stroke();
    for(let i=0;i<3;i++){
      const q=(time*1.36+i/3)%1;
      glint(start+span*q,-2*arc*q*(1-q),1.8);
    }
    ctx.restore();
  }
  function paint(){
    rgb=color.map(Math.round).join(',');
    const warp=Math.sin(zoom*Math.PI);
    space(warp);
    const X=cx+mx*14,Y=mix(cy,height*.885+radius*2.8,zoom)+my*10;
    const R=radius*(1+zoom*1.8+surge*.065+flash*.04);
    ctx.save();ctx.translate(X,Y);
    const halo=ctx.createRadialGradient(0,0,R*.97,0,0,R*2.35);
    halo.addColorStop(0,tint(.44));halo.addColorStop(.055,tint(.17));
    halo.addColorStop(.29,tint(.062));halo.addColorStop(1,tint(0));
    ctx.fillStyle=halo;ctx.fillRect(-R*2.4,-R*2.4,R*4.8,R*4.8);
    if(zoom<.98)rings(R,false);
    renderMoon(R,Y);
    if(zoom<.98){
      rings(R,true);
      const a=-2.29+.12*Math.sin(time*.32)+mx*.32;
      ctx.globalAlpha=1-zoom;
      glow(Math.cos(a)*R,Math.sin(a)*R,R*.58,.51);
      glint(Math.cos(a)*R,Math.sin(a)*R,4.4+surge*2);
      if(flash>.01){
        ctx.beginPath();ctx.arc(0,0,R*(1.02+.8*(1-flash)),0,turn);
        ctx.strokeStyle=tint(flash*.78);ctx.stroke();
      }
    }
    ctx.restore();
    if(zoom<.1)connect(X,Y,R);
  }
  function loop(now){
    frame=0;
    if(document.hidden||reduced.matches)return;
    const ms=Math.min(64,now-last);
    const interval=zoom!==dest||drag||surge>.1||flash>.1 ? 15 : zoom===1 ? 49 : 31;
    if(ms>=interval){
      const dt=ms*.001;
      last=now;time+=dt;
      const f=1-Math.exp(-dt*8);
      zoom=mix(zoom,dest,f);
      if(Math.abs(zoom-dest)<.002)zoom=dest;
      mx=mix(mx,vx,f);my=mix(my,vy,f);
      beam=mix(beam,focused<0?0:1,f);
      color=color.map((c,i)=>mix(c,goal[i],f));
      if(!drag){velocity*=Math.exp(-dt*3);angle+=dt*(.018+velocity);}
      surge=mix(surge,drag?1:Math.min(1,Math.abs(velocity)),f);
      flash=Math.max(0,flash-dt*1.35);
      paint();
    }
    frame=requestAnimationFrame(loop);
  }
  function play(){
    if(frame)cancelAnimationFrame(frame);
    if(reduced.matches){
      zoom=dest;mx=my=flash=surge=velocity=0;beam=focused<0?0:1;color=goal.slice();paint();
    } else if(!document.hidden)frame=requestAnimationFrame(loop);
  }
  function pulse(){
    if(!buffer)return;
    if(reduced.matches){angle+=.2;paint();return;}
    velocity=.64;flash=1;
  }
  function grab(e){
    if(!ctx||!ink||!e.isPrimary||e.button!==0||!e.target.closest('.spin'))return;
    e.target.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,start:e.clientX,t:e.timeStamp};
    velocity=0;

  }
  function release(e){
    if(drag?.id!==e.pointerId)return;
    if(e.type==='pointercancel'||e.timeStamp-drag.t>90)velocity=0;
    if(e.type==='pointerup'&&Math.abs(e.clientX-drag.start)<5)pulse();
    drag=null;
  }
  addEventListener('pointermove',e=>{
    if(drag?.id===e.pointerId){
      const diff=(drag.x-e.clientX)/(4.5*radius);
      angle+=diff;
      velocity=Math.max(-1.4,Math.min(1.4,diff*1000/Math.max(9,e.timeStamp-drag.t)));
      drag.x=e.clientX;drag.t=e.timeStamp;
      if(reduced.matches)paint();
    }else if(e.pointerType==='mouse'){
      vx=e.clientX/width-.5;vy=e.clientY/height-.5;
    }
  });
  main.addEventListener('pointerdown',grab);
  addEventListener('pointerup',release);
  addEventListener('pointercancel',release);
  window.Stage={
    draw:drawCardArt,
    pulse,
    focus(i,el){
      focused=i;
      if(el){
        const box=el.getBoundingClientRect();
        lock={x:box.left+box.width*.5,y:box.top+box.height*.5};
      }
      if(reduced.matches)beam=i<0?0:1;
      palette(i);
    },
    set(name,id){
      dest=name==='home'?0:1;
      if(name!==prevScene){
        drag=null;focused=-1;beam=0;lock=null;
        if(!prevScene)zoom=dest;
        prevScene=name;
      }
      palette(id);
      if(ctx&&ink){if(!buffer)resize();play();}
    }
  };
  if(ctx&&ink){
    addEventListener('resize',resize);
    document.addEventListener('visibilitychange',play);
    reduced.addEventListener('change',play);
  }
})();

// Introducción de la portada. El h1 en español siempre es el título real.
(() => {
  'use strict';
  const hero = document.querySelector('#inicio .hero-copy')?.parentElement;
  const source = document.querySelector('link[as="image"][data-inicio]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!hero || !source || motion.matches || (location.hash && location.hash !== '#inicio')) return;
  const title = hero.querySelector('h1');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx || !CSS.supports('clip-path', 'inset(0)')) return;
  canvas.className = 'estrella';
  canvas.setAttribute('aria-hidden', 'true');

  const jp = new Image();
  jp.src = source.href; // «今日は何して遊ぶ？», en la misma tipografía en todos los dispositivos.
  const clamp = x => Math.min(1, Math.max(0, x));
  const ease = x => (x = clamp(x), x*x*(3-2*x));
  const start = .23, sweep = 1.32, end = 2.32, duration = 3.47;
  let frame, timer, observer, origin;
  function stop() {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    observer?.disconnect();
    document.removeEventListener('visibilitychange', stop);
    motion.removeEventListener('change', stop);
    title.style.removeProperty('clip-path');
    canvas.remove();
  }

  // Medidas en píxeles CSS. La posición de la consola depende del ancho del paisaje.
  function play() {
    if (motion.matches || document.hidden || hero.getBoundingClientRect().bottom <= 0) return;
    const box = hero.getBoundingClientRect(), text = title.getBoundingClientRect();
    const actions = [...hero.querySelectorAll('.actions .btn')].map(el => el.getBoundingClientRect());
    const w = box.width, h = box.height;
    const ratio = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2000000/(w*h)));
    canvas.width = Math.round(w*ratio);
    canvas.height = Math.round(h*ratio);
    ctx.scale(canvas.width/w, canvas.height/h);
    const landscape = w*parseFloat(getComputedStyle(hero).getPropertyValue('--panorama'))/100;
    const scale = landscape/1254;
    const sx = w/2+(1066-627)*scale, sy = h-(1254-1123)*scale;
    const em = parseFloat(getComputedStyle(title).fontSize);
    const k = Math.min(em/85, text.width/652);
    const cx = w/2, cy = text.y-box.y+text.height/2;
    const edge = Math.max(15, cx-319*k);
    const left = Math.max(16, Math.min(edge, (Math.min(...actions.map(r => r.left))-box.x)*.56));
    const low = Math.max(...actions.map(r => r.bottom))-box.y;
    const apron = low+Math.max(12,(sy-low)*.4);
    const xStart = cx-360*k, yStart = cy-133*k;
    const curve = (a,b,c,d,t) => a*(1-t)**3 + 3*b*t*(1-t)**2 + 3*c*t*t*(1-t) + d*t**3;
    function point(t) {
      if (t < sweep) {
        const u = clamp((t-start)/(sweep-start));
        if (u < .58) {
          const s = u/.58;
          return [curve(sx, sx*.78, left, left, s), curve(sy, apron, apron+20*k, low-45*k, s)];
        }
        const s = (u-.58)/.42;
        return [curve(left, left*.84, edge-48*k, edge, s),curve(low-45*k, cy+125*k, cy, cy, s)];
      }
      const u = clamp((t-sweep)/(end-sweep)), v = ease((t-end)/.39);
      return [edge+(w-2*edge)*u+11*k*v, cy+k*(4*Math.sin(2*Math.PI*u)-37*v)];
    }

    // Datos constantes durante toda la pasada. No se miden elementos en cada fotograma.
    const motes = Array.from({length:240},(_,i) => {
      const birth = start+Math.random()*(end-start+.1);
      const [x,y] = point(birth);
      return {birth,x,y,dx:(Math.random()-.5)*63,dy:(Math.random()-.5)*(birth<sweep?75:265),
        life:.22+Math.random()*.5,width:2+Math.random()*4,color:['#ffe39c','#fffde4','#c4b0ff','#b995ff'][i%4]};
    });
    const dust = Array.from({length:480}, () => {
      const x = (Math.random()-.5)*546;
      const top = Math.random()<.36;
      return {x, y:(top?-61:61)+(Math.random()-.5)*86,top,dx:(Math.random()-.48)*76,
        dy:(Math.random()-.5)*110,offset:Math.random()*42-21,size:2+Math.random()*6};
    });
    function glow(x,y,r,color) {
      const light = ctx.createRadialGradient(x,y,0,x,y,r);
      light.addColorStop(0,color);
      light.addColorStop(1,'transparent');
      ctx.fillStyle=light;
      ctx.fillRect(x-r,y-r,2*r,2*r);
    }
    function sparkle(x,y,s) {
      if(s < .12) return;
      ctx.save();
      ctx.translate(x,y);
      ctx.scale(s,s);
      glow(0,0,15,'#ffc355ba');
      ctx.fillStyle='#ffce58';
      for(const [a,b] of [[1,6],[2,3],[3,2],[5,1]])ctx.fillRect(-a,-b,2*a,2*b);
      ctx.fillStyle='#fffeee';
      ctx.fillRect(-.75,-3,1.5,6);
      ctx.fillRect(-2,-.75,4,1.5);
      ctx.restore();
    }
    function ink(t) {
      const lift = ease((t-.27)/.23)-ease((t-2.92)/.48);
      const blink = p=>Math.min(1,Math.abs(t-p)/.073);
      ctx.save();
      ctx.translate(sx,sy);
      ctx.scale(scale,scale);
      for(const x of [-1.3,28.4]) {
        ctx.beginPath();
        ctx.ellipse(x,-39.5,9,15.6,0,0,2*Math.PI);
        ctx.fillStyle='#030214';
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(x-1.9*lift,-39.5-9*lift,x<0?6:7,Math.max(1,12*blink(.28)*blink(3.18)),0,0,2*Math.PI);
        ctx.fillStyle='#fffefd';
        ctx.fill();
      }
      glow(0,-4,49,'rgba(120,207,255,'+(.16+.57*Math.exp(-((t-.23)**2)/.06))+')');
      ctx.restore();
    }
    function translate(t) {
      if (t>end+.17) {
        if (title.style.clipPath) title.style.removeProperty('clip-path');
        return;
      }
      const x = t<sweep ? -120*k : edge+(w-2*edge)*(t-sweep)/(end-sweep);
      const split = clamp((x-45*k+box.left-text.left)/text.width);
      title.style.clipPath='inset(-10% '+(100*(1-split))+'% -18% 0)';
      const cut = clamp((x+44*k-xStart)/(720*k));
      if (cut<1) ctx.drawImage(jp,720*cut,0,720*(1-cut),266,xStart+720*k*cut,yStart,720*k*(1-cut),266*k);
      if(t<sweep) return;
      for(const d of dust) {
        if(d.top && Math.abs(d.x)>132)continue;
        const delta=(x-cx)/k-d.x+d.offset;
        if(Math.abs(delta)>95)continue;
        const p=delta/95, spread=1-Math.abs(p);
        const s=Math.max(1.3,k*d.size*(1-.52*spread));
        ctx.fillStyle=spread>.84?'#ffdd87':d.top?'#fefaff':'#cdabff';
        ctx.globalAlpha=.21+.76*Math.sin(spread*Math.PI);
        ctx.fillRect(Math.round(cx+(d.x+d.dx*spread)*k),Math.round(cy+(d.y+d.dy*spread)*k),s,s);
      }
      ctx.globalAlpha=1;
    }
    function comet(t) {
      if(t<.025||t>end+.9)return;
      for(const p of motes) {
        const u=(t-p.birth)/p.life;
        if(u<=0||u>=1)continue;
        const r=1-(1-u)**2.4;
        const size=Math.max(1,p.width*(1-u**1.5)*k);
        ctx.fillStyle=p.color;ctx.globalAlpha=Math.sqrt(Math.sin(Math.PI*u))*.88;
        ctx.fillRect(Math.round(p.x+p.dx*r*k),Math.round(p.y+(p.dy*r+10*u*u)*k),size,size);
      }
      const alpha=ease((t-.025)/.28)*(1-ease((t-end-.025)/.395));
      for(let j=54;j>0 && alpha>0;j--) {
        const tt=t-.0042*j;
        if(tt<start)continue;
        const [a,b]=point(tt),u=j/54,size=(8-6*u)*k;
        ctx.globalAlpha=(1-u)**1.3*alpha;
        ctx.fillStyle=u>.47?'#a282ff':u>.17?'#ffcb75':'#fffec9';
        ctx.fillRect(Math.round(a-size/2),Math.round(b-size/2),size,size);
      }
      ctx.globalAlpha=1;
      const [x,y]=point(t);
      sparkle(x,y,k*alpha*(3.65+.48*Math.cos(t*18)+1.28*Math.exp(-((t-end)**2)/.012)));
      sparkle(cx+132*k,cy-118*k,2.2*k*Math.exp(-((t-2.2)**2)/.024));
      sparkle(cx-275*k,cy+10*k,1.9*k*Math.exp(-((t-2.04)**2)/.028));
    }
    function render(now) {
      try {
        origin ??= now;
        const t=(now-origin)/1000;
        if(t>duration) return stop();
        ctx.clearRect(0,0,w,h);
        ink(t);
        translate(t);
        comet(t);
        frame=requestAnimationFrame(render);
      } catch { stop(); }
    }
    // Al girar el celular, cambiar la preferencia de movimiento o salir, queda el texto real.
    if (window.ResizeObserver) {
      observer=new ResizeObserver(() => {
        if(Math.abs(hero.offsetWidth-w)>1 || Math.abs(hero.offsetHeight-h)>2)stop();
      });
      observer.observe(hero);
    }
    document.addEventListener('visibilitychange',stop,{once:true});
    motion.addEventListener('change',stop,{once:true});
    timer=setTimeout(stop,4500);
    hero.append(canvas);
    render(performance.now());
  }
  // Con una conexión lenta, la página ya mostró el castellano. Evitar volver atrás.
  const ready=performance.now();
  jp.decode().then(() => {
    if(performance.now()-ready<550)play();
  }).catch(stop);
})();

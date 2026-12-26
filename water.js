/* Newly drawn specular highlights, lanterns and a distant pair of signal lamps.
   No frame samples, camera transforms, or filters on either illustration. */
(() => {
  "use strict";
  const canvas = document.getElementById('sea');
  const ctx = canvas.getContext('2d', { alpha: true });
  const painting = canvas.parentElement, w = 1774, h = 887;
  const prefersStill = matchMedia('(prefers-reduced-motion: reduce)');
  const colour = {
    day: { bell: [1656,191], tower: [1339,53], boat: [400,383] },
    night: { bell: [1635,335], tower: [1368,79], boat: [242,478] },
  };
  let night = document.documentElement.dataset.time === 'night';
  let moving = !prefersStill.matches, inView = true, frame = 0, ringing = -Infinity, last = -Infinity;
  let ratio = 1, cue = 0, audio;
  // Reproducible wavelets. The harbour is sheltered near shore.
  let seed = 192;
  function uniform() { seed = (1664525 * seed + 1013904223) >>> 0; return seed / 4294967296; }
  const shoals = { day: [], night: [] };
  function column(name, n, cx, radius, top, bottom, fade) {
    for (let i = 0; i < n; i++) {
      const y = uniform();
      shoals[name].push({
        x: cx + (uniform()+uniform()-1)*radius*(.68+.6*y),
        y: top+y*(bottom-top), w: (2+uniform()*10)*(.6+.65*y),
        energy: (.28+.6*uniform())*fade, phase: uniform()*6.283, f: 1.36+uniform()*1.4,
      });
    }
  }
  column('night',120,236,66,544,692,.96);
  column('night',90,106,105,564,734,.29);
  column('night',115,1113,130,568,682,.89);
  column('night',85,1212,84,577,740,.95);
  column('night',65,1385,85,601,820,.85);
  column('night',60,1550,74,616,702,.7);
  column('day',106,600,81,515,592,1);
  column('day',80,762,65,634,701,1);
  column('day',85,992,58,581,665,.9);
  column('day',46,1091,78,596,638,.92);
  const stars = Array.from({length:39},()=>[uniform()*1050,16+uniform()*188,.9+uniform(),uniform()*6.283]);
  const lamps = [[1068,755,83],[1142,491,43],[1188,494,32],[1400,616,26],[1045,435,21],[1226,251,24],[1423,290,35],[1389,464,26],[1568,196,18],[353,736,12]];
  function bloom(x, y, radius, strength, warm = true) {
    if (strength < .004) return;
    const paint = ctx.createRadialGradient(x,y,0,x,y,radius);
    paint.addColorStop(0,warm?'#ffecae':'#f7ffff');
    paint.addColorStop(.23,warm?'#ffac44b3':'#bfdef9cc');
    paint.addColorStop(.64,warm?'#ff8f2538':'#e5ecff30');
    paint.addColorStop(1,warm?'#ff9b2000':'#ffeacc00');
    ctx.globalAlpha = Math.min(1,strength); ctx.fillStyle = paint;
    ctx.fillRect(x-radius,y-radius,2*radius,2*radius);
  }
  function sparkle(x,y,size,e) {
    if(e < .05) return;
    ctx.globalAlpha = Math.min(e,1); ctx.fillStyle='#fff5d6'; ctx.beginPath();
    ctx.moveTo(x-size,y);ctx.lineTo(x-.12*size,y-.12*size);ctx.lineTo(x,y-size*.82);ctx.lineTo(x+.12*size,y-.12*size);
    ctx.lineTo(x+size,y);ctx.lineTo(x+.12*size,y+.12*size);ctx.lineTo(x,y+size*.82);ctx.lineTo(x-.12*size,y+.12*size);ctx.fill();
  }
  function water(t) {
    const band = night ? shoals.night : shoals.day;
    ctx.fillStyle = night?'#ffd178':'#fffbea';
    for (const v of band) {
      const a = t*v.f+v.phase+v.y*.05;
      const s = Math.sin(a)*.5+.5, e = s*s*s*s*s;
      if(e < .07) continue;
      const x = v.x+Math.cos(a)*v.w*.43;
      const y = v.y+Math.sin(a*.7)*.94;
      ctx.globalAlpha=e*v.energy;
      const l = v.w*(.6+e*.62);
      ctx.beginPath();ctx.moveTo(x-l,y+.2);ctx.lineTo(x-1,y-.95);ctx.lineTo(x+l,y-.55);
      ctx.lineTo(x+l*.26,y+.86);ctx.closePath();ctx.fill();
      if(v.energy>.75 && e>.77 && v.phase<2) sparkle(x,y,l*.47,Math.min(1,(e-.77)*3.5));
    }
    if (night) {
      for (const [x,y,size,phase] of stars) sparkle(x,y,size,.11+.45*(1+Math.sin(t*.88+phase))*.5);
      for (const [x,y,r] of lamps) bloom(x,y,r,.24+.06*Math.sin(t*2+r)+.048*Math.sin(t*3.75+x)+.02*Math.sin(t*7));
      bloom(712,601,30,.15+.1*Math.cos(t*1.6));
      bloom(242,478,31,.26+.14*Math.cos(t*1.3));
      const sweep = Math.pow(.5+.5*Math.cos(t*.72),6);
      bloom(1368,79,86,.15+.28*sweep);
      const beam = ctx.createLinearGradient(1367,81,830,90);
      beam.addColorStop(0,'#ffdfa4');beam.addColorStop(1,'#ffefa300');ctx.globalAlpha=.24*sweep;
      ctx.fillStyle=beam;ctx.beginPath();ctx.moveTo(1351,82);ctx.lineTo(820,48);ctx.lineTo(820,132);ctx.lineTo(1351,87);ctx.fill();
    } else {
      sparkle(400,387,8,.63*Math.pow(.5+.5*Math.cos(t*.98),6));
      sparkle(1349,504,6,.78*Math.pow(.5+.5*Math.cos(t*1.24),10));
    }
    const [bx,by] = (night?colour.night:colour.day).bell;
    const glint = .5+.5*Math.cos(t*1.1+3.9);
    sparkle(bx-(night?39:25),by-(night?40:29),9,glint**8*.89);
    if (night) bloom(bx-20,by,52,.055+.05*glint);
  }
  // One short, one long from the lighthouse (A); three long flashes in reply (O).
  const A = [[.32,.56],[.84,1.56]], O = [[2.36,3.08],[3.42,4.14],[4.48,5.20]];
  function message(elapsed) {
    const {bell,tower,boat} = night ? colour.night : colour.day;
    if (!moving) {
      if (elapsed < 1.25) bloom(...bell,105,.55);
      return;
    }
    if (elapsed < 2) {
      bloom(...bell,98,.68*Math.exp(-elapsed*2.5));
      ctx.strokeStyle='#ffe4a0';ctx.lineWidth=1.6;
      for(let a=0;a<3;a++){
        const phase=(elapsed-a*.18)/1.34;
        if(phase<0||phase>1)continue;
        const radius=(night?70:54)+Math.pow(phase,.62)*94;
        ctx.globalAlpha=(1-phase)*.69;
        for(const side of [0,Math.PI]){
          ctx.beginPath();ctx.arc(bell[0],bell[1],radius,side-.46,side+.46);ctx.stroke();
        }
      }
    }
    for(const [target,isTower,pulses] of [[tower,true,A],[boat,false,O]]) {
      for(const [from,to] of pulses){
        if(elapsed<from||elapsed>to)continue;
        const wave=Math.min((elapsed-from)/.09,(to-elapsed)/.12,1);
        bloom(...target,isTower?127:106,wave*.94);
        bloom(...target,37,wave);
        sparkle(...target,57*wave,wave);
        if(!isTower && night) bloom(240,558,44,wave*.52);
      }
    }
  }
  function draw(ts) {
    frame=0;
    if (!inView || document.hidden) return;
    const elapsed=(ts-ringing)/1000;
    if(ts-last>43) {
      ctx.clearRect(0,0,w,h);
      if(moving) water(ts/1000);
      if(elapsed<5.4)message(elapsed);
      last=ts;
    }
    if (moving || elapsed < 5.5) frame=requestAnimationFrame(draw);
  }
  function queue() {last=-Infinity;if(!frame && inView && !document.hidden) frame=requestAnimationFrame(draw)}
  function resize(){
    ratio = Math.min(1.5, painting.clientWidth/w*(window.devicePixelRatio||1));
    canvas.width = 2*Math.round(h*ratio); canvas.height = Math.round(h*ratio);
    ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);queue();
  }
  new ResizeObserver(resize).observe(painting);
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;if(inView)queue()}).observe(canvas);
  document.addEventListener('visibilitychange',queue);
  resize();
  // Bronze: a low hum, a slightly flat prime, a minor third, nominal and short high partials.
  // Each mode has its own decay. No downloads or microphone; only started by a gesture.
  const modes = [
    [.501,.048,5.9],[.998,.093,6.5],[1.005,.034,5.3],[1.189,.052,4.9],[1.498,.029,3.4],
    [2.007,.068,3.75],[2.027,.027,3.45],[2.668,.016,1.9],[3.009,.026,1.32],[3.845,.014,.81],
    [4.09,.009,.77],[5.334,.007,.4],[6.171,.005,.19],[8.49,.002,.073]
  ];
  function sound(context, start, pitch = 388.5) {
    const tone = context.createGain();
    tone.gain.setValueAtTime(.72,start);
    tone.connect(context.destination);
    const echo = context.createDelay(1), falloff = context.createGain();
    echo.delayTime.value=.298;falloff.gain.value=.112;
    tone.connect(echo);echo.connect(falloff);falloff.connect(context.destination);
    for(const [mult,level,life] of modes) {
      const mode=context.createOscillator(), env=context.createGain();
      mode.frequency.setValueAtTime(pitch*mult,start);
      env.gain.setValueAtTime(.000001,start);
      env.gain.linearRampToValueAtTime(level,start+.003+(.007/mult));
      env.gain.exponentialRampToValueAtTime(level*.31,start+life*.13);
      env.gain.exponentialRampToValueAtTime(.000001,start+life);
      mode.connect(env);env.connect(tone);mode.start(start);mode.stop(start+life+.01);
    }
  }
  async function ring() {
    const now=performance.now();
    if(now-ringing<610)return;
    ringing=now;queue();cue++;
    try {
      audio ||= new (window.AudioContext||window.webkitAudioContext)();
      if(audio.state!=='running')await audio.resume();
      sound(audio,audio.currentTime+.012);
      const played=cue;
      setTimeout(()=>{if(cue===played && audio?.state==='running')audio.suspend().catch(()=>{})},7600);
      return true;
    } catch { return false; }
  }
  function motion(value){
    moving=Boolean(value);queue();
    document.dispatchEvent(new CustomEvent('waterchange'));
  }
  prefersStill.addEventListener('change',()=>motion(!prefersStill.matches));
  window.sea = { ring, get moving(){return moving}, motion,
    shift(isNight){night=isNight;ringing=-Infinity;queue()} };
})();

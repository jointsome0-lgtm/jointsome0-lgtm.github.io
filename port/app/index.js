/** Two boats, one light · a little optical story by GPT-6.3 Astra × Claude Opus 5.6 Max. */
import {harbour} from './world.js';
import {places,position,path,register,clamp} from './route.js';
import {labels,titles,leads,topics,notes} from './labels.js';
import {bronze,signals} from './sound.js';
import {Vector3} from 'three';
import {houses,doors,moments,postcardView} from './letters.js';
import {stamp,keepsake} from './press.js';
import {showPlate,startAt,develop} from './album.js';

const $=id=>document.getElementById(id),root=document.documentElement,canvas=$('stage'),rack=$('window');
const dark=matchMedia('(prefers-color-scheme: dark)'),still=matchMedia('(prefers-reduced-motion: reduce)');
const params=new URL(location.href).searchParams;
const phase={day:0,sunset:.533,night:1};
const validNumber=(k,base,lo,hi)=>params.get(k)?.trim()&&Number.isFinite(Number(params.get(k)))?clamp(+params.get(k),lo,hi):base;
const buttons=Array.from(document.querySelectorAll('[data-place]'));
const pointer=new Map();
let ru=/^ru/i.test(params.get('lang')||navigator.language),lang=+ru;
let wanted=houses.findIndex(d=>d.key===params.get('card'));
let id=wanted>=0?2:Math.max(0,places.indexOf(params.get('view')));
let automatic=!params.has('time')&&!params.has('sun');
let dusk=validNumber('sun',phase[params.get('time')]??(dark.matches?1:.533),0,1);
if(!Number.isFinite(dusk))dusk=dark.matches?1:.533;
let drag={x:validNumber('x',0,-1,1),y:validNumber('y',0,-.86,1),zoom:validNumber('zoom',1,.81,1.92)};
let holding=params.get('align')==='1'&&id===0,lit=holding?1:0;
let running=params.has('still')?params.get('still')==='0':!still.matches;
let last=0,cam=null,time=1.1,ring=-9000,priorChip=-1,raf=0,publishTimer=0;
let paper=false;
let active=false,phone=false,busy=0,quietTimer=0,dist0=null,swipe=null,saveBusy=false;
let engine,width=0,height=0,aspect=1,loadTimer=0,scale=1,motionScale=1,software=false;
let flyer=null,tracking=null,lightCue=null,dirty=true,pausedByContext=false,sceneText='';
let toastTimer=0,fence=null;
function pending(){
  if(!fence)return false;
  const gl=engine.renderer.getContext();
  if(gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED)return true;
  gl.deleteSync(fence);fence=null;return false
}
function submitted(){
  const gl=engine.renderer.getContext();
  fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
  gl.flush()
}
const t=k=>labels[k][lang],redraw=()=>{dirty=true;queue()};
function title(el,s){el.title=s;el.setAttribute('aria-label',s)}
function titleFor(id,k=id){title($(id),t(k))}
function icon(a,v){$(a).querySelector('use').setAttribute('href','#'+v)}
function toast(s,delay=2550){
  clearTimeout(toastTimer);$('toast').textContent=s;$('toast').hidden=false;
  toastTimer=setTimeout(()=>$('toast').hidden=true,delay);
}
function wake(){
  rack.classList.remove('quiet');clearTimeout(quietTimer);
  quietTimer=setTimeout(()=>rack.classList.add('quiet'),2600)
}
function putAddress(){
  clearTimeout(publishTimer);
  if(location.protocol==='file:')return;
  publishTimer=setTimeout(()=>{
    const u=new URL(location.href),a=u.searchParams;
    u.hash='';u.search='';
    a.set('lang',root.lang);
    if(params.get('print')==='1')a.set('print','1');
    if(id)a.set('view',places[id]);
    if(!automatic){
      const name=Object.keys(phase).find(k=>Math.abs(phase[k]-dusk)<.0005);
      if(name)a.set('time',name);else a.set('sun',dusk.toFixed(3))
    }
    if(currentCard>=0&&letter.open)a.set('card',houses[currentCard].key);
    if(holding&&id===0)a.set('align',1);
    else for(const k of ['x','y'])if(Math.abs(drag[k])>.001)a.set(k,drag[k].toFixed(3));
    if(Math.abs(drag.zoom-1)>.002)a.set('zoom',drag.zoom.toFixed(3));
    if(!paper&&(!running)!==still.matches)a.set('still',running?'0':'1');
    if(location.href!==u.href)history.replaceState(null,'',u);
  },200)
}
function leaf(){
  showPlate(rack,$('print'),root.dataset.theme,holding?'match':places[id])
}
function clock(){
  const start=770,mid=1156,end=1300;
  const minutes=Math.round(dusk<=phase.sunset?start+(mid-start)*dusk/phase.sunset:mid+(end-mid)*(dusk-phase.sunset)/(1-phase.sunset));
  const stamp=String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0');
  $('clock').textContent=stamp;title($('clock'),stamp+' · '+t('sunset'));
  $('hour').value=Math.round(dusk*1000);
  $('hour').setAttribute('aria-valuetext',stamp);
  $('course').style.setProperty('--at',(dusk*100).toFixed(2)+'%');
  const mode=dusk>.69?'night':dusk>.388?'sunset':'day';
  if(root.dataset.theme!==mode){
    root.dataset.theme=mode;
    document.querySelector('meta[name=theme-color]').content=mode==='night'?'#0a1725':mode==='sunset'?'#fff0da':'#faf5e9'
  }
  const home='../index.html?lang='+root.lang+'&time='+(id===3?'keeper':dusk>.65?'night':'day');
  $('return').href=home;$('original').href=home+'#cafe';
  $('etch').href='../ink/index.html?lang='+root.lang+'&time='+(dusk>.62?'night':'day')+(holding?'&t=192':'');
  if(paper){
    $('clock').textContent=t('sunset');title($('clock'),t('sunset')+' · 19:16');
    for(const key of ['day','night']){
      $(key).dataset.time=t(key);
      title($(key),t(key)+' · '+(key==='day'?'12:50':'21:40'))
    }
    for(const [key,tag] of [['day','day'],['clock','sunset'],['night','night']])$(key).setAttribute('aria-pressed',String(mode===tag));
    $('paper').textContent=t('paper')+' · '+stamp;
    leaf()
  }else{
    const media=dusk>.67?'all':'not all',image=dusk>.67?'night.webp':dusk>.388?'dusk.webp':'day.webp';
    if($('noir').media!==media)$('noir').media=media;
    if(root.dataset.live!=='yes'&&$('print').getAttribute('src')!==image)$('print').src=image
  }
}
function badge(){
  $('reset').hidden=!holding&&Math.abs(drag.x)+Math.abs(drag.y)+Math.abs(drag.zoom-1)<.005;
  $('align').hidden=id!==0;
  $('mail').hidden=id!==2;
  $('align').setAttribute('aria-pressed',String(holding));
  titleFor('align',holding?'reset':'align');
  const next=holding?t('held'):titles[id][lang];
  if(next!==sceneText){
    sceneText=next;$('caption').textContent=next;$('message').textContent=holding?t('together'):leads[id][lang];
  }
  const main=t('stage')+' '+titles[id][lang]+'. '+(holding?t('held'):leads[id][lang]);
  canvas.setAttribute('aria-label',main);
  root.dataset.found=String(holding);
  $('etch').href='../ink/index.html?lang='+root.lang+'&time='+(dusk>.62?'night':'day')+(holding?'&t=192':'');
}
function playback(){
  icon('pause',running?'stop':'play');
  titleFor('pause',running?'pause':'play');
  $('pause').setAttribute('aria-pressed',String(!running));
  root.dataset.play=String(running);
}
function spread(){
  const filled=!!document.fullscreenElement||rack.classList.contains('spread');
  icon('fill',filled?'contract':'expand');titleFor('fill',filled?'shrink':'fill');
  $('fill').setAttribute('aria-pressed',String(filled));redraw()
}
function copy(){
  root.lang=ru?'ru':'en';lang=+ru;
  document.querySelectorAll('[data-t]').forEach(b=>b.textContent=t(b.dataset.t));
  document.title=titles[id][lang]+' · '+t('title');
  $('route').setAttribute('aria-label',t('direction'));
  buttons.forEach((b,i)=>{
    b.setAttribute('aria-pressed',String(i===id));b.setAttribute('aria-keyshortcuts',String(i+1));
    b.title=t('p'+i)+' · '+(i+1);
  });
  $('lang').lang=ru?'en':'ru';$('lang').textContent=ru?'EN':'RU';title($('lang'),ru?'English':'Русский');
  for(const k of ['reset','camera','day','night','exit','return'])titleFor(k);
  titleFor('mail','shop');titleFor('returnCard','backToStreet');
  for(const key of ['prevCard','nextCard','takeHome'])titleFor(key);
  titleFor('credit','credits');titleFor('story','log');titleFor('sound','bell');titleFor('hour','time');
  $('leaf').textContent=titles[id][lang];$('passage').textContent=notes[id][lang];
  $('where').href=topics[id][2];$('where').querySelector('span').textContent=topics[id][lang];
  root.dataset.view=places[id];
  sceneText='';clock();badge();playback();spread();
  if(paper){
    $('load').textContent=t('failed');
    document.querySelector('[data-t="keys"]').textContent=t('paperKeys');
    if(id===0){
      $('passage').textContent=t('paperSail');
      $('message').textContent=t(holding?'paperSeparate':'paperFind')
    }
    if(id===3)$('message').textContent=t('paperBell');
    $('reset').hidden=true;
    $('print').alt=t('plate'+(holding?4:id));
  }
}
function dateLight(target,animation=true){
  if(typeof target!=='number')return;
  automatic=false;
  if(animation&&running&&!software&&!still.matches){
    lightCue={a:dusk,b:target,t:performance.now(),duration:950};
  }else{
    lightCue=null;dusk=target;clock();putAddress()
  }
  redraw()
}
function lineUp(){
  return register(aspect,drag,engine.resources.deck.meta.sail,engine.setBoat(time))
}
function adjusted(){
  if(holding&&id===0){
    const found=lineUp();drag.x=found.x;drag.y=found.y;
  }
  return position(id,aspect,drag)
}
function assisted(automatic=false){
  if(paper&&id===0){
    holding=!holding;copy();putAddress();
    if(holding)toast(t('quiet'));
    else $('toast').hidden=true;
    return
  }
  if(!engine||id!==0)return;
  if(holding&&!automatic){restore();return}
  const pair=lineUp();
  if(!automatic&&running&&!still.matches&&!software){
    tracking={drag:{...drag},target:{...drag,x:pair.x,y:pair.y},t:performance.now(),duration:1080,hold:true}
  }else{
    tracking=null;holding=true;drag.x=pair.x;drag.y=pair.y;
    if(still.matches||!running||software)lit=1;
    toast(t('quiet'));badge();putAddress()
  }
  redraw();
}
function level(){
  drag.x=clamp(drag.x,-1,1);drag.y=clamp(drag.y,-.86,1.);drag.zoom=clamp(drag.zoom,.81,1.92);
  badge();redraw();putAddress()
}
function nudge(s,x,y){
  if(!active)return;
  flyer=tracking=null;canvas.classList.remove('address');
  if(x||y)holding=false;
  drag.x+=x;drag.y+=y;drag.zoom*=s;
  if(!running||still.matches||software)lit=holding?1:0;
  busy=performance.now()+149;level()
}
function testRegister(){
  if(engine&&id===0&&!holding&&!tracking&&!flyer&&lineUp().distance<.085)assisted(true)
}
function restore(){
  if(!engine)return;
  flyer=null;tracking=null;holding=false;
  const clean={x:0,y:0,zoom:1};
  if(!still.matches&&running&&!software){
    tracking={drag:{...drag},target:clean,duration:550,t:performance.now(),hold:false}
  }else{
    drag=clean;lit=0;level()
  }
  redraw()
}
function travel(next){
  if(paper){
    $('toast').hidden=true;holding=false;id=next;copy();putAddress();
    return
  }
  if(next===id){restore();return}
  if(!active)return;
  clearTimeout(toastTimer);$('toast').hidden=true;
  canvas.classList.remove('address');
  const from=cam||adjusted();
  id=next;drag={x:0,y:0,zoom:1};holding=false;lit=0;tracking=null;
  flyer=still.matches||software||!running?null:{a:from,start:performance.now(),duration:1610};
  copy();redraw();putAddress()
}
function queue(){
  if(raf||document.hidden||pausedByContext||!active||$('log').open||letter.open)return;
  raf=requestAnimationFrame(tick)
}
function notStill(ts){
  return !!(flyer||tracking||lightCue||pointer.size||ts<busy);
}
function refresh(ts,animation){
  const r=rack.getBoundingClientRect();const w=Math.round(r.width),h=Math.round(r.height);
  if(w<1||h<1)return false;
  if(w!==width||h!==height){
    width=w;height=h;aspect=w/h;
    phone=w<656;
    const screenLimit=software?1520000:3500000;
    scale=Math.min(devicePixelRatio||1,phone?2.35:1.9,Math.sqrt(screenLimit/(w*h)));
    motionScale=Math.min(scale,Math.sqrt((software?165000:1850000)/(w*h)));
  }
  engine.size(width,height,(notStill(ts)||(software&&animation))?motionScale:scale);
  return true
}
function tick(ts){
  raf=0;
  if(!active||pausedByContext||document.hidden||$('log').open||letter.open)return;
  const elapsed=(ts-ring)*.001;
  const bellMotion=elapsed<5.45&&elapsed>=0&&!still.matches;
  const moving=notStill(ts);
  // Don't queue another two WebGL passes when the previous frame is still running.
  // The UI and the pointer keep responding while the GPU catches up.
  if(pending()||(!dirty&&ts-last<(moving?15:software?123:32))){queue();return}
  if(!refresh(ts,running||bellMotion)){return}
  const dt=Math.min(.22,Math.max(0,ts-last)*.001);
  if(running&&last)time+=dt;
  if(lightCue){
    let u=clamp((ts-lightCue.t)/lightCue.duration,0,1);
    dusk=lightCue.a+(lightCue.b-lightCue.a)*u*u*(3-2*u);
    clock();
    if(u===1){lightCue=null;putAddress()}
  }
  if(tracking){
    let u=clamp((ts-tracking.t)/tracking.duration,0,1);const w=u*u*(3-2*u);
    for(const k of ['x','y','zoom'])drag[k]=tracking.drag[k]+(tracking.target[k]-tracking.drag[k])*w;
    if(u===1){
      holding=tracking.hold;tracking=null;
      if(holding)toast(t('quiet'));badge();putAddress()
    }
  }
  const goal=holding?1:0;
  lit=(!running||still.matches)?goal:lit+(goal-lit)*(1.-Math.exp(-dt*7.));
  if(Math.abs(goal-lit)<.006)lit=goal;
  cam=adjusted();
  if(flyer){
    const pct=clamp((ts-flyer.start)/flyer.duration,0,1);
    cam=path(flyer.a,cam,pct);
    if(pct===1)flyer=null
  }
  if(moving&&!notStill(ts))busy=0;
  engine.draw({...cam,dusk,time,lit,preview:software&&(moving||running||bellMotion),...(bellMotion?signals(elapsed):{})});
  submitted();dirty=false;last=ts;
  if(root.dataset.live!=='yes'){
    root.dataset.live='yes';$('still').hidden=true;$('load').hidden=true;clearTimeout(loadTimer);wake();firstLetter()
  }
  if(moving||wasMoving||running||bellMotion||lit!==goal||lampWasOn)queue();
  wasMoving=moving;lampWasOn=bellMotion
}
let wasMoving=false,lampWasOn=false;
async function ringNow(){
  const ts=performance.now();if(ts-ring<780)return;
  ring=ts;
  $('sound').dataset.playing='yes';
  setTimeout(()=>{if(ring===ts)$('sound').removeAttribute('data-playing')},6100);
  if(!still.matches)redraw();
  toast(t('ringed'),5340);
  await bronze()
}
async function saveView(){
  if(!active||saveBusy||!cam)return;
  saveBusy=true;
  toast(t('snapshot'),2200);
  try{
    const out=Math.min(2.4,Math.max(1.,2048/Math.max(width,height)),Math.sqrt(5820000/(width*height)));
    engine.size(width,height,out);
    engine.draw({...cam,time,dusk,lit});
    const raw=await new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error('capture')),'image/png'));
    saveFile(raw,'by-the-sea-'+places[id]+'-'+$('clock').textContent.replace(':',''));
    $('toast').hidden=true;
  }catch{toast(t('badShot'))}
  finally{saveBusy=false;redraw()}
}
async function fullscreen(){
  if(document.fullscreenElement){await document.exitFullscreen();return}
  if(rack.classList.contains('spread')){rack.classList.remove('spread');spread();return}
  if(rack.requestFullscreen){try{await rack.requestFullscreen();return}catch{}}
  rack.classList.add('spread');spread()
}
function logbook(){
  if(document.fullscreenElement){document.exitFullscreen().catch(()=>{})}
  rack.classList.remove('spread');$('log').showModal();$('log').scrollTop=0
}
$('story').onclick=$('credit').onclick=logbook;
$('exit').onclick=()=>$('log').close();
$('log').addEventListener('click',e=>{if(e.target===$('log'))$('log').close()});
$('log').addEventListener('close',()=>{last=0;redraw()});
buttons.forEach((b,i)=>b.onclick=()=>travel(i));
$('lang').onclick=()=>{ru=!ru;copy();putAddress()};
$('sound').onclick=ringNow;
$('reset').onclick=restore;
$('day').onclick=()=>dateLight(0);
$('night').onclick=()=>dateLight(1);
$('clock').onclick=()=>dateLight(phase.sunset);
$('hour').oninput=e=>{busy=performance.now()+185;dateLight(+e.target.value/1000,false)};
$('align').onclick=()=>assisted();
$('fill').onclick=fullscreen;
$('camera').onclick=saveView;
function play(){
  running=!running;last=0;playback();redraw();putAddress()
}
$('pause').onclick=play;
$('print').onclick=e=>{
  if(!paper)return;
  if(id===0)assisted();
  if(id===2)openCard(startAt($('print'),e.clientX));
  if(id===3)ringNow()
};

// A still on the left, taken through a separate lens. Return to the previous
// camera in this very frame. We never need another WebGL context or a texture
// made from the user's screen.
const letter=$('postcard');
let currentCard=-1,look=null,lastAim=0,touchMark=null;
function door(x,y){
  if(!engine||id!==2||flyer||!active||!cam||letter.open)return -1;
  look ||= doors(engine);
  const r=canvas.getBoundingClientRect();
  return look((x-r.left)/r.width,(y-r.top)/r.height)
}
function suggested(){
  if(active&&cam&&id===2&&!flyer){
    const r=canvas.getBoundingClientRect(),i=door(r.left+r.width*.50,r.top+r.height*.596);
    if(i>=0)return i
  }
  return id===2&&drag.x>.28?(drag.x>.79?2:1):0
}
const contactSheet=new Map();
let plateTime='',players;
function photograph(n){
  if(!active||!engine||!cam||pausedByContext)return false;
  const page=$('picture'),r=engine.renderer;
  const drawing=page.getContext('2d',{alpha:false});
  if(!drawing)return false;
  try{
    const moment=dusk+':'+time;
    if(plateTime!==moment){contactSheet.clear();plateTime=moment}
    if(!contactSheet.has(n)){
      players ||= moments(engine);
      const extra=players[n];
      const proof=document.createElement('canvas');proof.width=page.width;proof.height=page.height;
      try{
        if(extra)engine.scene.add(extra);
        engine.size(page.width,page.height,1);
        engine.draw({...postcardView(n),time,dusk});
        proof.getContext('2d',{alpha:false}).drawImage(canvas,0,0,proof.width,proof.height);
        if(r.getContext().isContextLost())return false;
        contactSheet.set(n,proof)
      }finally{
        if(extra)engine.scene.remove(extra);
        engine.size(width,height,scale);
        engine.draw({...cam,time,dusk,lit})
      }
    }
    drawing.drawImage(contactSheet.get(n),0,0);
    return true
  }catch{return false}
}
function openCard(i){
  if(i<0||i>=houses.length)return;
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  rack.classList.remove('spread');canvas.classList.remove('address');
  if($('log').open)$('log').close();
  const d=houses[i];currentCard=i;
  $('takeHome').querySelector('span').textContent='PNG';
  const target=$('repository');
  target.href='https://github.com/jointsome0-lgtm/'+d.key;
  target.querySelector('b').textContent=d.key;
  $('serial').textContent='№ 0'+(i+1);
  $('cardName').textContent=d.name[lang];
  $('voice').textContent=d.quote[lang];
  $('margin').textContent=d.note[lang];
  document.title=d.name[lang]+' · '+d.key+' · '+t('title');
  letter.dataset.project=d.key;
  [...$('line').children].forEach((el,j)=>el.classList.toggle('selected',j===i));
  stamp($('postage'),i,d,lang,root.dataset.theme==='night');
  const live=photograph(i);
  letter.classList.remove('flat');
  $('takeHome').hidden=!live;
  if(!live)develop($('picture'),i,root.dataset.theme,(ok,printable)=>{
    if(currentCard!==i)return;
    letter.classList.toggle('flat',!ok);
    $('takeHome').hidden=!printable
  });
  if(!letter.open){letter.showModal();letter.scrollTop=0}
  putAddress()
}
function turn(d){
  if(!letter.open)return;
  openCard((currentCard+d+houses.length)%houses.length)
}
function saveFile(blob,name){
   const a=document.createElement('a');a.href=URL.createObjectURL(blob);
   a.download=name+'.png';
   document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
async function printCard(){
  if(saveBusy||!letter.open||$('takeHome').hidden)return;
  saveBusy=true;
  try{
    await document.fonts.ready;
    if(!letter.open)return;
    const d=houses[currentCard],hour=$('hour').getAttribute('aria-valuetext');
    const image=keepsake($('picture'),currentCard,d,lang,hour,root.dataset.theme==='night');
    const png=await new Promise((ok,fail)=>image.toBlob(b=>b?ok(b):fail(Error('capture')),'image/png'));
    saveFile(png,'by-the-sea-'+d.key+'-'+hour.replace(':',''));
  }catch{$('takeHome').querySelector('span').textContent=t('fileBad')}
  finally{saveBusy=false}
}
$('mail').onclick=()=>openCard(suggested());
$('album').onclick=()=>{if(id!==2&&(active||paper))travel(2);openCard(suggested())};
$('returnCard').onclick=()=>letter.close();
$('prevCard').onclick=()=>turn(-1);
$('nextCard').onclick=()=>turn(1);
$('takeHome').onclick=printCard;
letter.addEventListener('click',e=>{if(e.target===letter)letter.close()});
letter.addEventListener('close',()=>{
  // close is queued. The visitor may have already opened another address.
  if(letter.open)return;
  currentCard=-1;last=0;touchMark=null;
  document.title=titles[id][lang]+' · '+t('title');
  putAddress();redraw()
});
letter.addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||e.repeat)return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();turn(e.key==='ArrowLeft'?-1:1)}
  if(e.code==='KeyP'){e.preventDefault();printCard()}
});
letter.addEventListener('pointerdown',e=>{
  touchMark=e.pointerType==='touch'&&e.isPrimary&&!e.target.closest('a,button')?point(e):null
});
letter.addEventListener('pointerup',e=>{
  if(!touchMark)return;
  const [x,y]=touchMark;touchMark=null;
  const dx=e.clientX-x;
  if(Math.abs(dx)>Math.max(39,Math.abs(e.clientY-y)*1.45))turn(dx<0?1:-1)
});
letter.addEventListener('pointercancel',()=>{touchMark=null});
canvas.addEventListener('pointerleave',()=>canvas.classList.remove('address'));
function firstLetter(){
  if(wanted<0)return;
  const i=wanted;wanted=-1;
  if(!$('log').open&&id===2)openCard(i)
}
function hit(x,y){
 if(id===2){const i=door(x,y);if(i>=0)openCard(i);return}
 const rect=canvas.getBoundingClientRect();
 const factor=p=>{
   const clip=new Vector3(...p).project(engine.camera);
   if(clip.z>=1||clip.z<=-1)return Infinity;
   return Math.hypot((clip.x+1)*width*.5-(x-rect.left),(1-clip.y)*height*.5-(y-rect.top))
 };
 if(id===3&&factor([15.3,210.40,22.21])<Math.max(40,.189*height)){ringNow();return}
 if(id===0){
   const mast=engine.setBoat(time);
   if(factor(engine.resources.deck.meta.sail)<42){assisted();return}
   for(const [pt,to,r] of [[mast,1,.093],[[18.3,212.,24.53],3,.094],[[20.,95.,3.2],2,.123],[[32.,82.,5.],2,.107]]){
     if(factor(pt)<Math.max(25,height*r)){travel(to);return}
   }
 }
}
function point(e){return [e.clientX,e.clientY]}
function distance(){const [a,b]=[...pointer.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])}
canvas.onpointerdown=e=>{
  if(!active||e.button!==0)return;
  wake();pointer.set(e.pointerId,point(e));canvas.setPointerCapture(e.pointerId);
  if(pointer.size===1)swipe={start:point(e),t:performance.now(),moved:false};
  else {dist0=distance();if(swipe)swipe.moved=true}
};
canvas.onpointermove=e=>{
  if(!pointer.has(e.pointerId)){
    wake();
    if(id===2&&e.pointerType==='mouse'&&performance.now()-lastAim>52){
      lastAim=performance.now();
      canvas.classList.toggle('address',door(...point(e))>=0)
    }
    return
  }
  const [px,py]=pointer.get(e.pointerId);
  pointer.set(e.pointerId,point(e));
  if(pointer.size===2){
    const d=distance();if(dist0>5&&d>5)nudge(d/dist0,0,0);dist0=d;return
  }
  if(pointer.size!==1||!swipe)return;
  if(Math.hypot(e.clientX-swipe.start[0],e.clientY-swipe.start[1])>(e.pointerType==='touch'?6:2))swipe.moved=true;
  if(!swipe.moved)return;
  nudge(1,-(e.clientX-px)*2.12/Math.min(width,height),(e.clientY-py)*1.93/Math.min(width,height));
};
function release(e){
 if(!pointer.has(e.pointerId))return;
 pointer.delete(e.pointerId);dist0=null;
 if(pointer.size===0){
   if(e.type==='pointerup'&&swipe&&!swipe.moved&&performance.now()-swipe.t<475)hit(...point(e));
   else if(e.type==='pointerup')testRegister();
   swipe=null;putAddress();wake();redraw()
 }
}
for(const k of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(k,release);
canvas.ondblclick=restore;
canvas.addEventListener('wheel',e=>{
 if(!active||e.ctrlKey||e.metaKey)return;
 e.preventDefault();wake();nudge(Math.exp(-clamp(e.deltaY*(e.deltaMode===1?16:1),-275,275)*.00163),0,0)
},{passive:false});
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||$('log').open||letter.open)return;
 if(e.key==='Escape'&&rack.classList.contains('spread')){rack.classList.remove('spread');spread();return}
 if((!paper&&!active)||e.target===$('hour'))return;
 const inc=e.shiftKey?.019:.066;
 const k=e.key;
 if(/^[1-4]$/.test(k)){if(!e.repeat)travel(+k-1);return}
 if(k==='7'&&!e.repeat){ringNow();return}
 if(e.code==='KeyF'&&!e.repeat){fullscreen();return}
 if(paper){
   if(e.code==='KeyR'||k==='Home')travel(id);
   return
 }
 if(e.code==='KeyP'&&!e.repeat){saveView();return}
 if((k===' '||k==='Enter')&&e.target===canvas){e.preventDefault();if(!e.repeat)(k===' '?play:()=>id===0?assisted():id===2?openCard(suggested()):ringNow())();return}
 if(e.code==='KeyR'||k==='Home'){restore();return}
 if(k==='+'||k==='='||k==='-'){e.preventDefault();nudge(k==='-'?.89:1.12,0,0);return}
 if(k.startsWith('Arrow')){
   e.preventDefault();
   const [x,y]=({ArrowLeft:[-inc,0],ArrowRight:[inc,0],ArrowUp:[0,inc],ArrowDown:[0,-inc]})[k];
   nudge(1,x,y);testRegister();wake()
 }
});
new ResizeObserver(()=>paper?leaf():redraw()).observe(rack);
document.addEventListener('fullscreenchange',spread);
document.addEventListener('visibilitychange',()=>{last=0;if(!document.hidden)redraw()});
still.addEventListener('change',e=>{if(e.matches){running=false;tracking=flyer=lightCue=null;playback();redraw()}});
dark.addEventListener('change',e=>{if(automatic){dusk=e.matches?1:.533;clock();redraw()}});
function printEdition(){
 active=running=false;paper=true;clearTimeout(loadTimer);
 drag={x:0,y:0,zoom:1};
 dusk=dusk>.69?1:dusk>.388?phase.sunset:0;
 root.dataset.live='flat';$('still').hidden=false;$('load').hidden=false;
 $('noir').media='not all';$('paper').hidden=false;
 $('sky').insertBefore($('clock'),$('night'));
 $('camera').hidden=$('pause').hidden=canvas.hidden=true;
 copy();firstLetter()
}
async function begin(){
 copy();loadTimer=setTimeout(()=>{$('load').textContent=t('preparing');$('load').hidden=false},390);
 if(params.get('print')==='1'||!('DecompressionStream' in window))return printEdition();
 const gl=canvas.getContext('webgl2',{antialias:true,alpha:false,stencil:false,powerPreference:'high-performance'});
 if(!gl)return printEdition();
 const info=gl.getExtension('WEBGL_debug_renderer_info');
 software=info?/(?:swiftshader|llvmpipe|software renderer)/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)):false;
 await new Promise((ok,bad)=>{
   const script=document.createElement('script');script.src='model.js';script.onload=ok;script.onerror=bad;document.head.appendChild(script)
 });
 engine=await harbour(canvas);
 active=true;
 if(software&&!params.has('still'))running=false;
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fence=null;pausedByContext=true;$('still').hidden=false;root.dataset.live='resuming'});
 canvas.addEventListener('webglcontextrestored',()=>{pausedByContext=false;redraw()});
 playback();redraw()
}
begin().catch(e=>{console.warn('By the Sea:',String(e.message||e).slice(0,110));printEdition()});

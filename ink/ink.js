/* 192 seconds. Two prints on the same register. One clock; no server. */
(() => {
'use strict';
const $=name=>document.getElementById(name),root=document.documentElement;
const view=$('view'),paper=$('plate'),detail=$('inside'),glass=$('magnifier'),rail=$('second');
const art=paper.attachShadow({mode:'open'}),copy=detail.attachShadow({mode:'open'});
const query=new URLSearchParams(location.search);
const states=['line','hatch','light'],buttons=Array.from($('proofs').querySelectorAll('button'));
let pull=states.includes(query.get('ink'))?query.get('ink'):'light';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const scheme=matchMedia('(prefers-color-scheme: dark)');
let explicit=query.has('time')||/^#(day|night)$/.test(location.hash);
let ru=root.lang==='ru',night=root.dataset.time!=='day',now=Math.round(Math.max(0,Math.min(192,Number(query.get('t'))||0)));
let playing=!reduce.matches&&!query.has('t'),armed=false,following=true,last=0,timer;
const factor=2.32;
let probe=[.5,.5];
const words={
 states:['Three states of the print','Три состояния гравюры'],
 line:['Line','Контур'],hatch:['Hatch','Штрих'],light:['Light','Свет'],
 lineKey:['1 · Ink and paper','1 · Бумага и тушь'],
 hatchKey:['2 · Add hatching','2 · Добавить штриховку'],
 lightKey:['3 · Full print','3 · Полный оттиск'],
 lineCaption:['I · The cut','I · Резец'],hatchCaption:['II · The grain','II · Штрих'],
 dayCut:['The first cut leaves the paper to do most of the work. Find the cat.','Первый оттиск. Больше всего места здесь у белой бумаги. Найди кота.'],
 nightCut:['For the night plate we turn the work around: the cutter draws in white.','Ночью всё наоборот. Резец вынимает из темноты белые линии.'],
 shadeNote:['Follow the cuts under the loupe. On cloth they turn along a fold. On water they break into ripples.','Проследи за штрихами под лупой. На ткани они поворачивают вдоль складок, на воде разбегаются рябью.'],
 title:['192 seconds','192 секунды'],day:['Day','День'],night:['Night','Ночь'],glass:['Loupe','Лупа'],
 colour:['In colour','В цвете'],finale:['Last 6 s','К финалу'],story:['Read the story','Читать историю'],
 port3d:['3D harbour','Порт в 3D'],film:['Film · 0:48','Фильм · 0:48'],source:['Source','Исходники'],
 clock:['Time in the print, in seconds','Время на оттиске, в секундах'],next:['Skip to the last six seconds','Перейти к последним шести секундам'],
 still:['Pause','Пауза'],run:['Play','Продолжить'],again:['Rewind and play','Сначала'],
 port:['I   /   Seafront   ·   12:50','I   /   Набережная   ·   12:50'],pier:['II   /   Pier   ·   21:40','II   /   Пирс   ·   21:40'],
 paper:['A note in the wind','Записка на ветру'],
 early:['Five seconds to spare','На пять секунд раньше'],
 lamp:['One light','Один огонь'],
 catReads:['The note landed on the table at 12:53:07. That gave the cat five seconds to learn to read.','Записка опустилась на стол в 12:53:07. У кота было пять секунд, чтобы научиться читать.'],
 inHand:['Now the paper boat has a lamp of its own. To put it out, all Nina has to do is lower her hand.','Теперь у бумажного кораблика есть свой фонарь. Чтобы погасить его, Нине достаточно опустить руку.'],
 reply:['Two boats','Две лодки'],
 detail:['Move the glass with a finger, the mouse or the arrow keys. Press F to follow again, Esc to put it away.','Веди лупу пальцем, мышью или стрелками. F вернёт её на маршрут, Esc уберёт.'],
 watchDay:['The glass follows the slip of paper. Move it to explore the town.','Лупа летит за запиской. Передвинь её, чтобы рассмотреть город.'],
 watchNight:['The glass follows the fishing boat. Move it to explore the town.','Лупа идёт за лодкой. Передвинь её, чтобы рассмотреть город.'],
 morning:['From the beach to the café, Oleg needs 192 seconds. The slip on the hull knows what’s for lunch. Drag the paper boat to follow it.','От пляжа до кафе Олегу идти 192 секунды. На борту лодки записка. Она уже знает, что на обед. Потяни за бумажный кораблик, чтобы проследить за ней.'],
 evening:['One boat is out at sea. Nina holds the other in her palm. Drag the paper boat below the print until the two meet.','Одна лодка в море. Вторую Нина держит на ладони. Веди бумажный кораблик под рисунком, пока лодки не встретятся.'],
 dayAlt:['A black cat follows a slip of paper off the hull as Oleg walks towards Café Anchor.','Чёрный кот следит за запиской, сорванной ветром с лодки. Олег идёт в кафе «Якорь».'],
 nightAlt:['From the pier, Nina and Oleg watch a boat set out to sea. A paper sail catches its light.','Нина и Олег на пирсе. Огонёк рыбацкой лодки встречается с бумажным парусом.'],
 pauseLens:['Put the loupe away','Убрать лупу'],view:['Moving print','Движущаяся гравюра']
};
const tr=key=>words[key][+ru];
function help(){
 if(armed&&!following)return 'detail';
 if(pull==='line')return night?'nightCut':'dayCut';
 if(pull==='hatch')return 'shadeNote';
 if(now===192)return night?'inHand':'catReads';
 if(armed)return night?'watchNight':'watchDay';
 return night?'evening':'morning'
}
function legend(){
 paint('caption',pull!=='light'?pull+'Caption':now===192?(night?'lamp':'early'):(night?'reply':'paper'));
 paint('note',help())
}
function follow(on){
 following=on;
 paint('note',help());
}
const speak=(el,v)=>{el.title=v;el.setAttribute('aria-label',v)};
const paint=(id,k)=>{if($(id).textContent!==tr(k))$(id).textContent=tr(k)};
const format=v=>String(v).padStart(2,'0');
function read(){
 root.lang=ru?'ru':'en';
 $('proofs').setAttribute('aria-label',tr('states'));
 for(const [i,b] of buttons.entries()){
   b.title=tr(b.dataset.pull+'Key');b.setAttribute('aria-keyshortcuts',String(i+1))
 }
 for(const el of document.querySelectorAll('[data-copy]'))el.textContent=tr(el.dataset.copy);
 document.title=tr('title')+(ru?' · У моря':' · By the Sea');
 $('lang').textContent=ru?'EN':'RU';$('lang').lang=ru?'en':'ru';speak($('lang'),ru?'English':'Русский');
 $('playhouse').setAttribute('aria-label',tr('view'));paper.setAttribute('aria-label',tr(night?'nightAlt':'dayAlt'));
 speak(rail,tr('clock'));speak($('skip'),tr('next'));speak($('harbour'),tr('colour'));
 speak($('lens'),tr(armed?'pauseLens':'glass'));view.setAttribute('aria-label',tr(armed?'detail':night?'nightAlt':'dayAlt'));
 paint('where',night?'pier':'port');legend();
 const home='../index.html?lang='+root.lang+'&time='+root.dataset.time;
 $('harbour').href=home;$('ticket').href=home+'#cafe';$('cinema').href=home+'#film';
 $('lens3d').href='../port/index.html?lang='+root.lang+'&time='+(night?'night':'day')+(night&&now===192?'&align=1':'');
 $('authors').href=$('credits').href=home+'#credits';
}
function address(){
 if(location.protocol==='file:')return;
 const u=new URL(location.href);
 u.searchParams.set('time',root.dataset.time);u.searchParams.set('lang',root.lang);
 if(/^#(day|night|keeper)$/.test(u.hash))u.hash='';
 if(armed)u.searchParams.set('lens','1');else u.searchParams.delete('lens');
 if(pull==='light')u.searchParams.delete('ink');else u.searchParams.set('ink',pull);
 if(playing)u.searchParams.delete('t');else u.searchParams.set('t',now);
 history.replaceState(null,'',u);
}
function placeLoupe(){
 if(!armed)return;
 const box=view.getBoundingClientRect(),n=glass.getBoundingClientRect().width/2,w=box.width,h=box.height;
 if(following){
   // The actual mark knows its coordinates. Follow the pose, not a second, guessed trajectory.
   const focus=art.querySelector((w/h>790/424?'.w':'.t')+(night?'b':'f'));
   if(focus){
     const r=focus.getBoundingClientRect();
     probe=[(r.left+r.width/2-box.left)/w,(r.top+r.height/2-box.top)/h]
   }
 }
 const x=probe[0]*w, y=probe[1]*h;
 const cx=Math.max(n+11,Math.min(w-n-11,x)),cy=Math.max(n+11,Math.min(h-n-11,y));
 const dx=Math.max(2*n-w*factor,Math.min(0,n-factor*x));
 const dy=Math.max(2*n-h*factor,Math.min(0,n-factor*y));
 glass.style.transform='translate('+(cx-n)+'px,'+(cy-n)+'px)';
 detail.style.transform='translate('+dx+'px,'+dy+'px)';
}
function layer(what){
 pull=what;
 for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.pull===what));
 for(const plate of [art,copy]){
   const svg=plate.querySelector('svg');
   if(svg)svg.dataset.pull=what
 }
 legend();
}
function fit(){
 const b=view.getBoundingClientRect();
 if(!b.width||!b.height)return;
 const vb='0 0 '+(b.width*424/b.height)+' 424';
 art.querySelector('svg').setAttribute('viewBox',vb);
 if(armed){
   // Repaint the source paths at lens resolution, without scaling a rasterised layer.
   detail.style.width=(factor*b.width)+'px';detail.style.height=(factor*b.height)+'px';
   copy.querySelector('svg').setAttribute('viewBox',vb);
   placeLoupe()
 }
}
function dial(){
 const elapsed=format(Math.floor(now/60))+':'+format(now%60);
 $('minutes').textContent=elapsed;legend();
 rail.value=now;rail.setAttribute('aria-valuetext',elapsed+' / 03:12');
 root.style.setProperty('--progress',100*now/192+'%');
 $('lens3d').href='../port/index.html?lang='+root.lang+'&time='+(night?'night':'day')+(night&&now===192?'&align=1':'');
 // The quarter-second lands inside each hand-drawn pose even at a rounded key time.
 view.style.setProperty('--instant',(now+.25)+'s');
 if(armed&&following)placeLoupe();
 const key=playing?'stop':now===192?'repeat':'go';
 $('playback').querySelector('use').setAttribute('href','#'+key);
 speak($('playback'),tr(playing?'still':now===192?'again':'run'));
}
function tick(){
 clearTimeout(timer);
 if(!playing||document.hidden)return;
 const t=performance.now(),inc=Math.floor((t-last)/1000);
 if(inc>0){
   now=Math.min(192,now+inc);last+=inc*1000;
   if(now===192){playing=false;address()}
   dial();
 }
 if(playing)timer=setTimeout(tick,Math.max(16,1003-(t-last)));
}
function seek(t,play=false,record=true){
 now=Math.min(192,Math.max(0,Math.round(t)));
 playing=play&&now<192;last=performance.now();dial();tick();
 if(record)address();
}
function start(){seek(now===192?0:now,!playing)}
const print=()=>$(night?'reverse':'front').content.cloneNode(true);
function show(){
 root.dataset.time=night?'night':'day';
 $('night').setAttribute('aria-pressed',String(night));$('day').setAttribute('aria-pressed',String(!night));
 art.replaceChildren(print());
 following=true;
 if(armed)copy.replaceChildren(print());
 layer(pull);fit();read();dial();
}
function loupe(active,attend=true){
 armed=active;glass.hidden=!armed;$('lens').setAttribute('aria-pressed',String(armed));
 view.classList.toggle('glass-on',armed);
 if(active){following=true;copy.replaceChildren(print());view.tabIndex=0;if(attend)view.focus({preventScroll:true});layer(pull);fit()}
 else{copy.replaceChildren();view.removeAttribute('tabindex')}
 read();if(attend)address()
}
function point(e){
 if(!armed)return;
 if(following)follow(false);
 const box=view.getBoundingClientRect();
 probe=[(e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height].map(x=>Math.max(0,Math.min(1,x)));
 placeLoupe();
}
view.addEventListener('pointerdown',e=>{if(armed){view.setPointerCapture(e.pointerId);point(e)}});
view.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||e.movementX||e.movementY)point(e)});
view.addEventListener('dblclick',()=>{if(armed){follow(true);placeLoupe()}});
$('lens').onclick=()=>loupe(!armed);
for(const b of buttons)b.onclick=()=>{layer(b.dataset.pull);address()};
for(const t of ['day','night'])$(t).onclick=()=>{explicit=true;night=t==='night';show();address()};
$('lang').onclick=()=>{ru=!ru;read();dial();address()};
$('playback').onclick=start;
$('skip').onclick=()=>seek(reduce.matches?192:186,!reduce.matches);
rail.oninput=()=>seek(+rail.value,false,false);
rail.onchange=address;
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey)return;
 const key=e.key;
 if(key==='Escape'&&armed){loupe(false);$('lens').focus();return}
 if(e.target===rail)return;
 if(/^[123]$/.test(key)&&!e.repeat){layer(states[Number(key)-1]);address();return}
 if(e.code==='KeyF'&&armed){follow(true);placeLoupe();return}
 if(e.code==='KeyL'&&!e.repeat){loupe(!armed);return}
 if(e.code==='Space'&&!e.target.closest('button,a')){e.preventDefault();if(!e.repeat)start();return}
 if(!key.startsWith('Arrow'))return;
 if(armed){
   e.preventDefault();
   if(following)follow(false);
   const axis=key==='ArrowUp'||key==='ArrowDown'?1:0;
   probe[axis]=Math.max(0,Math.min(1,probe[axis]+(key==='ArrowUp'||key==='ArrowLeft'?-.035:.035)));placeLoupe()
 }else if(key==='ArrowLeft'||key==='ArrowRight'){e.preventDefault();seek(now+(key==='ArrowRight'?1:-1))}
});
document.addEventListener('visibilitychange',()=>{last=performance.now();tick()});
reduce.addEventListener('change',e=>{if(e.matches)seek(now,false,false)});
scheme.addEventListener('change',e=>{if(!explicit){night=e.matches;show()}});
new ResizeObserver(fit).observe(view);show();
if(query.get('lens')==='1')loupe(true,false);
last=performance.now();tick();
})();

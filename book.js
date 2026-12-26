/* A harbour with three paintings and six leaves. No storage, accounts or third-party requests. */
(() => {
'use strict';
const root = document.documentElement;
const $ = id => document.getElementById(id);
const all = selector => [...document.querySelectorAll(selector)];
const set = (node,text) => { node.textContent=text; };
const base = 'https://github.com/jointsome0-lgtm/';
const measured = 'sagents/blob/main/docs/measured.md#release-010-first-command';
const world = 'sagents/blob/main/examples/seaside-cafe.json';
const github = 'jointsome0-lgtm.github.io';
const dict = {
  title:['By the Sea','У моря'],
  round:['Walk the 3D harbour','Прогуляться по гавани в 3D'],
  press:['Pocket edition · in Russian','Карманное издание'],
  paperTitle:['A harbour in your pocket','Гавань в кармане'],
  booklet:['Print','Книжка'],
  bookOpen:['Read the Russian pocket edition','Читать карманное издание'],
  print:['One sheet of A4, one cut and eight pages. Print in landscape at actual size, on one side only. The code on the back brings you back to the pier after dark.','Один лист А4, один разрез и восемь страниц. Печатай с одной стороны в альбомной ориентации, в масштабе 100%. Код на обороте вернёт тебя на ночной пирс.'],
  readPDF:['Read · PDF','Читать PDF'],sheet:['Print · A4','Лист А4'],guideFold:['How to fold','Как сложить'],
  skip:['Skip to the projects','Перейти к проектам'],
  tide:['Time of day','Время суток'],
  noon:['12:50 · On the way to the café','12:50 · По дороге в кафе'],
  keeper:['21:33 · Inside the lighthouse','21:33 · На маяке'],
  keeperAlt:['Inside the lighthouse. A dark-haired figure in a red scarf and the cat watch the boat from behind the glass. On the sill, a brass key lies across a letter with a pawprint. The bronze bell hangs on the right.','Внутри маяка. Темноволосый смотритель в красном шарфе и кот следят за лодкой. На подоконнике латунный ключ прижимает письмо со следом лапы. Справа висит бронзовый колокол.'],
  replyShort:['“The ones that are in.”','«Для тех, что в порту».'],
  keeperName:['The keeper · 21:33','Смотритель · 21:33'], lens:['The lighthouse lens','Линза маяка'], key:['The keeper’s key','Ключ смотрителя'],
  box:['Agniv’s toolbox','Инструменты Agniv'], note:['Nina’s letter','Письмо Нины'],
  night:['21:40 · On the pier','21:40 · На пирсе'],
  projects:['Projects','Проекты'], links:['Links','Ссылки'],
  guide:['Explore','Карта'], hide:['Hide map','Скрыть'],
  places:['Places in the painting','Места на картине'],
  use:['Pick a building to turn the page, or ring the bronze bell. Use Explore to see the stops.','Нажми на здание, чтобы открыть главу. На бронзовом колоколе можно сыграть. Кнопка «Карта» покажет все места.'],
  start:['Read the story','Читать историю'],
  left:['Look left','Посмотреть налево'], right:['Look right','Посмотреть направо'],
  pan:['Swipe to explore','Листай вбок'],
  dayAlt:['At noon Oleg walks barefoot to Café Anchor. A black cat follows. A note showing a crossed-out fish is caught on the hull of the boat A-192.','Полдень. Олег босиком идёт в кафе «Якорь». За ним увязался чёрный кот. На борту лодки А-192 застряла записка с перечёркнутой рыбой.'],
  nightAlt:['At night the harbour lights come on. From the pier, Nina, Oleg and the cat watch the boat leave. Nina holds a second boat made of paper.','В порту зажглись огни. Нина, Олег и кот смотрят с пирса, как лодка уходит в море. В ладони у Нины ещё одна лодка, бумажная.'],
  fish:['“I’m really looking forward to that fish.”','«Как же мне хочется этой рыбы».'],
  letter:['“All the boats are in. Who do you keep the light on for?”','«Все лодки в порту. Для кого вы зажигаете маяк?»'],
  oleg:['Oleg · 12:50','Олег · 12:50'], nina:['Nina’s letter · 12:54','Из письма Нины · 12:54'],
  below:['Agniv’s projects','Проекты Agniv'],
  heading:['What really happened?','Что было на самом деле?'],
  origin:['Oleg is played by a language model. The wind, the 192-second walk and his private thought about lunch are all in the log. The cat, the letter and the next morning are ours.','Олега играет языковая модель. Ветер, 192 секунды дороги и мысль о рыбе есть в журнале запуска. Кота, письмо и следующее утро мы придумали.'],
  log:['Read the run log','Журнал запуска'], ink:['In ink','Тушь'],
  windPrint:['Follow the note · 3:12','Вслед за запиской · 3:12'],
  sailPrint:['Follow the boat · 3:12','Вслед за лодкой · 3:12'],
  world:['The café. One model plays several people, each with their own memories. The world knows the boat never left. Oleg doesn’t.','Кафе. Одна модель играет нескольких людей. У каждого своя память. Мир знает, что лодка не выходила в море. Олег не знает.'],
  mail:['The post office. Astra wrote as Nina, Opus answered as the keeper. Their letters really did travel between two sessions through a SQLite mailbox.','Почта. Astra писала за Нину, Opus отвечал за смотрителя. Письма и правда ходили между двумя сессиями через почтовый ящик в SQLite.'],
  fan:['The power station. After thirteen minutes without a request, the gateway can put a rented GPU to sleep. That’s where we got the cat’s waiting time.','Электростанция. Если запросов нет тринадцать минут, шлюз может отключить арендованный GPU. Отсюда мы и взяли время, которое пришлось прождать коту.'],
  made:['Story, art & code','История, рисунки и код'],wharf:['The world of sagents','Мир sagents'],paint:['Panoramas','Панорамы'],
  source:['Source','Исходники'],up:['Back to the pier ↑','К пирсу ↑'],still:['Pause the sea','Остановить волны'], waves:['Wake the sea','Оживить море'],
  pages:['Pages','Страницы'], close:['Close story','Закрыть историю'],prev:['Previous page','Предыдущая страница'],
  bell:['Ring bel · with sound','Позвонить в bel · со звуком'],
  ding:['The bell rings. The lighthouse signals A. The boat answers O.','Звон колокола. Маяк передаёт «А». Лодка отвечает «О».'],
  quiet:['The bell catches the light.','На колоколе вспыхнул блик.'],
  stillBell:['The bell rings.','Раздаётся звон.'],
  cat:['Follow the cat','За котом'], fishBoat:['Boat A-192','Лодка А-192'],
  pier:['On the pier','На пирсе'],paper:['Paper boat','Кораблик'], table:['A place for two','Столик на двоих'],
  dawn:['The next morning','Следующее утро'],
  return:['Back to the pier','Вернуться на пирс']
};
const pages=[
  {
    id:'cafe', img:'later-day', h:300, time:'12:50',
    name:['Café Anchor','Кафе «Якорь»'],
    alt:['An empty plate and a drawing of a fish crossed out in red. No fish today. A black paw reaches for the note.','На тарелке записка с перечёркнутой рыбой. «Сегодня рыбы нет». К ней тянется чёрная лапа.'],
    text:[
      ['Oleg left the beach to meet Nina for lunch. On the way he thought to himself:','Олег вышел с пляжа. В кафе его ждала Нина. По дороге он подумал:'],
      'fish',
      ['The walk took 192 seconds. The fishing boat had stayed in port. On his plate there was a slip of paper.','До кафе он дошёл за 192 секунды. Рыбацкая лодка так и стояла в порту. В тарелке лежала записка.']
    ],
    go:['Turn the note over','Перевернуть записку'], url:measured, source:['sagents · Oleg’s words','sagents · Мысли Олега']
  },
  {
    id:'post',img:'post-day',h:507,time:'12:54',
    name:['The post office','Почта'],
    alt:['Nina writes on the back. A red stamp comes down and the wind snatches the letter.','Нина пишет на обороте. Красный штемпель ударяет по бумаге, ветер подхватывает письмо.'],
    text:[
      ['Nina borrowed Raya’s pencil and wrote to the lighthouse keeper on the back of the slip.','Нина одолжила у Раи карандаш и написала на обороте письмо смотрителю маяка.'],
      'letter',
      ['The clerk had barely lifted the stamp when the wind collected the letter.','Почтальон ещё не успел поднять штемпель, а письмо уже летело по улице.']
    ],
    go:['Follow the letter','Вслед за письмом'],url:'harness-talk#try-an-exchange',source:['harness-talk · Our mailbox','harness-talk · Наша почта']
  },
  {
    id:'power',img:'power-day',h:507,time:'13:07',
    name:['The power station','Электростанция'],
    alt:['The slip flaps against a fan grille. The timer hits zero. A sooty pawprint lands on the paper.','Листок прилип к решётке вентилятора. Таймер дошёл до нуля. На бумаге остался след чёрной лапы.'],
    text:[
      ['Two streets uphill, the letter stuck to the cooling fan. A black cat sat down underneath.','Через две улицы письмо прилипло к решётке вентилятора. Внизу уселся чёрный кот.'],
      ['After thirteen minutes without a request the machine could go to sleep.','Если тринадцать минут не приходило ни одного запроса, машина засыпала.'],
      ['The cat could wait fourteen.','Кот мог подождать и четырнадцать.']
    ],
    go:['Climb the hill','Вверх по лестнице'],url:'simple-serving/blob/main/docs/runbook.md#running-the-gateway',source:['simple-serving · The 780-second timer','simple-serving · Таймер на 780 секунд']
  },
  {
    id:'light',img:'light-day',h:534,time:'16:59',
    name:['The lighthouse','Маяк'],
    alt:['A striped tower, a gate and a clock one minute short of five. The cat pushes the letter through.','Полосатая башня, калитка и часы. Без минуты пять. Кот просовывает письмо под калитку.'],
    text:[
      ['The lighthouse closed at five. The keeper had his key in the lock when a paw came through the gap under the gate.','В пять маяк закрывался для посетителей. Смотритель уже вставил ключ в замок, когда в щель под калиткой просунулась лапа.'],
      'letter'
    ],
    go:['Open the reply','Открыть ответ'],url:world,source:['sagents · Visiting hours','sagents · Часы посещения']
  },
  {
    id:'reply',img:'reply-day',h:373,time:'21:40',
    name:['Two boats','Две лодки'],
    alt:['A dark-haired keeper in a red scarf reads at the lighthouse lens. Nina folds a paper boat on the pier.','Темноволосый смотритель в красном шарфе у линзы маяка. На пирсе Нина складывает из письма кораблик.'],
    text:[
      ['>“The ones that are in. Nobody goes out without a light to come back to.”','>«Для тех, что в порту. Никто не выйдет в море, если на обратном пути ему не будет светить огонь».'],
      ['The answer came back on the same sheet. Nina folded it in half, then in half again.','Ответ вернулся на том же листке. Нина сложила его пополам. И ещё раз пополам.'],
      ['She watched one boat leave and held on to the other.','Проводила одну лодку взглядом, а другую оставила на ладони.']
    ],
    go:['The next morning','На следующее утро'],url:'harness-talk',source:['harness-talk · The reply','harness-talk · Ответ смотрителя']
  },
  {
    id:'morning',img:'later-night',h:300,time:null,
    name:['Breakfast','Завтрак'],
    alt:['The same table, now with a whole grilled fish, lemon and fennel. The paw reaches a little further.','Тот же столик. На тарелке жареная рыба с лимоном и фенхелем. Лапа тянется чуть дальше.'],
    text:[
      ['The boat was back before the café opened. Raya brought a grilled fish, a knife, a fork and a saucer.','Лодка вернулась ещё до открытия кафе. Рая принесла жареную рыбу, нож, вилку и блюдце.'],
      ['“I only ordered one,” Oleg said.','— Я заказывал на одного, — сказал Олег.'],
      ['“I know.”','— Я знаю.'],
      ['She put the saucer under the table.','И поставила блюдце под стол.']
    ],
    go:['Back to the pier','На пирс'],url:github,source:['By the Sea · How it was made','У моря · Как всё устроено']
  }
];
// Coordinates refer to objects in the three full drawings, not to the viewport.
const places=[
  {id:'cafe',day:[1209,435,189,195],night:[1130,475,185,145],keeper:[822,492,128,91]},
  {id:'post',day:[1340,524,84,96],night:[1386,511,92,115],keeper:[1055,777,223,126],keeperName:'note'},
  {id:'power',day:[1403,393,126,143],night:[1496,418,126,155],keeper:[929,414,97,89]},
  {id:'light',day:[1338,91,105,164],night:[1367,109,116,167],keeper:[127,287,249,470],keeperName:'lens'},
  {id:'reply',day:[857,531,155,293],night:[709,601,112,123],dayName:'pier',nightName:'paper',keeper:[536,416,332,385]},
  {id:'morning',day:[419,547,375,391],night:[236,496,194,188],dayName:'fishBoat',nightName:'fishBoat',keeper:[1477,375,140,121],keeperName:'fishBoat'},
  {id:'bell',day:[1657,213,140,208],night:[1634,351,143,288],keeper:[1615,260,146,289]},
];
const extras=[
  {id:'power',day:[961,735,92,138],night:[921,717,145,153],dayName:'cat',nightName:'cat',keeper:[790,666,139,215],keeperName:'cat'},
  {id:'post',day:[120,299,153,312],night:[631,634,119,180],dayName:'post',nightName:'letter'},
  {id:'cafe',day:[1569,636,269,181],night:[800,688,130,205],dayName:'table',nightName:'oleg'},
  {id:'light',keeper:[1202,786,68,94],keeperName:'key'},
  {id:'work',keeper:[1339,679,241,121],keeperName:'box'},
];
const reader=$('reader'), scroller=$('window'), painting=$('painting'), image=$('image');
let scene=root.dataset.time, ru=root.lang==='ru', guide=false;
let page=-1, previousFocus=null, returnHash='', clickRoute=false, shown=false;
const tr = item=>Array.isArray(item)?item[+ru]:dict[item]?.[+ru]||item;
const chapterIndex = hash=>pages.findIndex(x=>'#'+x.id===hash);
const icon = id => {
  const n = document.createElementNS('http://www.w3.org/2000/svg','svg');
  n.setAttribute('class','i'); n.setAttribute('aria-hidden','true');
  const use = document.createElementNS(n.namespaceURI,'use');use.setAttribute('href','#'+id);n.append(use);return n;
};
function clearTip() {$('hint').hidden=true}
function tip(elem, label) {
  const popup=$('hint');set(popup,label);popup.hidden=false;
  const area=scroller.getBoundingClientRect(), r=elem.getBoundingClientRect();
  const half=popup.offsetWidth/2+9;
  const x=Math.min(area.right-half, Math.max(area.left+half, r.x+r.width/2));
  const y=r.y-area.y+r.height/2;
  popup.style.left=(x-area.x+scroller.scrollLeft)+'px';
  popup.style.top=(y>72?y-popup.offsetHeight-31:y+32)+'px';
}
function showGuide(on) {
  guide=on;
  $('places').classList.toggle('guided', guide);
  $('key').hidden=!guide;
  $('guide').setAttribute('aria-expanded', String(guide));
  set($('guide').lastElementChild,tr(guide?'hide':'guide'));
  clearTip();
}
const widthRatio=()=>painting.clientWidth?scroller.clientWidth/painting.clientWidth:1;
// Keep the whole painted word on the awning and the tower above it in frame.
// On a phone that puts the walker on the left third, with room for the towel.
const initialView=()=>({day:Math.max(.514,.787-widthRatio()/2),night:.465,keeper:.333})[scene];
let aim=initialView(),oldWindow=0,oldPainting=0;
function seek(t, smooth=false) {
  aim=Math.min(1,Math.max(0,t));
  const x=t*painting.clientWidth-scroller.clientWidth/2;
  scroller.scrollTo({left:x,behavior:(smooth && window.sea.moving)?'smooth':'instant'});
}
function pan() {
  const knob=document.querySelector('.scrollbar span');
  const w=painting.clientWidth;
  if(!w)return;
  knob.style.width=(100*widthRatio())+'%';knob.style.left=(100*scroller.scrollLeft/w)+'%';
  const [a,b]=all('[data-pan]');
  a.disabled = scroller.scrollLeft<2;
  b.disabled = w-scroller.clientWidth-scroller.scrollLeft<2;
}
function setMotion(){set($('motion'),tr(window.sea.moving?'still':'waves'))}
async function ring() {
  // From the bell on the far right, give the mobile reader time to reach the lens.
  const delay=!reader.open && scene==='keeper' && widthRatio()<.94 ? .78 : 0;
  const sound=await window.sea.ring(delay);
  if(sound===undefined)return;
  set($('notice'),tr(!sound?'quiet':window.sea.moving?'ding':'stillBell'));
  if(reader.open){
    reader.classList.remove('chiming');void reader.offsetTop;
    reader.classList.add('chiming');clearTimeout(endNote);
    endNote=setTimeout(()=>reader.classList.remove('chiming'),2400);
    return;
  }
  signal(delay);
}
let panFrame=0, endNote;
function stopSignal(){
  cancelAnimationFrame(panFrame);panFrame=0;painting.classList.remove('sounding');
}
function signal(delay) {
  stopSignal();
  const moving=window.sea.moving;
  if(!moving)return;
  painting.classList.add('sounding');clearTip();
  const start=performance.now();
  const left=scroller.scrollLeft, width=painting.clientWidth, viewport=scroller.clientWidth;
  const place=x=>Math.max(0,Math.min(width-viewport,x/1774*width-viewport/2));
  const [from,to,end]=({
    day:[1488,449,908],night:[1488,362,803],keeper:[107,1457,582]
  })[scene].map(place);
  const pace=t=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,t)));
  // Keep the lamps in view on a phone. A finger on the paper always takes priority.
  function sail(ts){
    const t=(ts-start)/1000-delay;
    if(!window.sea.moving||t>7||reader.open||$('cinema').open||document.hidden)return stopSignal();
    if(viewport+.5<width) {
      const x=t<1.49 ? left+(from-left)*pace((t+delay)/(.37+delay))
                    : t<5.37 ? from+(to-from)*pace((t-1.49)/1.06)
                              : to+(end-to)*pace((t-5.37)/1.26);
      scroller.scrollLeft=x;
    }
    panFrame=requestAnimationFrame(sail);
  }
  panFrame=requestAnimationFrame(sail);
}
for (const event of ['pointerdown','touchstart','wheel','keydown','resize','pagehide'])window.addEventListener(event,stopSignal,{passive:true});
// Registration of the bell in the ink panel. Each print width uses a different cut.
function alignBell(){
  if(!reader.open||page!==3)return;
  const width=$('frame').clientWidth;
  const widths=[238,262,282,308,340,374,416,461,510];
  const cut=widths.reduce((a,b)=>width>=Math.floor((a+b)/2)?b:a);
  const height=534, mid=Math.floor(cut*.447), seam=Math.round(286+(cut-308)*.19);
  const scale=Math.min((seam-12)/451,(mid+4)/250);
  const fit=Math.min(1,width/cut);
  const cx=(mid+10)/2+(193-209)*scale,cy=(seam+7)/2+(239-229)*scale;
  $('tap').style.left=(width/2+fit*(cx-cut/2))+'px';
  $('tap').style.top=(height/2+fit*(cy-height/2))+'px';
}
function visit(id) {
  clearTip();
  if(id==='bell'){ring();return}
  if(id==='work'){$('work').scrollIntoView({behavior:window.sea.moving?'smooth':'instant'});return}
  enter(pages.findIndex(x=>x.id===id));
}
function placeButton(place, number, inArt) {
  const button=document.createElement('button'), badge=document.createElement('span');
  const time=scene;
  const [x,y,w,h]=place[time], {id}=place;
  const label=tr(id==='bell'?'bell':place[time+'Name']==='post'?pages[1].name:place[time+'Name']||pages[number].name);
  button.type='button';button.dataset.id=id;button.setAttribute('aria-label',label);
  if(id!=='bell' && id!=='work') button.setAttribute('aria-haspopup','dialog');
  if(id==='bell') badge.append(icon('bell'));
  else set(badge,String(number+1));
  badge.setAttribute('aria-hidden','true');
  if (inArt) {
    button.className='spot';
    button.style.setProperty('--x',(100*x/1774)+'%');button.style.setProperty('--y',(100*y/887)+'%');
    button.style.setProperty('--w',(100*w/1774)+'%');button.style.setProperty('--h',(100*h/887)+'%');
    if(number>=0)button.append(badge);
    else {button.classList.add('extra');button.tabIndex=-1}
    button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')tip(button,label)});
    button.addEventListener('pointerleave',clearTip);
    button.addEventListener('focus',()=>{if(button.matches(':focus-visible')){seek(x/1774);tip(button,label)}});
    button.addEventListener('blur',clearTip);
  } else button.append(badge, document.createTextNode(label));
  button.addEventListener('click',()=>visit(id));
  return button;
}
function drawTown(){
  $('places').replaceChildren(...places.map((p,i)=>placeButton(p,i,true)),...extras.filter(p=>p[scene]).map(p=>placeButton(p,-1,true)));
  $('key').replaceChildren(...places.map((p,i)=>placeButton(p,i,false)));
  showGuide(guide);
  const [quote,by]=({day:['fish','oleg'],night:['letter','nina'],keeper:['replyShort','keeperName']})[scene];
  set($('quote'),tr(quote));set($('who'),tr(by));
  image.alt=tr(scene+'Alt');
  $('round').href='port/index.html?lang='+root.lang+'&time='+(scene==='keeper'?'night&view=light':scene);
  const print='ink/index.html?lang='+root.lang+'&time='+(scene==='day'?'day':'night');
  $('print-room').href=print;
  $('moving-print').href=print+'&lens=1';
  set($('moving-print').querySelector('span'),tr(scene==='day'?'windPrint':'sailPrint'));
  all('.moment').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.hour===root.dataset.time)));
  scroller.setAttribute('aria-describedby','use');
  document.querySelector('meta[name="theme-color"]').content=scene!=='day'?'#0a1928':'#fbf7ed';
}


function updateAddress(kind, value){
  // file: deployments can have unique origins; the painting also works without URL writes.
  if(location.protocol==='file:')return;
  const u=new URL(location.href);
  u.searchParams.set(kind,value);
  if(kind==='time' && /^#(day|night|keeper)$/.test(u.hash))u.hash='';
  history.replaceState(history.state,'',u);
}
let timeChosen=/^#(night|day|keeper)$/.test(location.hash)||new URLSearchParams(location.search).has('time');
let nextTime=0;
// Keep just the old view through this window, never a snapshot of the page or dialog.
function dissolve(){
  const old=document.createElement('div'), pane=scroller.getBoundingClientRect();
  old.className='exposure';old.setAttribute('aria-hidden','true');
  Object.assign(old.style,{left:scroller.offsetLeft+'px',width:pane.width+'px',height:pane.height+'px'});
  const copy=document.createElement('div'), picture=new Image(), mark=painting.querySelector('.bell-script');
  copy.className='painting';copy.style.width=painting.getBoundingClientRect().width+'px';
  copy.style.left=-scroller.scrollLeft+'px';copy.dataset.print=scene;
  picture.className='panorama';picture.alt='';picture.src=image.currentSrc||image.src;
  copy.append(picture,mark.cloneNode());old.append(copy);$('harbour').append(old);
  const clip=old.animate([{opacity:1},{opacity:0}],{duration:355,easing:'ease-in-out'});
  clip.finished.then(()=>old.remove(),()=>old.remove());
}
async function setCover(time, user=false) {
  stopSignal();
  const rev=++nextTime;
  const dest='art/'+time+'.webp';
  if(user)timeChosen=true;
  if(image.hasAttribute('src') && image.getAttribute('src')!==dest) {
    const tmp=new Image();tmp.src=dest;
    try{await tmp.decode()}catch{if(rev===nextTime)set($('notice'),ru?'Рисунок не загрузился.':'The painting failed to load.');return}
  }
  if(rev!==nextTime)return;
  if(user && time!==scene && window.sea.moving && !reader.open && image.animate)dissolve();
  if(user)updateAddress('time',time);
  const changed=scene!==time||!image.hasAttribute('src');
  scene=time;root.dataset.time=time;
  if(changed){image.src=dest;window.sea.shift(scene)}
  drawTown();
  if(changed || user)seek(initialView());
  pan();
}
function language(){
  root.lang=ru?'ru':'en';
  document.title=tr('title')+' — Agniv';
  for(const el of all('[data-t]'))set(el,tr(el.dataset.t));
  for(const el of all('[data-label]'))el.setAttribute('aria-label',tr(el.dataset.label));
  for(const el of all('[data-title]'))el.title=tr(el.dataset.title);
  set($('lang'),ru?'EN':'RU');$('lang').lang=ru?'en':'ru';$('lang').title=ru?'English':'Русский';
  $('fold').href='print/'+(ru?'fold':'fold-en')+'.svg';
  drawTown();setMotion();pan();document.dispatchEvent(new Event('harbourlanguage'));
}
function leave(redirect=false){
  if(reader.open)reader.close();
  page=-1;
  if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true});
  else if(previousFocus)$('start').focus({preventScroll:true});
  previousFocus=null;
  if(redirect) {
    showGuide(false);setCover('night',true);
    window.scrollTo({top:0,behavior:'instant'});
  }
}
function closeBook(toPier=false) {
  if(reader.open) {
    if(clickRoute && history.state?.book && !toPier) {
      history.back();
    } else {
      history.replaceState(null,'',returnHash||'#');
      leave(toPier);clickRoute=false;
    }
  }
}
function openPage(n,focus=true) {
  if(n<0||n>=pages.length)return;
  stopSignal();
  const leaf=pages[n];
  page=n;
  $('tap').hidden=$('play').hidden=leaf.id!=='light';
  $('souvenir-link').hidden=leaf.id!=='morning';
  reader.classList.remove('chiming');
  if(!reader.open){
    previousFocus=document.activeElement;
    reader.showModal();
  }
  const body=reader.querySelector('.book');
  body.classList.remove('turn');
  set($('number'),String(page+1).padStart(2,'0')+' / 06');
  const nav=$('index');
  nav.replaceChildren(...pages.map((p,i)=>{
    const b=document.createElement('button');
    b.type='button';
    b.setAttribute('aria-label',(i+1)+' · '+tr(p.name));b.title=tr(p.name);
    if(i===n)b.setAttribute('aria-current','page');
    b.addEventListener('click',()=>enter(i));return b;
  }));
  set($('clock'),leaf.time || tr('dawn'));
  set($('chapter'),tr(leaf.name));
  const frame=$('frame');
  reader.style.setProperty('--img',leaf.h+'px');
  frame.alt=tr(leaf.alt);frame.height=leaf.h;frame.src='story/'+leaf.img+'.svg';
  $('copy').replaceChildren(...leaf.text.map(raw=>{
    const t=tr(raw), quote=typeof raw==='string'||t.startsWith('>');
    const p=document.createElement(quote?'blockquote':'p');
    set(p,t.replace(/^>/,''));return p;
  }));
  $('footnote').href=base+leaf.url;set($('footnote').firstElementChild,tr(leaf.source));
  $('prev').disabled=n===0;set($('next').firstElementChild,tr(leaf.go));
  reader.scrollTop=0;
  if(focus)$('chapter').focus({preventScroll:true});
  void body.offsetTop;body.classList.add('turn');alignBell();
  if(n<pages.length-1){
    const cache=new Image();cache.src='story/'+pages[n+1].img+'.svg';
  }
}
function enter(n){
  if(n<0||n>=pages.length)return;
  const hash='#'+pages[n].id;
  if(!reader.open){
    returnHash=location.hash;
    history.pushState({book:true},'',hash);clickRoute=true;
  }else history.replaceState({book:true},'',hash);
  openPage(n);
}
function route(){
  const n=chapterIndex(location.hash);
  if(n>=0){if(n!==page)openPage(n);return}
  if(reader.open)leave();
  if(/^#(day|night|keeper)$/.test(location.hash)){
    timeChosen=true;setCover(location.hash.slice(1));
  }
}
function turn(delta) {
  if(page+delta===pages.length)closeBook(true);
  else if(page+delta>=0)enter(page+delta);
}
new ResizeObserver(alignBell).observe($('frame'));
$('tap').addEventListener('click',ring);
$('play').addEventListener('click',ring);
$('souvenir-link').addEventListener('click',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;
 e.preventDefault();history.replaceState(null,'','#paper');leave();clickRoute=false;
 $('paper').scrollIntoView({block:'start',behavior:'instant'});
});
$('prev').addEventListener('click',()=>turn(-1));
$('next').addEventListener('click',()=>turn(1));
$('shut').addEventListener('click',()=>closeBook());
reader.addEventListener('cancel',e=>{e.preventDefault();closeBook()});
reader.addEventListener('click',e=>{
  const r=reader.getBoundingClientRect();
  if(e.target===reader && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))closeBook();
});
$('start').addEventListener('click',()=>enter(0));
$('guide').addEventListener('click',()=>showGuide(!guide));
$('motion').addEventListener('click',()=>window.sea.motion(!window.sea.moving));
document.addEventListener('waterchange',setMotion);
$('lang').addEventListener('click',()=>{ru=!ru;language();updateAddress('lang',root.lang)});
for(const b of all('[data-hour]'))b.addEventListener('click',()=>setCover(b.dataset.hour,true));
for(const b of all('[data-pan]'))b.addEventListener('click',()=>{
 const delta=+b.dataset.pan;
 seek((scroller.scrollLeft+scroller.clientWidth*(.5+.7*delta))/painting.clientWidth,true);
});
scroller.addEventListener('scroll',()=>{
  if(widthRatio()<.98&&oldWindow===scroller.clientWidth&&oldPainting===painting.clientWidth)
    aim=(scroller.scrollLeft+oldWindow/2)/oldPainting;
  pan();if(!document.activeElement?.matches('.spot:focus-visible'))clearTip();
},{passive:true});
// When a phone rotates, keep the object the reader was looking at, not a stale pixel offset.
const framing=new ResizeObserver(()=>{
  if(oldWindow!==scroller.clientWidth||oldPainting!==painting.clientWidth){
    oldWindow=scroller.clientWidth;oldPainting=painting.clientWidth;
    seek(aim);pan();
  }
});
framing.observe(scroller);framing.observe(painting);
document.addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||e.isComposing||$('cinema').open)return;
  if(reader.open) {
    if(e.key==='7'&&page===3&&!e.repeat){ring();return}
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();turn(e.key==='ArrowRight'?1:-1);
    }
    return;
  }
  if(e.repeat)return;
  if(e.key==='Escape')showGuide(false);
  if(e.key==='7'&&$('harbour').getBoundingClientRect().bottom>0)ring();
});
window.addEventListener('popstate',route);
window.addEventListener('hashchange',route);
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',e=>{if(!timeChosen)setCover(e.matches?'night':'day')});
language();
setCover(scene);route();
image.addEventListener('load',()=>{
  if(shown)return;
  shown=true;
  if(navigator.connection?.saveData)return;
  const other=new Image();other.fetchPriority='low';other.src='art/'+(scene==='night'?'day':'night')+'.webp';
});
})();

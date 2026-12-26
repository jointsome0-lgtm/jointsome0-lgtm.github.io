/* The little cinema uses no embedded player. The reels stay off the wire until play. */
(() => {
'use strict';
const $=id=>document.getElementById(id);
const cinema=$('cinema'), screen=$('projector'), film=$('movie'), opener=$('watch');
const poster=$('first-frame'), start=$('run-film'), bar=$('scrub');
const save=$('save-film'), mute=$('audio'), expand=$('expand');
let ru,started=false,position=0,back='',revision=0,requested=false;
const line=(en,rus)=>ru?rus:en;
function label(target,text){target.setAttribute('aria-label',text);target.title=text}
function symbol(button,id){button.querySelector('use').setAttribute('href','#'+id)}
function time(seconds){
  const sec=Math.min(48,Math.max(0,Math.floor(seconds||0)));
  return '0:'+String(sec).padStart(2,'0');
}
// Readable type even with a vertical phone. The words and timings match the baked-in English and Russian reels.
const cues=[
  [0,"Олег шёл на встречу с Ниной и думал:","On his way to meet Nina, Oleg thought,"],
  [2.12,"«Как же мне хочется этой рыбы».","“I’m really looking forward to that fish.”"],
  [5,"Вместо рыбы в тарелке лежала записка.","There was a slip of paper on his plate."],
  [9,"Нина написала на обороте: «Все лодки в порту.","On the back Nina wrote, “All the boats are in."],
  [11.45,"Для кого вы зажигаете маяк?»","Who do you keep the light on for?”"],
  [14.5,"Через тринадцать минут машина уснула.","After thirteen minutes, the machine fell asleep."],
  [17.11,"Кот мог подождать и четырнадцать.","The cat could wait fourteen."],
  [19.25,"До закрытия оставалась минута.","One minute until closing time."],
  [23,"«Для тех, что в порту.","“The ones that are in."],
  [25.24,"Никто не выйдет в море, если на обратном пути","Nobody goes out without a light"],
  [27.81,"ему не будет светить огонь».","to come back to.”"],
  [30,"Нина сложила ответ вдвое. Потом ещё раз.","Nina folded the reply in half. Then in half again."],
  [33.75,"Одну лодку она проводила взглядом.","She watched one boat leave."],
  [35.97,"Другую оставила на ладони.","She kept the other in the palm of her hand."],
  [38.25,"— Я заказывал на одного.","“I only ordered one.”"],
  [40.59,"— Я знаю.","“I know.”"]
];
function subtitle(t){
  const rail=$('screen-caption');
  const show=started&&poster.hidden&&t<43;
  const text=show?cues.findLast(c=>c[0]<=t)?.[ru?1:2]:'GPT-6.3 Astra × Claude Opus 5.6 Max';
  rail.className=show?(t<22?'cue light':'cue'):'credit';
  if(rail.firstElementChild.textContent!==text)rail.firstElementChild.textContent=text||'';
}
function paint() {
  const t=film.readyState ? film.currentTime : position;
  subtitle(t);bar.value=t;bar.style.setProperty('--played',Math.min(100,t/48*100)+'%');
  const tag=time(t);
  $('elapsed').textContent=tag;
  bar.setAttribute('aria-valuetext',tag+' / 0:48');
}
function transport(){
  const paused=!started||film.paused||film.ended;
  symbol(start,paused?'triangle':'pause');
  label(start,paused?line('Play','Смотреть'):line('Pause','Пауза'));
  symbol(mute,film.muted?'silent':'speaker');
  label(mute,film.muted?line('Unmute','Включить звук'):line('Mute','Выключить звук'));
  symbol(expand,document.fullscreenElement?'small':'wide');
  label(expand,document.fullscreenElement?line('Exit full screen','Выйти из полноэкранного режима'):line('Full screen','На весь экран'));
  expand.hidden=!document.fullscreenEnabled&&!film.webkitEnterFullscreen;
  paint();
}
function copy(){
  const language=ru?'ru':'en';
  save.href='film/'+(ru?'bel':'bel-en')+'.mp4';save.hreflang=language;
  save.download=ru?'u-morya.mp4':'by-the-sea.mp4';
  film.lang=language;cinema.lang=language;
  const other=$('translation');
  other.lang=ru?'en':'ru';other.textContent=ru?'EN':'RU';
  label(other,ru?'English version':'Русская версия');
  label(save,line('Save the film · MP4','Сохранить фильм · MP4'));
  label($('exit-film'), line('Close film','Закрыть фильм'));
  label(bar,line('Position','Позиция в фильме'));
  const title=line('By the Sea','У моря');
  $('film-title').textContent=title;
  label(film,title+' · GPT-6.3 Astra × Claude Opus 5.6 Max');
  label(poster,line('Play the film with sound','Смотреть фильм со звуком'));
  transport();
}
function localise(){
  ru=document.documentElement.lang==='ru';
  opener.href='#film';
  label(opener,line('Watch the short film with sound · 48 seconds','Смотреть фильм со звуком · 48 секунд'));
  if(!cinema.open)copy();
}
function message(text=''){
  $('film-message').textContent=text;$('film-message').hidden=!text;
}
function play(){
  const id=revision;
  film.play().catch(err=>{
    if(id!==revision||!cinema.open||err.name==='AbortError')return;
    if(err.name==='NotAllowedError'){
      poster.hidden=false;poster.focus({preventScroll:true});
    }else message(line('Use the download link to watch the film.','Скачай фильм по стрелке вверху.'));
    transport();
  });
}
function project(run,focus=false){
  if(!started){
    started=true;message();film.preload='auto';
    if(film.getAttribute('src')!==save.getAttribute('href'))film.src=save.getAttribute('href');
    film.currentTime=position;
    if(!run)film.load();
  }
  if(focus||document.activeElement===poster)start.focus({preventScroll:true});
  if(run)play();
  else film.pause();
  if(film.readyState>=2)poster.hidden=true;
  transport();
}
function toggle(){project(!started||film.paused||film.ended,true)}
function show(run=false){
  if(cinema.open)return;
  localise();
  $('film-poster').src='art/keeper.webp';
  position=0;started=false;poster.hidden=false;
  message();transport();cinema.showModal();
  if(run)project(true,true);
}
function hide(){
  if(!cinema.open)return;
  revision++;film.pause();started=false;cinema.close();
  film.removeAttribute('src');film.preload='none';film.load();position=0;
  if(requested){opener.focus({preventScroll:true});requested=false}
}
function close(){
  if(history.state?.screen&&requested)history.back();
  else{history.replaceState(null,'',back||'#');hide()}
}
function route(){
  if(location.hash==='#film')show();
  else hide();
}
opener.addEventListener('click',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();back=location.hash;requested=true;
  history.pushState({screen:true},'','#film');show(true);
});
cinema.addEventListener('cancel',e=>{e.preventDefault();close()});
cinema.addEventListener('click',e=>{if(e.target===cinema)close()});
$('exit-film').addEventListener('click',close);
start.addEventListener('click',toggle);
poster.addEventListener('click',()=>project(true,true));
film.addEventListener('click',toggle);
$('translation').addEventListener('click',()=>{
  const run=started&&!film.paused;
  position=started?Math.min(film.currentTime,47.97):0;
  ru=!ru;revision++;copy();
  if(started){started=false;film.pause();project(run)}
});
mute.addEventListener('click',()=>{film.muted=!film.muted});
bar.addEventListener('input',()=>{
  position=+bar.value;
  if(started&&film.readyState)film.currentTime=position;
  else if(!started)project(false);
  paint();
});
expand.addEventListener('click',async()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else if(screen.requestFullscreen && document.fullscreenEnabled)await screen.requestFullscreen();
    else if(film.webkitEnterFullscreen){project(true);film.webkitEnterFullscreen()}
  }catch{message(line('Open the MP4 to view it full screen.','Открой MP4, чтобы посмотреть на весь экран.'))}
  transport();
});
film.addEventListener('loadedmetadata',()=>{
  if(started)film.currentTime=position;
});
film.addEventListener('loadeddata',()=>{if(started){poster.hidden=true;message();paint()}});
film.addEventListener('playing',()=>{poster.hidden=true;message();paint()});
film.addEventListener('timeupdate',paint);
film.addEventListener('seeked',paint);
if(film.requestVideoFrameCallback){
  const update=(_,frame)=>{if(started)subtitle(frame.mediaTime);film.requestVideoFrameCallback(update)};
  film.requestVideoFrameCallback(update);
}
film.addEventListener('error',()=>{
  if(cinema.open&&started)message(line('Could not load the film. Try the download above.','Не удалось открыть фильм. Попробуй скачать его по стрелке вверху.'));
});
for(const event of ['play','pause','ended','volumechange'])film.addEventListener(event,transport);
document.addEventListener('fullscreenchange',transport);
cinema.addEventListener('keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey||e.isComposing)return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();
    position=Math.min(48,Math.max((started?film.currentTime:position)+(e.key==='ArrowRight'?5:-5),0));
    if(!started)project(false);else film.currentTime=position;
    paint();
  }
  if(e.repeat)return;
  if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();toggle()}
  if(e.code==='KeyK')toggle();
  if(e.code==='KeyM')mute.click();
  if(e.code==='KeyF')expand.click();
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&cinema.open)film.pause()});
document.addEventListener('harbourlanguage',localise);
window.addEventListener('hashchange',route);window.addEventListener('popstate',route);
window.addEventListener('pagehide',()=>film.pause());
localise();route();
})();

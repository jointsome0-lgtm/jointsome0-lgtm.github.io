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
let resonator,ticket=0;
export async function bronze(){
  try{
    const Audio=window.AudioContext||window.webkitAudioContext;
    const key=++ticket;
    resonator ||= new Audio();
    if(resonator.state!=='running')await resonator.resume();
    sound(resonator,resonator.currentTime+.011);
    setTimeout(()=>{if(ticket===key&&resonator.state==='running')resonator.suspend().catch(()=>{})},7460);
    return true
  }catch{return false}
}
export function signals(t){
  const flag=seq=>seq.reduce((k,[a,b])=>k+Math.max(0,Math.min(1.,(t-a)*24.,(b-t)*24.)),0);
  return {signal:flag([[.32,.56],[.84,1.56]]),cabin:flag([[2.36,3.08],[3.42,4.14],[4.48,5.2]]),bell:.36*Math.exp(-t*1.17)*Math.sin(5.34*t)}
}

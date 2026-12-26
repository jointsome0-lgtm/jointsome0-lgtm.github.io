/* The printer uses one ink and a second pass for the postmark. Nothing leaves
 * the browser. The photograph on the left is another view of the WebGL scene. */
const TAU=Math.PI*2;
const mark=(c,x,y,r)=>{c.beginPath();c.arc(x,y,r,0,TAU)};
function circle(c,x,y,r,fill){
  mark(c,x,y,r);
  if(fill){c.fillStyle=fill;c.fill()}else c.stroke()
}
function stroke(c,d,w=1){
  c.lineWidth=w;c.stroke(new Path2D(d))
}
function engrave(c,id,d){
  const [ink,light]=d.colour,stock='#fff3d7';
  c.save();c.translate(179,58);c.rotate(.093);
  c.lineCap='round';c.lineJoin='round';
  const paper=new Path2D();
  paper.rect(-39,-47,78,94);
  const hole=(x,y)=>{paper.moveTo(x+1.76,y);paper.arc(x,y,1.74,0,TAU)};
  for(let y=-43;y<=43;y+=5.375){hole(-39,y);hole(39,y)}
  for(let x=-35;x<=35;x+=5){hole(x,-47);hole(x,47)}
  c.save();c.fillStyle='#271a1142';c.fillRect(-38.9,-46.1,78,94);c.restore();
  c.save();c.beginPath();c.rect(-39,-47,78,94);c.clip();c.fillStyle=stock;c.fill(paper,'evenodd');c.restore();
  c.fillStyle=ink;c.fillRect(-35,-43,70,86);
  c.strokeStyle=light;c.lineWidth=.64;c.strokeRect(-32.8,-40.8,65.6,81.6);
  c.fillStyle=stock;c.textAlign='center';c.textBaseline='middle';
  c.font='bold 7px Georgia,serif';c.fillText('A  G  N  I  V',0,-33.25);
  for(const s of [-1,1]){
    c.save();c.scale(s,1);
    stroke(c,'M20 -33h9 M24 -35.4v4.8 M5 32h20 M17 35h8 M23 29v8',.69);
    stroke(c,'M19 -26H30V-16 M23 -24H28V-21 M19 23H30V13 M23 21H28V18',.94);
    c.restore()
  }
  c.fillStyle=stock;c.font='700 10px Georgia,serif';c.fillText(['I','II','III'][id],0,33);
  c.translate(0,-1.5);
  circle(c,0,0,25.45,light);c.strokeStyle=stock;c.lineWidth=1.02;circle(c,0,0,27.15);
  c.save();mark(c,0,0,25.25);c.clip();
  c.strokeStyle=ink;c.lineWidth=.48;c.globalAlpha=.58;
  for(let y=-26;y<26;y+=2.14)stroke(c,'M-28 '+y+'q12 -.9 27 0 t29 0',.45);
  c.restore();
  c.strokeStyle=ink;c.lineWidth=.76;circle(c,0,0,23.8);
  if(id===0){
    // The sign of the Anchor, with its stock, crown, flukes and a coil of rope.
    stroke(c,'M0 -9V15 M-10 -5H10 M-16 4Q-13 14 0 16Q13 14 16 4',3.15);
    c.lineWidth=2.22;circle(c,0,-13.7,3.92);
    c.fillStyle=ink;c.fill(new Path2D('M-18 9L-17 .32L-10 5Z M18 9L17 .32L10 5Z M-2.3 14L0 19L2.4 14Z'));
    c.strokeStyle=stock;stroke(c,'M-7 -5Q-11 .2 -1 2T6 10Q5 14 -5 12',2.65);
    c.strokeStyle=ink;stroke(c,'M-7 -5Q-11 .2 -1 2T6 10Q5 14 -5 12',1.25);
  }else if(id===1){
    c.rotate(-.17);
    c.fillStyle=stock;c.fillRect(-17,-10.8,34,21.6);
    c.lineWidth=1.69;c.strokeRect(-17,-10.8,34,21.6);
    stroke(c,'M-16 -9.8L0 2L16 -9.8 M-16.3 10L-4.7 -.9 M16.3 10L4.7 -.9',1.35);
    circle(c,0,1.31,4.8,ink);c.strokeStyle=light;c.lineWidth=.57;circle(c,0,1.31,3.57);
    stroke(c,'M-1.27 -.34v3.2 m2.54 -3.2v3.2 M-1.24 1.24h2.48',.83)
  }else{
    circle(c,0,0,20.64,ink);c.fillStyle=light;
    for(let j=0;j<6;j++){
      c.fill(new Path2D('M-1 -3Q-4 -8 -11 -13 Q-5 -19 1 -18Q2 -12 4 -3Z'));
      c.rotate(TAU/6)
    }
    circle(c,0,0,4.56,ink);circle(c,0,0,3.11,stock);
    c.strokeStyle=stock;c.lineWidth=.6;circle(c,0,0,19.3)
  }
  c.restore()
}

export function stamp(canvas,id,d,lang,night=false){
  const c=canvas.getContext('2d');
  c.save();c.setTransform(canvas.width/230,0,0,canvas.height/116,0,0);c.clearRect(0,0,230,116);
  engrave(c,id,d);
  c.translate(79,58);c.rotate(-.101);
  c.lineJoin='round';c.lineCap='round';
  c.strokeStyle=c.fillStyle=night?'#f2c288':'#94402f';
  c.globalAlpha=.85;
  c.lineWidth=1.46;circle(c,0,0,33.6);c.lineWidth=.68;circle(c,0,0,31.31);
  stroke(c,'M-30 -9.8H30M-30 9.8H30',1.1);
  c.font='bold 15px Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillText(d.at,0,.7);
  c.font='bold 7px Georgia,serif';c.fillText(lang?'У  М О Р Я':'B Y   T H E   S E A',0,-17.6);
  c.font='bold 9px Georgia,serif';c.fillText('A  ×  O',0,18);
  for(let i=-2;i<3;i++){
    const y=i*6.6;
    stroke(c,'M34 '+y+'q8 -4.88 17 0t17 0t17 0t17 0',1.13);
    stroke(c,'M-36 '+y+'q-9 4.88 -17 0t-17 0',1.13);
  }
  c.restore()
}

function lines(ctx,value,max){
  const out=[];let line='';
  for(const word of value.split(' ')){
    const s=line?line+' '+word:word;
    if(line&&ctx.measureText(s).width>max){out.push(line);line=word}
    else line=s
  }
  out.push(line);return out
}

export function keepsake(frame,id,d,lang,clock,night){
  const sheet=document.createElement('canvas');sheet.width=2160;sheet.height=1440;
  const c=sheet.getContext('2d'),left=1208,right=2081,w=right-left;
  const paper=night?'#101e2b':'#fcf3dc',ink=night?'#fff1d1':'#192d3f',accent=night?d.colour[1]:d.colour[0];
  c.fillStyle=paper;c.fillRect(0,0,2160,1440);
  c.drawImage(frame,46,55,1064,1330);
  c.strokeStyle=night?'#a19278':'#94856b';c.lineWidth=2;c.strokeRect(38,47,1080,1346);
  const stampFace=document.createElement('canvas');stampFace.width=1150;stampFace.height=580;
  stamp(stampFace,id,d,lang,night);
  c.drawImage(stampFace,1530,72,575,290);
  c.fillStyle=accent;c.font='600 26px system-ui,sans-serif';
  c.fillText((lang?'У МОРЯ':'BY THE SEA')+'   /   '+clock,left,193);
  c.font='500 26px system-ui,sans-serif';
  c.fillText((lang?'ОТКРЫТКА':'POSTCARD')+'   0'+(id+1),left,243);
  c.font='400 38px system-ui,sans-serif';const note=lines(c,d.note[lang],w);
  c.font='600 57px Marina,Georgia,serif';const quoted=lines(c,d.quote[lang],w-8);
  const drop=Math.min(96,(1086-586-quoted.length*66-45-(note.length-1)*56)*.58);
  c.fillStyle=ink;c.font='600 94px Marina,Georgia,serif';c.fillText(d.name[lang],left,468+drop,w);
  c.fillStyle=accent;c.font='600 57px Marina,Georgia,serif';
  let y=586+drop;
  for(const s of quoted){c.fillText(s,left,y);y+=66}
  c.fillStyle=ink;c.font='400 38px system-ui,sans-serif';y+=45;
  for(const s of note){c.fillText(s,left,y);y+=56}
  c.font='600 34px system-ui,sans-serif';c.fillStyle=accent;
  c.fillText('github.com/jointsome0-lgtm/'+d.key,left,1166,w);
  c.beginPath();c.moveTo(left,1236);c.lineTo(right,1236);c.stroke();
  c.fillStyle=ink;c.font='600 33px system-ui,sans-serif';
  c.fillText('GPT-6.3 Astra  ×  Claude Opus 5.6 Max',left,1317);
  c.fillStyle=accent;c.font='500 26px system-ui,sans-serif';
  c.fillText('sagents   /   Agniv',left,1372);c.textAlign='right';c.fillText('Three.js',right,1372);
  return sheet
}

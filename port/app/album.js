/* A small alternate press for WebViews without WebGL. Its three lenses
   were exposed in the workshop. No displacement, zoom or synthetic motion. */
export function showPlate(frame,img,theme,view){
  const ratio=frame.clientWidth/Math.max(1,frame.clientHeight);
  const roll=ratio<.94?'tall':ratio<1.61?'folio':'wide';
  const aspect={tall:880/1210,folio:1.2,wide:2}[roll];
  // Keep A-192 and the lantern in view. Letterbox very long screens.
  img.dataset.roll=roll;
  img.style.objectFit=ratio/aspect<.883||ratio/aspect>1.19?'contain':'cover';
  const url=view==='pier'&&roll==='wide'?(theme==='sunset'?'dusk':theme)+'.webp':'plates/'+roll+'-'+view+'-'+theme+'.webp';
  if(img.getAttribute('src')!==url)img.src=url
}

// A tap on the street opens the book at the nearest house, even if the
// print has side margins. The live port, in contrast, uses real ray hits.
export function startAt(img,x){
  const {width,height,left}=img.getBoundingClientRect(),aspect=img.naturalWidth/(img.naturalHeight||1);
  const paper=(img.style.objectFit==='cover'?Math.max:Math.min)(height*aspect,width);
  const u=(x-left-width*.5)/paper+.5;
  const [post,station]={tall:[.485,.67],folio:[.48,.66],wide:[.58,.777]}[img.dataset.roll];
  return u<post?0:u<station?1:2
}

let latest;
// A slow download must not overwrite the next page if you turn quickly.
export function develop(canvas,n,theme,done){
  const photo=latest=new Image();
  canvas.width=1064;
  const c=canvas.getContext('2d',{alpha:false});
  if(!c){done(false,false);return}
  photo.onerror=()=>{if(photo===latest)done(false,false)};
  photo.onload=()=>{
    if(photo!==latest)return;
    c.drawImage(photo,0,0,canvas.width,canvas.height);
    // Under file: a browser may permit viewing but not re-exporting a local
    // photograph. Don't offer a download the browser cannot make.
    let printable=true;
    try{c.getImageData(0,0,1,1)}catch{printable=false}
    done(true,printable)
  };
  photo.src='plates/post-p'+n+'-'+theme+'.webp'
}

import * as T from 'three';
import {lightroom} from './light.js';
import {open,underway} from './geometry.js';
import {grain,atmosphere} from './sky.js';
import {objects} from './studio.js';

const sea=-1.30;
const vec=(x,y,z)=>new T.Vector3(x,y,z);
const U=props=>Object.fromEntries(Object.entries(props).map(([k,value])=>[k,{value}]));
export async function harbour(canvas){
 const r=new T.WebGLRenderer({canvas,alpha:false,antialias:true,stencil:false,powerPreference:'high-performance',preserveDrawingBuffer:false});
 const resources=await open();
 const scene=new T.Scene();
 const camera=new T.PerspectiveCamera(34,2,.31,2400);
 const reflection=new T.PerspectiveCamera(34,2,.31,2400);

 const mirror=new T.WebGLRenderTarget(640,320,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:true});
 const sun=resources.town.meta.lights.find(a=>a.at(-1)==='great');
 const U0=U({
    tm:0,dusk:1,ink:0,bell:0,signal:0,cabin:0,lit:0,contact:resources.deck.contact,street:resources.town.contact,wave:1,silk:grain(),mirrored:0,
    pixels:new T.Vector2(),pool:mirror.texture,reflected:new T.Matrix4(),
    beacon:vec(...sun),lantern:vec(...resources.deck.meta.lamp),boat:vec()
 });
 const {dome,ocean}=atmosphere(U0);
 const groups=objects(resources,U0);
 scene.add(dome,ocean,...Object.values(groups));
 const air=lightroom(scene,groups,resources,U0);
 camera.up.set(0,0,1);reflection.up.set(0,0,1);
 let sw=0,sh=0,scale=0,quick=false,priorView=null,priorTime=0;
 function lower(enabled){
   if(quick===enabled)return;
   quick=enabled;
   for(const name of ['town','deck','boat']){
     const d=resources[name],body=groups[name].children[0];
     if(enabled&&!d.sparse)d.sparse=underway(d,name);
     body.geometry=enabled?d.sparse:d.geo;
   }
 }
 function size(w,h,dpr=1){
   if(sw===w&&sh===h&&scale===dpr)return;
   sw=w;sh=h;scale=dpr;
   r.setPixelRatio(dpr);r.setSize(w,h,false);
   mirror.setSize(Math.min(1280,Math.ceil(w*dpr*.74)),Math.min(890,Math.ceil(h*dpr*.74)));
   camera.aspect=w/h;U0.pixels.value.set(w*dpr,h*dpr);
 }
 function setBoat(t){
   const boat=groups.boat;
   boat.position.set(-62.5+.635*Math.sin(t*.067),206.+Math.sin(t*.088),sea+.06*Math.sin(t*1.28));
   boat.rotation.set(.017*Math.sin(t*1.12),.035*Math.sin(t*1.32),1.36);
   U0.boat.value.copy(boat.position);
   boat.updateMatrixWorld(true);
   return vec(0,.65,6.62).applyMatrix4(boat.matrixWorld).toArray();
 }
 function draw(a){
   lower(!!a.preview);
   const t=a.time||0;air(t);U0.cabin.value=a.cabin||0;U0.lit.value=a.lit||0;
   U0.tm.value=t;U0.dusk.value=a.dusk;U0.ink.value=a.ink||0;U0.bell.value=a.bell||0;U0.signal.value=a.signal||0;
   setBoat(t);
   const [x,y,z]=a.eye||[.01,-.73,1.32],dir=vec(...(a.dir||[0,1,-.036])).normalize();
   camera.position.set(x,y,z);camera.lookAt(vec(x,y,z).add(dir));
   camera.fov=a.fov||30.7;
   camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
   reflection.position.set(x,y,2*sea-z);
   reflection.lookAt(vec(dir.x,dir.y,-dir.z).add(reflection.position));
   reflection.projectionMatrix.copy(camera.projectionMatrix);
   reflection.updateMatrixWorld(true);
   U0.reflected.value.multiplyMatrices(reflection.projectionMatrix,reflection.matrixWorldInverse);
   const now=[x,y,z,dir.x,dir.y,dir.z,camera.fov,a.dusk,sw,sh,scale,a.cabin||0,a.signal||0];
   const same=priorView&&now.every((q,i)=>q===priorView[i]);
   if(!quick||!same||Math.abs(priorTime-t)>.63){
     groups.deck.visible=false;
     ocean.visible=false;U0.mirrored.value=1;
     r.setRenderTarget(mirror);
     r.render(scene,reflection);
     groups.deck.visible=true;ocean.visible=true;U0.mirrored.value=0;
     priorView=quick?now:null;priorTime=t
   }
   r.setRenderTarget(null);r.render(scene,camera);
 }
 return {size,draw,camera,resources,scene,groups,renderer:r,setBoat};
}

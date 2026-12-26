import {Vector3} from 'three';
export const places=['pier','boat','cafe','light'];
export const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
const mix=(a,b,u)=>a+(b-a)*u;
const xyz=(a,b,z)=>[mix(a[0],b[0],z),mix(a[1],b[1],z),mix(a[2],b[2],z)];
const v3=(x,y,z)=>new Vector3(x,y,z);
const stock=[
 // Wide, narrow eye / subject. The portrait lens is set a little closer.
 {eye:[.01,-.73,1.32],eye2:[-.04,-.96,1.37],at:[.01,4.75,1.12],at2:[-.36,4.75,1.212],x:1.48,z:.92,v:30.7,h:32.25},
 {eye:[-69.89,188.3,4.59],eye2:[-73.23,187.8,3.88],at:[-60.82,206.,1.49],at2:[-62.28,206.,1.61],x:10.2,z:3.62,v:31.67,h:31.84},
 {eye:[3.48,55.49,5.14],eye2:[11.2,71.8,2.8],at:[22.96,94.4,6.33],at2:[20.,95.,3.945],x:13.4,z:4.08,v:27.22,h:37.76},
 {eye:[16.,199.57,22.46],eye2:[15.76,200.34,22.68],at:[16.996,211.,23.558],at2:[17.014,211.,23.83],x:3.4,z:2.53,v:30.91,h:32.33}
];
export function position(id,aspect,drag){
 const k=stock[id],portrait=clamp((1.54-aspect)/.75,0,1);
 const e=xyz(k.eye,k.eye2,portrait),a=xyz(k.at,k.at2,portrait);
 // Follow the curve of the quay. On a portrait screen the café fills the
 // first frame, so the positive half of the gesture must reach the turbine.
 if(id===2&&drag.x>0){
   const u=drag.x;
   const s=xyz([15.87,49.98,5.73],[22.32,59.12,3.52],portrait);
   const eye=xyz(e,s,u),at=xyz(a,[33.55,82.05,4.43],u);
   eye[0]-=Math.sin(Math.PI*u)*1.09;
   eye[1]-=Math.sin(Math.PI*u)*1.84;
   eye[2]+=k.z*drag.y;
   at[1]-=Math.sin(Math.PI*u)*1.09;
   const vfov=Math.max(Math.tan(k.v*Math.PI/360),Math.tan(k.h*Math.PI/360)/aspect);
   return {eye,dir:at.map((v,i)=>v-eye[i]),fov:Math.atan(Math.min(1.39,vfov)/drag.zoom)*360/Math.PI}
 }
 const dx=e[0]-a[0],dy=e[1]-a[1],q=drag.x*k.x/Math.hypot(dx,dy);
 const eye=[a[0]+dx*Math.cos(q)-dy*Math.sin(q),a[1]+dx*Math.sin(q)+dy*Math.cos(q),e[2]+k.z*drag.y];
 const dir=[a[0]-eye[0],a[1]-eye[1],a[2]-eye[2]];
 const vfov=Math.max(Math.tan(k.v*Math.PI/360),Math.tan(k.h*Math.PI/360)/aspect);
 return {eye,dir,fov:Math.atan(Math.min(1.39,vfov)/drag.zoom)*360/Math.PI}
}
// The eye, mast lamp and the paper sail must lie on one straight line. Solve for
// the camera position on its orbit, rather than defining an arbitrary winning zone.
export function register(aspect,drag,tip,mast){
 const point=v3(tip[0],tip[1],tip[2]-.064);
 const far=v3(...mast);
 let x=0,y=0;
 for(let i=0;i<5;i++){
   const eye=position(0,aspect,{x,y,zoom:1}).eye;
   const target=point.clone().lerp(far,(eye[1]-point.y)/(far.y-point.y));
   x+=(target.x-eye[0])/stock[0].x;
   y+=(target.z-eye[2])/stock[0].z;
 }
 const e=position(0,aspect,drag).eye;
 const here=v3(...e).lerp(far,(point.y-e[1])/(far.y-e[1]));
 return {x,y,distance:point.distanceTo(here)};
}
// Rise above the pier before crossing the bay. Keep the long middle arc on the
// seaward side of the quay, even if the visitor goes directly to the lantern.
export function path(a,b,t) {
 const x=t*t*(3.-2.*t);
 const dir0=v3(...a.dir).normalize(), dir1=v3(...b.dir).normalize();
 const eye=xyz(a.eye,b.eye,x);
 const len=v3(...a.eye).distanceTo(v3(...b.eye));
 const s=Math.sin(Math.PI*x);
 const m=Math.min(.72,len/236.);
 eye[2]+=s*(len*.127+3.);
 eye[0]-=s*23*m;
 const dir=dir0.lerp(dir1,x).normalize();dir.z-=s*.196;
 return {eye,dir:dir.toArray(),fov:mix(a.fov,b.fov,x)+11*s};
}

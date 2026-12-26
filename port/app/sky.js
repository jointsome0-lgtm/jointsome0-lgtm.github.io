import * as T from 'three';
const shared=`
uniform float tm, dusk, ink, bell, wave;
uniform sampler2D silk;
uniform vec3 beacon,lantern;
uniform vec2 pixels;
float dawn(){return 1.-smoothstep(.41,.94,dusk);}
float night(){return smoothstep(.47,.94,dusk);}
float amber(){return 1.-smoothstep(.06,.51,abs(dusk-.53));}
float n2(vec2 q){return texture2D(silk,(q+.5)/256.).r;}
float lace(vec2 q){return n2(q)*.525+n2(q*2.11)*.26+n2(q*4.39)*.14+n2(q*8.07)*.075;}
float sat(float x){return clamp(x,0.,1.);}
vec3 celestial(){return normalize(vec3(-.073-.08*amber(),1.,.092+.125*max(0.,.43-dusk)+.09*night()));}
float spec(vec3 ray){return max(0.,dot(ray,celestial()));}
float speck(vec2 v){vec3 p=fract(vec3(v.xyx)*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
vec3 paper(vec3 c){
  if(ink>.0){
    float b=dot(c,vec3(.262,.637,.101));
    float h=gl_FragCoord.x*.6+gl_FragCoord.y;
    float l=.05*cos(h*1.51)+.018*sin((gl_FragCoord.x*.8-gl_FragCoord.y)*1.8);
    vec3 d=mix(vec3(.027,.085,.13),vec3(.99,.944,.812),smoothstep(.01,.99,b*1.36+l));
    c=mix(c,d,ink);
  }
  return c+(speck(gl_FragCoord.xy)-.5)*.017;
}
`;
const sky=`
varying vec3 toSky;
`+shared+`
float horizon(float u,float i){
 float x=12.*u+7.81*i;
 float h=abs(n2(vec2(x*.62,i*9.7))-.50)*1.32+abs(n2(vec2(x*1.1,i*2.12))-.5)*.45;
 return (.35+ h + lace(vec2(x*3.3,i*21.5))*.42+lace(vec2(x*12.1,i*4.175))*.11);
}
void main(){
 vec3 ray=normalize(toSky);
 float a=atan(ray.x,ray.y), y=ray.z;
 float n=night(),g=amber();
 vec3 source=celestial();
 float d=distance(ray,source);
 vec3 zen=mix(mix(vec3(.098,.47,.785),vec3(.165,.228,.497),g),vec3(.015,.036,.127),n);
 vec3 rim=mix(mix(vec3(.878,.955,1.),vec3(1.,.611,.336),g),vec3(.205,.358,.579),n);
 vec3 c=mix(rim,zen,1.-exp(-max(y,0.)*(6.45+3.6*n)));
 c+=vec3(1.,.56,.42)*.27*g*exp(-max(0.,y)*18.);
 c+=vec3(.088,.21,.33)*n*exp(-17.*d);
 // Stars are fixed on the celestial sphere. Only their brightness changes.
 vec2 grid=vec2(a,asin(clamp(y,-.999,.999)))*59.;
 float key=speck(floor(grid)*91.);
 vec2 st=fract(grid)-(.17+.66*vec2(speck(floor(grid)),speck(floor(grid)*.213)));
 float star=1.-smoothstep(.004,.027+.10*pow(key,37.),length(st));
 star*=step(.809,key)*(.68+.32*sin(1.9*tm+348.*key));
 c+=vec3(.97,.91,.76)*star*smoothstep(.022,.16,y)*n*.78;
 vec3 sun=mix(vec3(1.,.99,.79),vec3(1.,.968,.837),n);
 c+=mix(vec3(.38,.265,.131),vec3(.08,.107,.158),n)*exp(-d*5.9);
 c+=mix(vec3(.43,.26,.13),vec3(.19,.241,.3),n)*exp(-d*36.);
 float rad=mix(.021,.016,n);
 float disk=1.-smoothstep(rad-.0012,rad+.0012,d);
 // Cut a crescent from the moon, not from the evening sky.
 vec3 twin=normalize(source+vec3(.007,.004,.007));
 float bite=1.-smoothstep(.014,.017,distance(ray,twin));
 c=mix(c,sun,disk*(1.-bite*n));c+=.035*sun*disk*n*bite;
 // Angular strata of maritime cloud, alternately opaque and sunlit below.
 vec2 co=vec2(a*4.65+tm*.0017,(y+.014)*13.2);
 float f=lace(co+vec2(0.,2.72*lace(co*.42)))+.115*lace(co*7.3);
 float cloud=smoothstep(.554,.668,f)*smoothstep(.011,.097,y)*(1.-.74*n);
 vec3 cl=mix(mix(vec3(1.,.997,.962),vec3(.973,.543,.405),g),vec3(.185,.223,.327),n);
 vec3 shade=mix(mix(vec3(.71,.83,.92),vec3(.42,.351,.505),g),vec3(.047,.067,.132),n);
 c=mix(c,mix(cl,shade,smoothstep(.61,.79,f+y*.11)),cloud*.89);
 // Long islands are separated by distance haze.
 for(int i=0;i<3;i++){
  float id=float(i);
  float h=horizon(a,id)*(.088-.024*id)*smoothstep(.08,.77,abs(a+.11))-.006;
  h+=.021-.007*id+.005*sin(a*25.+id*.7)+.008*sin(a*5.6+.47*id);
  vec3 m=mix(vec3(.43,.66,.762)-vec3(.12,.103,.066)*id, vec3(.121,.213,.351)-vec3(.037,.057,.092)*id,n);
  m=mix(m,vec3(.755,.477,.474)-vec3(.207,.106,.056)*id,g*.83);
  m+=.065*(1.-n)*lace(vec2((a+y*.63)*90.,y*12.));
  m+=.052*(1.-n)*exp(-max(0.,y)*51.);
  c=mix(c,m,1.-smoothstep(h-.0004,h+.0004,y));
 }
 gl_FragColor=vec4(paper(c),1.);
}`;
const water=`
varying vec3 world;
uniform mat4 reflected;
uniform sampler2D pool;
uniform vec3 boat;
`+shared+`
void main(){
 vec3 r=world-cameraPosition;
 float l=length(r);
 vec3 v=r/l;
 vec4 b=reflected*vec4(world,1.);
 vec2 uv=b.xy/b.w*.5+.5;
 float n=night(),g=amber(),t=tm*.36;
 vec2 p=world.xy;
 // Several differently paced families of waves. Projected ripples narrow at distance.
 float front=1.-smoothstep(12.,235.,l);
 float fine=1.-smoothstep(19.,86.,l);
 vec2 q=vec2(p.x*.94+p.y*.19,p.y*4.25);
 vec3 x=texture2D(silk,(q*vec2(.45,.35)+vec2(1.1,t*.62))/256.).rgb-.5;
 vec3 z=texture2D(silk,(q*vec2(.52,1.02)+vec2(-t*1.3,t*2.2)+x.xy*.86)/256.).rgb-.5;
 vec3 u=texture2D(silk,(q*vec2(2.2,2.36)+vec2(t*2.,-t*.82)+z.yz)/256.).rgb-.5;
 vec3 h=(.54*x+.67*z+.42*u*fine);
 vec2 off=vec2(h.x*.041,h.y*.088)*(.39+.61*front)*wave;
 off.y+=(sin(q.y*.845+tm+5.*x.z)+.36*sin(1.61*q.y-1.7*tm+z.z*3.))*.0083*front*wave;
 vec2 sampleAt=clamp(uv+off,.002,.998);
 vec3 ref=texture2D(pool,sampleAt).rgb;
 float a=sat(-v.z);
 float fresnel=clamp(.83-a*2.05+h.x*.22,.13,.91);
 vec3 lagoon=mix(vec3(.038,.48,.614),vec3(.021,.074,.166),n);
 lagoon=mix(lagoon,vec3(.152,.223,.379),g*.81);
 vec3 deep=mix(vec3(.021,.16,.307),vec3(.009,.041,.093),n);
 vec3 base=mix(deep,lagoon,sat(.2+front*.89+h.y*.47+h.z*.31));
 vec3 c=mix(base,ref*mix(vec3(.75,.889,.98),vec3(.94,.95,.97),n),fresnel);
 float glint=max(ref.r-ref.b*.94,0.);
 c+=vec3(.57,.333,.10)*glint*(n+g);
 vec2 sun=normalize(celestial().xy);
 float across=length(normalize(v.xy)-sun);
 float glitter=(1.-smoothstep(.016,.243,across))*smoothstep(.25,.59,h.y+z.z*.32+u.x*.17)*(.53+.47*fine);
 float warm=abs(across+.016*h.x);
 float point=smoothstep(.29,.6,h.x+h.y*.48+z.z*.34+u.y*.21)*exp(-warm*22.)*.72;
 vec3 sheen=mix(mix(vec3(.92,.987,.96),vec3(1.,.655,.271),g),vec3(.42,.592,.892),n);
 c+=sheen*(.9*glitter+point+.18*exp(-warm*10.)*(.65+h.z));
 float chop=h.x*.65+h.z*.6+z.y*.42;
 c+=(.026+.095*(1.-n))*sheen*smoothstep(.25,.5,chop)*front;
 float wake=smoothstep(.34,.65,n2(vec2(p.x*1.5+tm,p.y*4.7)))*exp(-length((p-boat.xy)*vec2(.19,1.02)));
 c=mix(c,sheen,.52*wake);
 c=mix(c,ref,.61*(1.-smoothstep(.0,.046,a)));
 gl_FragColor=vec4(paper(c),1.);
}`;
function atmosphere(uniforms){
 const dome=new T.Mesh(new T.SphereGeometry(1,32,20), new T.ShaderMaterial({
  uniforms, side:T.BackSide,depthWrite:false,depthTest:false,
  vertexShader:`varying vec3 toSky;void main(){
    toSky=position;
    vec4 v=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
    gl_Position=v.xyww;
  }`,fragmentShader:sky
 }));
 dome.frustumCulled=false;dome.renderOrder=-100;
 const ocean=new T.Mesh(new T.PlaneGeometry(5800,5800,2,2),new T.ShaderMaterial({
   uniforms,side:T.DoubleSide,vertexShader:`varying vec3 world;void main(){
    world=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
   }`,fragmentShader:water
 }));
 ocean.position.z=-1.3;ocean.frustumCulled=false;ocean.renderOrder=12;
 return {dome,ocean}
}
function grain(){
 const bytes=new Uint8Array(256*256*4);let s=179;
 for(let i=0;i<bytes.length;i++){
   s=(Math.imul(s,1664525)+1013904223)>>>0;
   bytes[i]=(s>>>24);
 }
 const t=new T.DataTexture(bytes,256,256);
 t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;
 return t
}
export {atmosphere,grain,shared};

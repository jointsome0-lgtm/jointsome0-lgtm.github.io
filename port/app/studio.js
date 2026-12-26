import * as T from 'three';
import {shared} from './sky.js';
const vertex=`
attribute vec4 pigment;
attribute vec4 light;
uniform float tm,dusk,bell,wave;
varying vec3 w,dir;
varying vec4 paint,illum;
vec2 turn(vec2 p,float a){return mat2(cos(a),sin(a),-sin(a),cos(a))*p;}
void main(){
 paint=pigment;illum=light;
 float id=floor(light.a*255.+.5);
 vec3 pt=position;
 vec3 m=normal;
 if(id==1.){
   vec2 fulcrum=vec2(15.296,22.942);
   pt.xz=turn(pt.xz-fulcrum,bell)+fulcrum;m.xz=turn(m.xz,bell);
 }
 if(id==2.){
   vec3 base=vec3(33.538,81.932,6.749);
   vec3 ax=vec3(.898794,-.438371,0.);
   vec3 dp=pt-base;float a=-tm*.59*wave;
   vec2 c=vec2(dot(dp,ax),dp.z);
   vec2 delta=turn(c,a)-c;pt+=ax*delta.x+vec3(0.,0.,delta.y);
 }
 if(id==4.)pt.z+=.046*wave*sin(tm*1.3+pt.x*.25);
 if(id==11.){float tail=(1.-smoothstep(24.43,24.786,pt.z));pt.y+=.067*sin(tm*3.41+pt.x*12.84)*tail;pt.z+=.071*tail*sin(3.8*tm+pt.x*8.);}
 if(id==13.){float tip=clamp((.643-pt.y)*.808,0.,1.);pt.x+=.158*tip*sin(tm*3.42+pt.y*4.9);pt.z+=.088*tip*sin(tm*3.48+pt.y*5.76);}
 if(id==6.)pt.z+=.00135*wave*sin(tm*2.23)*smoothstep(.095,.26,pt.z);
 w=(modelMatrix*vec4(pt,1.)).xyz;dir=normalize(mat3(modelMatrix)*m);
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`;
const fragment=`
varying vec3 w,dir;varying vec4 paint,illum;
uniform vec3 boat;
uniform float mirrored,signal,cabin,lit;
uniform sampler2D contact,street;
`+shared+`
void main(){
 if(mirrored>.5&&w.z< -1.32)discard;
 float n=night(),g=amber();
 float s=floor(paint.a*255.+.5),id=floor(illum.a*255.+.5);
 vec3 a=paint.rgb;
 vec3 V=cameraPosition-w;
 float dist=length(V);V=V/max(.001,dist);
 vec3 N=normalize(dir);
 if(dot(V,N)<0.)N=-N;
 float high=smoothstep(2.,13.,w.z);
 float ao=.38+.62*illum.x;
 vec3 sunDir=normalize(vec3(-.57,.12,.66-.42*g));
 float direct=max(dot(N,sunDir),0.);
 float shadow=mix(.16,1.,illum.y);
 float facing=sat(dot(N,V));
 float rim=pow(1.-facing,2.7);
 float heat=illum.z;
 if(s==9.){
   vec3 tex=texture2D(contact,(w.xy+vec2(2.,-2.05))*.25).rgb;
   ao=.068+.91*tex.r;
   shadow=tex.g;
   heat=tex.b*tex.r;
 }
 if(s==11.||s==15.||s==14.||s==13.||s==12.){
   shadow=.62+.38*shadow;
   ao=.42+ao*.58;
 }
 // Oblique bake: 34 x 14 metres along the three shopfronts. Sun, sky and
 // the street lamps have separate channels; nothing here locks the colour.
 float pavement=0.;
 if(s==42.||id==14.||s==24.){
   vec2 axis=normalize(vec2(.751,-.660));
   vec2 q=mat2(axis.x,-axis.y,axis.y,axis.x)*(w.xy-vec2(11.6,97.6));
   vec2 uv=(q+vec2(0.,6.))/vec2(34.,14.);
   vec4 edges=smoothstep(vec4(.008),vec4(.075),vec4(uv,1.-uv));
   pavement=edges.x*edges.y*edges.z*edges.w*(1.-smoothstep(.05,.124,abs(w.z)))*smoothstep(.73,.997,N.z);
   vec3 o=texture2D(street,uv).rgb;
   shadow=mix(shadow,.07+.93*o.g,pavement);
   ao=mix(ao,.068+.932*o.r,pavement);
   heat=mix(heat,o.b*(.165+.835*o.r),pavement);
   if(s==42.){
     vec2 v=q*vec2(1.82,2.85);v.x+=floor(v.y)*.5;
     float stone=lace(floor(v)*.941);
     vec2 m=abs(fract(v)-.5);
     float mortar=smoothstep(.438,.485,max(m.y,m.x));
     a*=mix(1.,.883+.14*stone+.093*lace(v*2.)-.25*mortar,1.-smoothstep(21.,68.,dist));
   }
 }
 float brush=0.;
 // Use a different cutting tool for each material.
 if(id==14.){
   vec2 pl=mat2(.93969,.34202,-.34202,.93969)*(w.xy-vec2(19.997,95.5));
   a*=.876+.26*lace(pl*vec2(1.92,59.));
 }else if(s==9.||s==10.||s==27.){
   vec2 plank=mat2(.97437,-.22495,.22495,.97437)*(w.xy-vec2(-.20,4.75));
   vec2 p=vec2(plank.x*3.5,plank.y*156.);
   if(s==10.)p=vec2(w.z*4.5,(w.x+w.y)*137.);
   brush=lace(p+2.1*n2(p*vec2(.39,.117)))-.5;
   a*=.828+brush*.68;
   if(s==9.) {
    a*=1.-.18*smoothstep(.38,.5,abs(fract((.2-plank.y)*6.25)-.5));
    float q=pow(max(0.,dot(reflect(-V,N),sunDir)),28.);
    a+=q*(.12-.09*n);
   }
 } else if(s==17.||s==18.||s==24.||s==28.||s==20.||s==21.){
   vec2 uv=w.xz+vec2(w.y*.735,w.y*.072);
   brush=lace(uv*2.4)-.5;
   a*=1.+brush*.31;
   if(s==21.||s==28.){
    vec2 cell=uv*vec2(1.32,3.25);cell.x+=mod(floor(cell.y),2.)*.5;
    vec2 border=abs(fract(cell)-.5);
    float mortar=smoothstep(.395,.49,max(border.x,border.y));
    a=mix(a,a*.56,mortar*.51*(1.-smoothstep(24.,88.,dist)));
   }
 } else if(s==19.){
   float row=abs(fract(w.z*4.5)-.5);a*=.91+.12*cos((w.x+w.y*.62)*27.)+.14*smoothstep(.4,.47,row);
 } else if(s==14.||s==13.){
   a*=.82+.28*lace(vec2(w.x*278.+w.z*33.+w.y*46.,w.z*14.));
 } else if(s==15.||s==25.||s==26.){
   a*=.92+.17*n2(w.xz*314.+w.y*116.);
 }
 float upward=sat(.5+.5*N.z);
 // Warm direct colour and cool reflected colour are kept separate.
 vec3 sky=mix(vec3(.53,.61,.78),vec3(.77,.81,.855),upward);
 vec3 sunColour=mix(vec3(.545,.416,.239),vec3(.92,.435,.16),g);
 vec3 reflected=vec3(.15,.063,.029)*(1.-upward);
 vec3 c=a*((sky+reflected)*ao*(1.-.37*g)+sunColour*direct*shadow*(.66+ao*.51));
 c+=.025*vec3(1.,.87,.72)*upward;
 vec3 behind=normalize(vec3(.54,.82,.25));
 float edge=sat(dot(N,behind));
 vec3 blue=vec3(.093,.14,.274);
 vec3 moon=normalize(vec3(-.64,.41,.53));
 float moonlight=pow(max(0.,dot(N,moon)),1.65)*(.35+.65*shadow);
 vec3 nightSky=(a*.61+vec3(.09,.105,.137))*blue*(.7+.4*upward)*ao;
 nightSky+=vec3(.009,.018,.053)*ao+vec3(.081,.162,.243)*moonlight;
 vec3 amberLight=vec3(1.,.611,.222);
 vec3 warm=vec3(0.);
 if(w.y>12.){
   heat*=.90+.092*sin(tm*.36+w.y*.35);
   warm=(a*1.023+vec3(.28,.183,.095))*amberLight*pow(heat,.8);
   nightSky+=edge*vec3(.06,.049,.035);
   nightSky*=mix(1.,ao,pavement);
 }else{
   vec3 to=lantern-w;float d=length(to);to/=max(.001,d);
   float lambert=max(0.,dot(to,N));
   float illumLocal=(.013+.74*lambert)*(.055+heat*.945)/(.31+d*d*.795);
   if(s==5.||s==6.||s==10.||id==10.)illumLocal*=.092;
   if(s==9.)illumLocal*=.75;
   float falloff=exp(-d*.6);
   warm=amberLight*(a*.9+vec3(.236,.18,.15))*(illumLocal*1.41+.045*falloff)*ao;
   vec3 lampBeam=normalize(vec3(.41,.7,.12));
   nightSky+=a*vec3(.48,.217,.111)*edge*(.23+.77*rim);
   if(s==11.||s==15.||s==14.||s==13.||s==12.) {
     vec3 L=normalize(vec3(-.61,.43,.665));
     float thread=pow(sat(1.-facing),1.77);
     nightSky+=thread*(vec3(.327,.498,.709)*max(0.,dot(L,N))+vec3(.894,.564,.189)*max(0.,dot(lampBeam,N)));
     c+=.13*vec3(1.,.855,.611)*rim;
     if(s==14.||s==13.||s==12.) {
        nightSky*=s==12.?.45:.92;
        float flare=pow(max(0.,dot(N,normalize(V+moon))),9.);
        c+=a*.215*flare;nightSky+=vec3(.104,.11,.166)*flare;
     }
   }
 }
 c=mix(c,nightSky,n);
 c+=warm*smoothstep(.265,.866,dusk);
 float fire=smoothstep(.24,.739,dusk);
 if(s==1.||s==2.||s==3.||s==4.||s==8.){
    vec3 emission=mix(vec3(1.,.647,.258),vec3(1.,.902,.647),sat(.53+.35*sin(w.x*1.94+w.y*.671)+w.z*.054));
    if(s==2.)emission=vec3(.878,.417,.129);
    if(s==3.||s==4.)emission=vec3(1.,.935,.693);
    if(s==8.)emission*=1.+.75*cabin;
    if(s==4.)emission*=.88+.32*signal;
    c=mix(c,emission,s==8.?max(fire,cabin):fire);
 }else if(s==5.||s==6.){
    vec3 b=w-lantern;
    float glow=exp(-55.*length(b.xy*vec2(1.,.12)))*(.78+.22*sin(4.*tm));
    float z=b.z*.79;
    float r=length(vec2(b.x*.916+b.y*.391,z));
    float h=exp(-125.*max(0.,r-.012));
    float flare=smoothstep(.45,.98,facing);
    vec3 oil=vec3(.719,.209,.03)+flare*vec3(.27,.34,.054)+vec3(.51,.823,.74)*h;
    oil+=vec3(1.,.94,.44)*(.53*smoothstep(.82,.99,abs(N.z))+.31*exp(-165.*abs(b.x+.043))*step(.38,facing));
    c=mix(c,oil,.12+fire*.87);
 }else if(s==7.){
    vec3 stock=vec3(.997,.875,.676)*(.67+.205*N.z+.17*facing);
    c=mix(c,stock,.6+n*.37);
    c=mix(c,vec3(1.,.95,.68)*(.97+.08*N.z),lit);
 }
 if(s==36.||s==37.)c+=a*(s==36.?.36:.42)*(.48+upward*.33+.4*n);
 if(s==38.||s==39.||(s==40.&&w.y>155.)||s==41.){
   vec3 q=w-boat;
   vec2 p=vec2(q.x-q.y*.192,q.z);
   float flecks=lace(vec2(p.x*5.,p.y*52.));
   float rows=smoothstep(.44,.5,abs(fract(p.y*4.862+p.x*.107)-.5));
   c*=.87+.28*flecks-.18*rows;
   if(s==38.) c+=a*(.21+.124*n)*(.65+.7*upward);
   if(s==39.) c+=a*.207*(.86+.21*sin(p.x*28.));
   if(s==41.)c+=vec3(.211,.22,.169)*abs(cos(p.x*44.-p.y*27.)*cos(p.x*54.+p.y*27.));
 }
 if(s==30.||s==34.)c+=vec3(.503,.319,.076)*(.51+.33*pow(1.-facing,.62));
 if(s==30.)c=mix(c,vec3(1.,.841,.463),.53);
 if(s==32.)c=mix(c,vec3(.87,.573,.183),fire*.44);
 if(s==33.)c+=vec3(.37,.026,.018);
 if(id==12.)c+=a*(.13+.23*n);
 if(s==23.)c+=vec3(.5,.311,.086)*pow(max(0.,dot(reflect(-V,N),sunDir)),7.);
 if(id==8.)c+=vec3(.26,.168,.08)*(.21+.74*upward)*n*sat(1.-length(w-beacon)*.278);
 if(id==8.&&s==20.&&w.z>19.86) {
   float neck=sat((w.z-19.96)*.29);
   vec3 chimney=normalize(vec3(w.xy-vec2(18.299,212.),0.));
   vec3 wall=mix(vec3(.723,.648,.60),vec3(.243,.196,.184),n);
   wall*=.89+.33*max(0.,dot(chimney,vec3(-.864,-.342,0.)));
   wall+=mix(vec3(.24,.14,.07),vec3(.338,.169,.052),fire)*neck;
   wall*=.992+.027*lace(w.xz*7.);
   c=mix(c,wall,smoothstep(19.86,20.06,w.z));
 }
 // Keep far towers in the same air as the mountains.
 float fog=(1.-exp(-max(0.,dist-14.)*.00142))*(1.-.39*n);
 vec3 air=mix(mix(vec3(.611,.811,.92),vec3(.896,.499,.337),g),vec3(.063,.129,.243),n);
 c=mix(c,air,fog*(1.-.9*fire*step(.1,s)*step(s,8.)));
 c=mix(c,max(vec3(0.),(c-.046)*1.087),.54);
 gl_FragColor=vec4(paper(c),1.);
}`;

function objects(resources,uniforms){
 const paint=new T.ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:fragment,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1});
 const pen=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,
   vertexShader:`attribute float stroke;varying float density;varying float d;void main(){
      vec4 q=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*q;
      d=-q.z;density=stroke;
      gl_Position.z-=.000002*gl_Position.w;
   }`,
   fragmentShader:`varying float density;varying float d; uniform float dusk,ink;
   void main(){
      vec3 k=mix(vec3(.116,.114,.172),vec3(.011,.024,.052),dusk);
      gl_FragColor=vec4(k,density*mix(.69,.36,smoothstep(12.,144.,d))*(1.+.91*ink));
   }`});
 const groups={};
 for(const [name,data] of Object.entries(resources)){
   const a=new T.Mesh(data.geo,paint),b=new T.LineSegments(data.wire,pen);
   a.name=name;b.name=name+'-ink';
   const group=new T.Group();group.add(a,b);groups[name]=group;
 }
 return groups
}
export {objects};

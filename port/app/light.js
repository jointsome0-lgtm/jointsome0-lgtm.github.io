import * as T from 'three';
/** A small scattering volume around every lamp. Quads are batched and depth tested.
 * The beacon is a cone in metres so it also appears in the reverse camera on the bay. */
function lightroom(scene,groups,chart,u) {
 const list=[],quay=[],weather=[];
 const colours={great:[1.,.72,.36],lamp:[1,.49,.13],street:[1,.58,.27],window:[1,.442,.09],under:[1,.38,.06],neck:[1,.56,.16],tower:[.97,.32,.11],string:[1.,.51,.16],bell:[1.,.53,.14]};
 for(const [x,y,z,power,reach,k] of chart.town.meta.lights){
   if(!(k in colours))continue;
   let amp=Math.min(.36,.17*power),extent=Math.min(5.6,2.35+.75*reach);
   if(k==='window'){extent=3.12;amp=.172}
   if(k==='great'){extent=12.4;amp=.82}
   if(k==='street')amp=.356;
   if(k==='bell'){amp=.14;extent=3.25}
   if(k==='string'){amp=.4;extent=6.1}
   quay.push([[x,y,z],colours[k],extent,amp,k==='great'?1:0,k==='great'?2.19:.33]);
 }
 const lamp=chart.deck.meta.lamp;
 list.push([lamp,[1.,.407,.083],.93,.63,2,.076],[lamp,[1.,.71,.17],.298,.48,2,.072]);
 const p=chart.deck.meta.sail;
 list.push([[p[0],p[1],p[2]-.059],[1,.637,.178],.79,.48,3,.12]);
 const trawler=[[[0,.65,6.62],[1.,.65,.27],5.7,1.19,4,.12],[[.05,-1.835,1.85],[1,.465,.06],5.4,.56,4,1.1]];
 function make(parent,items){
   const geo=new T.InstancedBufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));geo.setIndex([0,1,2,0,2,3]);
   geo.setAttribute('anchor',new T.InstancedBufferAttribute(new Float32Array(items.flatMap(s=>s[0])),3));
   geo.setAttribute('gold',new T.InstancedBufferAttribute(new Float32Array(items.flatMap(s=>s[1])),3));
   geo.setAttribute('prop',new T.InstancedBufferAttribute(new Float32Array(items.flatMap(s=>s.slice(2))),4));
   geo.instanceCount=items.length;
   const mat=new T.ShaderMaterial({
     uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
     vertexShader:`attribute vec3 anchor,gold;attribute vec4 prop;
      varying vec2 uvv;varying vec3 color;varying float lamp;
      uniform float tm,signal,dusk,cabin,lit;
      void main(){
       uvv=position.xy*2.;lamp=prop.z;
       float fun=1.;
       if(lamp==1.)fun=(1.+signal*.76)*(.95+.066*sin(tm*.78));
       if(lamp==2.)fun=.956+.052*sin(tm*3.2+sin(tm*8.1))+.047*sin(tm*4.1);
       if(lamp==3.)fun=.10+.03*sin(tm*1.57)+4.65*lit;
       if(lamp==4.)fun=1.+cabin*2.1;
       color=gold*prop.y*fun;
       vec4 c=modelViewMatrix*vec4(anchor,1.);
       if(lamp==1.)color*=.165+.835*smoothstep(16.,118.,-c.z);
       c.xyz-=normalize(c.xyz)*prop.w;
       c.xy+=position.xy*prop.x;
       gl_Position=projectionMatrix*c;
      }`,
     fragmentShader:`varying vec2 uvv;varying vec3 color;varying float lamp;uniform float dusk,ink,lit,cabin;
      void main(){
       float m=length(uvv);float h=exp(-m*4.4)*(1.-smoothstep(.7,1.,m))*.49+exp(-m*10.)*.86;
       // A constant varying can round differently on the two triangles of
       // the same halo. Recover the discrete kind before testing the lamp.
       float kind=floor(lamp+.5);
       if(kind==1.||kind==4.)h+=.30*exp(-abs(uvv.y)*95.)*exp(-m*3.7);
       float dim=smoothstep(.285,.741,dusk);
       if(kind==3.)dim=max(dim,lit*(.38+.62*dim));
       if(kind==4.)dim=max(dim,cabin);
       gl_FragColor=vec4(h*color*dim*(1.-.84*ink),1.);
      }`});
   const s=new T.Mesh(geo,mat);s.frustumCulled=false;s.renderOrder=20;
   parent.add(s)
 }
 make(groups.deck,list);make(groups.boat,trawler);make(groups.town,quay);
 // A motor-driven Fresnel lens. Looking across its axis, light is strongest at the core.
 const beam=new T.Mesh(new T.CylinderGeometry(.78,6.2,177,40,1,true).rotateZ(Math.PI/2).translate(88.5,0,0),new T.ShaderMaterial({
    uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
    vertexShader:`varying vec3 viewTo,lateral; varying float t;void main(){
      vec4 w=modelMatrix*vec4(position,1.);viewTo=cameraPosition-w.xyz;
      lateral=mat3(modelMatrix)*normal;t=position.x/177.;
      gl_Position=projectionMatrix*viewMatrix*w;
    }`,
    fragmentShader:`varying vec3 viewTo,lateral;varying float t;uniform float dusk,signal,ink;
    void main(){
      float fog=pow(abs(dot(normalize(viewTo),normalize(lateral))),.71);
      fog*=pow(max(0.,1.-t),2.26)*(.18+signal*.18)*smoothstep(.32,.82,dusk)*(.23+.77*smoothstep(20.,115.,length(viewTo)));
      gl_FragColor=vec4(vec3(1.,.889,.578)*fog*(1.-ink*.53),1.);
    }`
 }));
 beam.position.copy(u.beacon.value);beam.rotation.z=3.16;beam.renderOrder=18;
 groups.town.add(beam);
 return t=>{beam.rotation.z=3.24+.165*t;beam.rotation.y=.011+.005*Math.sin(t*.22)}
}
export {lightroom};

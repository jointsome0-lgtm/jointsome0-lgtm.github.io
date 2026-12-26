/* Shared model shop — GPU batches for the two inks, in one right-handed metre space. */
import * as T from 'three';

const pigments={
  deepdenim:'22324a',ebony:'211616',piped:'e7ccb0',tan:'d08b61',ravens:'191522',inkbrown:'362128',harvest:'f4ab3c',walnutskin:'b0693c',auburn:'7e4536',denim:'276a91',sandstone:'f4b989',teal:'178779',rust:'ae3925',sienna:'d77a39',apron:'fee6c2',pea:'193047',shell:'dbcfba',fresnel:'a6a485',leather:'543329',midnight:'251424',scarf:'fc2316',scarlet:'e6291f',nearlyblack:'1b1717',gold:'ffe394',darkbrass:'814423',canvas:'fff6d3',threads:'a12c25',pot:'ba522e',mailwire:'835127',
  wheat:'f0b660',honey:'cb762a',apricot:'f7c170',warmhair:'502e23',darkhair:'2d1c1b',walnut:'42251b',brass:'cd8036',
  paving:'b6aca1', earth:'82905c', rock:'8f8173',quaywall:'7b7774',stone:'e6d3b7', wall:'f8e8cc',room:'311e20',wood:'85553b',counter:'bf7147', bottle:'538987', folk:'42394d',
  lampwin:'50839b',lampdim:'50768a',glass:'38708d',shutter:'286571',leaf:'59773d',bloom:'f94555',tile:'cc5d37',soffit:'814837',eave:'6a3b2f',awnred:'c73726',awnwhite:'fff6d3',plate:'775039',table:'d9b177',iron:'374152',bulb:'ffedbb',redbox:'bc3223',lampglass:'f4d692',brick:'ab5740',slate:'4f586c',fanback:'172738',blade:'627d87',step:'dbbd9d',wallstone:'998974',doorwood:'873e24',wallb:'e8b775',bronze:'c47d2f',vault:'d19563',lantern:'c9f8ff',bark:'5d473f',strake:'efe6c9',dark:'181a2a',
  beam:'784638',plank:'bb784a',pile:'936245',rope:'d6a96b',tin:'364a56',globe:'e8c58a',flame:'ffefb3',straw:'e6ab4c',ribbon:'ae2226',skin:'eea06f',fair:'dc953b',dress:'41618d',towelred:'cc4334',towelwhite:'ffe9bc',paperlit:'fff7db',hair:'382524',tee:'eadbbc',shorts:'344054',cat:'101120',nail:'5c4940',
  enamel:'fff4cb',gullwing:'6c7e88',claw:'ffb223',net:'3f7174',vent:'26353b',flagred:'f63823',teak:'784936',lapis:'184359',twine:'eece8e',copper:'be7a39',hull:'ce3f2b', deck:'a4805c',bulwark:'16505c',cabin:'fff3ce',lamp:'fff4cc',crate:'ca864a',rubber:'252734'
};
const types={
  paving:42,enamel:36,flagred:37,hull:38,cabin:39,copper:23,teak:40,net:41,gold:30,darkbrass:31,fresnel:32,scarf:33,canvas:34,threads:35,
  wheat:14,honey:14,apricot:14,warmhair:13,darkhair:13,walnut:13,brass:23,
  lampwin:1,lampdim:2,bulb:3,lampglass:3,lantern:4,globe:5,flame:6,paperlit:7,lamp:8,
  plank:9,pile:10,skin:11,cat:12,hair:13,fair:14,tee:15,dress:15,towelwhite:15,towelred:15,shorts:15,
  leaf:16,earth:17,rock:18,tile:19,wall:20,wallb:20,brick:21,glass:22,bronze:23,stone:24,straw:25,rope:26,beam:27,quaywall:28,wallstone:28,slate:19,bloom:29
};
const choices={
  wall:['fce6bd','fff6e5','f2d0a3','ffedc9','fff5d6','f5b286','eeb082','e8c59f','f5efe8','ffedd3','ffcf8f'],
  shutter:['1b7b75','276479','458e85','277576','a54a35','2f4d64','3a8589'],
  tile:['c65e38','d66b40','b85435','a34b35','e77d4c','993c33'],
  stone:['d6c4aa','e5d1b2','cbbc9b'],
  plank:['9e623f','c48b62','ad6f4e','a76545','a56840','ba7349'],
  leaf:['54753d','7c9e50','52663c','234f3f','548550','1e6549','295740','8ba34e'],
  bloom:['f74b56','ffa143','ce173e','fff1d6']
};
const hex=v=>[parseInt(v.slice(0,2),16),parseInt(v.slice(2,4),16),parseInt(v.slice(4),16)];
const named=Object.fromEntries(Object.entries(pigments).map(([k,v])=>[k,hex(v)]));
for(const s in choices)choices[s]=choices[s].map(hex);
const A=T.BufferAttribute;
async function open() {
  const meta=window.TIDAL_CHART;
  const b=atob(window.TIDAL_MESH);delete window.TIDAL_MESH;delete window.TIDAL_CHART;
  const a=new Uint8Array(b.length);for(let i=0;i<a.length;i++)a[i]=b.charCodeAt(i);
  const body=new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'));
  const data=await new Response(body).arrayBuffer();
  function get([o,l],typ=Uint8Array){return new typ(data,o,l/typ.BYTES_PER_ELEMENT)}
  const book={};
  for(const [name,d] of Object.entries(meta)){
    function decode(ref){
      const p=get(ref,Uint16Array),a=new Float32Array(p.length);
      for(let i=0;i<p.length;i++)a[i]=d.lo[i%3]+p[i]*d.step[i%3];
      return a
    }
    const pos=decode(d.vertices),idx=get(d.indices,Uint32Array);
    for(let i=1;i<idx.length;i++)idx[i]+=idx[i-1];
    const normal=get(d.normals,Int8Array),paint=get(d.paint),id=get(d.group),sz=id.length;
    const rgb=new Uint8Array(sz*4),radiance=new Uint8Array(sz*4),group=new Uint8Array(sz);
    for(let i=0;i<sz;i++){
      const mat=d.mats[paint[4*i]],o=d.objs[id[i]],m=i*3,x=pos[m],y=pos[m+1],z=pos[m+2];
      let col=named[mat]||[240,65,204];
      if(o.startsWith('house')&&choices[mat])col=choices[mat][(id[i]*13+2)%choices[mat].length];
      if(mat==='leaf'||mat==='bloom'){
        const key=Math.abs(((Math.floor(1.3*x)*1763)^(Math.floor(1.7*y)*227)^(Math.floor(.7*z)*167)));
        col=choices[mat][key%choices[mat].length]
      }
      if(mat==='plank'){
        const k=Math.round(((y-4.75)*.97437-(x+.2)*.22495+.04)/.16);
        col=choices.plank[Math.abs(k*23)%choices.plank.length]
      }
      if(o==='oleg'&&mat==='skin')col=[208,125,77];
      if(o==='lighthouse'&&mat==='wall')col=[255,247,224];
      if(o==='post'&&mat==='wall')col=[255,197,125];
      if(o==='anchor'&&mat==='plate')col=[27,74,95];
      rgb.set(col,4*i);rgb[4*i+3]=types[mat]||0;
      radiance[4*i]=paint[4*i+1];radiance[4*i+1]=paint[4*i+2];radiance[4*i+2]=paint[4*i+3];
      let anim=0;
      if(o==='bell'&&y>190)anim=1;
      if(o==='fan'&&mat==='blade')anim=2;
      if(o==='fan'&&mat==='iron')anim=2;
      if(o==='paperboat')anim=3;
      if(o==='skiff')anim=4;
      if(o==='nina'||o==='oleg')anim=5;
      if(o==='cat')anim=6;
      if(o==='deck'||o==='pile'||o==='structure')anim=7;
      if(o==='lighthouse')anim=8;
      if(o==='awning')anim=9;
      if(o==='lantern')anim=10;
      if(o==='sash')anim=11;
      if(o==='pennant')anim=13;
      if(o==='tables'&&z<.04)anim=14;
      if(o==='watch'||o==='keeperbox')anim=12;
      radiance[4*i+3]=anim;
      group[i]=id[i]
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new A(pos,3));geo.setAttribute('normal',new A(normal,3,true));
    geo.setAttribute('pigment',new A(rgb,4,true));geo.setAttribute('light',new A(radiance,4,true));
    geo.setIndex(new A(idx,1));geo.computeBoundingSphere();
    const wire=new T.BufferGeometry();
    const stroke=decode(d.ln),kind=get(d.pen);
    const strength=new Float32Array(kind.length*2);
    for(let i=0;i<kind.length;i++)strength[2*i]=strength[2*i+1]=[.66,.46,.95][kind[i]];
    wire.setAttribute('position',new A(stroke,3));wire.setAttribute('stroke',new A(strength,1));
    book[name]={geo,wire,meta:d,group};
    if(d.shade){
      const m=get(d.shade);
      const rows=d.rows||d.side;
      const light=new Uint8Array(d.side*rows*4);
      for(let s=0,j=0;s<m.length;s+=3,j+=4){light[j]=m[s];light[j+1]=m[s+1];light[j+2]=m[s+2];light[j+3]=255}
      const occluder=new T.DataTexture(light,d.side,rows);
      occluder.minFilter=occluder.magFilter=T.LinearFilter;occluder.needsUpdate=true;
      book[name].contact=occluder
    }
  }
  return book
}

export {open};


/* For software WebGL only, while the camera moves: collapse short edges of one
   material, without copying a single vertex or changing the full resolution print.
   The visible model and the mirror use the very same simplified index buffer. */
export function underway({geo,meta,group},name){
  const g=new T.BufferGeometry(),p=geo.attributes.position.array,c=geo.attributes.pigment.array;
  for(const [k,a] of Object.entries(geo.attributes))g.setAttribute(k,a);
  const remap=new Uint32Array(group.length),cells=new Map();
  const steps=meta.objs.map(o=>{
    if(name==='town')return ['lighthouse','bell','fresnel','anchor','watch','keeperbox','sash','awning'].includes(o)?.038:o==='folk'?.091:.211;
    if(name==='boat')return ['trawler','pennant','gull'].includes(o)?.009:.039;
    return o==='paperboat'||o==='lantern'||o==='hardware'?.006:o==='rope'?.015:.019
  });
  for(let j=0;j<group.length;j++){
    const d=steps[group[j]],b=4*j,v=3*j;
    const grid=(Math.round(p[v]/d)*16384+Math.round(p[v+1]/d))*8192+Math.round(p[v+2]/d);
    const key=grid*2048+(c[b]*751+c[b+1]*37+c[b+2]*11+group[j]*983)%2048;
    const saved=cells.get(key);
    remap[j]=saved??j;
    if(saved===undefined)cells.set(key,j)
  }
  const a=geo.index.array,slim=new Uint32Array(a.length);let n=0;
  for(let i=0;i<a.length;i+=3){
    const x=remap[a[i]],y=remap[a[i+1]],z=remap[a[i+2]];
    if(x!==y&&y!==z&&z!==x){slim[n++]=x;slim[n++]=y;slim[n++]=z}
  }
  g.setIndex(new A(slim.slice(0,n),1));g.boundingSphere=geo.boundingSphere;
  return g
}

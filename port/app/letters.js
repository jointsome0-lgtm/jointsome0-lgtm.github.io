/** A short walk, three doors. The shop signs are part of the mesh itself. */
import {BufferAttribute,BufferGeometry,Mesh,Raycaster,Group,MeshBasicMaterial,Color,DoubleSide} from 'three';

export const houses=[
 {
  key:'sagents',at:'12:50',
  lens:[[17.76,77.25,2.68],[19.68,95.,3.35],44],
  name:['Café Anchor','Кафе «Якорь»'],
  quote:['“I’m really looking forward to that fish.”','«Как же мне хочется этой рыбы».'],
  note:['The fishing boat stayed in port. Oleg doesn’t know. In sagents, one model plays both Oleg and the world that keeps this secret from him.','Лодка не выходила в море. Олег об этом не знает. В sagents одна модель играет и Олега, и мир, который хранит от него этот секрет.'],
  colour:['#194469','#b9dced']
 },{
  key:'harness-talk',at:'12:54',
  lens:[[23.42,70.73,2.74],[27.16,86.3,3.96],41.77],
  name:['Post office','Почта'],
  quote:['“All the boats are in. Who do you keep the light on for?”','«Все лодки в порту. Для кого вы зажигаете маяк?»'],
  note:['Astra wrote as Nina. Opus answered as the keeper. Their exchange went through harness-talk, a SQLite mailbox for coding agents.','Astra писала от лица Нины, Opus ответил за смотрителя. Письмо дошло из одного сеанса в другой через harness-talk — почту для агентов на SQLite.'],
  colour:['#923728','#f7c9a3']
 },{
  key:'simple-serving',at:'13:07',
  lens:[[24.64,63.53,2.78],[33.25,81.92,4.14],40.31],
  name:['Power station','Электростанция'],
  quote:['The fan falls silent. The cat can hear the paper rustle.','Вентилятор стих. Теперь кот слышит шорох бумаги.'],
  note:['Thirteen minutes since the letter. We borrowed the wait from simple-serving, a gateway that can put a rented GPU to sleep after 780 idle seconds.','Письмо отправили тринадцать минут назад. Время мы взяли из simple-serving: после 780 секунд без запросов шлюз может усыпить арендованный GPU.'],
  colour:['#175a50','#bfe5d3']
 }
];

const ids=new Map([
 ['cafe',0],['anchor',0],['awning',0],['tables',0],['string',0],['garden',0],
 ['post',1],['station',2],['fan',2]
]);
// Leave the big mesh on the GPU. The picking index only contains the addresses;
// it shares all its vertices with the full-resolution drawing, even on a phone.
export function doors(engine){
  const {geo,meta,group}=engine.resources.town;
  const index=[],numbers=meta.objs.map(name=>ids.get(name));
  const all=geo.index.array;
  for(let i=0;i<all.length;i+=3){
    if(numbers[group[all[i]]]!==undefined)index.push(all[i],all[i+1],all[i+2])
  }
  const skin=new BufferGeometry();
  skin.setAttribute('position',geo.attributes.position);
  skin.setIndex(new BufferAttribute(new Uint32Array(index),1));
  const shell=new Mesh(skin,engine.groups.town.children[0].material);
  const ray=new Raycaster();
  return (x,y)=>{
    ray.setFromCamera({x:2*x-1,y:1-2*y},engine.camera);
    const pt=ray.intersectObject(shell,false)[0];
    // A quay wall below the walkway is not another way into a building.
    return !pt||pt.point.z<-.05 ? -1:numbers[group[pt.face.a]]
  }
}

export function postcardView(i){
  const [eye,at,fov]=houses[i].lens;
  return {eye,dir:at.map((x,j)=>x-eye[j]),fov}
}

/** Two tiny tableaux, seen only by the postcard lens. Reuse the cat from
 * the pier. Seen against a warm window its real silhouette is the drawing.
 * The same piece of creased paper is airborne and then caught in the fan. */
function slip(){
  const points=[],colours=[];
  const triangle=(a,b,c,dye)=>{
    points.push(...a,...b,...c);
    const c0=new Color(dye);
    for(let i=0;i<3;i++)colours.push(c0.r,c0.g,c0.b)
  };
  const a=[-.326,-.047,.154], b=[-.108,.02,.215], c=[.275,.012,.156], d=[.398,-.067,.098];
  const e=[-.307,-.048,-.169], f=[-.099,.024,-.165], g=[.28,.016,-.158], h=[.379,-.068,-.233];
  triangle(a,b,f,0xecc385);triangle(a,f,e,0xf4d197);
  triangle(b,c,g,0xfff8db);triangle(b,g,f,0xffeec3);
  triangle(c,d,h,0xd89d74);triangle(c,h,g,0xe9b281);
  const seal=(i,r=.065,y=-.007)=>[.031+r*Math.sin(i),y,-.003+r*Math.cos(i)];
  for(let i=0;i<11;i++){
    const t=i*Math.PI*2/11;
    triangle([.031,-.008,-.003],seal(t),seal(t+Math.PI*2/11),0xb03322)
  }
  triangle([-.096,0.,.164],[.02,0.,-.013],[.03,0.,.018],0xb78661);
  triangle([.025,0.,.012],[.02,0.,-.018],[.268,0.,.132],0xb78661);
  const paper=new BufferGeometry();
  paper.setAttribute('position',new BufferAttribute(new Float32Array(points),3));
  paper.setAttribute('color',new BufferAttribute(new Float32Array(colours),3));
  return new Mesh(paper,new MeshBasicMaterial({side:DoubleSide,vertexColors:true,toneMapped:false}))
}

export function moments(engine){
  const post=new Group(),power=new Group(),r=Math.PI/180;
  post.position.set((729-423)/950*86.5,86.5,0);
  power.position.set((812-423)/950*82,82,0);
  post.rotation.z=-34*r;power.rotation.z=-26*r;
  const note=slip(),caught=note.clone();
  note.position.set(-1.53,-3.05,2.86);note.rotation.set(-.13,.448,-.05);
  caught.position.set(-.68,-.291,6.201);caught.rotation.set(.084,-.545,0.);
  post.add(note);power.add(caught);

  const {geo,group,meta}=engine.resources.deck;
  const id=meta.objs.indexOf('cat'),idx=geo.index.array;
  const kitten=new BufferGeometry();
  for(const [name,attribute] of Object.entries(geo.attributes))kitten.setAttribute(name,attribute);
  kitten.setIndex(new BufferAttribute(idx.filter(i=>group[i]===id),1));
  const animal=new Mesh(kitten,engine.groups.deck.children[0].material);
  animal.position.set(.966,-4.511,.005);
  const sill=new Group();sill.position.set(-.237,-.187,.993);sill.rotation.z=.304;
  sill.scale.setScalar(1.56);sill.add(animal);power.add(sill);
  return [null,post,power]
}

const MODEL_INFO = {
  colosseum:'观察外墙残存区、三层连续拱券和椭圆竞技场。',
  forum:'柱列、神庙基座与铺石道路组成遗址群。',
  arch:'中央主拱、两座侧拱与顶部铭文层。',
  basilica:'主穹顶、方形门廊和两侧柱廊。',
  pantheon:'圆形大厅、穹顶采光孔与三角山花。',
  florence:'砖红色穹顶、白石立面与独立钟楼。',
  ponte:'三座桥拱、两侧店铺和中央通道。',
  towers:'高耸的阿西内利塔和略倾斜的加里森达塔。',
  gothic:'正立面山花、密集尖塔和两侧扶壁。',
  castle:'四方庭院、角塔与中央门楼。',
};

const CITY_MODELS = {
  rome: {label:'斗兽场、古罗马广场与万神庙', landmarks:['colosseum','forum','pantheon']},
  vatican: {label:'圣彼得大教堂与梵蒂冈博物馆', landmarks:['basilica','museum']},
  florence: {label:'圣母百花大教堂、维琪奥桥与维琪奥宫', landmarks:['florence','ponte','palazzo']},
  bologna: {label:'博洛尼亚双塔、大学区与拱廊', landmarks:['towers','university','portico']},
  milan: {label:'米兰大教堂、斯福尔扎城堡与二世长廊', landmarks:['gothic','castle','galleria']},
};

let threeScript;
function loadThree() {
  if (window.THREE) return Promise.resolve();
  return threeScript ??= new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src='assets/three.min.js';
    script.onload=resolve;
    script.onerror=()=>{threeScript=null;script.remove();reject(new Error('无法加载 3D 组件'));};
    document.head.append(script);
  });
}

function buildModel(T,kind) {
  const model=new T.Group();
  const color={stone:0xd3bd9b,cream:0xf4e5ce,white:0xf4f0e1,brick:0xac6045,red:0x9c4e3d,green:0x5e7667,shadow:0x827966,gray:0xafb6ac,water:0x80b4ae,dark:0x484b48,gold:0xc28c44,base:0xd6ddce,road:0xb6b4a2};
  const materials={};
  function add(geometry,col,x,y,z,rx=0,ry=0,rz=0) {
    if (!materials[col]) materials[col]=new T.MeshStandardMaterial({color:color[col]??col,roughness:.88});
    const m=new T.Mesh(geometry,materials[col]);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);model.add(m);return m;
  }
  const box=(x,y,z,w,h,d,c='stone',ry=0,rz=0)=>add(new T.BoxGeometry(w,h,d),c,x,y,z,0,ry,rz);
  const cyl=(x,y,z,a,b,h,c='stone',s=24,ry=0,rz=0)=>add(new T.CylinderGeometry(a,b,h,s),c,x,y,z,0,ry,rz);
  const cone=(x,y,z,r,h,c='red',s=12,ry=0)=>cyl(x,y,z,0,r,h,c,s,ry);
  const ball=(x,y,z,r,c='cream',sy=1)=>{const m=add(new T.SphereGeometry(r,14,10),c,x,y,z);m.scale.y=sy;return m;};
  const dome=(x,y,z,r,h,c='red')=>{const m=add(new T.SphereGeometry(r,24,12,0,Math.PI*2,0,Math.PI/2),c,x,y,z);m.scale.y=h/r;return m;};
  function ring(x,y,z,r,thickness,c='cream',start=0,angle=Math.PI*2) {
    return add(new T.TorusGeometry(r,thickness,7,24,angle),c,x,y,z,-Math.PI/2,0,start);
  }
  function span(x,y,z,w,h,c='stone',deep=.35,ry=0) {
    if(ry) {
      const g=new T.Group(), n=model.children.length;
      span(0,0,0,w,h,c,deep);
      model.children.slice(n).forEach(m=>g.add(m));
      g.position.set(x,y,z);g.rotation.y=ry;model.add(g);return;
    }
    const r=w*.31, rise=h-r, t=w*.15;
    box(x-r-t/2,y+rise*.5,z,t,rise,deep,c);
    box(x+r+t/2,y+rise*.5,z,t,rise,deep,c);
    add(new T.TorusGeometry(r+t*.48,t*.5,7,13,Math.PI),c,x,y+rise,z);
    box(x,y+h+t*.66,z,w,t,deep,c);
  }
  function portico(x,y,z,w,h,c='cream',count=6) {
    for(let i=0;i<count;i++){
      const px=x-w/2+w*i/(count-1);
      cyl(px,y+h/2,z,.071,.09,h,c,12);box(px,y+.04,z,.20,.08,.20,c);box(px,y+h,z,.20,.08,.20,c);
    }
    box(x,y+h+.1,z,w+.26,.17,.4,c);
  }
  function front(x,z,w,h,c='cream') {
    add(new T.CylinderGeometry(0,w*.59,.29,3,1,false),c,x,h,z,0,Math.PI/2);
  }
  function windows(x,y,z,w,n,m,c='shadow') {
    for(let j=0;j<m;j++)for(let i=0;i<n;i++)box(x-w/2+w*(i+.5)/n,y+j*.32,z,w/n*.34,.16,.022,c);
  }
  function tower(x,z,w,h,c='brick',tilt=0) {
    box(x,h/2,z,w,h,w,c,0,tilt);
    box(x-Math.sin(tilt)*h/2,h+.08,z,w*1.19,.16,w*1.19,'stone',0,tilt);
    box(x,h*.67,z+w/2+.009,w*.18,.19,.02,'dark',0,tilt);
  }
  function tree(x,z,h=.8){
    cyl(x,h*.36,z,.04,.055,h*.72,'shadow',8);
    ball(x,h*.84,z,h*.23,'green',1.42);
  }
  function ped(x,z,s=1) {box(x,.12*s,z,.48*s,.24*s,.45*s,'stone');box(x,.39*s,z,.26*s,.30*s,.26*s,'cream');}
  function statue(x,z,s=1){
    ped(x,z,s);cyl(x,.8*s,z,.13*s,.11*s,.54*s,'white',10);
    ball(x,1.13*s,z,.118*s,'white');box(x+.16*s,.85*s,z,.09*s,.36*s,.11*s,'white',0,.25);
    box(x-.15*s,.85*s,z,.09*s,.36*s,.11*s,'white',0,-.16);
  }
  function arcade(x,z,count,width=.57,c='stone') {
    for(let i=0;i<count;i++)span(x+(i-(count-1)/2)*width,0,z,width,.91,c,.28);
  }
  function roofHouse(x,z,w,h,d,c='stone') {
    box(x,h/2,z,w,h,d,c);box(x,h+.07,z,w+.09,.14,d+.09,'red');
    windows(x,.40,z+d/2+.014,w,Math.max(2,Math.round(w*3)),Math.max(1,Math.floor(h/.37)-1));
  }
  function piazza(w,d){
    box(0,-.055,0,w,.10,d,'cream');
    for(let x=-w/2+.15;x<w/2;x+=.30)box(x,-.002,0,.012,.008,d,'road');
    for(let z=-d/2+.15;z<d/2;z+=.30)box(0,-.001,z,w,.008,.012,'road');
  }
  function bridge(shops=false){
    box(0,-.082,0,6.1,.12,2.25,'water');
    for(let i=-1;i<=1;i++)span(i*1.45,.06,0,1.45,shops?.68:.55,'stone',.94);
    box(0,.76,0,4.50,.14,1.14,'stone');
    for(let side of [-1,1]){
      if(shops) for(let i=-3;i<=3;i++)roofHouse(i*.62,side*.45,.57,.52,.41,i%2===0?'gold':'cream');
      else {box(0,.92,side*.55,4.45,.15,.1,'cream');[-1.8,-.9,0,.9,1.8].forEach(x=>{ped(x,side*.55,.42);ball(x,1.12,side*.55,.09,'white',1.4);});}
      if(shops)for(let i=-3;i<=3;i++)box(i*.62,1.43,side*.45,.59,.11,.45,'red');
    }
  }
  function temple(){
    box(0,.12,0,3.4,.24,3.0,'cream');box(0,.24,0,3.16,.10,2.83,'stone');
    for(const z of [-.92,.92])portico(0,.29,z,2.8,1.33);
    box(0,1.78,0,3.2,.22,2.46,'cream');
    add(new T.CylinderGeometry(0,1.58,.55,3,1,false), 'stone',0,2.05,.13,0,Math.PI/2);
  }
  function chapel(mode) {
    const field=mode==='cross'?'white':'cream';
    box(0,.10,0,4.8,.20,3.7,'stone');box(0,.81,0,2.1,1.42,3.0,field);
    box(0,1.02,1.45,2.3,1.86,.22,field);
    if(mode==='cross'){front(0,1.55,2.24,2.1,'white');span(0,.19,1.62,.53,.72,'green',.12);ball(0,1.57,1.58,.20,'green');for(const a of [-1,1])box(a*.74,1,1.579,.09,1.31,.04,'green');}
    else {
      box(0,1.28,.05,3.12,.67,1.57,'cream');
      cyl(0,1.91,-.11,.96,.97,.51,'white',mode==='florence'?8:24);
      dome(0,2.17,-.11,.99,mode==='florence'?1.24:.9,mode==='florence'?'red':'gray');
      cyl(0,mode==='florence'?3.44:3.11,-.11,.16,.22,.26,'cream',8);
      cone(0,mode==='florence'?3.67:3.30,-.11,.17,.23,'gold',8);
      if(mode==='florence'){
        tower(1.73,1.23,.61,2.75,'white');
        for(let i=0;i<6;i++)box(1.73,.28+i*.42,1.55,.64,.074,.025,'green');
        for(let i=0;i<5;i++)box(0,.28+i*.32,1.573,2.3,.043,.035,'green');
      }else{
        portico(0,.18,1.61,2.0,1.06);
        for(const a of [-1,1]){for(let i=0;i<6;i++){const theta=(i+1)*.23;cyl(a*(.76+1.45*Math.sin(theta)),.37,1.8+1.01*(1-Math.cos(theta)),.05,.065,.72,'cream',10);}}
      }
    }
  }
  box(0,-.23,0,6.08,.22,4.65,'base');
  switch(kind) {
    case 'colosseum': {
      const rx=2.05,rz=1.43,N=28;
      const base=cyl(0,.065,0,2.16,2.16,.13,'stone',48);base.scale.z=.73;
      const field=cyl(0,.141,0,1.46,1.46,.045,'road',40);field.scale.z=.70;
      for(let level=0;level<3;level++){
        const r=ring(0,.22+level*.50,0,rx,.055,'cream');r.scale.y=.70;
        for(let i=0;i<N;i++){
          if(level===2 && i>11 && i<26)continue;
          const a=i*2*Math.PI/N;
          const x=rx*Math.cos(a),z=rz*Math.sin(a),ry=-Math.atan2(rz*Math.cos(a),-rx*Math.sin(a));
          span(x,.20+level*.50,z,.43,.39,level%2?'cream':'stone',.31,ry);
        }
      }
      for(let i=0;i<20;i++){const a=i*Math.PI/10;box(1.05*Math.cos(a),.24,.72*Math.sin(a),.30,.12,.09,'stone',-a);}
      break;
    }
    case 'forum':
      piazza(5.45,3.75);
      for(let i=0;i<6;i++){box((i-2.5)*.7,.11,-.92,.50,.22,.73,'stone');cyl((i-2.5)*.7,.76,-.92,.066,.10,1.10,'cream',12);}
      box(0,1.37,-.92,3.99,.12,.27,'stone');span(1.48,.06,1.2,1.1,1.1,'cream',.42);
      for(let i=0;i<8;i++)box(-2.35+i*.62,.065,.55+i%2*.22,.24,.13,.23,'stone',i*.4);
      break;
    case 'arch':case 'peace':
      piazza(4.2,2.3);
      [-1,0,1].forEach(i=>span(i*1.02,0,0,i===0?1.22:.82,i===0?1.95:1.42,kind==='arch'?'stone':'white',.53));
      box(0,1.87,0,3.16,.23,.60,'cream');box(0,2.18,0,3.48,.35,.69,'stone');
      for(const x of [-1.57,-.56,.56,1.57])cyl(x,.88,.34,.065,.09,1.76,'cream',10);
      if(kind==='peace')for(let i=-2;i<=2;i++)ball(i*.35,2.53,0,.13,'green',1.62);
      break;
    case 'basilica':case 'florence':case 'cross':chapel(kind);break;
    case 'roundcastle':
      box(0,.16,0,4.3,.32,3.35,'stone');cyl(0,.92,0,1.52,1.52,1.29,'brick',30);
      cyl(0,1.61,0,1.64,1.64,.18,'stone',30);cyl(0,1.87,0,.86,.90,.43,'stone',18);
      box(0,2.14,0,.9,.24,.82,'cream');statue(0,0,.33);
      for(let i=0;i<20;i++){const a=i*Math.PI/10;box(1.43*Math.cos(a),1.79,1.43*Math.sin(a),.21,.22,.22,'stone',-a);}
      break;
    case 'pantheon':
      cyl(0,.65,-.31,1.49,1.49,1.30,'stone',36);
      dome(0,1.30,-.31,1.44,.75,'gray');
      ring(0,2.017,-.31,.25,.045,'stone');cyl(0,2.016,-.31,.20,.20,.014,'dark',20);
      box(0,.10,1.29,2.50,.19,1.39,'stone');portico(0,.21,1.91,2.24,1.33);
      for(let j=1;j<=2;j++)portico(0,.21,1.91-j*.30,2.22,1.33);
      front(0,1.93,2.38,1.86,'cream');break;
    case 'fountain':
      piazza(5.1,3.3);box(0,1.03,-.82,4.3,2.04,.80,'cream');windows(0,1.42,-.398,4.0,9,2);
      portico(0,.19,-.33,3.85,1.67,'white',8);span(0,.35,-.25,1.25,1.49,'stone',.18);
      cyl(0,.18,.79,1.58,1.65,.29,'stone',26);cyl(0,.34,.79,1.45,1.45,.04,'water',26);
      statue(0,.28,.78);ball(-.66,.44,.55,.32,'cream',.58);ball(.66,.44,.55,.32,'cream',.58);
      break;
    case 'steps':
      piazza(4.7,3.8);for(let i=0;i<12;i++)box(0,.07*(i+1),1.44-i*.24,3.63-Math.abs(i-4)*.12,.14*(i+1),.26,'cream');
      box(0,1.13,-1.60,2.5,1.07,.83,'cream');for(const x of [-.92,.92]){tower(x,-1.55,.37,2.16,'cream');cone(x,2.37,-1.55,.27,.32,'gray',4);}break;
    case 'octagon':
      cyl(0,.83,0,1.36,1.36,1.66,'white',8,Math.PI/8);
      for(let k=0;k<5;k++)cyl(0,.15+k*.30,0,1.369,1.369,.07,'green',8,Math.PI/8);
      cone(0,1.98,0,1.40,.70,'gray',8,Math.PI/8);cyl(0,2.40,0,.16,.18,.25,'cream',8);break;
    case 'bridge':bridge();break;
    case 'ponte':bridge(true);break;
    case 'palazzo':case 'square':case 'piazza':
      piazza(5.6,4.1);roofHouse(-.99,-.83,2.22,1.32,1.83,kind==='piazza'?'brick':'stone');
      tower(-.70,-.82,.51,kind==='piazza'?2.15:2.76,kind==='piazza'?'brick':'stone');
      for(let i=0;i<8;i++)box(-2+i*.29,1.46,.065,.16,.18,.19,'stone');
      if(kind!=='palazzo'){arcade(1.05,-.19,5,.49);statue(.65,1.22,.77);}
      if(kind==='piazza')roofHouse(1.70,-1.26,1.62,1.54,1.12,'brick');
      break;
    case 'david':
      piazza(4.3,3.8);box(0,.69,-1.37,3.65,1.38,.19,'cream');
      for(const x of [-1.28,1.28])cyl(x,.67,-1.16,.10,.125,1.33,'stone',12);
      statue(0,.23,1.55);break;
    case 'palace':case 'university':case 'museum':case 'uffizi':case 'portico':case 'scala':
      piazza(5.65,4.0);
      if(kind==='uffizi'){
        for(const x of [-1.50,1.50]){roofHouse(x,-.02,1.06,1.24,3.50,'stone');for(let j=0;j<6;j++)span(x*.61,0,-1.50+j*.58,.54,.64,'cream',.14,Math.PI/2);}
        arcade(0,-1.63,4,.62,'cream');
      }else{
        const w=kind==='portico'?4.6:3.9;roofHouse(0,-.53,w,kind==='portico'?1.6:1.9,1.82,kind==='university'||kind==='portico'?'brick':'stone');
        arcade(0,.68,kind==='scala'?5:7,w/(kind==='scala'?5:7),'cream');
        if(kind==='scala')front(0,.43,2.42,2.17,'cream');
        if(kind==='university')tower(-1.32,-.70,.54,2.47,'brick');
        if(kind==='palace')for(let j=0;j<5;j++)box(0,.30+j*.31,.385,w,.025,.025,'cream');
        if(kind==='museum'){dome(.97,1.92,-.79,.45,.43,'gray');roofHouse(1.8,-.8,1.02,1.30,2.28);}
      }
      break;
    case 'towers':
      piazza(5.4,3.9);tower(-.70,.12,.77,3.60);tower(.67,.37,.91,2.30,'brick',.12);
      roofHouse(-1.83,-1.24,1.29,.85,1.03,'gold');roofHouse(1.75,-1.26,1.27,1.05,1.15,'stone');
      for(const [x,z,h] of [[-.70,.12,3.60],[.67,.37,2.30]]) for(let j=0;j<h-0.1;j+=.18)box(x,j,z,.83,.024,.79,'red');
      break;
    case 'castle':
      piazza(5.55,4.48);
      for(const z of [-1.57,1.57])box(0,.49,z,4.24,.94,.38,'brick');
      for(const x of [-2.02,2.02])box(x,.49,0,.37,.94,3.14,'brick');
      for(const x of [-1.98,1.98])for(const z of [-1.55,1.55]){cyl(x,.67,z,.47,.50,1.31,'brick',16);cyl(x,1.37,z,.51,.51,.15,'stone',16);}
      tower(0,1.52,.81,2.47,'brick');span(0,0,1.95,.59,.72,'stone',.18);
      for(let i=-7;i<=7;i++)box(i*.265,1,1.61,.13,.17,.28,'brick');break;
    case 'gothic':
      piazza(5.42,4.22);box(0,.91,0,2.68,1.77,2.77,'white');box(0,1.13,-.22,1.62,2.23,2.55,'cream');
      for(let i=-2;i<=2;i++){const h=2.16+(2-Math.abs(i))*.23;box(i*.55,h*.45,1.40,.51,h*.90,.35,'white');cone(i*.55,h,1.44,.34,.39,'white',4,Math.PI/4);span(i*.55,.12,1.62,.37,.77,'shadow',.12);}
      for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const x=i*.61,z=j*.58,y=2.12+(2-Math.abs(i))*.19;cyl(x,y-.13,z,.045,.11,.41,'cream',6);cone(x,y+.20,z,.11,.35,'white',6);}
      cone(0,3.07,.05,.16,.66,'cream',6);ball(0,3.45,.05,.066,'gold');break;
    case 'galleria':
      piazza(5.45,4);for(const x of [-1.20,1.20])roofHouse(x,0,.77,.92,3.26,'stone');
      for(let i=0;i<8;i++)span(0,.17,-1.5+i*.43,1.92,1.06,'cream',.11);
      dome(0,1.37,0,.62,.61,'water');ring(0,1.37,0,.61,.045,'cream');break;
    case 'modern':case 'adi':
      piazza(5.45,3.8);box(0,.64,-.36,3.8,1.24,2.20,kind==='adi'?'red':'cream');
      box(-.88,1.38,-.20,1.72,.85,2.03,kind==='adi'?'stone':'white');
      for(let i=0;i<6;i++)box(-1.52+i*.60,.75,.763,.33,.62,.026,kind==='adi'?'shadow':'water');
      if(kind==='adi'){cyl(.75,.59,1.17,.44,.44,.83,'dark',18);ring(.75,1.02,1.17,.47,.066,'gold');}
      else box(1.13,.89,.77,.75,1.11,.05,'water');
      break;
    case 'park':
      box(0,-.075,0,5.87,.13,4.49,'green');box(0,-.003,0,4.7,.018,.53,'road',-.43);
      for(const [x,z,h] of [[-2,-1.4,1.2],[-1.35,-1.14,.81],[-.50,-1.63,1.06],[.8,-1.02,.93],[2.11,-.87,1.2],[-1.86,.89,.94],[-.85,1.17,.87],[.81,1.65,1.2],[2.11,1.15,.97]])tree(x,z,h);
      {const pond=cyl(-.85,.015,-.26,1.12,1.13,.038,'water',28);pond.scale.z=.56;}
      break;
    default:temple();
  }
  return model;
}

function buildCityModel(T,id) {
  const group=new T.Group(), landmarks=CITY_MODELS[id].landmarks;
  const placements=landmarks.length===2?[[-1.43,0,.45],[1.43,0,.45]]:[[-1.36,-.58,.43],[1.38,-.58,.43],[.16,1.10,.41]];
  for(let i=0;i<landmarks.length;i++){
    const m=buildModel(T,landmarks[i]), [x,z,s]=placements[i];
    m.position.set(x,.34,z);m.scale.setScalar(s);group.add(m);
  }
  const platform=new T.Mesh(new T.BoxGeometry(5.72,.25,4.65),new T.MeshStandardMaterial({color:0xabbaa9,roughness:.9}));
  platform.position.y=.06;group.add(platform);
  return group;
}

function attachModel(host,kind,cityId) {
  const T=window.THREE;
  const scene=new T.Scene();
  scene.background=new T.Color(0xe6ebdf);
  const camera=new T.PerspectiveCamera(37,1,.1,60);
  scene.add(new T.HemisphereLight(0xfff8e4,0x9cafaa,2.3));
  const light=new T.DirectionalLight(0xfff2da,2.5);light.position.set(-4,7,6);scene.add(light);
  const g=cityId?buildCityModel(T,cityId):buildModel(T,kind);scene.add(g);
  let renderer, draw;
  try {
    renderer=new T.WebGLRenderer({antialias:true,alpha:false});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.8));
    renderer.setClearColor(0xe6ebdf);
    draw=()=>renderer.render(scene,camera);
  } catch {
    renderer=makeCanvasRenderer(T,g);
    draw=()=>renderer.render(scene,camera);
  }
  const canvas=renderer.domElement;host.replaceChildren(canvas);
  canvas.tabIndex=0;canvas.setAttribute('aria-label','交互式 3D 建筑示意。方向键旋转，滚轮缩放。');
  const state={angle:.58,elevation:.48,zoom:1,rotate:false};
  let raf=0, dragging=null, last=0;
  function redraw() {
    const r=(camera.aspect<1.18?14:11)/state.zoom;
    camera.position.set(r*Math.cos(state.elevation)*Math.sin(state.angle),r*Math.sin(state.elevation)+.78,r*Math.cos(state.elevation)*Math.cos(state.angle));
    camera.lookAt(0,1.03,0);draw();
  }
  function resize(){
    const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);
    renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();redraw();
  }
  function loop(t){if(last)state.angle+=Math.min(40,t-last)*.00056;last=t;redraw();raf=requestAnimationFrame(loop);}
  function rotate(v){state.rotate=v;cancelAnimationFrame(raf);last=0;if(v)raf=requestAnimationFrame(loop);}
  const zoom=v=>{state.zoom=Math.max(.65,Math.min(1.95,v));redraw();return state.zoom;};
  canvas.addEventListener('pointerdown',e=>{if(e.button!==0)return;dragging=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',e=>{if(!dragging)return;state.angle-=(e.clientX-dragging[0])*.013;state.elevation=Math.min(1.48,Math.max(.07,state.elevation+(e.clientY-dragging[1])*.012));dragging=[e.clientX,e.clientY];redraw();});
  for (const ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,()=>dragging=null);
  canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(state.zoom*Math.exp(-e.deltaY*.0015));},{passive:false});
  canvas.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-'].includes(e.key))return;e.preventDefault();
    if(e.key==='ArrowLeft')state.angle-=.16;if(e.key==='ArrowRight')state.angle+=.16;
    if(e.key==='ArrowUp')state.elevation=Math.min(1.48,state.elevation+.12);
    if(e.key==='ArrowDown')state.elevation=Math.max(.07,state.elevation-.12);
    if(e.key==='+')zoom(state.zoom+.10);if(e.key==='-')zoom(state.zoom-.10);redraw();
  });
  const ro=new ResizeObserver(resize);ro.observe(host);resize();
  return {zoom,rotate, reset:()=>{state.angle=.58;state.elevation=.48;zoom(1);}, dispose:()=>{rotate(false);ro.disconnect();g.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose();}});renderer.dispose();}};
}

// A small, offline software renderer keeps the geometry usable without WebGL.
function makeCanvasRenderer(T,group){
  const domElement=document.createElement('canvas'),ctx=domElement.getContext('2d');
  const light=new T.Vector3(-.55,.8,.65).normalize();
  const geometries=[];
  group.updateMatrixWorld(true);
  group.traverse(o=>{
    if(!o.isMesh)return;
    const p=o.geometry.attributes.position, ix=o.geometry.index;
    const vertices=Array.from({length:p.count},(_,i)=>new T.Vector3().fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld));
    const faces=[];
    for(let i=0;i<(ix?ix.count:p.count);i+=3){
      const ids=[0,1,2].map(j=>ix?ix.getX(i+j):i+j);
      const [a,b,c]=ids.map(j=>vertices[j]);
      const n=b.clone().sub(a).cross(c.clone().sub(a));
      if(n.lengthSq()<1e-8)continue;
      const brightness=.59+.41*Math.max(0,n.normalize().dot(light));
      faces.push({ids,fill:o.material.color.clone().multiplyScalar(brightness).getStyle()});
    }
    geometries.push({vertices,faces});
  });
  return {
    domElement,dispose(){},
    setSize(w,h){domElement.width=w;domElement.height=h;},
    render(scene,camera){
      camera.updateMatrixWorld(true);
      const w=domElement.width,h=domElement.height, visible=[];
      ctx.fillStyle='#e6ebdf';ctx.fillRect(0,0,w,h);
      for(const {vertices,faces} of geometries){
        const v=vertices.map(a=>a.clone().project(camera));
        for(const {ids,fill} of faces){
          const [a,b,c]=ids.map(i=>v[i]);
          if((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)<=0)continue;
          visible.push({a,b,c,d:(a.z+b.z+c.z)/3,fill});
        }
      }
      visible.sort((a,b)=>b.d-a.d);
      for(const {a,b,c,fill} of visible){
        ctx.fillStyle=ctx.strokeStyle=fill;ctx.lineWidth=.65;ctx.beginPath();
        ctx.moveTo((a.x+1)*w/2,(1-a.y)*h/2);ctx.lineTo((b.x+1)*w/2,(1-b.y)*h/2);ctx.lineTo((c.x+1)*w/2,(1-c.y)*h/2);ctx.closePath();ctx.fill();ctx.stroke();
      }
    },
  };
}

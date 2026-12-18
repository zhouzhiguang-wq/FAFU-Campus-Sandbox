import * as THREE from 'three';

const ivory=0xe5dfce,steel=0x959899,dark=0x27282b,yellow=0xe6ad3f;
const sides=[-1,1];
const disk=new THREE.CylinderGeometry(1,1,1,24);
const stone=new THREE.DodecahedronGeometry(1,1);

// IMG 161041 / 161053, seen from the inner zebra crossing. The side
// window and utility door belong to the low return of the east tower.
export function serviceSide(kit,f){
  const {box,tube,shape,oval}=f,{metal,solid}=kit;
  box(0x615951,12.973,-2.044,.314,1.119,.657,.155);
  box(0x8c8275,12.973,-2.05,.413,1.157,.678,.064);
  for(const z of [-1.19,-.59]){
    box(0x6d685e,14.96,z,.436,.527,.063,.088,metal);
    box(steel,14.758,z,.541,.065,.079,.566,metal);
    tube(steel,[14.761,z,.218],[15.184,z,.428],.023);
  }
  box(0xc1bdac,14.968,-.89,.819,.393,.864,.684,metal);
  box(0x484844,15.169,-.777,.822,.023,.559,.553);
  for(let i=-6;i<=6;i++)box(ivory,15.191,-.777,.829+i*.04,.034,.548,.017,metal);
  for(const [z,y] of [[-1.39,1.17],[-1.51,.943]]){
    tube(ivory,[14.924,-1.28,.689],[14.923,z,y],.041);
    tube(ivory,[14.923,z,y],[14.739,z,y+.179],.041);
  }
  for(const h of [1.65,2.933,4.293])box(steel,14.728,-1.567,h,.123,.064,.053);
  tube(0x8d8177,[14.754,-1.569,.202],[14.754,-1.569,5.29],.022);
  // Narrow freestanding board beside the utility box. Text unreadable.
  for(const x of [15.35,16.2]){
    box(dark,x,-.595,.622,.036,.037,1.19,metal);
    tube(dark,[x,-.595,.969],[x,-.351,.055],.018);
  }
  box(0xa8835e,15.77,-.624,.972,.919,.052,.589);
  box(0x334264,16.127,-.715,.394,.685,.076,.62);
  box(ivory,18.024,-.677,.209,.772,.498,.375);
  // Tap manifold and loose turns of hose below the blue-grey glazing.
  for(const x of [10.99,11.778]){
    tube(0x6d6257,[x,-2.358,.25],[x,-2.358,.799],.027);
    box(steel,x,-2.356,.347,.108,.113,.074);
  }
  tube(0x746257,[10.887,-2.358,.751],[11.89,-2.358,.751],.029);
  for(const x of [11.012,11.37,11.725]){
    tube(steel,[x,-2.358,.749],[x,-2.531,.749],.024);
    tube(steel,[x,-2.531,.749],[x,-2.531,.683],.022);
    box(0x904831,x,-2.446,.814,.108,.023,.026,metal);
  }
  const hose=0xd47e3c,coil=new THREE.TorusGeometry(1,.042,5,30);
  for(let i=0;i<5;i++)shape(coil,hose,11.19+.11*Math.sin(2*i),-2.997+i*.054,.314+.022*i,.413,.374,.234,solid,.16*i,Math.PI/2);
  tube(hose,[11.012,-2.531,.702],[11.165,-2.67,.383],.016,solid);
  tube(hose,[11.165,-2.67,.383],[11.512,-2.763,.373],.016,solid);
  for(let i=0;i<18;i++){
    const x=13.895+.329*Math.cos(i*2.4),z=-2.26+.313*Math.sin(i*2.4),h=.49+.379*(i%5)/4;
    tube(0x574334,[13.94,-2.19,.09],[x,z,h],.009,solid);
    for(let j=0;j<3;j++)oval([0x3c5027,0x48602b,0x516936][j],x+.063*Math.sin(i+j),z,h-.06*j,.116,.045,.056,i*2.4,0,.5-j*.36);
  }
  shape(stone,0x484444,27.37,-4.296,.253,.839,.474,.423,solid,-.305,0,-.34);
  shape(stone,0x5c5956,26.23,-4.685,.203,.674,.427,.299,solid,.119,.12,.11);
  shape(disk,0x4a3b39,16.507,-9.431,.041,.376,.376,.099,metal);
  shape(disk,0x382e2c,16.507,-9.431,.093,.348,.348,.013,metal);
  for(let i=-3;i<=3;i++)box(0x655653,16.507+i*.083,-9.431,.103,.017,.6-.026*i*i,.007,metal);
  // Shutter feet, links and the two rows of access readers.
  for(let i=0;i<8;i++){
    const x=8.25+i*.198;
    for(const d of sides)tube(0x777a7b,[x,-2.966,1.18+d*.544],[x+.198,-2.966,1.18-d*.544],.016);
    oval(0x56575a,x+.099,-2.978,1.18,.033,.025,.033);
  }
  for(const s of sides)for(const k of [-1,0,1]){
    const x=s*6.61+1.23*k;
    for(const d of sides){
      box(0x24282a,x,d*.732,1.092,.17,.022,.195,metal);
      for(const t of sides)box(0x70cc94,x+t*.033,d*.746,1.082,.084,.013,.015,solid,0,0,-t*.729);
      box(0x334449,x,d*.524,1.619,.151,.014,.135);
      oval(0x111621,x,d*.538,1.704,.024,.017,.024);
      box(0x373a39,x,d*.731,.487,.227,.022,.069);
    }
  }
  for(const [x,z] of [[8.87,3.32],[9.325,3.291],[9.732,3.264]]){
    box(0x763930,x,z,.319,.319,.323,.051);
    shape(bollard,0xc5472e,x,z,.623,.135,.135,.583,solid);
    shape(stripe,ivory,x,z,.71,.135,.135,.103,solid);
  }
}
const bollard=new THREE.CylinderGeometry(.185,1,1,12);
const stripe=new THREE.CylinderGeometry(.57,.717,1,12);

// Photos 160907, 160910. Work in the outside road's frame. Keep the
// dropped kerb clear, and let the two groups face in different directions.
export function outsideVerge(kit,road,trees,world){
  const a=Math.atan(.1578),top=.261;
  const {box,tube,shape}=road,{metal,solid}=kit;
  const curb=0x88827b;
  const pavers=kit.texture('portal_walk',256,128,c=>{
    c.fillStyle='#534f49';c.fillRect(0,0,256,128);
    for(let j=0;j<4;j++)for(let i=-1;i<4;i++){
      c.fillStyle=['#8a7064','#836856','#886653','#84634f'][(4+i+j*3)%4];
      c.fillRect(i*64+(j%2)*32,j*32,62,30);
    }
  });
  pavers.map.wrapS=pavers.map.wrapT=THREE.RepeatWrapping;
  pavers.map.repeat.set(53,6);
  box(0xffffff,-8.5,10.315,.132,63,3.69,.258,pavers);
  for(const [l,r] of [[-40,-21.13],[-15.72,23]]){
    const n=Math.ceil((r-l)/1.163),w=(r-l)/n;
    for(let i=0;i<n;i++)box(curb,l+(i+.5)*w,8.335,.141,w-.018,.264,.266);
    box(0xecd3a0,(r+l)/2,8.075,.146,r-l,.094,.01);
  }
  box(0xb9ad98,-18.425,8.318,.177,5.45,.373,.084,solid,0,-.343);
  shape(disk,0x403d3d,-5.08,5.183,.143,.396,.396,.013,metal);
  for(let i=-4;i<=4;i++)box(0x635c59,-5.08+.069*i,5.183,.154,.028,.682-.015*i*i,.009,metal);
  box(dark,4.767,7.798,.153,.861,.421,.015);
  for(let i=-7;i<=7;i++)box(steel,4.767+i*.054,7.798,.164,.022,.402,.013,metal);
  tube(ivory,[-8.27,8.895,.249],[-8.27,8.895,6.27],.096);
  for(const [col,h] of [[dark,1.08],[yellow,1.211]])tube(col,[-8.27,8.895,h],[-8.27,8.895,h+.125],.1);
  box(ivory,-8.27,8.766,2.509,.485,.055,1.523,metal);
  box(0xab362f,-8.27,8.733,2.509,.438,.014,1.471);
  for(const u of [-37.7,-31.21,-24.7,-9.35,-2.58,4.82,11.37,18.9]){
    const p=road.at(u,12.59,0),[x,z]=world(p.x,p.z);
    trees.push({base:new THREE.Vector3(x,0,z),h:7.67+.51*Math.sin(u),stemRadius:.171,crownRadius:3.295});
  }
  const tire=new THREE.TorusGeometry(1,.184,6,18);
  const rim=new THREE.TorusGeometry(1,.082,5,18);
  const palette=[0x42474a,0xaca18b,0x35403f,0xc1d5d2,0x744f56,0x383a3d,0xdbccbb,0x505459];
  function parked(u,v,turn,i,bike=false){
    const p=road.at(u,v,top),f=kit.frame(p.x,p.z,turn+a,p.y);
    const col=bike?(i%2?0x0798c8:0xeab93a):palette[i%8];
    const r=bike?.306:.219;
    for(const s of sides){
      const x=.538*s;
      f.shape(bike?rim:tire,0x1e1e20,x,0,r,r/(bike?1.082:1.184),bike?.223:.267,r/(bike?1.082:1.184),solid);
      if(bike){
        f.shape(rim,steel,x,0,r,.246,.165,.246,metal);
        for(let j=0;j<6;j++){
          const dx=.253*Math.cos(j*.5236),dh=.253*Math.sin(j*.5236);
          f.tube(steel,[x-dx,0,r-dh],[x+dx,0,r+dh],.006);
        }
      }else f.shape(disk,0x898784,x,0,r,.158,.158,.078,metal,0,Math.PI/2);
      f.tube(dark,[x,-.083,r],[x,.083,r],.043);
      f.tube(col,[.538,.069*s,r],[.426,.041*s,.709],.022);
      f.tube(steel,[.354,0,.97],[.372,s*.279,1.001],.015);
      f.tube(dark,[.372,s*.192,1.001],[.372,s*.284,1.001],.024);
      f.tube(dark,[-.2,0,.277],[-.25,.148*s,.01],.012);
    }
    f.tube(col,[.43,0,.676],[.354,0,.97],.034);
    if(bike){
      for(const [x,h] of [[-.538,r],[.423,.664],[-.259,.749]])f.tube(col,[-.087,0,.283],[x,0,h],.036);
      f.tube(col,[-.538,0,r],[-.226,0,.654],.021);
      f.oval(dark,-.253,0,.763,.137,.088,.039);
      f.box(col,.617,0,.746,.313,.371,.032);
      for(const d of sides){
        f.box(col,.617,.176*d,.951,.328,.025,.023);
        f.box(col,.617+d*.154,0,.951,.025,.37,.023);
        for(let k=-2;k<=2;k++){
          f.box(col,.617+k*.072,.176*d,.846,.011,.016,.21);
          f.box(col,.617+d*.154,k*.08,.846,.013,.017,.21);
        }
        f.box(dark,-.087,.154*d,.283+.111*d,.097,.077,.024);
        f.tube(steel,[-.087,0,.283],[-.087,.154*d,.283+.111*d],.014);
      }
      f.box(col,-.538,0,.664,.353,.093,.06);
    }else{
      f.box(dark,0,0,.239,.817,.343,.089);
      f.oval(col,-.341,0,.49,.471,.194,.207);
      f.oval(dark,-.317,0,.676,.421,.192,.084);
      f.oval(0xa12b29,-.773,0,.54,.058,.117,.044);
      f.oval(col,.369,0,.584,.11,.203,.343,0,0,.203);
      f.oval(col,.397,0,.94,.131,.166,.105);
      f.oval(0xf5edd1,.496,0,.945,.045,.112,.065);
      if(i%3!==1){
        f.box(dark,-.742,0,.691,.321,.284,.062);
        f.oval(dark,-.751,0,.802,.199,.204,.143);
        f.oval(col,-.751,0,.86,.201,.21,.094);
      }
      for(const d of sides){
        f.tube(steel,[.366,d*.163,.991],[.342,d*.262,1.18],.011);
        f.oval(dark,.342,d*.262,1.183,.03,.074,.048);
      }
    }
  }
  parked(-21.91,8.98,3.18,1,true);
  parked(-23.28,9.494,2.115,2,true);
  for(const [u,n] of [[-36.61,13],[-14.93,7],[-7.31,9],[2.425,8],[11.171,8]]){
    for(let i=0;i<n;i++){
      const j=i+Math.abs(Math.floor(u));
      parked(u+i*.929,9.583+.115*Math.sin(j),1.354+.189*Math.cos(j)+(j%4===2?Math.PI:0),j);
    }
  }
}

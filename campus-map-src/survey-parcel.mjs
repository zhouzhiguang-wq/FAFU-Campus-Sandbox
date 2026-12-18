import * as THREE from 'three';
import {depot} from './survey-south-line.mjs';

// 161134 and the first 20 seconds of the walk. Facing the north wall the
// timber screen is on the left, beside the open east end of the shop.
export function addParcelShop(kit){
  const f=kit.frame(0,0),{box,tube,face}=f;
  const {west:w,east:e,front:n,rear:s}=depot;
  const white=0xeeeae4,grey=0x777673,post=0x3c4144,dark=0x292e34;
  const glass=kit.material('parcel_glass',{roughness:.24,metalness:.14});
  const timber=kit.material('parcel_wood',{roughness:.68});
  const stone=kit.material('parcel_fascia',{roughness:.81});
  const a=(w+e)/2,b=(n+s)/2;
  box(0xc2b8b1,a,b,.217,e-w,s-n,.436);
  box(0x726e69,a,b,4.12,33.77,14.72,.21);
  box(0xb9b6ae,a,b,4.33,33.75,14.72,.235,stone);
  box(0xd4d2ca,a,b,4.453,33.88,14.82,.052,stone);
  for(const z of [n-1.015,s+1.015]){
    box(0x6b6664,a,z,4.213,33.8,.055,.339,stone);
    for(let i=0;i<26;i++)box([0x787672,0x88837d,0x80817f,0x82817e][i%4],
      a+(i-12.5)*1.3,z,4.211,1.289,.084,.315,stone);
  }
  for(const x of [w-.89,e+.89]){
    box(0x82817f,x,b,4.212,.09,14.8,.36,stone);
    for(let j=-5;j<=5;j++)box(0x555352,x,b+j*1.29,4.21,.103,.018,.35);
  }
  box(white,a,s-.1,2.15,32,.21,3.88);
  box(white,78.95,n+.09,1.78,14.1,.2,2.715);
  for(const x of [65.12,71.79,76.63,82.36,86.06,89.5,96.87]){
    box(0xd3cfc7,x,n+.09,2.25,.23,.27,3.72);
  }
  box(dark,77.33,n+.02,3.555,24.67,.158,.932,kit.metal);
  for(let i=0;i<15;i++){
    const x=65.91+i*1.636;
    if(i===1||i===3||i===12){
      for(let j=-3;j<=3;j++)box(0xb1997f,x+j*.211,n-.108,3.55,.075,.18,.752,timber);
    }else box(i%3===1?0x535c64:0x455058,x,n-.073,3.55,1.524,.043,.744,glass);
  }
  for(const z of [n-.105,n-.145])box(post,77.26,z,3.107,24.69,.108,.118,kit.metal);
  // Two glazed entrances, a window above the low sill and visible rails.
  function opening(x0,x1,count,sill){
    const dx=(x1-x0)/count,h=(3.08+sill)/2;
    if(sill>.5)box(white,(x0+x1)/2,n+.1,(sill+.42)/2,x1-x0,.2,sill-.42);
    for(let i=0;i<=count;i++){
      box(dark,x0+dx*i,n-.071,h,.076,.15,3.12-sill,kit.metal);
      if(i<count)box([0x40535a,0x33464d,0x4a6064][i%3],x0+dx*(i+.5),n-.02,h,dx-.062,.056,3.08-sill,glass);
    }
    for(const y of [sill,2.67])box(post,(x0+x1)/2,n-.09,y,x1-x0,.137,.068,kit.metal);
    if(sill<.5)for(const t of [-1,1]){
      const x=(x0+x1)/2+.135*t;
      tube(0xc2c3be,[x,n-.23,1.22],[x,n-.23,1.91],.022);
      for(const y of [1.22,1.91])tube(0x999a95,[x,n-.135,y],[x,n-.23,y],.022);
    }
  }
  opening(65.28,68.55,4,.45);opening(68.55,71.76,4,1.13);opening(86.11,89.45,4,.45);
  // White west gable has two tall inset windows with clerestory slats above.
  box(white,w+.09,b,2.18,.194,12.69,3.71);
  for(const z of [n+1.31,s-1.36]){
    box(post,w-.032,z,2.045,.071,1.93,2.2);
    for(const j of [-1,1])box(0x52646b,w-.081,z+j*.451,2.12,.038,.831,1.78,glass);
  }
  box(dark,w-.032,b,3.62,.072,12.73,.817);
  for(let j=0;j<60;j++)if(j%15<9)
    box(0x95795e,w-.083,n+.097+j*.211,3.604,.13,.064,.736,timber);
  box(white,e-.105,6.07,2.18,.21,6.08,3.68);
  box(post,e+.011,5.28,2.02,.063,1.54,1.62);
  box(0x415158,e+.054,5.28,2.02,.04,1.43,1.52,glass);
  box(white,93.21,n+.13,.84,7.56,.26,.849);
  for(let i=0;i<33;i++)box([0xb79376,0xc5a688,0xab8569][i%3],89.63+i*.224,n+.016,2.319,
    .103,.213,3.372,timber);
  // Only the shelves visible through the open end, no invented rear rooms.
  for(let i=0;i<4;i++){
    const x=96.54-1.15*i;
    for(let j=0;j<=4;j++){
      box(0xafb1ae,x,2.64,.59+.46*j,1.126,.71,.033,kit.metal);
      if(j===4)continue;
      for(let k=0;k<3;k++){
        const h=.19+.18*Math.abs(Math.sin(i+3*j+8*k));
        box([0xba946e,0x877567,0xcba37c,0xc1bbae,0x8d6749][(i+j+2*k)%5],
          x-.37+.36*k,2.57,.62+.46*j+h/2,.322,.453,h);
      }
    }
    box(0x77797d,x+.547,2.305,1.533,.022,.024,2.17,kit.metal);
    box(0xe5e7df,x,-.56,3.99,.103,1.42,.036,kit.lamp);
  }
  box(0xaea79d,e+.36,-.53,.258,2.275,6.15,.181,stone,0,0,-.111);
  for(let i=0;i<32;i++)box(0x817d76,e+.36,-3.38+i*.183,.354,2.251,.032,.02,stone,0,0,-.111);
  function sign(id,x,y,z,width,height,draw,alpha=false){
    const m=kit.texture(id,1536,288,draw,{alphaTest:alpha ? .38 : 0,roughness:.73});
    m.map.anisotropy=4;
    face(m,x,z,y,width,height,Math.PI);
  }
  sign('parcel_title',93.25,2.447,n-.127,7.157,1.49,ctx=>{
    ctx.strokeStyle='#e8e7de';ctx.lineWidth=16;ctx.lineJoin='round';
    ctx.fillStyle='#56805a';ctx.shadowColor='#19190b';ctx.shadowBlur=6;ctx.shadowOffsetY=6;
    for(const [line,y,size] of [['福建农林大学（福州大学城校区）',72,98],['快递 服务 中心',214,108]]){
      ctx.font='bold '+size+'px "Microsoft YaHei",sans-serif';
      ctx.strokeText(line,768,y,1500);ctx.fillText(line,768,y,1500);
    }
  },true);
  const red=kit.texture('parcel_fraud_notice',2048,192,ctx=>{
    ctx.fillStyle='#8f1a24';ctx.fillRect(0,0,2048,192);
    ctx.fillStyle='#edc450';ctx.font='bold 116px "Microsoft YaHei",sans-serif';
    ctx.fillText('真假网店难分辨，购物不慎就被骗',1024,99,1960);
  });
  face(red,78.81,n-.21,3.56,8.72,.8,Math.PI);
  for(const x of [75.06,78.81,82.56])box(0xbab3a6,x,n-.26,3.953,.082,.089,.12);
  const wire=[[83.1,3.08],[81.7,2.93],[79.42,2.86],[76.72,3.08]];
  for(let i=1;i<wire.length;i++)tube(0x393a39,[wire[i-1][0],n-.16,wire[i-1][1]],[wire[i][0],n-.16,wire[i][1]],.012);
  for(const [x,h,w] of [[72.34,2.01,.37],[85.3,2.05,.52],[84.78,2.03,.35]]){
    box(0x21557b,x,n-.045,h,w,.028,w*.71);
    for(let i=-1;i<=1;i++)box(0xa5c5d3,x,n-.066,h+.042*i,w*.69,.012,.011);
  }
  // Orange nested trolley, by the western doors.
  for(const dx of [-.45,.45])for(const dz of [-.24,.24])
    f.oval(0x28282b,73.79+dx,n-.59+dz,.54,.085,.034,.085);
  for(let j=0;j<9;j++)box(0xbe4721,73.79,n-.59,.656+.074*j,1.02,.59,.058,kit.metal);
  for(let i=-4;i<=4;i++)box(0xb84a23,73.79+.119*i,n-.343,1.609,.024,.025,.869,kit.metal);
  for(let i=0;i<4;i++)box(0xac3919,73.79,n-.344,1.353+.227*i,1.02,.035,.028,kit.metal);
}

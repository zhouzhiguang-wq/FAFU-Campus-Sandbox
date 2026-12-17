// Coordinates are relative to the doorway. The sign is on the adjoining
// lecture hall, not the second bay of the auditorium's portico.
export function hallWings(kit,f){
  const {box,face,tube}=f;
  const ash=0xc9beb3,band=0xd3c9bf,joint=0x948b84;
  const frame=0x26282e,steel=kit.metal;
  const dark=kit.material('entry_glass_ting',{roughness:.235,color:0x8295a4});
  function stone(x,v,width,lo,hi){
    box(ash,x,v,(lo+hi)/2,width,.16,hi-lo);
    for(let i=lo+.651;i<hi;i+=.651)box(joint,x,v-.083,i,width,.011,.012);
    const n=Math.ceil(width/1.235);
    for(let j=1;j<n;j++)box(joint,x+width*(j/n-.5),v-.084,(lo+hi)/2,.012,.011,hi-lo);
  }
  function strip(x,v,width,lo,hi,n,m){
    const h=(hi-lo)/m,w=width/n;
    box(frame,x,v,(lo+hi)/2,width+.068,.08,hi-lo+.062,steel);
    for(let j=0;j<m;j++)for(let i=0;i<n;i++){
      const y=lo+(j+.5)*h,u=x-width/2+(i+.5)*w;
      box([0x657885,0x586974,0x71838a,0x7f8c91][(i+3*j)%4],u,v-.054,y,w-.036,.04,h-.034,dark);
    }
  }
  const label=kit.texture('huizhi_bronze',480,1670,c=>{
    c.fillStyle='#60432a';c.font='bold 252px "KaiTi","STKaiti",serif';
    [...'汇智报告厅'].forEach((s,i)=>c.fillText(s,309,186+i*319,252));
    c.save();c.translate(91,835);c.rotate(Math.PI/2);
    c.font='bold 98px "Times New Roman",serif';c.fillText('HUIZHI LECTURE HALL',0,0,1325);
    c.restore();
  },{roughness:.52,metalness:.23,alphaTest:.26});
  label.map.anisotropy=8;
  stone(24.57,-5.42,11.98,.28,11.39);
  strip(26.934,-5.529,1.769,1.13,11.365,2,11);
  strip(21.934,-5.529,2.34,1.13,8.32,2,6);
  box(0x4e2b28,21.934,-5.606,1.86,1.96,.07,1.426);
  box(0x382c28,21.934,-5.658,1.86,.057,.037,1.44,steel);
  face(label,24.94,-5.535,7.06,1.45,5.05,Math.PI);
  box(0x433935,25.394,-5.539,2.76,.491,.053,.359,steel);
  for(const h of [9.919,11.28])box(band,24.69,-5.68,h,12.13,.365,.166);
  box(band,20.94,-5.721,8.591,4.88,.479,.251);
  box(0x33465b,20.94,-5.089,9.161,4.86,1.86,.14,kit.solid,0,-.459);
  for(let i=0;i<17;i++)box(0x172f43,20.94,-5.866+i*.096,8.859+i*.0475,4.86,.021,.021);

  // Low wing, door and outside flight behind the cycad at the other end.
  stone(-24.08,-1.279,13.08,.29,7.68);
  for(const u of [-20.17,-24.13])strip(u,-1.414,2.09,1.78,7.23,2,5);
  strip(-27.54,-1.414,1.52,4.16,6.05,2,2);
  box(band,-24.08,-1.63,7.59,13.22,.666,.267);
  box(0x776e68,-24.08,-1.66,7.4,13.22,.49,.068);
  box(ash,-20.403,-3.23,1.064,5.31,3.38,1.551);
  for(let i=0;i<15;i++){
    const h=1.841+.155*(i+1);
    box(0xbfb1aa,-23.229-i*.269,-3.23,(h+.267)/2,.27,3.38,h-.267);
  }
  box(ash,-27.872,-3.23,2.211,1.954,3.38,3.912);
  box(ash,-25.025,-4.858,3.29,4.83,.184,.858,kit.solid,0,0,-.522);
  box(0xab9f97,-25.025,-4.858,3.712,4.81,.217,.081,kit.solid,0,0,-.522);
  box(ash,-27.915,-4.858,4.573,1.891,.181,.841);
  box(ash,-20.48,-4.858,2.254,5.199,.181,.832);
  box(0xb0a79f,-20.48,-4.858,2.677,5.209,.21,.081);

  for(let i=0;i<5;i++){
    box(joint,-18.69-i*.934,-4.957,1.483,.012,.021,2.34);
    box(joint,-23.39-i*.84,-4.913,1.53+i*.238,.012,.081,2.56+i*.476);
  }
  for(let j=0;j<4;j++)box(joint,-22.31,-4.948,.769+j*.529,9.302,.033,.014);
  for(let i=0;i<14;i++)box(band,-23.227-i*.269,-3.211,1.995+i*.155,.295,3.174,.027);
  // Long glazed enclosure with its narrow end toward the road.
  const center=-30.91,mid=-8.65;
  box(0xb9afa9,center,mid,.536,3.98,14.27,.553);
  box(0x26282a,center,mid,2.104,3.704,14.013,2.67);
  box(0x434948,center,mid,3.533,4.103,14.39,.159,steel);
  box(0x92938c,center,mid,3.616,4.087,14.38,.043,steel);
  strip(center,-15.705,3.855,.826,3.443,3,2);
  for(const s of [-1,1]){
    const x=center+s*1.928;
    box(frame,x,mid,2.116,.094,14.118,2.651);
    for(let i=0;i<11;i++){
      const v=mid+(i-5)*1.281;
      for(const j of [0,1])box(j?0x899699:0x52656b,x+s*.062,v,1.456+j*1.31,.057,1.231,1.268,dark);
      box(0x7d7672,x,v,.553,.153,.014,.474);
    }
  }
  // The white camera arm rises from behind the burgundy hedge.
  const white=0xedebe4;
  tube(white,[-21.1,-7,.296],[-21.1,-7,3.819],.047,steel);
  tube(white,[-21.1,-7,3.817],[-21.86,-7,3.817],.045,steel);
  tube(white,[-21.86,-7,3.817],[-21.86,-7,3.597],.033,steel);
  f.oval(white,-21.86,-7,3.537,.118,.118,.118);
  f.oval(0x30383b,-21.86,-7.028,3.465,.086,.094,.085);
}

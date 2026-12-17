// The short name board faces the roundabout. The pair on the long north
// elevation and the college entrance are from IMG_20261216_104758.
export function addWutongSigns(k,east,north){
  function panel(draw,w,h){
    return k.texture('wutong_graphics',w,h,draw,{roughness:.57});
  }
  const sign=panel(c=>{
    c.fillStyle='#005942';c.fillRect(0,0,1536,320);
    c.fillStyle='#bd4527';c.beginPath();c.moveTo(0,0);c.lineTo(452,0);c.lineTo(338,320);c.lineTo(0,320);c.fill();
    c.fillStyle='#fff';c.beginPath();c.arc(177,160,102,0,Math.PI*2);c.fill();
    c.strokeStyle='#4c8784';c.lineWidth=5;c.stroke();
    c.strokeStyle='#9cba55';c.lineWidth=15;c.beginPath();c.arc(177,160,68,-.8,4.44);c.stroke();
    c.strokeStyle='#399677';c.beginPath();c.arc(153,137,32,-.9,1.88);c.stroke();
    c.fillRect(431,71,1105,3);
    c.font='bold 39px "Microsoft YaHei",sans-serif';
    c.fillText('Fuzhou  University  Town  Campus     福州大学城校区',979,38,1023);
    c.font='900 163px "Microsoft YaHei",sans-serif';
    [...'第四食堂'].forEach((s,i)=>c.fillText(s,566+253*i,166));
    c.font='bold 72px Arial,sans-serif';c.fillText('NO.4      Dining      HALL',961,280);
  },1536,320);

  const shop=panel(c=>{
    c.fillStyle='#231b16';c.fillRect(0,0,512,180);
    c.strokeStyle='#ffbe60';c.lineWidth=7;c.strokeRect(4,4,504,172);
    c.fillStyle='#fffce9';c.font='bold 99px "Microsoft YaHei",sans-serif';c.fillText('淘小橙',256,95);
  },512,180);

  function board(a,c,w){
    a.box(0x16463f,c,.102,4.74,w,.224,w/4.8,k.metal);
    a.face(sign,c,.218,4.74,w,w/4.8);
  }
  board(east,6.54,5.96);
  for(const c of [15.655,44.575])board(north,c,6.79);

  const gold=k.texture('wutong_letters',512,1280,g=>{
    g.textAlign='center';g.textBaseline='middle';
    g.font='bold 330px "KaiTi","STKaiti","SimSun",serif';
    const gradient=g.createLinearGradient(74,0,498,81);
    gradient.addColorStop(0,'#a57a32');gradient.addColorStop(.48,'#ffe6a6');
    gradient.addColorStop(.78,'#cda257');gradient.addColorStop(1,'#fae8bb');
    for(let j=0;j<3;j++){
      const y=202+j*417;
      g.fillStyle='#654822';g.fillText('梧桐楼'[j],311,y+10);
      g.fillStyle=gradient;g.fillText('梧桐楼'[j],306,y);
    }
    g.translate(68,641);g.rotate(Math.PI/2);
    g.font='bold 90px Georgia,serif';g.fillStyle='#90672d';g.fillText('WUTONG  BUILDING',1,3,1195);
    g.fillStyle='#ffe2a6';g.fillText('WUTONG  BUILDING',0,0,1195);
  },{alphaTest:.31,metalness:.24,roughness:.37});
  east.face(gold,19.05,.012,13.72,2.055,5.08);

  const college=panel(g=>{
    g.fillStyle='#c3bbb1';g.fillRect(0,0,1792,404);
    g.shadowOffsetY=6;g.shadowBlur=4;g.shadowColor='#433828bd';
    g.lineWidth=13;g.strokeStyle='#e5e9ed';g.beginPath();g.arc(168,204,107,0,Math.PI*2);g.stroke();
    g.fillStyle='#406477';g.beginPath();g.arc(168,204,80,0,Math.PI*2);g.fill();
    g.strokeStyle='#cee2d9';g.lineWidth=7;g.beginPath();g.arc(168,200,60,.62,5.74);g.stroke();
    g.fillStyle='#8eb76a';g.beginPath();g.ellipse(165,201,19,43,.65,0,Math.PI*2);g.fill();
    g.fillStyle='#e7eef5';g.font='bold 177px "KaiTi","STKaiti","SimSun",serif';
    [...'人工智能学院'].forEach((letter,i)=>g.fillText(letter,434+i*236,147));
    g.shadowColor='transparent';g.fillStyle='#263137';g.font='bold 83px Arial,sans-serif';
    g.fillText('College of Artificial Intelligence',1024,291,1374);
  },1792,404);
  north.box(0xb5afa8,54.12,.142,4.948,8.07,.37,1.834,k.metal);
  north.face(college,54.12,.337,4.948,8.042,1.812);
  north.box(0x302c26,53.87,.026,2.849,2.423,.24,.858);
  north.face(shop,53.87,.157,2.849,2.404,.842);
  // Plaques to the right of the college door. The inscriptions are too
  // small in the source to transcribe.
  for(let j=0;j<3;j++)for(let i=0;i<(j===2?2:3);i++){
    const w=j===2?2.108:1.359;
    const c=56.014+(i+.5)*(w+.067);
    north.box(0xc1994b,c,-.107,1.44+j*.756,w,.115,.705,k.metal);
    north.box(0xe2c77b,c,-.045,1.44+j*.756,w-.077,.015,.632,k.metal);
    if(j===2)north.box(0x8b2018,c,-.028,3.185,w-.063,.025,.104);
  }
}

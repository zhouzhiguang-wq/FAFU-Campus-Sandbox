// Along the south wall of Luming 4, +u towards Jingyi, +v towards the outside road.
// The inner crossroad is the fixed point. The satellite roof and kerbs are estimates.
export const angle=.1713727354, ox=70.037, oz=329.927;
const c=Math.cos(angle),s=Math.sin(angle);
export const world=(u,v)=>[ox+c*u-s*v,oz+s*u+c*v];
export const local=(x,z)=>[(x-ox)*c+(z-oz)*s,(z-oz)*c-(x-ox)*s];
export const depot={west:65,east:97,front:-3.6,rear:9.1};

export function onSouthStreet(x,z){
  const [u,v]=local(x,z);
  return (u> -44&&u<112&&v> -25.2&&v<21.2+.155*u)
    ||(u>=95&&u<192&&v> -35.5+.029*(u-104)&&v<1.4);
}

export function southPlan(plan){
  const {origin,worldOrigin,matrix:[a,b,c,d],metresPerUnit:k}=plan.transform;
  function pixel(u,v){
    const [x,z]=world(u,v),i=x/k+worldOrigin[0],j=z/k+worldOrigin[1];
    return [origin[0]+a*i+b*j,origin[1]+c*i+d*j].map(n=>+n.toFixed(3));
  }
  const {west:w,east:e,front:f,rear:r}=depot;
  plan.buildings.push({id:'P12',name:'旗山校内快递驿站',aliases:['快递服务中心','顺丰收寄店','快递站'],
    zone:'公共服务',height:4.55,outline:[pixel(w,f),pixel(e,f),pixel(e,r),pixel(w,r)],courts:[],
    note:'驿站位于鹿鸣苑④南面、南1门通道西侧。轮廓按卫星图与地面实拍估算。'});
  Object.assign(plan.buildings.find(b=>b.id==='R11'),{name:'景艺楼',zone:'公共服务',aliases:['风景园林与艺术学院','鹿鸣苑南侧长楼'],
    note:'楼名按正门题字核对。建筑轮廓按原航拍估算。'});
  const gate=id=>plan.sites.find(t=>t.id===id);
  gate('G02').point=plan.nodes.SG=pixel(0,0);
  plan.nodes.EH=pixel(105.5,-15.5);
  gate('G03').point=plan.nodes.S1=pixel(106.8,8);
  gate('G03').note='快递服务中心东侧通道。通往校外的末段和开放状态待核。';
  const road=id=>plan.roads.find(t=>t.id===id);
  Object.assign(road('RD81'),{name:'南1门 · 快递站东侧通道',width:7});
  Object.assign(road('RD82'),{name:'南1门接线（外端待核）',via:[pixel(108.4,26)]});
  Object.assign(road('RD74'),{width:10});
  Object.assign(road('RD76'),{width:15});
  Object.assign(road('RD125'),{name:'景艺楼西南路口',via:[],width:10});
  Object.assign(road('RD30'),{name:'景艺楼南路',width:9,via:[pixel(191,-14.1),pixel(181,-15.5)]});
  return plan;
}

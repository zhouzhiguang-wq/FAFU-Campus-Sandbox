import {libraryBank,diningBank,nearBank,inlet,garagePoint,garageEnd,street,walk} from './survey-zijin-lines.mjs';

// Draw the survey on the standalone plan too. Keep the original road IDs
// for links and leave the raw base map intact for the Blender importer.
export function zijinPlan(plan){
  const {origin,worldOrigin,matrix:[a,b,c,d],metresPerUnit:s}=plan.transform;
  const {roads,nodes,waters}=plan;
  function pixel([x,z]){
    const u=x/s+worldOrigin[0],v=z/s+worldOrigin[1];
    return [origin[0]+a*u+b*v,origin[1]+c*u+d*v].map(n=>+n.toFixed(2));
  }
  const trace=(line,n)=>line.getPoints(n).map(p=>pixel([p.x,p.z]));
  const at=([x,y])=>p=>Math.hypot(p[0]-x,p[1]-y)<.05;
  const pool=waters.findIndex(p=>p.some(at([957.75,661.29])));
  const channel=waters.find(p=>p.some(at([880.5,646.8])));
  const east=channel.findIndex(at([1051,617.8])),west=channel.findIndex(at([840.5,620.2]));
  const bend=channel.findIndex(at([880.5,646.8]));
  if(pool<0 || east<0 || west<0 || bend<0)throw new Error('Zijin survey needs new shoreline anchors');
  waters[pool]=trace(inlet,90).slice(1);
  // Follow the south bank back through the bridge, and the opposite bank
  // back towards the library forecourt. The rest of the lake is unchanged.
  channel.splice(east+1,channel.length-east-1,pixel([108.14,41.49]),
    ...trace(nearBank,40).reverse(),...trace(diningBank,216).reverse().slice(1));
  channel.splice(bend,3,pixel([-59,54]),...trace(libraryBank,140).reverse(),pixel([61.45,9.01]));
  channel.splice(0,west,pixel([-58,67]),pixel([-68,61]));
  const road=id=>roads.find(r=>r.id===id);
  const driveway=Array.from({length:21},(_,i)=>pixel(garagePoint(22.49+(garageEnd-22.49)*i/20)));
  nodes.libParking=driveway.pop();
  Object.assign(road('RD56'),{to:'libParking',via:[road('RD56').via[0],...driveway]});
  nodes.libApron=pixel([47.1,11.2]);
  roads.push({id:'RD56a',name:'图书馆南侧步道',from:'LS',to:'libApron',kind:'walk',width:4.3,
    via:[[-36.54,52.52],[-22.92,52.07],[.92,46.74],[21,35],[35,22.9]].map(pixel)});
  const lane=trace(street,42);
  nodes.CWlane=lane.pop();
  Object.assign(road('RD83'),{name:'子衿餐厅西侧车道',kind:'local',width:7.26,via:lane.slice(1)});
  const path=trace(walk,22);
  nodes.zijinPatio=pixel([67,83.05]);
  nodes.zijinKerb=path.pop();
  roads.push({id:'RD83a',name:'子衿餐厅前步道',from:'zijinPatio',to:'zijinKerb',kind:'walk',width:3.2,via:path});
  nodes.westEntrance=pixel([50.9,109.1]);
  return plan;
}

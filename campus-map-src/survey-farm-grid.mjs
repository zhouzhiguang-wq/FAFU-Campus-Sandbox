import plan from './campus-layout.json';

// Coordinates refer to the full 868 px north-up view, not the cropped
// red annotation. Tie points are the roundabout and the field crossings.
const {origin,worldOrigin,matrix:[a,b,c,d],metresPerUnit:m}=plan.transform;
const det=a*d-b*c;
export function farmPlan(x,y){return [563.65+.392*x,235.47+.3914*y];}
export function farmWorld(x,y){
  const [u,v]=farmPlan(x,y),p=u-origin[0],q=v-origin[1];
  return [m*((d*p-b*q)/det-worldOrigin[0]),m*((a*q-c*p)/det-worldOrigin[1])];
}
export function farmPixel(x,z){
  const p=x/m+worldOrigin[0],q=z/m+worldOrigin[1];
  return [(origin[0]+p*a+q*b-563.65)/.392,(origin[1]+p*c+q*d-235.47)/.3914];
}

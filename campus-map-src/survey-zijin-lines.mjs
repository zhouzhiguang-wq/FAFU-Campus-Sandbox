import * as THREE from 'three';

// Local station u runs from the library steps past the garage entrance.
// After the sign in 105529 the parking lane follows the bend on its own bank.
// Use the same circular offset for the pavement, markings, trunks and bikes.
const ox=36.704,oz=-11.02,angle=1.687,C=Math.cos(angle),S=Math.sin(angle);
const start=32,radius=24,mid=19.72;
export const garageEnd=49.2;
export function garagePoint(u,d=mid){
  const a=Math.max(0,u-start)/radius,r=radius+d-mid;
  const v=Math.min(u,start)+r*Math.sin(a),w=d+r*(Math.cos(a)-1);
  return [ox+C*v+S*w,oz+S*v-C*w,angle+a];
}

export const curve=(points,closed=false)=>new THREE.CatmullRomCurve3(
  points.map(([x,z])=>new THREE.Vector3(x,0,z)),closed);
// Trace the two banks separately. Their western ends share the two corners
// of the wetland reach under Lingyun bridge. No raised strip across the join.
export const bridgeX=-49.3,bridgeNorth=61.14,bridgeSouth=72.48;
export const libraryBank=curve([
  [60.36,15.12],[59.56,23.95],[58.28,29.62],[56.31,34.34],[53.17,38.92],
  [49.55,42.68],[45.89,43.61],[39.12,43.4],[32.7,44.72],[26,47.28],
  [18.2,51.13],[10,53.26],[3,54.61],[-4.5,56.15],[-11.2,57.76],[-17.3,59.48],
  [-22.32,60.07],[-26.2,59.88],[-30.55,59.24],[-33.78,58.21],[-37.19,57.31],
  [-40.2,57.42],[-43,58.14],[-46,59.56],[bridgeX,bridgeNorth]
]);
export const diningBank=curve([
  [bridgeX,bridgeSouth],[-45.5,70.44],[-41,69.01],[-36,68.26],
  [-31.14,68.11],[-30.68,68.34],[-30.26,68.64],[-29.78,68.29],[-29.35,67.89],
  [-26,67.06],[-20,65.76],[-15,65.16],[-9,64.81],[0,64.94],[6,67.06],[10,70.67],[13.38,73.2],[20.22,71.39],[26.9,68.58],
  [32.29,65.48],[37.59,61.88],[41.64,58.23],[46.16,53.33],[50.08,48.94],[54.4,45.3]
]);
// The balustrade, return stair and foreground rocks in F278F6D9 constrain
// the second shore, viewed from the north side of the dining terrace.
export const nearBank=curve([
  [54.4,45.3],[56.51,43.63],[58.45,41.65],[60.5,39.74],[63.2,37.71],
  [66.61,35.03],[69.63,32.67],[72.36,30.75],[75.62,30.79],[78.22,34.98],[79.88,39.53],[81.19,40.61],[82.38,40.85]
]);

export const street=curve([[-1.51,93.13],[6,87.9],[15.9,82.1],[23,78.7],[31.7,73.8],
  [38.6,69.35],[44.32,65.36]]);
export const walk=curve([[60.28,81.97],[54.01,79.31],[50.25,76.54],[47.05,73.85],[43.99,69.39]]);
export const inlet=curve([[43.05,80],[43.53,78.24],[44.72,77.51],[46.68,77.64],[48.74,79.1],
  [53.16,83.15],[55.07,86.05],[56.42,90.67],[57.48,103.3],[56.65,107.34],
  [55.5,108.56],[53.79,107.86],[53.18,98.09],[53.4,93.6],[51.17,88.24],
  [51.1,86.22],[49.04,85.07],[45.43,83.43]],true);

export function parkingOffset(x,z){
  const u=(x-ox)*C+(z-oz)*S,d=(x-ox)*S-(z-oz)*C;
  return u>start && d>10 && d<19 && u<54.5?garagePoint(u,d):null;
}

import { addHongyi } from './survey-hongyi.mjs';
import { westRoad } from './survey-west-road.mjs';
import { addPlaza } from './survey-plaza.mjs';
import { addZijin } from './survey-zijin.mjs';
import {addAuditorium} from './survey-auditorium.mjs';
import {addTwinDetail} from './survey-twin-detail.mjs';
import { addQingyun } from './survey-qingyun.mjs';
import { addRamp } from './survey-minxue-ramp.mjs';
import { addSports } from './survey-sports.mjs';
import { addRende } from './survey-rende.mjs';
import { streetFurniture } from './survey-street.mjs';
import { addMeadow } from './survey-meadow.mjs';
import { addMinxue } from './survey-minxue.mjs';
import { addAvenue } from './survey-avenue.mjs';
import { addCourts } from './survey-courts.mjs';
import { addLettering } from './survey-lettering.mjs';

export function surveyDetail(scene,materials) {
  const trees=[],heads=[];
  const moped=streetFurniture(scene,materials,trees,heads);
  const flock=addMeadow(scene,materials,trees,heads);
  addZijin(scene,materials,trees,heads);
  addPlaza(scene,materials,trees,heads,moped);
  addMinxue(scene,materials,heads);
  addRamp(scene,materials,trees,heads);
  addAvenue(scene,materials,trees,heads);
  addCourts(scene,materials,trees,heads);
  addLettering(scene,materials);
  const rende=addRende(scene,materials,trees,heads);
  addSports(scene,materials);
  addHongyi(scene,materials);
  westRoad(scene,materials,trees);
  addQingyun(scene,materials);
  addAuditorium(scene,materials,heads);
  addTwinDetail(scene,materials);
  return {trees,heads,flock,rende,moped};
}

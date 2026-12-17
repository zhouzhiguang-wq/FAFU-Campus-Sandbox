import * as THREE from 'three';
// Official artwork from https://www.fafu.edu.cn/5250/list.htm
// https://www.fafu.edu.cn/_upload/article/images/1a/ee/495ddc7942ee920d0a9a58e23346/480a06c0-12a8-4a9c-9c93-90890d3baee3.jpg
import fafuEmblem from './fafu-emblem.jpg';

let original,white;
// Artwork is asymmetric inside the published JPEG. These UVs put the
// outer green circle on the rim, with both lines of type the right way up.
function artwork(reverse){
  if(!original){
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=448;
    white=new THREE.CanvasTexture(canvas);
    original=new THREE.TextureLoader().load(fafuEmblem,texture=>{
      // The base carries white ink on red metal. Only the strokes are inked.
      const c=canvas.getContext('2d');
      c.drawImage(texture.image,23,22,448,448,0,0,448,448);
      const plate=c.getImageData(0,0,448,448),a=plate.data;
      for(let i=0;i<a.length;i+=4){
        a[i+3]=Math.min(255,Math.max(0,(231-Math.min(a[i],a[i+1],a[i+2]))*1.5));
        a[i]=a[i+1]=a[i+2]=255;
      }
      c.putImageData(plate,0,0);white.needsUpdate=true;
    });
    original.repeat.set(448/500,448/491);original.offset.set(23/500,21/491);
    for(const tex of [original,white]){tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;}
  }
  return reverse?white:original;
}
export function schoolSeal(kit,shape,x,z,y,diameter,angle=0,reverse=false,name='hall_seal'){
  const r=diameter*.5;
  const mat=kit.material(name,{map:artwork(reverse),roughness:.49,alphaTest:reverse?.32:0});
  if(!reverse){
    const rim=kit.material(name+'_rim',{metalness:.37,roughness:.52});
    shape(new THREE.CylinderGeometry(r,r,.024,80),0xc0bfb3,x+.013*Math.sin(angle),z-.013*Math.cos(angle),y,1,1,1,rim,angle,Math.PI/2);
  }
  shape(new THREE.CircleGeometry(r*.996,80),0xffffff,x,z,y,1,1,1,mat,angle);
}

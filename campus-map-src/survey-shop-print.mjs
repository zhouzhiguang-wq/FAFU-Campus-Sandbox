// In the original P10 export only the six poster borders and three
// emblems used boxwood paint. The real hedge has a separate grounds node.
export function isShopPrint(id,name){
  return id==='P10' && name==='leaf_boxwood';
}

// Keep the original olive colour without treating ink as a leaf in the
// lighting or foliage passes. Never rename the campus-wide shared material.
const inks=new WeakMap();
export function shopSurface(id,material){
  if(!isShopPrint(id,material.name))return material;
  if(!inks.has(material)){
    const ink=material.clone();
    ink.name='care_poster_green';
    inks.set(material,ink);
  }
  return inks.get(material);
}

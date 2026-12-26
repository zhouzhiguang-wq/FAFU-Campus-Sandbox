// Extra surfaces for the walking controller. Keep vehicle tyre and bridge profiles separate.
export function createWalkContacts(Vector, Matrix, polygon) {
  const floors = new Map(), solids = new Map();
  const floorName = /^(grass|qs_curb|qs_asphalt|qs_slab|sidewalk|bowen_pavers|north_paving|qs_slab_\w+|qs_asphalt_\w+|qs_turf_\w+|zhuang_road|linshui_path|paver)$|_(pavers?|paving|lawn|sidewalk|road|floor|walk|ramp_granite|walk_granite|flagstone|kerb)$/;
  const wallName = /^(ls_fence|hy_fence_steel|gallery_wall|stadium_wall|dorm_wall|lingyun_post|portal_hedge|zijin_hedge|mx_clipped_hedge|teaching_clipped_hedge|garden_brick|rende_brick)$/;
  const a = new Vector(), b = new Vector(), c = new Vector(), matrix = new Matrix();
  const cell = v => Math.floor(v / 4);
  const key = (x,z) => x * 1024 + z;

  function post(mesh) {
    const geom = mesh.geometry, params = geom.parameters;
    if (!params || !/^(site_parts|site_trim)$/.test(mesh.material.name)) return;
    const cylinder = geom.type === 'CylinderGeometry';
    if (!cylinder && geom.type !== 'BoxGeometry') return;
    const width = cylinder ? Math.max(params.radiusTop, params.radiusBottom)*2 : params.width;
    for (let i=0; i<mesh.count; i++) {
      mesh.getMatrixAt(i,matrix);
      const m = matrix.premultiply(mesh.matrixWorld).elements;
      if (Math.abs(m[4])+Math.abs(m[6]) > .03 || m[13] > 6) continue;
      const bottom = m[13]-Math.abs(m[5])*params.height/2;
      if (bottom < -.65 || bottom > .65 || m[13]-bottom < .32) continue;
      const dx=m[0]*width/2, dz=m[2]*width/2;
      const ex=m[8]*(cylinder ? width : params.depth)/2, ez=m[10]*(cylinder ? width : params.depth)/2;
      const size = Math.max(dx*dx+dz*dz,ex*ex+ez*ez);
      if (size < .0012 || size > 2.25) continue;
      const x=m[12], z=m[14];
      polygon(solids,[[x-dx-ex,z-dz-ez],[x+dx-ex,z+dz-ez],[x+dx+ex,z+dz+ez],[x-dx+ex,z-dz+ez]],2*m[13]-bottom);
    }
  }

  function add(mesh) {
    if (!mesh.isMesh || !mesh.material || !mesh.geometry?.attributes?.position) return;
    const name = mesh.material.name;
    if (mesh.isInstancedMesh) {
      if (name==='site_parts' || name==='site_trim') {
        mesh.updateWorldMatrix(true,false);
        post(mesh);
      }
      return;
    }
    const wall = wallName.test(name);
    const upperOnly = /^(qs_asphalt|qs_slab|sidewalk|bowen_pavers|north_paving)$/.test(name);
    if (!wall && !floorName.test(name)) return;
    const pos=mesh.geometry.attributes.position, indices=mesh.geometry.index?.array;
    const count=indices ? indices.length : pos.count;
    mesh.updateWorldMatrix(true,false);
    for (let i=0; i+2<count; i+=3) {
      a.fromBufferAttribute(pos,indices ? indices[i] : i).applyMatrix4(mesh.matrixWorld);
      if (!wall && (a.y < (upperOnly ? 1.1 : -.3) || a.y > 2.8)) continue;
      b.fromBufferAttribute(pos,indices ? indices[i+1] : i+1).applyMatrix4(mesh.matrixWorld);
      c.fromBufferAttribute(pos,indices ? indices[i+2] : i+2).applyMatrix4(mesh.matrixWorld);
      const ux=b.x-a.x, uz=b.z-a.z, vx=c.x-a.x, vz=c.z-a.z;
      const det=ux*vz-uz*vx;
      if (wall) {
        const low=Math.min(a.y,b.y,c.y), high=Math.max(a.y,b.y,c.y);
        if (low > .85 || high < .55 || high-low < .42 || Math.abs(det) > .02) continue;
        let p=a, q=b, span=ux*ux+uz*uz;
        if (vx*vx+vz*vz > span) {q=c;span=vx*vx+vz*vz;}
        if ((vx-ux)**2+(vz-uz)**2 > span) {p=b;q=c;}
        if ((p.x-q.x)**2+(p.z-q.z)**2 > .01) polygon(solids,[[p.x,p.z],[q.x,q.z]],high,0,false);
        continue;
      }
      if (Math.abs(det)<1e-7) continue;
      const dy=b.y-a.y, ey=c.y-a.y;
      const sx=(dy*vz-ey*uz)/det, sz=(ey*ux-dy*vx)/det;
      if (sx*sx+sz*sz > .65**2 || Math.max(a.y,b.y,c.y) > 2.8 || Math.max(a.y,b.y,c.y)<.001) continue;
      const minX=Math.max(-460,Math.min(a.x,b.x,c.x)), maxX=Math.min(460,Math.max(a.x,b.x,c.x));
      const minZ=Math.max(-415,Math.min(a.z,b.z,c.z)), maxZ=Math.min(415,Math.max(a.z,b.z,c.z));
      const tri={lift:.012+Math.min(.065,.17*Math.hypot(sx,sz)),minX,maxX,minZ,maxZ,x:a.x,z:a.z,y:a.y,sx,sz,ax:vz/det,az:-vx/det,bx:-uz/det,bz:ux/det};
      for (let ix=cell(minX);ix<=cell(maxX);ix++) for(let iz=cell(minZ);iz<=cell(maxZ);iz++){
        const id=key(ix,iz);
        let bucket=floors.get(id);
        if (!bucket) floors.set(id,bucket=[]);
        bucket.push(tri);
      }
    }
  }

  function height(x,z,base) {
    const bucket=floors.get(key(cell(x),cell(z)));
    if (!bucket) return base;
    let top=base;
    for (const t of bucket) {
      if (x<t.minX || x>t.maxX || z<t.minZ || z>t.maxZ) continue;
      const dx=x-t.x,dz=z-t.z,u=dx*t.ax+dz*t.az,v=dx*t.bx+dz*t.bz;
      if (u<-.000001 || v<-.000001 || u+v>1.000001) continue;
      const y=t.y+dx*t.sx+dz*t.sz;
      // Account for the uphill edge of a shoe on sloped pavement.
      top=Math.max(top,y+t.lift);
    }
    return top;
  }
  return {add,height,solids};
}

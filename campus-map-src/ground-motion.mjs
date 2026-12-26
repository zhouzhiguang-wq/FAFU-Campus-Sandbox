// A ground camera sees the same surrounding objects for many consecutive frames.
// Cache only the render decisions. Restore meshes after each draw, including errors.
export function createGroundPass(sphere) {
  const hidden = [], swaps = [];
  let previousScene, previousMode, previousLevel, previousNight;
  let x = 0, y = 0, z = 0;
  const fine = /leaf_spray|leaf_tips|grove_detail|garden_blade|field_crop|garden_sprig|marsh_|grass_blade|site_trim/;
  const reset = () => {
    previousScene = null;
    hidden.length = swaps.length = 0;
  };

  function apply(scene, camera, player, pressure, night, hide, replace, simplify) {
    const car = !!player.drivingCar;
    const p = camera.position;
    const distance = (x-p.x)**2 + (y-p.y)**2 + (z-p.z)**2;
    if (previousScene === scene && previousMode === car && previousLevel === pressure &&
        previousNight === night && distance < (car ? 36 : 9)) {
      for (const mesh of hidden) {
        if (mesh.visible) {
          hide.push(mesh);
          mesh.visible = false;
        }
      }
      for (let i = 0; i < swaps.length; i += 3) {
        const mesh = swaps[i];
        if (mesh.visible && mesh.geometry === swaps[i+1]) {
          replace.push(mesh, mesh.geometry);
          mesh.geometry = swaps[i+2];
        }
      }
      return;
    }

    reset();
    const near = (car ? 48 : 64) - 9*pressure;
    const cutoff = (car ? .022 : .016) + pressure*.006;
    scene.traverseVisible(mesh => {
      if (!mesh.isMesh || player.actors.has(mesh) || mesh.isSkinnedMesh) return;
      const geometry = mesh.geometry;
      if (!geometry || !mesh.material || Array.isArray(mesh.material)) return;
      const name = mesh.material.name;
      if (name === 'summer_sprays' || mesh.name === 'grove_forks') {
        hide.push(mesh);
        mesh.visible = false;
        return;
      }
      if (mesh.isInstancedMesh) {
        simplify(mesh);
        return;
      }
      // Keep large surfaces, buildings, sky and the ground intact.
      if (!mesh.frustumCulled || mesh.children.length || !geometry.attributes.position) return;
      if (!geometry.boundingSphere) geometry.computeBoundingSphere();
      sphere.copy(geometry.boundingSphere).applyMatrix4(mesh.matrixWorld);
      if (sphere.radius > 12 && !fine.test(name)) return;
      const range = sphere.distanceToPoint(p);
      if (range > near && (sphere.radius < range*cutoff || fine.test(name))) {
        hide.push(mesh);
        mesh.visible = false;
      }
    });
    for (const mesh of hide) hidden.push(mesh);
    for (let i = 0; i < replace.length; i += 2) {
      swaps.push(replace[i], replace[i+1], replace[i].geometry);
    }
    previousScene = scene;
    previousMode = car;
    previousLevel = pressure;
    previousNight = night;
    x = p.x;
    y = p.y;
    z = p.z;
  }
  return {apply, reset};
}

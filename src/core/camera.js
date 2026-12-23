// ===== src/core/camera.js — กล้องตามตัวละคร + ทำของที่บังกล้องให้โปร่งใส =====
window.CameraMod = (() => {
  function init(B, scene, cfg) {
    const cam = new B.FreeCamera('cam', new B.Vector3(0, 10, -9), scene);
    cam.fov = cfg.cam.fov; cam.minZ = 0.5; cam.maxZ = cfg.farClip || 500;
    const focus = new B.Vector3(0, 1, 0), pitch = cfg.cam.pitch * Math.PI / 180;
    const _head = new B.Vector3();

    function updateCam(t, snap) {
      const k = snap ? 1 : 0.15;
      focus.x += (t.x - focus.x) * k;
      focus.z += (t.z - focus.z) * k;
      focus.y += (t.y + 1 - focus.y) * k;
      cam.position.set(focus.x, focus.y + cfg.cam.dist * Math.sin(pitch), focus.z - cfg.cam.dist * Math.cos(pitch));
      cam.setTarget(focus);
    }

    function fadeProps(p, props) {
      _head.copyFromFloats(p.x, p.y + 1.2, p.z);
      const dir = _head.subtract(cam.position), len = dir.length();
      const ray = new B.Ray(cam.position, dir.normalize(), len);
      const hit = new Set(scene.multiPickWithRay(ray, m => m.metadata && m.metadata.prop).map(h => h.pickedMesh.metadata.prop));
      props.forEach(pr => {
        const t = hit.has(pr) ? 0.2 : 1;
        if (pr.v === t) return;
        pr.v += (t - pr.v) * 0.2;
        if (Math.abs(pr.v - t) < 0.02) pr.v = t;
        pr.meshes.forEach(m => { m.visibility = pr.v; });
      });
    }

    return { cam, focus, updateCam, fadeProps };
  }

  return { init };
})();

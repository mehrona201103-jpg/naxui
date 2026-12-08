// 3D rotating Earth + GPS marker
const Globe = (function () {
  let scene, camera, renderer, earth, marker, animId;
  let userLat = null, userLon = null;

  function init() {
    const container = document.getElementById("globe-container");
    if (!container || !window.THREE) return;

    const w = container.clientWidth || 220;
    const h = container.clientHeight || 200;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000);
    camera.position.z = 2.6;

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Earth
    const geo = new THREE.SphereGeometry(1, 64, 64);
    const mat = new THREE.MeshPhongMaterial({
      color: 0x0a2a1a,
      emissive: 0x003322,
      shininess: 25,
      transparent: true,
      opacity: 0.95
    });
    earth = new THREE.Mesh(geo, mat);
    scene.add(earth);

    // Wireframe overlay
    const wire = new THREE.Mesh(
      new THREE.SphereGeometry(1.01, 32, 24),
      new THREE.MeshBasicMaterial({ color: 0x00ff9c, wireframe: true, transparent: true, opacity: 0.12 })
    );
    earth.add(wire);

    // Atmosphere glow
    const atmo = new THREE.Mesh(
      new THREE.SphereGeometry(1.08, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0x00ff9c, transparent: true, opacity: 0.06, side: THREE.BackSide })
    );
    scene.add(atmo);

    // Lights
    scene.add(new THREE.AmbientLight(0x223322, 0.6));
    const dir = new THREE.DirectionalLight(0x00ff9c, 0.8);
    dir.position.set(5, 3, 5);
    scene.add(dir);

    // Marker (will be positioned after GPS)
    const mGeo = new THREE.SphereGeometry(0.035, 12, 12);
    const mMat = new THREE.MeshBasicMaterial({ color: 0xff2040 });
    marker = new THREE.Mesh(mGeo, mMat);
    marker.visible = false;
    earth.add(marker);

    // Pulse ring around marker
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.05, 0.08, 24),
      new THREE.MeshBasicMaterial({ color: 0xff2040, side: THREE.DoubleSide, transparent: true, opacity: 0.7 })
    );
    ring.rotation.x = Math.PI / 2;
    marker.add(ring);

    animate();
    requestGPS();

    window.addEventListener("resize", () => {
      const nw = container.clientWidth;
      const nh = container.clientHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
  }

  function latLonToVector3(lat, lon, radius = 1.02) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    const x = -radius * Math.sin(phi) * Math.cos(theta);
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);
    return new THREE.Vector3(x, y, z);
  }

  function setMarker(lat, lon) {
    userLat = lat;
    userLon = lon;
    if (!marker) return;
    const pos = latLonToVector3(lat, lon);
    marker.position.copy(pos);
    marker.lookAt(0, 0, 0);
    marker.visible = true;

    document.getElementById("lat").textContent = lat.toFixed(4);
    document.getElementById("lon").textContent = lon.toFixed(4);
    document.getElementById("gps-info").textContent =
      `GPS LOCKED  ${lat.toFixed(3)}° ${lon.toFixed(3)}°`;
  }

  function requestGPS() {
    const info = document.getElementById("gps-info");
    if (!navigator.geolocation) {
      info.textContent = "GEOLOCATION NOT SUPPORTED";
      return;
    }
    info.textContent = "REQUESTING GPS PERMISSION...";
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setMarker(pos.coords.latitude, pos.coords.longitude);
      },
      (err) => {
        info.textContent = "GPS DENIED / UNAVAILABLE";
        // fallback demo point (approx central)
        setMarker(41.3, 69.2);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  function animate() {
    animId = requestAnimationFrame(animate);
    if (earth) earth.rotation.y += 0.003;
    if (renderer && scene && camera) renderer.render(scene, camera);
  }

  return { init, setMarker, requestGPS };
})();

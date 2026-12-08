(function () {
  "use strict";

  // ========== MATRIX ==========
  (function matrix() {
    const c = document.getElementById("matrix");
    if (!c) return;
    const ctx = c.getContext("2d");
    let w, h, cols, drops;
    const chars = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF$#";
    const fs = 13;
    function resize() {
      w = c.width = innerWidth;
      h = c.height = innerHeight;
      cols = Math.floor(w / fs) || 1;
      drops = Array(cols).fill(1);
    }
    function draw() {
      ctx.fillStyle = "rgba(2,4,10,0.05)";
      ctx.fillRect(0, 0, w, h);
      ctx.font = fs + "px monospace";
      for (let i = 0; i < drops.length; i++) {
        ctx.fillStyle = Math.random() > 0.97 ? "#fff" : "#00ff9c";
        ctx.fillText(chars[(Math.random() * chars.length) | 0], i * fs, drops[i] * fs);
        if (drops[i] * fs > h && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
      requestAnimationFrame(draw);
    }
    addEventListener("resize", resize);
    resize();
    draw();
  })();

  // ========== BOOT 2 SEC ==========
  (function boot() {
    const fill = document.getElementById("boot-fill");
    const bootEl = document.getElementById("boot");
    const loginEl = document.getElementById("login");
    let p = 0;
    const t = setInterval(function () {
      p += 5;
      if (fill) fill.style.width = Math.min(p, 100) + "%";
      if (p >= 100) {
        clearInterval(t);
        setTimeout(function () {
          if (bootEl) bootEl.classList.add("hidden");
          if (loginEl) loginEl.classList.remove("hidden");
        }, 200);
      }
    }, 100); // 20 * 100ms = 2s
  })();

  // ========== LOGIN ==========
  document.getElementById("btn-google").onclick = function () {
    document.getElementById("login").classList.add("hidden");
    document.getElementById("app").classList.remove("hidden");
    document.getElementById("uname").textContent = "operator@google";
    startMain();
  };
  document.getElementById("btn-out").onclick = function () {
    document.getElementById("app").classList.add("hidden");
    document.getElementById("login").classList.remove("hidden");
  };

  // ========== MAIN ==========
  function startMain() {
    initClock();
    initGraph();
    initProcs();
    initGlobe();
    initNetwork();
    Terminal.init();
    document.getElementById("st").textContent = "All systems online";
  }

  function initClock() {
    function tick() {
      const n = new Date();
      document.getElementById("clock").textContent = n.toLocaleTimeString("ru-RU", { hour12: false });
      const cpu = 12 + ((Math.random() * 28) | 0);
      const mem = 30 + ((Math.random() * 25) | 0);
      const net = 8 + ((Math.random() * 35) | 0);
      document.getElementById("cpu").style.width = cpu + "%";
      document.getElementById("cpuv").textContent = cpu + "%";
      document.getElementById("mem").style.width = mem + "%";
      document.getElementById("memv").textContent = mem + "%";
      document.getElementById("net").style.width = net + "%";
      document.getElementById("netv").textContent = net + "%";
      document.getElementById("ping").textContent = (10 + ((Math.random() * 40) | 0)) + " ms";
    }
    setInterval(tick, 1000);
    tick();
  }

  function initGraph() {
    const canvas = document.getElementById("graph");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let data = [];
    for (let i = 0; i < 50; i++) data.push(20 + Math.random() * 30);
    function resize() {
      const r = canvas.parentElement.getBoundingClientRect();
      canvas.width = Math.max(r.width - 4, 50);
      canvas.height = Math.max(r.height - 24, 60);
    }
    function draw() {
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = "#00ff9c18";
      for (let y = 0; y < h; y += 20) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
      ctx.beginPath();
      ctx.strokeStyle = "#00ff9c";
      ctx.lineWidth = 1.5;
      data.forEach(function (v, i) {
        const x = (i / (data.length - 1)) * w;
        const y = h - (v / 100) * h;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }
    resize();
    draw();
    setInterval(function () {
      data.push(15 + Math.random() * 50);
      if (data.length > 50) data.shift();
      draw();
    }, 600);
    addEventListener("resize", function () { resize(); draw(); });
  }

  function initProcs() {
    const list = [["nax-ui", "19%"], ["chrome", "24%"], ["node", "8%"], ["system", "6%"]];
    const el = document.getElementById("procs");
    list.forEach(function (p) {
      const d = document.createElement("div");
      d.innerHTML = "<span>" + p[0] + "</span><span>" + p[1] + "</span>";
      el.appendChild(d);
    });
  }

  function initNetwork() {
    fetch("https://api.ipify.org?format=json")
      .then(function (r) { return r.json(); })
      .then(function (d) { document.getElementById("ip").textContent = d.ip || "—"; })
      .catch(function () {});
  }

  // ========== GLOBE ==========
  function initGlobe() {
    const box = document.getElementById("globe");
    const gpsEl = document.getElementById("gps");
    if (!box) return;

    if (!window.THREE) {
      box.innerHTML = "<div style='padding:20px;text-align:center;color:#3a6b52'>3D unavailable</div>";
      gpsEl.textContent = "THREE.js not loaded";
      return;
    }

    const w = box.clientWidth || 200;
    const h = box.clientHeight || 180;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.z = 2.5;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    box.appendChild(renderer.domElement);

    const earth = new THREE.Mesh(
      new THREE.SphereGeometry(1, 48, 48),
      new THREE.MeshPhongMaterial({ color: 0x0a2a1a, emissive: 0x002211, shininess: 20 })
    );
    scene.add(earth);
    earth.add(new THREE.Mesh(
      new THREE.SphereGeometry(1.01, 24, 18),
      new THREE.MeshBasicMaterial({ color: 0x00ff9c, wireframe: true, transparent: true, opacity: 0.1 })
    ));
    scene.add(new THREE.AmbientLight(0x224422, 0.7));
    const light = new THREE.DirectionalLight(0x00ff9c, 0.9);
    light.position.set(4, 3, 5);
    scene.add(light);

    const marker = new THREE.Mesh(
      new THREE.SphereGeometry(0.04, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xff3355 })
    );
    marker.visible = false;
    earth.add(marker);

    function setPos(lat, lon) {
      const phi = (90 - lat) * Math.PI / 180;
      const theta = (lon + 180) * Math.PI / 180;
      marker.position.set(
        -1.02 * Math.sin(phi) * Math.cos(theta),
        1.02 * Math.cos(phi),
        1.02 * Math.sin(phi) * Math.sin(theta)
      );
      marker.visible = true;
      document.getElementById("lat").textContent = lat.toFixed(4);
      document.getElementById("lon").textContent = lon.toFixed(4);
      gpsEl.textContent = "GPS LOCK  " + lat.toFixed(2) + "°  " + lon.toFixed(2) + "°";
    }

    if (navigator.geolocation) {
      gpsEl.textContent = "REQUESTING GPS...";
      navigator.geolocation.getCurrentPosition(
        function (pos) { setPos(pos.coords.latitude, pos.coords.longitude); },
        function () { setPos(41.3, 69.2); gpsEl.textContent = "GPS fallback (Tashkent area)"; },
        { timeout: 8000 }
      );
    } else {
      setPos(41.3, 69.2);
      gpsEl.textContent = "GPS not supported — demo point";
    }

    (function anim() {
      requestAnimationFrame(anim);
      earth.rotation.y += 0.004;
      renderer.render(scene, camera);
    })();

    addEventListener("resize", function () {
      const nw = box.clientWidth, nh = box.clientHeight;
      if (nw && nh) {
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      }
    });
  }

  // ========== TERMINAL ==========
  const Terminal = (function () {
    const LANGS = [
      { id: "bash", name: "Bash", p: "operator@nax:~$ " },
      { id: "javascript", name: "JavaScript", p: "> " },
      { id: "python", name: "Python", p: ">>> " },
      { id: "cpp", name: "C++", p: "$ " },
      { id: "java", name: "Java", p: "$ " },
      { id: "rust", name: "Rust", p: "$ " },
      { id: "go", name: "Go", p: "$ " },
      { id: "php", name: "PHP", p: "php> " },
      { id: "ruby", name: "Ruby", p: "irb> " },
      { id: "sql", name: "SQL", p: "sql> " }
    ];

    let terms = [];
    let active = null;
    let nid = 1;

    function create() {
      const id = nid++;
      const t = { id: id, lang: "bash", hist: [], hi: -1, lines: ["NAX Terminal #" + id + " — type help", ""] };
      terms.push(t);
      buildUI(t);
      switchTo(id);
      return t;
    }

    function buildUI(t) {
      const tabs = document.getElementById("tabs");
      const addBtn = document.getElementById("btn-add");
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "tab";
      tab.id = "tab-" + t.id;
      tab.innerHTML = "T" + t.id + ' <span class="x">×</span>';
      tab.onclick = function (e) {
        if (e.target.classList.contains("x")) close(t.id);
        else switchTo(t.id);
      };
      tabs.insertBefore(tab, addBtn);

      const box = document.createElement("div");
      box.className = "term";
      box.id = "term-" + t.id;
      box.innerHTML =
        '<div class="term-bar"><span>LANG</span><select id="lang-' + t.id + '">' +
        LANGS.map(function (l) {
          return '<option value="' + l.id + '"' + (l.id === t.lang ? " selected" : "") + ">" + l.name + "</option>";
        }).join("") +
        '</select></div>' +
        '<div class="out" id="out-' + t.id + '"></div>' +
        '<div class="line"><span class="prompt" id="pr-' + t.id + '">operator@nax:~$</span>' +
        '<input id="in-' + t.id + '" type="text" autocomplete="off" spellcheck="false" /></div>';
      document.getElementById("terms").appendChild(box);

      document.getElementById("lang-" + t.id).onchange = function () {
        t.lang = this.value;
        updatePrompt(t);
        print(t, "[lang → " + LANGS.find(function (l) { return l.id === t.lang; }).name + "]");
      };

      const input = document.getElementById("in-" + t.id);
      input.onkeydown = function (e) {
        if (e.key === "Enter") {
          const cmd = input.value;
          print(t, getPrompt(t) + cmd);
          if (cmd.trim()) {
            t.hist.push(cmd);
            t.hi = t.hist.length;
            run(t, cmd.trim());
          }
          input.value = "";
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (t.hi > 0) { t.hi--; input.value = t.hist[t.hi] || ""; }
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          if (t.hi < t.hist.length - 1) { t.hi++; input.value = t.hist[t.hi] || ""; }
          else { t.hi = t.hist.length; input.value = ""; }
        }
      };

      refreshOut(t);
      updatePrompt(t);
    }

    function getPrompt(t) {
      const l = LANGS.find(function (x) { return x.id === t.lang; });
      return l ? l.p : "$ ";
    }
    function updatePrompt(t) {
      const el = document.getElementById("pr-" + t.id);
      if (el) el.textContent = getPrompt(t).trim();
    }
    function print(t, text) {
      t.lines.push(text);
      refreshOut(t);
    }
    function refreshOut(t) {
      const el = document.getElementById("out-" + t.id);
      if (el) {
        el.textContent = t.lines.join("\n");
        el.scrollTop = el.scrollHeight;
      }
    }

    function run(t, cmd) {
      const args = cmd.split(/\s+/);
      const c = args[0].toLowerCase();

      if (c === "help") {
        print(t, "help | clear | whoami | date | echo | neofetch | ls | pwd\n" +
          "In JavaScript mode: type real JS code (1+2, console.log, etc.)\n" +
          "In Python mode: simple expressions (1+2, print demo)\n" +
          "Other languages: compile/run simulation");
        return;
      }
      if (c === "clear") { t.lines = []; refreshOut(t); return; }
      if (c === "whoami") { print(t, "operator"); return; }
      if (c === "date") { print(t, new Date().toString()); return; }
      if (c === "echo") { print(t, args.slice(1).join(" ")); return; }
      if (c === "pwd") { print(t, "/home/operator"); return; }
      if (c === "ls") { print(t, "Desktop  Documents  projects  main.py  app.js  Main.java"); return; }
      if (c === "neofetch") {
        print(t, "OS: NAX-UI 2.1\nHost: Secure Terminal\nShell: nax-sh\nTerminal: #" + t.id);
        return;
      }

      // === REAL JS EXECUTION ===
      if (t.lang === "javascript") {
        try {
          const logs = [];
          const fakeConsole = {
            log: function () { logs.push(Array.prototype.slice.call(arguments).map(String).join(" ")); },
            error: function () { logs.push("Error: " + Array.prototype.slice.call(arguments).map(String).join(" ")); },
            warn: function () { logs.push(Array.prototype.slice.call(arguments).map(String).join(" ")); }
          };
          const result = Function("console", "return (" + cmd + ")")(fakeConsole);
          if (logs.length) logs.forEach(function (l) { print(t, l); });
          if (result !== undefined) print(t, String(result));
        } catch (e1) {
          try {
            const logs = [];
            const fakeConsole = {
              log: function () { logs.push(Array.prototype.slice.call(arguments).map(String).join(" ")); }
            };
            Function("console", cmd)(fakeConsole);
            if (logs.length) logs.forEach(function (l) { print(t, l); });
            else print(t, "undefined");
          } catch (e2) {
            print(t, "Error: " + e2.message);
          }
        }
        return;
      }

      // === PYTHON-like simple eval ===
      if (t.lang === "python") {
        if (c === "print" || cmd.indexOf("print(") === 0) {
          const m = cmd.match(/print\s*\((.*)\)/);
          if (m) {
            try {
              const v = Function("return (" + m[1] + ")")();
              print(t, String(v));
            } catch (e) {
              print(t, m[1].replace(/['"]/g, ""));
            }
          } else print(t, "");
          return;
        }
        try {
          // only safe math-like
          if (/^[\d\s+\-*/().%]+$/.test(cmd)) {
            print(t, String(Function("return (" + cmd + ")")()));
          } else {
            print(t, "[python demo] " + cmd + "\n(full Python needs backend — JS mode runs real code)");
          }
        } catch (e) {
          print(t, "Error: " + e.message);
        }
        return;

      }

      // === other languages simulation ===
      if (t.lang === "cpp") {
        print(t, "g++ -std=c++23 main.cpp -o main && ./main\nHello from NAX-UI (C++)");
        return;
      }
      if (t.lang === "java") {
        print(t, "javac Main.java && java Main\nHello from NAX-UI (Java)");
        return;
      }
      if (t.lang === "rust") {
        print(t, "rustc main.rs && ./main\nHello from NAX-UI (Rust)");
        return;
      }
      if (t.lang === "go") {
        print(t, "go run main.go\nHello from NAX-UI (Go)");
        return;
      }
      if (t.lang === "php") {
        print(t, "Hello from NAX-UI (PHP)");
        return;
      }
      if (t.lang === "ruby") {
        print(t, "Hello from NAX-UI (Ruby)");
        return;
      }
      if (t.lang === "sql") {
        print(t, "Query OK, 1 row affected");
        return;
      }

      // bash fallback
      if (["python", "node", "g++", "java", "rustc", "go"].indexOf(c) >= 0) {
        print(t, c + ": ready — switch LANG to that language for REPL");
        return;
      }
      print(t, "nax-sh: " + c + ": command not found (type help)");
    }

    function switchTo(id) {
      active = id;
      terms.forEach(function (t) {
        const termEl = document.getElementById("term-" + t.id);
        const tabEl = document.getElementById("tab-" + t.id);
        if (termEl) termEl.classList.toggle("on", t.id === id);
        if (tabEl) tabEl.classList.toggle("on", t.id === id);
      });
      const inp = document.getElementById("in-" + id);
      if (inp) setTimeout(function () { inp.focus(); }, 30);
    }

    function close(id) {
      if (terms.length <= 1) return;
      terms = terms.filter(function (t) { return t.id !== id; });
      const termEl = document.getElementById("term-" + id);
      const tabEl = document.getElementById("tab-" + id);
      if (termEl) termEl.remove();
      if (tabEl) tabEl.remove();
      if (active === id) switchTo(terms[0].id);
    }

    function init() {
      document.getElementById("btn-add").onclick = function () { create(); };
      create();
    }

    return { init: init };
  })();

})();

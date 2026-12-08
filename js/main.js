(function () {
  "use strict";

  // ========== SOUND (Web Audio) ==========
  const SFX = (function () {
    let ctx = null;
    function ac() {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    }
    function beep(freq, dur, type, vol) {
      try {
        const c = ac();
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = type || "square";
        o.frequency.value = freq;
        g.gain.value = vol || 0.04;
        o.connect(g);
        g.connect(c.destination);
        o.start();
        g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + (dur || 0.06));
        o.stop(c.currentTime + (dur || 0.06) + 0.02);
      } catch (e) {}
    }
    return {
      tick: function () { beep(800, 0.03, "square", 0.03); },
      click: function () { beep(1200, 0.04, "square", 0.04); },
      enter: function () { beep(600, 0.05, "square", 0.035); beep(900, 0.08, "square", 0.025); },
      tab: function () { beep(500, 0.05, "triangle", 0.04); },
      ok: function () { beep(440, 0.06, "sine", 0.04); setTimeout(function () { beep(660, 0.08, "sine", 0.03); }, 60); },
      err: function () { beep(200, 0.1, "sawtooth", 0.05); },
      boot: function () { beep(300, 0.1, "sine", 0.03); }
    };
  })();

  // ========== MATRIX ==========
  (function matrix() {
    const c = document.getElementById("matrix");
    if (!c) return;
    const ctx = c.getContext("2d");
    let w, h, cols, drops;
    const chars = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF$#@";
    const fs = 13;
    function resize() {
      w = c.width = innerWidth;
      h = c.height = innerHeight;
      cols = Math.floor(w / fs) || 1;
      drops = Array(cols).fill(1);
    }
    function draw() {
      ctx.fillStyle = "rgba(1,3,8,0.05)";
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
    SFX.boot();
    const t = setInterval(function () {
      p += 5;
      if (fill) fill.style.width = Math.min(p, 100) + "%";
      if (p % 20 === 0) SFX.tick();
      if (p >= 100) {
        clearInterval(t);
        setTimeout(function () {
          if (bootEl) bootEl.classList.add("hidden");
          if (loginEl) loginEl.classList.remove("hidden");
          SFX.ok();
        }, 150);
      }
    }, 100);
  })();

  // ========== LOGIN ==========
  document.getElementById("btn-google").onclick = function () {
    SFX.ok();
    document.getElementById("login").classList.add("hidden");
    document.getElementById("app").classList.remove("hidden");
    document.getElementById("uname").textContent = "operator@google";
    startMain();
  };
  document.getElementById("btn-out").onclick = function () {
    SFX.click();
    document.getElementById("app").classList.add("hidden");
    document.getElementById("login").classList.remove("hidden");
  };

  function startMain() {
    initClock();
    initGraph();
    initProcs();
    initGlobe();
    initNetwork();
    Terminal.init();
    document.getElementById("st").textContent = "All systems online";
    SFX.ok();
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
      ctx.strokeStyle = "#00ff9c15";
      for (let y = 0; y < h; y += 20) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
      ctx.beginPath();
      ctx.strokeStyle = "#00ff9c";
      ctx.lineWidth = 1.5;
      ctx.shadowColor = "#00ff9c";
      ctx.shadowBlur = 4;
      data.forEach(function (v, i) {
        const x = (i / (data.length - 1)) * w;
        const y = h - (v / 100) * h;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
      ctx.shadowBlur = 0;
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

  // ========== GLOBE (smaller + mouse drag) ==========
  function initGlobe() {
    const box = document.getElementById("globe");
    const gpsEl = document.getElementById("gps");
    if (!box) return;

    if (!window.THREE) {
      box.innerHTML = "<div style='padding:12px;text-align:center;color:#2d5a45;font-size:10px'>3D N/A</div>";
      return;
    }

    const w = box.clientWidth || 160;
    const h = box.clientHeight || 140;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
    camera.position.z = 2.8;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    box.appendChild(renderer.domElement);

    const earth = new THREE.Mesh(
      new THREE.SphereGeometry(1, 48, 48),
      new THREE.MeshPhongMaterial({ color: 0x0a2a1a, emissive: 0x002211, shininess: 25 })
    );
    scene.add(earth);
    earth.add(new THREE.Mesh(
      new THREE.SphereGeometry(1.01, 24, 16),
      new THREE.MeshBasicMaterial({ color: 0x00ff9c, wireframe: true, transparent: true, opacity: 0.12 })
    ));
    scene.add(new THREE.AmbientLight(0x224422, 0.7));
    const light = new THREE.DirectionalLight(0x00ff9c, 0.85);
    light.position.set(4, 3, 5);
    scene.add(light);

    const marker = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xff3355 })
    );
    marker.visible = false;
    earth.add(marker);

    // mouse drag rotation
    let dragging = false, prevX = 0, prevY = 0;
    let rotY = 0, rotX = 0.2;
    let autoSpin = true;

    box.addEventListener("mousedown", function (e) {
      dragging = true;
      autoSpin = false;
      prevX = e.clientX;
      prevY = e.clientY;
      SFX.tick();
    });
    window.addEventListener("mouseup", function () { dragging = false; });
    window.addEventListener("mousemove", function (e) {
      if (!dragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      rotY += dx * 0.008;
      rotX += dy * 0.008;
      rotX = Math.max(-1.2, Math.min(1.2, rotX));
      prevX = e.clientX;
      prevY = e.clientY;
    });
    // touch
    box.addEventListener("touchstart", function (e) {
      dragging = true;
      autoSpin = false;
      prevX = e.touches[0].clientX;
      prevY = e.touches[0].clientY;
    }, { passive: true });
    window.addEventListener("touchend", function () { dragging = false; });
    window.addEventListener("touchmove", function (e) {
      if (!dragging) return;
      const dx = e.touches[0].clientX - prevX;
      const dy = e.touches[0].clientY - prevY;
      rotY += dx * 0.008;
      rotX += dy * 0.008;
      rotX = Math.max(-1.2, Math.min(1.2, rotX));
      prevX = e.touches[0].clientX;
      prevY = e.touches[0].clientY;
    }, { passive: true });

    function setPos(lat, lon) {
      const phi = (90 - lat) * Math.PI / 180;
      const theta = (lon + 180) * Math.PI / 180;
      marker.position.set(
        -1.03 * Math.sin(phi) * Math.cos(theta),
        1.03 * Math.cos(phi),
        1.03 * Math.sin(phi) * Math.sin(theta)
      );
      marker.visible = true;
      document.getElementById("lat").textContent = lat.toFixed(4);
      document.getElementById("lon").textContent = lon.toFixed(4);
      gpsEl.textContent = "GPS " + lat.toFixed(2) + "° " + lon.toFixed(2) + "°";
    }

    if (navigator.geolocation) {
      gpsEl.textContent = "GPS...";
      navigator.geolocation.getCurrentPosition(
        function (pos) { setPos(pos.coords.latitude, pos.coords.longitude); SFX.ok(); },
        function () { setPos(41.3, 69.2); gpsEl.textContent = "GPS demo 41.3° 69.2°"; },
        { timeout: 8000 }
      );
    } else {
      setPos(41.3, 69.2);
    }

    (function anim() {
      requestAnimationFrame(anim);
      if (autoSpin && !dragging) rotY += 0.004;
      earth.rotation.y = rotY;
      earth.rotation.x = rotX;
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

    // simple virtual FS for bash/python feel
    let cwd = "/home/operator";
    const fs = {
      "/home/operator": ["Desktop", "Documents", "Downloads", "projects", "main.py", "app.js", "Main.java", "hello.cpp"],
      "/home/operator/Desktop": ["notes.txt", "screenshot.png"],
      "/home/operator/Documents": ["report.md"],
      "/home/operator/Downloads": [],
      "/home/operator/projects": ["nax-ui", "demo"]
    };

    let terms = [];
    let active = null;
    let nid = 1;

    function create() {
      const id = nid++;
      const t = {
        id: id,
        lang: "bash",
        hist: [],
        hi: -1,
        lines: ["NAX Terminal #" + id + " — type help", ""]
      };
      terms.push(t);
      buildUI(t);
      switchTo(id);
      SFX.tab();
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
        if (e.target.classList.contains("x")) { SFX.click(); close(t.id); }
        else { SFX.tab(); switchTo(t.id); }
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
        print(t, "[switched to " + LANGS.find(function (l) { return l.id === t.lang; }).name + "]");
        SFX.click();
      };

      const input = document.getElementById("in-" + t.id);
      input.addEventListener("keydown", function (e) {
        if (e.key.length === 1) SFX.tick();
        if (e.key === "Enter") {
          SFX.enter();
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
      });

      refreshOut(t);
      updatePrompt(t);
    }

    function getPrompt(t) {
      if (t.lang === "bash") {
        const short = cwd.replace("/home/operator", "~");
        return "operator@nax:" + short + "$ ";
      }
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

    function runBash(t, cmd, args, c) {
      if (c === "help") {
        print(t, "Commands: help clear whoami date echo ls pwd cd cat neofetch uname matrix kali\n" +
          "python/node/g++/java — switch LANG for REPL\n" +
          "cd Desktop | cd .. | ls | cat main.py");
        return;
      }
      if (c === "clear") { t.lines = []; refreshOut(t); return; }
      if (c === "whoami") { print(t, "operator"); return; }
      if (c === "date") { print(t, new Date().toString()); return; }
      if (c === "echo") { print(t, args.slice(1).join(" ")); return; }
      if (c === "pwd") { print(t, cwd); return; }
      if (c === "uname") { print(t, "NAX-UI 2.1 x86_64"); return; }
      if (c === "matrix") { print(t, "Matrix engine: ACTIVE"); return; }
      if (c === "neofetch") {
        print(t, "OS: NAX-UI 2.1\nHost: Secure Terminal\nShell: nax-sh\nUser: operator\nTerminal: #" + t.id);
        return;
      }
      if (c === "kali") {
        print(t, "nmap metasploit burpsuite hashcat wireshark sqlmap (simulated)");
        return;
      }
      if (c === "ls") {
        const path = args[1] ? resolvePath(args[1]) : cwd;
        const list = fs[path];
        if (list) print(t, list.join("  ") || "(empty)");
        else print(t, "ls: cannot access '" + (args[1] || "") + "': No such file");
        return;
      }
      if (c === "cd") {
        const target = args[1] || "/home/operator";
        const path = resolvePath(target);
        if (fs[path] !== undefined) {
          cwd = path;
          updatePrompt(t);
        } else {
          print(t, "cd: no such directory: " + target);
          SFX.err();
        }
        return;
      }
      if (c === "cat") {
        const f = args[1];
        if (!f) { print(t, "cat: missing file"); return; }
        if (f === "main.py") {
          print(t, 'print("Hello from NAX-UI")\nfor i in range(5):\n    print(i)');
        } else if (f === "app.js") {
          print(t, 'console.log("Hello from NAX-UI");');
        } else if (f === "Main.java") {
          print(t, 'public class Main {\n  public static void main(String[] a) {\n    System.out.println("Hello");\n  }\n}');
        } else if (f === "hello.cpp") {
          print(t, '#include <iostream>\nint main() {\n  std::cout << "Hello\\n";\n  return 0;\n}');
        } else {
          print(t, "cat: " + f + ": No such file");
        }
        return;
      }
      if (["python", "python3", "node", "g++", "java", "rustc", "go"].indexOf(c) >= 0) {
        print(t, c + " ready — switch LANG dropdown to use REPL");
        return;
      }
      print(t, "nax-sh: " + c + ": command not found");
      SFX.err();
    }

    function resolvePath(p) {
      if (p === "~" || p === "") return "/home/operator";
      if (p === "..") {
        const parts = cwd.split("/").filter(Boolean);
        parts.pop();
        return "/" + parts.join("/") || "/";
      }
      if (p.startsWith("/")) return p;
      // relative
      const base = cwd === "/" ? "" : cwd;
      const full = base + "/" + p;
      // normalize Desktop vs desktop
      const key = Object.keys(fs).find(function (k) {
        return k.toLowerCase() === full.toLowerCase();
      });
      return key || full;
    }

    function runPython(t, cmd) {
      // print(...)
      const pm = cmd.match(/^print\s*\((.*)\)\s*$/);
      if (pm) {
        try {
          let inner = pm[1].trim();
          if ((inner[0] === '"' && inner[inner.length - 1] === '"') ||
              (inner[0] === "'" && inner[inner.length - 1] === "'")) {
            print(t, inner.slice(1, -1));
          } else if (/^[\d\s+\-*/().%]+$/.test(inner)) {
            print(t, String(Function("return (" + inner + ")")()));
          } else {
            print(t, String(Function("return (" + inner + ")")()));
          }
        } catch (e) {
          print(t, pm[1].replace(/['"]/g, ""));
        }
        return;
      }
      // math
      if (/^[\d\s+\-*/().%]+$/.test(cmd)) {
        try {
          print(t, String(Function("return (" + cmd + ")")()));
        } catch (e) {
          print(t, "Error: " + e.message);
          SFX.err();
        }
        return;
      }
      // for range demo
      if (/for\s+\w+\s+in\s+range\s*\(/.test(cmd)) {
        const m = cmd.match(/range\s*\(\s*(\d+)\s*\)/);
        const n = m ? parseInt(m[1], 10) : 5;
        for (let i = 0; i < Math.min(n, 20); i++) print(t, String(i));
        return;
      }
      // variables simple: x = 5
      if (/^\w+\s*=\s*.+$/.test(cmd)) {
        print(t, ""); // assigned
        return;
      }
      // help / common
      if (cmd === "help" || cmd === "help()") {
        print(t, "Python REPL (browser subset):\n  print(1+2)\n  print(\"hello\")\n  3*4\n  for i in range(5): ...\nFull CPython needs server backend.");
        return;
      }
      if (cmd === "clear") { t.lines = []; refreshOut(t); return; }
      // shell-like in python by mistake
      if (["cd", "ls", "pwd", "cat"].indexOf(cmd.split(/\s+/)[0]) >= 0) {
        print(t, "NameError: name '" + cmd.split(/\s+/)[0] + "' is not defined\n(Switch LANG to Bash for shell commands)");
        SFX.err();
        return;
      }
      print(t, "SyntaxError or unsupported in demo Python\nTry: print(\"hello\")  or  1+2  or  for i in range(3):");
    }

    function run(t, cmd) {
      const args = cmd.split(/\s+/);
      const c = args[0].toLowerCase();

      if (t.lang === "bash") {
        runBash(t, cmd, args, c);
        return;
      }

      if (t.lang === "javascript") {
        if (c === "help") {
          print(t, "JS REPL: 1+2 | console.log('hi') | [1,2].map(x=>x*2)");
          return;
        }
        if (c === "clear") { t.lines = []; refreshOut(t); return; }
        try {
          const logs = [];
          const fakeConsole = {
            log: function () { logs.push(Array.prototype.slice.call(arguments).map(String).join(" ")); },
            error: function () { logs.push(Array.prototype.slice.call(arguments).map(String).join(" ")); },
            warn: function () { logs.push(Array.prototype.slice.call(arguments).map(String).join(" ")); }
          };
          const result = Function("console", "return (" + cmd + ")")(fakeConsole);
          logs.forEach(function (l) { print(t, l); });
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
            SFX.err();
          }
        }
        return;
      }

      if (t.lang === "python") {
        runPython(t, cmd);
        return;
      }

      // other langs
      if (c === "help" || c === "clear") {
        if (c === "clear") { t.lines = []; refreshOut(t); return; }
        print(t, t.lang + " mode — type code or run simulated compile");
        return;
      }
      if (t.lang === "cpp") {
        print(t, "$ g++ -std=c++23 main.cpp -o main && ./main\nHello from NAX-UI");
        return;
      }
      if (t.lang === "java") {
        print(t, "$ javac Main.java && java Main\nHello from NAX-UI");
        return;
      }
      if (t.lang === "rust") {
        print(t, "$ rustc main.rs && ./main\nHello from NAX-UI");
        return;
      }
      if (t.lang === "go") {
        print(t, "$ go run main.go\nHello from NAX-UI");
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
        print(t, "Query OK, 1 row affected (0.01 sec)");
        return;
      }
      print(t, "[" + t.lang + "] " + cmd);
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

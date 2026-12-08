(function () {
  // ========== BOOT 4 seconds ==========
  const boot = document.getElementById("boot");
  const fill = document.getElementById("boot-fill");
  let p = 0;
  const bootInterval = setInterval(() => {
    p += 2.5;
    fill.style.width = Math.min(p, 100) + "%";
    if (p >= 100) {
      clearInterval(bootInterval);
      setTimeout(() => {
        boot.classList.add("hidden");
        document.getElementById("login").classList.remove("hidden");
      }, 300);
    }
  }, 100); // 40 * 100ms = 4s

  // ========== LOGIN ==========
  document.getElementById("btn-google").addEventListener("click", () => {
    document.getElementById("login").classList.add("hidden");
    document.getElementById("app").classList.remove("hidden");
    document.getElementById("user-label").textContent = "operator@google";
    startApp();
  });

  document.getElementById("btn-logout").addEventListener("click", () => {
    document.getElementById("app").classList.add("hidden");
    document.getElementById("login").classList.remove("hidden");
  });

  // ========== MAIN ==========
  function startApp() {
    // modules
    if (window.Globe) Globe.init();
    if (window.Graph) Graph.init();
    if (window.TerminalManager) TerminalManager.init();

    // languages tags
    const langs = ["Python","C++","Java","JS","TS","Rust","Go","C#","PHP","Ruby","Kotlin","Bash","SQL"];
    const grid = document.getElementById("lang-grid");
    langs.forEach(l => {
      const s = document.createElement("span");
      s.className = "lang-tag";
      s.textContent = l;
      grid.appendChild(s);
    });

    // processes
    const procs = [
      ["nax-ui", "18%"], ["chrome", "22%"], ["node", "9%"],
      ["system", "7%"], ["gpu", "4%"]
    ];
    const pl = document.getElementById("proc-list");
    procs.forEach(([n, v]) => {
      const d = document.createElement("div");
      d.innerHTML = `<span>${n}</span><span>${v}</span>`;
      pl.appendChild(d);
    });

    // clock + meters
    const start = Date.now();
    function tick() {
      const now = new Date();
      document.getElementById("clock").textContent =
        now.toLocaleTimeString("ru-RU", { hour12: false });

      const cpu = 10 + Math.floor(Math.random() * 30);
      const mem = 30 + Math.floor(Math.random() * 25);
      const net = 5 + Math.floor(Math.random() * 40);
      document.getElementById("cpu-bar").style.width = cpu + "%";
      document.getElementById("cpu-val").textContent = cpu + "%";
      document.getElementById("mem-bar").style.width = mem + "%";
      document.getElementById("mem-val").textContent = mem + "%";
      document.getElementById("net-bar").style.width = net + "%";
      document.getElementById("net-val").textContent = net + "%";

      document.getElementById("up").textContent = (Math.random() * 50).toFixed(1) + " KB/s";
      document.getElementById("down").textContent = (Math.random() * 180).toFixed(1) + " KB/s";
      document.getElementById("ping").textContent = (12 + Math.random() * 40 | 0) + " ms";
    }
    setInterval(tick, 1000);
    tick();

    // public IP
    fetch("https://api.ipify.org?format=json")
      .then(r => r.json())
      .then(d => { document.getElementById("ip").textContent = d.ip; })
      .catch(() => {});

    document.getElementById("status").textContent = "All systems online";
  }
})();

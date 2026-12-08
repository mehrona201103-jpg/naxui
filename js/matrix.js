(function () {
  const c = document.getElementById("matrix");
  const ctx = c.getContext("2d");
  let w, h, cols, drops;
  const chars = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ$#@%&*";
  const fs = 13;

  function resize() {
    w = c.width = innerWidth;
    h = c.height = innerHeight;
    cols = Math.floor(w / fs);
    drops = Array(cols).fill(1);
  }
  function draw() {
    ctx.fillStyle = "rgba(3,5,10,0.05)";
    ctx.fillRect(0, 0, w, h);
    ctx.font = fs + "px 'JetBrains Mono'";
    for (let i = 0; i < drops.length; i++) {
      const ch = chars[(Math.random() * chars.length) | 0];
      ctx.fillStyle = Math.random() > 0.98 ? "#fff" : "#00ff9c";
      ctx.fillText(ch, i * fs, drops[i] * fs);
      if (drops[i] * fs > h && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
    requestAnimationFrame(draw);
  }
  addEventListener("resize", resize);
  resize();
  draw();
})();

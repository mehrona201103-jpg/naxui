// Live analytics graph
const Graph = (function () {
  let canvas, ctx, data = [], maxPoints = 60;

  function init() {
    canvas = document.getElementById("graph");
    if (!canvas) return;
    ctx = canvas.getContext("2d");
    resize();
    window.addEventListener("resize", resize);
    for (let i = 0; i < maxPoints; i++) data.push(20 + Math.random() * 30);
    setInterval(tick, 500);
    draw();
  }

  function resize() {
    if (!canvas) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width - 4;
    canvas.height = 120;
  }

  function tick() {
    data.push(15 + Math.random() * 55);
    if (data.length > maxPoints) data.shift();
    draw();
  }

  function draw() {
    if (!ctx) return;
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // grid
    ctx.strokeStyle = "#00ff9c15";
    ctx.lineWidth = 1;
    for (let y = 0; y < h; y += 20) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // line
    ctx.beginPath();
    ctx.strokeStyle = "#00ff9c";
    ctx.lineWidth = 1.5;
    ctx.shadowColor = "#00ff9c";
    ctx.shadowBlur = 6;
    data.forEach((v, i) => {
      const x = (i / (maxPoints - 1)) * w;
      const y = h - (v / 100) * h;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.shadowBlur = 0;

    // fill
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fillStyle = "rgba(0,255,156,0.08)";
    ctx.fill();
  }

  return { init };
})();

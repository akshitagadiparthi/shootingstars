/* Shooting stars (change 5, 23 Dec): a single streak every few seconds in the page banners and the
   closing block. Pauses off screen and in background tabs; off for reduced motion. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var hosts = document.querySelectorAll('.ph, .cta');
  hosts.forEach(function (host) {
    var c = document.createElement('canvas');
    c.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0';
    host.insertBefore(c, host.firstChild);
    var x = c.getContext('2d'), w = 0, h = 0, d = 1, stars = [], next = performance.now() + 900 + Math.random() * 1600, on = false, raf = 0;
    function size() { d = Math.min(2, devicePixelRatio || 1); w = host.clientWidth; h = host.clientHeight; c.width = w * d; c.height = h * d; }
    function spawn() {
      var ang = (18 + Math.random() * 14) * Math.PI / 180, speed = 0.9 + Math.random() * 0.5; // px per ms
      stars.push({ x: w * (0.15 + Math.random() * 0.75), y: h * (Math.random() * 0.35), dx: Math.cos(ang) * speed, dy: Math.sin(ang) * speed,
        len: 120 + Math.random() * 140, life: 0, dur: 900 + Math.random() * 600 });
    }
    function frame(now) {
      raf = 0; if (!on) return;
      if (now > next) { spawn(); next = now + 2600 + Math.random() * 3600; }
      x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h);
      stars = stars.filter(function (s) { return s.life < s.dur; });
      stars.forEach(function (s) {
        s.life += 16; var t = s.life / s.dur, a = Math.sin(Math.PI * Math.min(1, t)), px = s.x + s.dx * s.life, py = s.y + s.dy * s.life;
        var tx = px - s.dx / Math.hypot(s.dx, s.dy) * s.len, ty = py - s.dy / Math.hypot(s.dx, s.dy) * s.len;
        var g = x.createLinearGradient(px, py, tx, ty);
        g.addColorStop(0, 'rgba(255,255,255,' + (0.95 * a) + ')'); g.addColorStop(0.25, 'rgba(185,197,229,' + (0.45 * a) + ')'); g.addColorStop(1, 'rgba(114,133,203,0)');
        x.strokeStyle = g; x.lineWidth = 1.6; x.lineCap = 'round'; x.beginPath(); x.moveTo(px, py); x.lineTo(tx, ty); x.stroke();
        x.fillStyle = 'rgba(255,255,255,' + a + ')'; x.shadowColor = 'rgba(185,197,229,' + a + ')'; x.shadowBlur = 10;
        x.beginPath(); x.arc(px, py, 1.6, 0, Math.PI * 2); x.fill(); x.shadowBlur = 0;
      });
      raf = requestAnimationFrame(frame);
    }
    size(); new ResizeObserver(size).observe(host);
    new IntersectionObserver(function (es) { on = es[0].isIntersecting && !document.hidden; if (on && !raf) raf = requestAnimationFrame(frame); }).observe(host);
    document.addEventListener('visibilitychange', function () { on = !document.hidden; if (on && !raf) raf = requestAnimationFrame(frame); });
  });
})();

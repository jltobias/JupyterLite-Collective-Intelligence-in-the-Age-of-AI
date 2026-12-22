// The Natural Earth outer rings in land.js are closed and clockwise.
// Join visible coastlines along the globe's rim, avoiding chords across the sea.
function traceLand(ctx, ring, radius) {
  const back = ring.findIndex(p => p[2] < 0);
  if (back < 0) {
    ctx.moveTo(ring[0][0], ring[0][1]);
    for (const [x, y] of ring) ctx.lineTo(x, y);
    ctx.closePath();
    return;
  }
  const arcs = [];
  let a = ring[back];
  for (let i = 1; i < ring.length; i++) {
    const b = ring[(back + i) % (ring.length - 1)];
    if ((a[2] < 0) !== (b[2] < 0)) {
      const t = a[2] / (a[2] - b[2]);
      const angle = Math.atan2(a[1] + t * (b[1] - a[1]), a[0] + t * (b[0] - a[0]));
      if (a[2] < 0) arcs.push({ start: angle, points: [] });
      else arcs.at(-1).end = angle;
    }
    if (b[2] >= 0) arcs.at(-1).points.push(b);
    a = b;
  }
  arcs.sort((a, b) => a.start - b.start);
  while (arcs.length) {
    const first = arcs[0];
    let part = first;
    ctx.moveTo(radius * Math.cos(first.start), radius * Math.sin(first.start));
    do {
      for (const [x, y] of part.points) ctx.lineTo(x, y);
      const next = arcs.find(p => p.start >= part.end) || arcs[0];
      ctx.arc(0, 0, radius, part.end, next.start);
      arcs.splice(arcs.indexOf(next), 1);
      part = next;
    } while (part !== first);
    ctx.closePath();
  }
}

function drawMap(canvas, stops, currentIndex, view, onSelect) {
  const ctx = canvas.getContext('2d');
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  const scale = Math.min(window.devicePixelRatio || 1, 3);
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  ctx.setTransform(scale, 0, 0, scale, w * scale / 2, h * scale / 2);

  const globe = view === 'globe', selected = stops[currentIndex];
  const radius = Math.min(w, h) * 0.46, rad = Math.PI / 180;
  const homeLon = selected.lon ?? 10, homeLat = selected.lat ?? 20;
  let lon = homeLon, lat = homeLat, points = [], drag = null;

  function paint() {
    const cos = Math.cos(lat * rad), sin = Math.sin(lat * rad);
    function project([x, y]) {
      if (!globe) return [w * x / 360, -h * y / 180, 1];
      const a = (x - lon) * rad, b = y * rad;
      const u = Math.cos(b) * Math.cos(a), v = Math.sin(b);
      return [radius * Math.cos(b) * Math.sin(a), radius * (sin * u - cos * v), cos * u + sin * v];
    }
    ctx.fillStyle = '#092d3b';
    ctx.fillRect(-w / 2, -h / 2, w, h);
    if (globe) {
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fillStyle = '#103e4d';
      ctx.fill();
      ctx.strokeStyle = '#84bdb5';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.beginPath();
    for (const ring of land) traceLand(ctx, ring.map(project), radius);
    ctx.fillStyle = '#33746f';
    ctx.fill();
    ctx.strokeStyle = '#74a99f';
    ctx.lineWidth = 0.65;
    ctx.stroke();

    ctx.beginPath();
    function gridLine(meridian, fixed, limit) {
      let started = false;
      for (let n = -limit; n <= limit; n += 2) {
        const [x, y, z] = project(meridian ? [fixed, n] : [n, fixed]);
        if (z >= 0) started ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        started = z >= 0;
      }
    }
    for (let x = -180; x < 180; x += 30) gridLine(true, x, 90);
    for (let y = -60; y <= 60; y += 30) gridLine(false, y, 180);
    ctx.strokeStyle = 'rgba(193, 232, 224, .22)';
    ctx.lineWidth = 0.6;
    ctx.stroke();

    points = [];
    stops.forEach((stop, i) => {
      if (!Number.isFinite(stop.lon) || !Number.isFinite(stop.lat)) return;
      const [x, y, z] = project([stop.lon, stop.lat]);
      if (z >= 0) points.push({ x, y, i });
    });
    const size = Math.max(3, Math.min(5, w / 150));
    points.sort((a, b) => (a.i === currentIndex) - (b.i === currentIndex));
    for (const { x, y, i } of points) {
      const active = i === currentIndex;
      if (active) {
        ctx.beginPath();
        ctx.arc(x, y, size * 2.5, 0, Math.PI * 2);
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = '#ffbf60';
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(x, y, active ? size + 2 : size, 0, Math.PI * 2);
      ctx.fillStyle = active ? '#ffbf60' : '#e7f5e8';
      ctx.fill();
      ctx.lineWidth = 1.3;
      ctx.strokeStyle = '#092d3b';
      ctx.stroke();
    }
  }

  function hit(event) {
    const x = event.offsetX - w / 2, y = event.offsetY - h / 2;
    const distance = p => Math.hypot(p.x - x, p.y - y);
    const close = points.filter(p => distance(p) < 13).sort((a, b) => distance(a) - distance(b));
    if (!close.length) return;
    // Repeated taps can visit several stops at the same place.
    const same = close.filter(p => Math.hypot(p.x - close[0].x, p.y - close[0].y) < 3);
    return (same.find(p => p.i > currentIndex) || same[0]).i;
  }

  canvas.tabIndex = globe ? 0 : -1;
  canvas.setAttribute('role', globe ? 'group' : 'img');
  canvas.setAttribute('aria-label', (globe ? 'Globe' : 'World map') + ' of story stops. ' +
    (selected.lat == null ? 'No single location.' : 'Selected place: ' + selected.place + '.') +
    (globe ? ' Drag or use the arrow keys to rotate. Home recenters.' : ''));
  canvas.style.touchAction = globe ? 'pinch-zoom' : 'manipulation';
  canvas.style.cursor = globe ? 'grab' : 'default';
  canvas.title = '';
  canvas.onpointerdown = event => {
    if (event.button !== 0 || !event.isPrimary) return;
    drag = { x: event.clientX, y: event.clientY, lon, lat, moved: false };
    canvas.setPointerCapture(event.pointerId);
  };
  canvas.onpointermove = event => {
    if (!event.isPrimary) return;
    if (!drag) {
      const i = hit(event);
      canvas.style.cursor = i != null ? 'pointer' : globe ? 'grab' : 'default';
      canvas.title = i == null ? '' : stops[i].place;
      return;
    }
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    drag.moved = true;
    if (!globe) return;
    canvas.style.cursor = 'grabbing';
    lon = drag.lon - dx / radius / rad;
    lat = Math.max(-90, Math.min(90, drag.lat + dy / radius / rad));
    paint();
  };
  canvas.onpointerup = event => {
    if (!event.isPrimary || !drag) return;
    const i = drag.moved ? undefined : hit(event);
    drag = null;
    canvas.style.cursor = globe ? 'grab' : 'default';
    if (i != null) onSelect(i);
  };
  canvas.onpointercancel = () => { drag = null; };
  canvas.onkeydown = event => {
    if (!globe) return;
    switch (event.key) {
      case 'ArrowLeft': lon -= 10; break;
      case 'ArrowRight': lon += 10; break;
      case 'ArrowUp': lat = Math.min(90, lat + 10); break;
      case 'ArrowDown': lat = Math.max(-90, lat - 10); break;
      case 'Home': lon = homeLon; lat = homeLat; break;
      default: return;
    }
    event.preventDefault();
    event.stopPropagation();
    paint();
  };
  paint();
}

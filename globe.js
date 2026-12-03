/* Niara • orthographic globe, painted in geographic space.
 * Land mask sampled from Natural Earth 1:110m public-domain land polygons.
 * https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson
 * Each latitude row encodes inclusive/exclusive runs of occupied longitude cells.
 */
(() => {
  const canvas = document.getElementById('globe');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const landRows = '0,6;0,13;0,19;2,24;2,10,11,30;3,12,15,36;2,3,4,13,16,17,18,42;3,15,18,19,20,48;5,17,24,53;7,12,14,20,28,59;14,18,20,23,31,66;16,17,22,24,35,51,52,72;24,26,41,42,43,55,56,76;27,28,53,60,62,80;58,61,67,83;31,32,63,64;;;;;;;;42,44;43,45;44,47;45,49,108,109;47,51;48,52;50,54,164,166;52,55,169,171;52,57,161,162,174,175;54,60;55,61,169,170,184,186;56,65,169,174,187,188;58,66,172,178;59,67,68,69,163,164,173,174,175,182;61,71,111,116,165,170,175,185;62,73,113,119,168,190;63,75,114,122,170,193;64,77,115,124,173,195;65,78,116,126,175,198;66,79,117,128,177,201;67,81,118,131,136,138,179,202;68,85,120,133,138,141,181,204;68,87,120,134,139,142,184,205,214,215;69,88,121,135,141,144,189,206;69,89,121,137,142,145,191,207,226,227;68,90,122,140,143,147,194,203,205,208,229,230;67,91,124,142,146,148,197,203,207,210,223,224;67,91,125,143,148,149,201,205,208,209;67,93,126,144,204,205,206,207,210,211;67,94,127,144,216,217;67,95,127,144,195,196,201,202,211,213,215,216,224,225;66,96,128,145,190,194,210,216;66,96,128,145,190,191,211,217,218,220,222,223;66,95,127,146,188,190,200,201,209,216,220,221;67,93,127,147,188,191,194,198,199,200,201,202,205,207,208,215;66,90,126,148,187,190,193,198,200,202,208,209;67,86,126,149,186,189,193,198;67,87,126,150,186,188,193,199,205,206;68,86,127,151,185,187,188,189,195,198;68,85,114,115,123,151,183,185,186,188,195,198;68,82,112,120,123,152,186,188,197,198,202,203;65,66,67,80,111,152,172,173,200,203;63,64,65,67,68,79,110,152,169,170,171,172,183,184,201,202;62,63,69,75,76,77,108,151,168,170,186,188;61,63,70,71,107,146,167,170,182,183,185,189;58,62,106,147,165,168,180,187,196,197;56,62,105,142,144,149,164,168,179,186,193,194;52,59,104,140,142,149,162,167,175,184,192,193;49,58,65,66,71,72,104,138,140,150,160,167,174,181,190,191;15,16,47,53,56,58,67,69,103,136,139,149,159,166,172,179,181,183;46,51,56,58,63,65,101,135,136,149,156,166,169,179,180,181;46,51,59,62,101,133,135,148,154,182,185,186;42,43,44,50,100,131,133,144,151,181;41,42,43,50,100,129,131,140,144,180;39,40,41,49,58,59,99,127,128,137,139,140,141,179;40,49,57,58,99,134,135,177;37,38,39,52,56,57,98,132,133,174;36,37,38,56,97,111,114,118,122,172;35,56,96,107,120,168,173,175;33,56,95,105,119,165,171,174;31,56,97,103,116,162,165,167,170,173;30,55,90,94,102,103,106,107,109,121,123,159,162,163,168,169;29,54,89,93,104,105,107,119,121,155,156,157,159,160,166,167;28,53,87,91,95,96,98,100,101,103,104,105,106,116,118,152,153,156,162,163;28,54,85,90,93,94,95,96,98,103,110,113,116,153,158,159;27,53,83,85,86,90,92,94,95,101,106,110,112,152,155,157;26,53,54,56,84,91,92,99,101,107,109,150;26,53,82,99,100,105,107,146;26,49,50,51,54,57,78,143;23,49,50,51,53,54,78,139,140,141;22,51,74,134,135,136;19,20,21,40,41,50,69,70,71,74,75,131,136,137;18,19,20,38,40,48,67,68,69,70,74,124,132,133;18,36,39,45,66,67,71,73,76,120,127,129;8,10,17,33,38,43,63,65,70,71,73,116,122,125;8,9,15,30,35,41,65,68,71,112,118,119;4,11,13,28,34,37,38,39,62,66,70,112,114,116;4,28,33,35,42,44,59,63,64,109,110,113;5,27,33,35,39,42,57,60,61,109;5,26,27,28,29,33,37,40,45,47,55,61,62,102;0,3,4,26,29,30,31,32,34,39,42,43,44,45,52,55,56,58,60,98;0,1,4,25,26,30,32,38,50,56,57,92;4,15,16,17,18,21,23,24,25,27,31,37,47,52,58,60,61,83,84,86;4,6,15,17,19,25,28,34,45,47,55,56,57,75;11,12,13,15,16,17,18,22,26,32,51,63,66,68;11,12,15,19,23,30,44,45,49,56,57,58,60,61;12,13,14,17,21,27,46,50,55,57;9,10,12,16,17,25,38,39,44,45;9,10,11,12,13,14,15,22,27,28;10,11,12,13,14,20,23,24,33,34;10,18;8,10,11,14;;;;';
  const rad = Math.PI / 180;
  const tau = 2 * Math.PI;
  const points = [];
  const colors = ['#4154bb','#576bcf','#7089ec','#86a8ff','#afb7ff','#adcfff','#b8a5f6','#ead4b0'];
  const tilt = 14 * rad;
  const viewLatitude = 12 * rad, cv = Math.cos(viewLatitude), sv = Math.sin(viewLatitude);

  landRows.split(';').forEach((row, line) => {
    if (!row) return;
    const lat = (-88.5 + line * 1.5) * rad;
    const count = Math.max(4, Math.round(240 * Math.cos(lat)));
    const runs = row.split(',').map(Number);
    for (let k = 0; k < runs.length; k += 2) {
      for (let col = runs[k]; col < runs[k + 1]; col++) {
        const lon = -Math.PI + tau * (col + .5) / count;
        const brush = Math.sin(4 * lon - 8 * lat) + Math.sin(11 * lon + 7 * lat);
        const grain = ((col * 47 + line * 31) % 19) / 19;
        const tone = brush > 1.4 ? 6 : grain > .94 && brush > .4 ? 7 : Math.min(5, Math.max(0, Math.round(2.7 + brush + grain)));
        points.push([Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon), tone]);
      }
    }
  });

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0, height = 0, angle = .30, previous = 0, frame = 0, visible = true;
  const stops = () => motion.matches || document.documentElement.dataset.paused === 'true' || !visible || document.hidden;

  function orbit(r, rotation, minor, front, tint) {
    ctx.save();
    ctx.rotate(rotation);
    ctx.strokeStyle = tint;
    ctx.lineWidth = .75;
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.22, r * minor, 0, front ? 0 : Math.PI, front ? Math.PI : tau);
    ctx.stroke();
    ctx.restore();
  }

  function paint() {
    const radius = Math.min(width, height) * .405;
    if (!radius) return;
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.translate(width / 2, height / 2);
    const halo = ctx.createRadialGradient(0, 0, radius * .87, 0, 0, radius * 1.28);
    halo.addColorStop(0, 'rgba(69,78,242,.36)');
    halo.addColorStop(.4, 'rgba(63,71,228,.13)');
    halo.addColorStop(1, 'rgba(47,57,177,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(-width / 2, -height / 2, width, height);
    orbit(radius, -.34, .29, false, '#7a83d377');
    orbit(radius, .49, .39, false, '#aaa4ef45');

    const ocean = ctx.createRadialGradient(-radius*.38,-radius*.50,0,0,0,radius*1.03);
    ocean.addColorStop(0,'#30396b');
    ocean.addColorStop(.52,'#141d47');
    ocean.addColorStop(.92,'#0a102c');
    ocean.addColorStop(1,'#36468e');
    ctx.fillStyle = ocean;
    ctx.beginPath();
    ctx.arc(0,0,radius,0,tau);
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.rotate(tilt);
    const ca = Math.cos(angle), sa = Math.sin(angle);
    const layers = colors.map(() => new Path2D());
    for (const [x,y,z,tone] of points) {
      const depth = z*ca - x*sa;
      const front = y*sv + depth*cv;
      if (front <= 0) continue;
      const px = (x*ca + z*sa)*radius;
      const py = (depth*sv - y*cv)*radius;
      const size = radius * (.0021 + .0025*front);
      const layer = layers[tone];
      layer.moveTo(px+size,py);
      layer.arc(px,py,size,0,tau);
    }
    layers.forEach((path,i) => {
      ctx.fillStyle = colors[i];
      ctx.fill(path);
    });
    ctx.restore();

    const rim = ctx.createLinearGradient(-radius,-radius,radius,radius);
    rim.addColorStop(0,'#d5d4ff'); rim.addColorStop(.3,'#7394fd'); rim.addColorStop(.65,'#323f7a'); rim.addColorStop(1,'#857ad9');
    ctx.strokeStyle = rim; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(0,0,radius,0,tau);ctx.stroke();
    orbit(radius, -.34, .29, true, '#a1adff9c');
    orbit(radius, .49, .39, true, '#b3a8ee55');
    ctx.rotate(-.34);
    for (const [phase,tint] of [[.42,'#e3cdff'],[2.85,'#adbaff']]) {
      const x = Math.cos(phase)*radius*1.22, y = Math.sin(phase)*radius*.29;
      ctx.fillStyle = tint; ctx.shadowColor = tint; ctx.shadowBlur = 7;
      ctx.beginPath();ctx.arc(x,y,2.1,0,tau);ctx.fill();
    }
    ctx.restore();
  }
  function tick(time) {
    frame = 0;
    if (stops()) return;
    if (!previous || time - previous >= 32) {
      angle += previous ? Math.min(100,time-previous)*.000065 : 0;
      previous = time;
      paint();
    }
    frame = requestAnimationFrame(tick);
  }
  function resume() {
    cancelAnimationFrame(frame);
    previous = 0;
    if (!stops()) frame = requestAnimationFrame(tick);
  }
  function resize() {
    const bounds = canvas.getBoundingClientRect();
    width = bounds.width; height = bounds.height;
    const scale = Math.min(devicePixelRatio || 1,2);
    canvas.width = Math.round(width * scale); canvas.height = Math.round(height * scale);
    ctx.setTransform(scale,0,0,scale,0,0);
    paint();
  }
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; resume(); }).observe(canvas);
  new MutationObserver(resume).observe(document.documentElement,{attributes:true,attributeFilter:['data-paused']});
  motion.addEventListener('change',resume);
  document.addEventListener('visibilitychange',resume);
  resize();
  resume();
})();

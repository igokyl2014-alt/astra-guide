const byId = id => document.getElementById(id);
const angle = byId('angle'), speed = byId('speed');
const g = 9.81;
let frame;
function draw(animate) {
  cancelAnimationFrame(frame);
  const radians = angle.value * Math.PI / 180;
  const vx = speed.value * Math.cos(radians);
  const vy = speed.value * Math.sin(radians);
  const duration = 2 * vy / g;
  const distance = duration * vx;
  const end = 20 + 15 * distance;
  const peak = vy * vy / (2*g);
  byId('degrees').value = angle.value + '°';
  byId('velocity').value = speed.value + ' м/с';
  byId('flight').setAttribute('d', 'M20 270 Q'+(20+end)/2+' '+(270-30*peak)+' '+end+' 270');
  const hit = distance >= 19 && distance <= 21;
  const summary = distance.toFixed(2).replace('.', ',') + ' м · ' +
    (hit ? 'Попадание!' : distance < 19 ? 'Недолёт' : 'Перелёт');
  const start = performance.now();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function update(now) {
    const t = !animate ? 0 : reduced ? duration : Math.min(duration, Math.max(0, now-start)/1000);
    byId('ball').setAttribute('cx',20 + 15*vx*t);
    byId('ball').setAttribute('cy',270 - 15*(vy*t-g*t*t/2));
    if (animate && t < duration) frame = requestAnimationFrame(update);
    else byId('result').textContent = (animate ? '' : 'Прогноз · ') + summary;
  }
  byId('result').textContent = 'Мяч в полёте…';
  update(start);
}
angle.oninput = speed.oninput = () => draw(false);
byId('launch').onclick = () => draw(true);
draw(false);

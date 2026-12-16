// A reproducible, single-ink farm vignette with a harvest-gold sun.
export function drawLandscape(canvas) {
  const pen = canvas.getContext('2d');
  pen.scale(canvas.width / 1000, canvas.width / 1000);
  pen.lineJoin = pen.lineCap = 'round';
  const ink = '#40573c';
  const sage = '#87937a';
  let seed = 155;
  function random() {
    seed = seed * 16807 % 2147483647;
    return seed / 2147483647;
  }
  function path(d, width = 2, color = ink, fill = '') {
    const shape = new Path2D(d);
    if (fill) {
      pen.fillStyle = fill;
      pen.fill(shape);
    }
    pen.strokeStyle = color;
    pen.lineWidth = width;
    pen.stroke(shape);
  }
  function circle(x, y, radius, color) {
    pen.beginPath();
    pen.arc(x, y, radius, 0, Math.PI * 2);
    pen.fillStyle = color;
    pen.fill();
  }
  circle(628, 107, 59, '#f1cf87');
  for (let i = 0; i < 3; i++) {
    const offset = i * 24;
    path(`M0 ${145+offset} Q140 ${72+offset} 226 ${110+offset} T418 ${130+offset} Q567 ${99+offset} 720 ${155+offset} Q861 ${76+offset} 1000 ${130+offset} V335 H0Z`, 2, sage, 'white');
  }
  function pine(x, y, size) {
    pen.save();
    pen.translate(x, y);
    pen.scale(size, size);
    path('M0 0V-90', 4);
    for (let row = 0; row < 14; row++) {
      const width = 3 + row * 1.5;
      const top = row * 5 - 90;
      for (const side of [-1, 1]) {
        path(`M0 ${top} l${side*width} ${width*.7 + random()*6} l${-side*width} -5`, 2, ink, ink);
      }
    }
    pen.restore();
  }
  for (let i = 0; i < 85; i++) pine(i*12, 213 + Math.sin(i/7)*9, .16+random()*.46);
  for (const [x,y,s] of [[89,226,1.3],[134,230,1.8],[170,224,1.22],[260,223,1.06],[742,224,1.52],[782,216,1.11],[895,209,1.35]]) pine(x,y,s);
  path('M0 203Q260 232 510 213 T1000 208V370H0Z', 3, ink, 'white');
  // Silo and gambrel barn.
  path('M554 217V112Q582 63 610 112V217Z', 4, ink, 'white');
  for (let y=112; y<214; y+=9) path(`M555 ${y}h54`, 1.6);
  path('M361 230V165L382 125L425 102H537L573 130L597 165V229Z', 4, ink, 'white');
  for(let x=367;x<596;x+=8) path(`M${x} 167V227`,1.6,sage);
  path('M425 102H544L580 127L605 165H486L465 126Z',3,ink,ink);
  path('M468 127H578',2,'white');
  path('M395 230V179H454V230Z M395 179L454 230M395 230L454 179M424 179V230', 3, ink,'white');
  path('M413 133h21v21h-21Z',3,ink,ink);
  path('M424 133v21M413 144h21',2,'white');
  for (const x of [504,536,568]) path(`M${x} 181h14v17h-14Z`,2,ink,ink);
  path('M0 208Q290 207 642 272L1000 322V410H0Z',3,ink,'white');
  for (let i=0;i<10;i++) path(`M0 ${217+i*10}Q250 ${210+i*14} ${635-i*28} 315`,1.8,sage);
  path('M1000 207Q590 212 0 356V410H1000Z',3,ink,'white');
  for(let i=0;i<17;i++) {
    const x=i*70-50;
    path(`M${x} 371Q${x+120} 275 ${760+i*24} ${218-i*.5}`,i%3===0?4:1.8,ink);
  }
  for (let i=0;i<12;i++) {
    const x=i*28;
    const y=277+i*i*.2;
    path(`M${x} ${y}v-39`,6);
    if(i<11) path(`M${x} ${y-29}l28 ${.4*i}M${x} ${y-13}l28 ${.4*i}`,3);
  }
  for (const [x,y] of [[295,58],[324,41],[727,64]]) path(`M${x} ${y}q9 -1 16 8q5 -10 16 -11`,3);
}

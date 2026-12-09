/* ===== Data Pustaka Animasi =====
   Semua demo dijana daripada data di bawah. Tambah item = tambah satu baris. */
window.PK = (function () {
  /* ---------- 1. KEYFRAME PRESET ---------- */
  const N = 'opacity:1;transform:none';
  const D = { Up: 'translateY(40px)', Down: 'translateY(-40px)', Left: 'translateX(-40px)', Right: 'translateX(40px)' };
  const DB = { Up: 'translateY(120px)', Down: 'translateY(-120px)', Left: 'translateX(-140px)', Right: 'translateX(140px)' };
  const DG = { TopLeft: 'translate(-40px,-40px)', TopRight: 'translate(40px,-40px)', BottomLeft: 'translate(-40px,40px)', BottomRight: 'translate(40px,40px)' };
  const SL = { Up: 'translateY(110%)', Down: 'translateY(-110%)', Left: 'translateX(-160%)', Right: 'translateX(160%)' };
  const ent = []; /* [nama, frames, masa, easing, origin?] */
  const add = (n, f, d = '.8s', e = 'cubic-bezier(.2,.8,.2,1)', o) => ent.push([n, f, d, e, o]);

  add('fadeIn', [[0, 'opacity:0'], [100, 'opacity:1']]);
  for (const k in D) add('fadeIn' + k, [[0, `opacity:0;transform:${D[k]}`], [100, N]]);
  for (const k in DB) add('fadeIn' + k + 'Big', [[0, `opacity:0;transform:${DB[k]}`], [100, N]]);
  for (const k in DG) add('fadeIn' + k, [[0, `opacity:0;transform:${DG[k]}`], [100, N]]);
  for (const k in SL) add('slideIn' + k, [[0, `transform:${SL[k]}`], [100, 'transform:none']], '.6s');
  add('zoomIn', [[0, 'opacity:0;transform:scale(.3)'], [100, N]], '.6s');
  for (const k in D) add('zoomIn' + k, [[0, `opacity:0;transform:scale(.1) ${DB[k]}`], [60, `opacity:1;transform:scale(.48) ${D[k].replace('40', '-8')}`], [100, N]], '.9s', 'cubic-bezier(.55,.055,.675,.19)');
  add('bounceIn', [[0, 'opacity:0;transform:scale(.3)'], [20, 'transform:scale(1.1)'], [40, 'transform:scale(.9)'], [60, 'opacity:1;transform:scale(1.03)'], [80, 'transform:scale(.97)'], [100, N]], '.9s', 'cubic-bezier(.215,.61,.355,1)');
  const bo = { Up: ['120px', '-20px', '10px', '-5px', 'Y'], Down: ['-120px', '20px', '-10px', '5px', 'Y'], Left: ['-140px', '20px', '-10px', '5px', 'X'], Right: ['140px', '-20px', '10px', '-5px', 'X'] };
  for (const k in bo) { const [a, b, c, d, ax] = bo[k]; add('bounceIn' + k, [[0, `opacity:0;transform:translate${ax}(${a})`], [60, `opacity:1;transform:translate${ax}(${b})`], [75, `transform:translate${ax}(${c})`], [90, `transform:translate${ax}(${d})`], [100, N]], '1s', 'cubic-bezier(.215,.61,.355,1)'); }
  for (const k in DB) add('backIn' + k, [[0, `opacity:.7;transform:${DB[k]} scale(.7)`], [80, 'opacity:.7;transform:scale(.7)'], [100, N]], '.9s');
  for (const ax of ['X', 'Y']) add('flipIn' + ax, [[0, `opacity:0;transform:perspective(400px) rotate${ax}(90deg)`], [40, `transform:perspective(400px) rotate${ax}(-20deg)`], [60, `opacity:1;transform:perspective(400px) rotate${ax}(10deg)`], [80, `transform:perspective(400px) rotate${ax}(-5deg)`], [100, 'opacity:1;transform:perspective(400px)']], '1s', 'ease-in');
  add('rotateIn', [[0, 'opacity:0;transform:rotate(-200deg)'], [100, N]]);
  const rc = { DownLeft: ['left bottom', '-45deg'], DownRight: ['right bottom', '45deg'], UpLeft: ['left bottom', '45deg'], UpRight: ['right bottom', '-90deg'] };
  for (const k in rc) add('rotateIn' + k, [[0, `opacity:0;transform:rotate(${rc[k][1]})`], [100, N]], '.8s', 'ease-out', rc[k][0]);
  add('rollIn', [[0, 'opacity:0;transform:translateX(-120%) rotate(-120deg)'], [100, N]], '.9s');
  add('lightSpeedInRight', [[0, 'opacity:0;transform:translateX(120%) skewX(-30deg)'], [60, 'opacity:1;transform:skewX(20deg)'], [80, 'transform:skewX(-5deg)'], [100, N]], '.8s', 'ease-out');
  add('lightSpeedInLeft', [[0, 'opacity:0;transform:translateX(-120%) skewX(30deg)'], [60, 'opacity:1;transform:skewX(-20deg)'], [80, 'transform:skewX(5deg)'], [100, N]], '.8s', 'ease-out');
  add('jackInTheBox', [[0, 'opacity:0;transform:scale(.1) rotate(30deg)'], [50, 'transform:rotate(-10deg)'], [70, 'transform:rotate(3deg)'], [100, N]], '1s', 'ease', 'center bottom');
  add('swirlIn', [[0, 'opacity:0;transform:rotate(-540deg) scale(0)'], [100, N]], '1s');
  add('tiltIn', [[0, 'opacity:0;transform:perspective(600px) rotateY(-30deg) rotateX(20deg) translateY(-60px)'], [100, N]], '.9s');
  add('slitIn', [[0, 'opacity:0;transform:perspective(800px) translateZ(-800px) rotateY(90deg)'], [54, 'opacity:1;transform:perspective(800px) translateZ(-160px) rotateY(87deg)'], [100, 'opacity:1;transform:perspective(800px)']], '.9s', 'ease-out');
  add('scaleInX', [[0, 'opacity:0;transform:scaleX(0)'], [100, N]], '.6s');
  add('scaleInY', [[0, 'opacity:0;transform:scaleY(0)'], [100, N]], '.6s', 'cubic-bezier(.2,.8,.2,1)', 'bottom');
  add('flipInDiagonal', [[0, 'opacity:0;transform:perspective(500px) rotate3d(1,1,0,-120deg)'], [100, N]], '.9s');
  add('dropIn', [[0, 'opacity:0;transform:translateY(-160px) scale(.8)'], [70, 'opacity:1;transform:translateY(6px) scale(1.04,.96)'], [100, N]], '.8s', 'cubic-bezier(.3,1.4,.5,1)');
  add('popIn', [[0, 'opacity:0;transform:scale(.5)'], [70, 'opacity:1;transform:scale(1.12)'], [100, N]], '.5s');
  add('unfoldIn', [[0, 'opacity:0;transform:scaleY(.01) scaleX(0)'], [50, 'opacity:1;transform:scaleY(.01) scaleX(1)'], [100, N]], '1s');
  add('puffIn', [[0, 'opacity:0;transform:scale(2);filter:blur(4px)'], [100, 'opacity:1;transform:none;filter:blur(0)']], '.7s');
  add('blurIn', [[0, 'opacity:0;filter:blur(12px)'], [100, 'opacity:1;filter:blur(0)']], '.8s');
  add('focusInExpand', [[0, 'opacity:0;letter-spacing:-.5em;filter:blur(8px)'], [100, 'opacity:1;letter-spacing:normal;filter:blur(0)']], '.8s');
  add('circleIn', [[0, 'clip-path:circle(0% at 50% 50%)'], [100, 'clip-path:circle(75% at 50% 50%)']], '.8s');
  add('wipeInLeft', [[0, 'clip-path:inset(0 100% 0 0)'], [100, 'clip-path:inset(0)']], '.7s');
  add('wipeInRight', [[0, 'clip-path:inset(0 0 0 100%)'], [100, 'clip-path:inset(0)']], '.7s');
  add('wipeInUp', [[0, 'clip-path:inset(100% 0 0 0)'], [100, 'clip-path:inset(0)']], '.7s');
  add('wipeInDown', [[0, 'clip-path:inset(0 0 100% 0)'], [100, 'clip-path:inset(0)']], '.7s');
  add('diamondIn', [[0, 'clip-path:polygon(50% 50%,50% 50%,50% 50%,50% 50%)'], [100, 'clip-path:polygon(50% -50%,150% 50%,50% 150%,-50% 50%)']], '.8s');

  /* Keluar = masuk diterbalikkan (Up/Down bertukar arah) */
  const exits = ent.map(([n, f, d, e, o]) => {
    let m = n.replace('In', 'Out');
    if (!/Left|Right/.test(m) || /Down|Up/.test(m)) m = m.replace(/Up|Down/, x => x === 'Up' ? 'Down' : 'Up');
    return [m, f.map(([p, c]) => [100 - p, c]).reverse(), d, e.replace('cubic-bezier(.2,.8,.2,1)', 'cubic-bezier(.7,0,.84,0)').replace('ease-out', 'ease-in'), o];
  });

  const att = [
    ['bounce', [[0, 'transform:none'], [20, 'transform:none'], [40, 'transform:translateY(-30px)'], [43, 'transform:translateY(-30px)'], [53, 'transform:none'], [70, 'transform:translateY(-15px)'], [80, 'transform:none'], [90, 'transform:translateY(-4px)'], [100, 'transform:none']], '1s', 'cubic-bezier(.215,.61,.355,1)', 'center bottom'],
    ['flash', [[0, 'opacity:1'], [25, 'opacity:0'], [50, 'opacity:1'], [75, 'opacity:0'], [100, 'opacity:1']], '1s', 'ease'],
    ['pulse', [[0, 'transform:scale(1)'], [50, 'transform:scale(1.1)'], [100, 'transform:scale(1)']], '1s', 'ease-in-out'],
    ['rubberBand', [[0, 'transform:scale(1)'], [30, 'transform:scale(1.25,.75)'], [40, 'transform:scale(.75,1.25)'], [50, 'transform:scale(1.15,.85)'], [65, 'transform:scale(.95,1.05)'], [75, 'transform:scale(1.05,.95)'], [100, 'transform:scale(1)']], '1s', 'ease'],
    ['shakeX', [[0, 'transform:none'], [10, 'transform:translateX(-10px)'], [20, 'transform:translateX(10px)'], [30, 'transform:translateX(-10px)'], [40, 'transform:translateX(10px)'], [50, 'transform:translateX(-10px)'], [60, 'transform:translateX(10px)'], [70, 'transform:translateX(-10px)'], [80, 'transform:translateX(10px)'], [90, 'transform:translateX(-10px)'], [100, 'transform:none']], '1s', 'ease'],
    ['shakeY', [[0, 'transform:none'], [10, 'transform:translateY(-8px)'], [20, 'transform:translateY(8px)'], [30, 'transform:translateY(-8px)'], [40, 'transform:translateY(8px)'], [50, 'transform:translateY(-8px)'], [60, 'transform:translateY(8px)'], [70, 'transform:translateY(-8px)'], [80, 'transform:translateY(8px)'], [90, 'transform:translateY(-8px)'], [100, 'transform:none']], '1s', 'ease'],
    ['headShake', [[0, 'transform:none'], [6.5, 'transform:translateX(-6px) rotateY(-9deg)'], [18.5, 'transform:translateX(5px) rotateY(7deg)'], [31.5, 'transform:translateX(-3px) rotateY(-5deg)'], [43.5, 'transform:translateX(2px) rotateY(3deg)'], [50, 'transform:none'], [100, 'transform:none']], '1s', 'ease-in-out'],
    ['swing', [[0, 'transform:rotate(0)'], [20, 'transform:rotate(15deg)'], [40, 'transform:rotate(-10deg)'], [60, 'transform:rotate(5deg)'], [80, 'transform:rotate(-5deg)'], [100, 'transform:rotate(0)']], '1s', 'ease', 'top center'],
    ['tada', [[0, 'transform:scale(1)'], [10, 'transform:scale(.9) rotate(-3deg)'], [20, 'transform:scale(.9) rotate(-3deg)'], [30, 'transform:scale(1.1) rotate(3deg)'], [40, 'transform:scale(1.1) rotate(-3deg)'], [50, 'transform:scale(1.1) rotate(3deg)'], [60, 'transform:scale(1.1) rotate(-3deg)'], [70, 'transform:scale(1.1) rotate(3deg)'], [80, 'transform:scale(1.1) rotate(-3deg)'], [90, 'transform:scale(1.1) rotate(3deg)'], [100, 'transform:scale(1)']], '1s', 'ease'],
    ['wobble', [[0, 'transform:none'], [15, 'transform:translateX(-25%) rotate(-5deg)'], [30, 'transform:translateX(20%) rotate(3deg)'], [45, 'transform:translateX(-15%) rotate(-3deg)'], [60, 'transform:translateX(10%) rotate(2deg)'], [75, 'transform:translateX(-5%) rotate(-1deg)'], [100, 'transform:none']], '1s', 'ease'],
    ['jello', [[0, 'transform:none'], [11.1, 'transform:none'], [22.2, 'transform:skew(-12.5deg,-12.5deg)'], [33.3, 'transform:skew(6.25deg,6.25deg)'], [44.4, 'transform:skew(-3.1deg,-3.1deg)'], [55.5, 'transform:skew(1.6deg,1.6deg)'], [66.6, 'transform:skew(-.8deg,-.8deg)'], [77.7, 'transform:skew(.4deg,.4deg)'], [88.8, 'transform:skew(-.2deg,-.2deg)'], [100, 'transform:none']], '1s', 'ease'],
    ['heartBeat', [[0, 'transform:scale(1)'], [14, 'transform:scale(1.3)'], [28, 'transform:scale(1)'], [42, 'transform:scale(1.3)'], [70, 'transform:scale(1)'], [100, 'transform:scale(1)']], '1.3s', 'ease-in-out'],
    ['wiggle', [[0, 'transform:rotate(0)'], [15, 'transform:rotate(-8deg)'], [30, 'transform:rotate(8deg)'], [45, 'transform:rotate(-6deg)'], [60, 'transform:rotate(6deg)'], [75, 'transform:rotate(-3deg)'], [100, 'transform:rotate(0)']], '.7s', 'ease'],
    ['vibrate', [[0, 'transform:none'], [20, 'transform:translate(-2px,2px)'], [40, 'transform:translate(-2px,-2px)'], [60, 'transform:translate(2px,2px)'], [80, 'transform:translate(2px,-2px)'], [100, 'transform:none']], '.3s', 'linear'],
    ['blink', [[0, 'opacity:1'], [50, 'opacity:0'], [100, 'opacity:1']], '.8s', 'steps(1)'],
    ['flicker', [[0, 'opacity:1'], [10, 'opacity:.2'], [12, 'opacity:1'], [40, 'opacity:.6'], [42, 'opacity:1'], [70, 'opacity:.1'], [74, 'opacity:1'], [100, 'opacity:1']], '1.2s', 'linear'],
    ['ping', [[0, 'transform:scale(1);opacity:1'], [75, 'transform:scale(2);opacity:0'], [100, 'transform:scale(2);opacity:0']], '1s', 'cubic-bezier(0,0,.2,1)'],
    ['bellRing', [[0, 'transform:rotate(0)'], [10, 'transform:rotate(18deg)'], [20, 'transform:rotate(-16deg)'], [30, 'transform:rotate(14deg)'], [40, 'transform:rotate(-12deg)'], [50, 'transform:rotate(9deg)'], [60, 'transform:rotate(-6deg)'], [70, 'transform:rotate(3deg)'], [80, 'transform:rotate(-1deg)'], [100, 'transform:rotate(0)']], '1s', 'ease', 'top center'],
    ['nod', [[0, 'transform:perspective(400px) rotateX(0)'], [30, 'transform:perspective(400px) rotateX(25deg)'], [60, 'transform:perspective(400px) rotateX(-8deg)'], [100, 'transform:perspective(400px) rotateX(0)']], '.8s', 'ease'],
    ['glowPulse', [[0, 'box-shadow:0 0 0 0 rgba(109,74,255,.6)'], [70, 'box-shadow:0 0 0 18px rgba(109,74,255,0)'], [100, 'box-shadow:0 0 0 0 rgba(109,74,255,0)']], '1.4s', 'ease-out'],
    ['pop', [[0, 'transform:scale(1)'], [40, 'transform:scale(1.25)'], [70, 'transform:scale(.95)'], [100, 'transform:scale(1)']], '.5s', 'ease'],
    ['squish', [[0, 'transform:scale(1)'], [30, 'transform:scale(1.3,.7)'], [50, 'transform:scale(.8,1.2)'], [70, 'transform:scale(1.1,.9)'], [100, 'transform:scale(1)']], '.7s', 'ease', 'bottom']
  ];
  const loop = [
    ['spin', [[0, 'transform:rotate(0)'], [100, 'transform:rotate(360deg)']], '1.2s', 'linear'],
    ['spinReverse', [[0, 'transform:rotate(0)'], [100, 'transform:rotate(-360deg)']], '1.2s', 'linear'],
    ['float', [[0, 'transform:translateY(0)'], [50, 'transform:translateY(-12px)'], [100, 'transform:translateY(0)']], '3s', 'ease-in-out'],
    ['sway', [[0, 'transform:rotate(-6deg)'], [50, 'transform:rotate(6deg)'], [100, 'transform:rotate(-6deg)']], '2.4s', 'ease-in-out', 'bottom center'],
    ['breathe', [[0, 'transform:scale(.92)'], [50, 'transform:scale(1.06)'], [100, 'transform:scale(.92)']], '3s', 'ease-in-out'],
    ['orbit', [[0, 'transform:rotate(0) translateX(32px) rotate(0)'], [100, 'transform:rotate(360deg) translateX(32px) rotate(-360deg)']], '3s', 'linear'],
    ['pendulum', [[0, 'transform:rotate(35deg)'], [50, 'transform:rotate(-35deg)'], [100, 'transform:rotate(35deg)']], '2s', 'ease-in-out', 'top center'],
    ['bob', [[0, 'transform:translateY(0) rotate(0)'], [25, 'transform:translateY(-6px) rotate(-4deg)'], [75, 'transform:translateY(4px) rotate(4deg)'], [100, 'transform:translateY(0) rotate(0)']], '2.2s', 'ease-in-out'],
    ['waveHand', [[0, 'transform:rotate(0)'], [10, 'transform:rotate(14deg)'], [20, 'transform:rotate(-8deg)'], [30, 'transform:rotate(14deg)'], [40, 'transform:rotate(-4deg)'], [50, 'transform:rotate(10deg)'], [60, 'transform:rotate(0)'], [100, 'transform:rotate(0)']], '2.5s', 'ease', '70% 70%'],
    ['flipLoop', [[0, 'transform:perspective(400px) rotateY(0)'], [100, 'transform:perspective(400px) rotateY(360deg)']], '2s', 'ease-in-out'],
    ['rock3d', [[0, 'transform:perspective(400px) rotateX(15deg) rotateY(-15deg)'], [50, 'transform:perspective(400px) rotateX(-15deg) rotateY(15deg)'], [100, 'transform:perspective(400px) rotateX(15deg) rotateY(-15deg)']], '4s', 'ease-in-out'],
    ['drift', [[0, 'transform:translate(-20px,8px)'], [50, 'transform:translate(20px,-8px)'], [100, 'transform:translate(-20px,8px)']], '5s', 'ease-in-out'],
    ['zigzag', [[0, 'transform:translate(-30px,0)'], [25, 'transform:translate(-15px,-12px)'], [50, 'transform:translate(0,0)'], [75, 'transform:translate(15px,-12px)'], [100, 'transform:translate(30px,0)']], '1.6s', 'linear'],
    ['scan', [[0, 'transform:translateY(-30px)'], [50, 'transform:translateY(30px)'], [100, 'transform:translateY(-30px)']], '2s', 'ease-in-out'],
    ['morphBlob', [[0, 'border-radius:42% 58% 63% 37%/41% 44% 56% 59%'], [50, 'border-radius:70% 30% 46% 54%/30% 29% 71% 70%'], [100, 'border-radius:42% 58% 63% 37%/41% 44% 56% 59%']], '5s', 'ease-in-out'],
    ['colorCycle', [[0, 'filter:hue-rotate(0)'], [100, 'filter:hue-rotate(360deg)']], '4s', 'linear'],
    ['squareToCircle', [[0, 'border-radius:12px;transform:rotate(0)'], [50, 'border-radius:50%;transform:rotate(180deg)'], [100, 'border-radius:12px;transform:rotate(360deg)']], '2.4s', 'ease-in-out'],
    ['heartbeatLoop', [[0, 'transform:scale(1)'], [14, 'transform:scale(1.2)'], [28, 'transform:scale(1)'], [42, 'transform:scale(1.2)'], [70, 'transform:scale(1)'], [100, 'transform:scale(1)']], '1.5s', 'ease-in-out']
  ];
  const kf = [
    ...ent.map(x => ['Masuk', ...x]), ...exits.map(x => ['Keluar', ...x]),
    ...att.map(([n, f, d, e, o]) => ['Perhatian', n, f, d, e, o]), ...loop.map(([n, f, d, e, o]) => ['Berterusan', n, f, d, e, o])
  ];

  /* ---------- 2. EASING ---------- */
  const spring = (() => { const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40; pts.push((1 - Math.exp(-6 * t) * Math.cos(12 * t)).toFixed(3)); } return `linear(${pts.join(', ')})`; })();
  const bounceL = (() => { const f = t => { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + .75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + .9375; return n * (t -= 2.625 / d) * t + .984375; }; const p = []; for (let i = 0; i <= 40; i++) p.push(f(i / 40).toFixed(3)); return `linear(${p.join(', ')})`; })();
  const ease = [
    ['linear', 'linear', 'Kelajuan sama dari mula ke akhir. Nampak mekanikal; sesuai untuk putaran dan marquee.'],
    ['ease', 'ease', 'Lalai CSS: laju di tengah, perlahan di hujung.'],
    ['ease-in', 'ease-in', 'Mula perlahan, laju di akhir. Untuk elemen yang keluar.'],
    ['ease-out', 'ease-out', 'Mula laju, berhenti lembut. Pilihan terbaik untuk elemen yang masuk.'],
    ['ease-in-out', 'ease-in-out', 'Perlahan di kedua-dua hujung. Untuk gerakan dari A ke B.'],
    ['steps(5)', 'steps(5)', 'Lompat 5 langkah. Mesin taip, sprite, jam digital.'],
    ['step-end', 'step-end', 'Kekal pada nilai awal kemudian lompat terus ke akhir.'],
    ['easeInSine', 'cubic-bezier(.12,0,.39,0)', 'Lembut sekali.'], ['easeOutSine', 'cubic-bezier(.61,1,.88,1)', 'Berhenti sangat lembut.'], ['easeInOutSine', 'cubic-bezier(.37,0,.63,1)', 'Lembut di kedua-dua hujung.'],
    ['easeInQuad', 'cubic-bezier(.11,0,.5,0)', ''], ['easeOutQuad', 'cubic-bezier(.5,1,.89,1)', ''], ['easeInOutQuad', 'cubic-bezier(.45,0,.55,1)', ''],
    ['easeInCubic', 'cubic-bezier(.32,0,.67,0)', ''], ['easeOutCubic', 'cubic-bezier(.33,1,.68,1)', 'Pilihan selamat untuk kebanyakan UI.'], ['easeInOutCubic', 'cubic-bezier(.65,0,.35,1)', ''],
    ['easeInQuart', 'cubic-bezier(.5,0,.75,0)', ''], ['easeOutQuart', 'cubic-bezier(.25,1,.5,1)', 'Masuk laju, mendarat lembut. Popular untuk modal.'], ['easeInOutQuart', 'cubic-bezier(.76,0,.24,1)', 'Dramatik, sesuai untuk peralihan halaman.'],
    ['easeInQuint', 'cubic-bezier(.64,0,.78,0)', ''], ['easeOutQuint', 'cubic-bezier(.22,1,.36,1)', ''], ['easeInOutQuint', 'cubic-bezier(.83,0,.17,1)', ''],
    ['easeInExpo', 'cubic-bezier(.7,0,.84,0)', ''], ['easeOutExpo', 'cubic-bezier(.16,1,.3,1)', 'Sangat laju di awal; rasa "premium" macam Apple.'], ['easeInOutExpo', 'cubic-bezier(.87,0,.13,1)', ''],
    ['easeInCirc', 'cubic-bezier(.55,0,1,.45)', ''], ['easeOutCirc', 'cubic-bezier(0,.55,.45,1)', ''], ['easeInOutCirc', 'cubic-bezier(.85,0,.15,1)', ''],
    ['easeInBack', 'cubic-bezier(.36,0,.66,-.56)', 'Undur sikit sebelum bergerak.'], ['easeOutBack', 'cubic-bezier(.34,1.56,.64,1)', 'Terlajak sikit kemudian kembali. Butang, popup.'], ['easeInOutBack', 'cubic-bezier(.68,-.6,.32,1.6)', 'Undur dan terlajak.'],
    ['spring (linear())', spring, 'Spring sebenar dengan fungsi CSS baru linear(). Dulu perlukan JS.'],
    ['bounce (linear())', bounceL, 'Lantun macam bola, CSS sahaja.']
  ];

  /* ---------- 3. GALERI: [nama, kos, css(& = kelas unik), html?, gaya pentas?] ---------- */
  const T = 'Hover saya';
  const btn = [
    ['Angkat + bayang', 'P', '&{transition:transform .2s,box-shadow .2s}&:hover{transform:translateY(-3px);box-shadow:0 10px 20px #6d4aff55}'],
    ['Membesar', 'C', '&{transition:transform .2s}&:hover{transform:scale(1.08)}'],
    ['Tekan (active)', 'C', '&{transition:transform .1s}&:active{transform:scale(.92)}', '<button class="&">Tekan saya</button>'],
    ['Isi gelongsor kiri', 'C', '&{background:#fff;color:#6d4aff;box-shadow:inset 0 0 0 2px #6d4aff;transition:color .3s}&::before{content:"";position:absolute;inset:0;background:#6d4aff;transform:translateX(-101%);transition:transform .35s cubic-bezier(.7,0,.3,1);z-index:-1}&:hover{color:#fff}&:hover::before{transform:none}'],
    ['Isi dari bawah', 'C', '&{background:#fff;color:#6d4aff;box-shadow:inset 0 0 0 2px #6d4aff;transition:color .3s}&::before{content:"";position:absolute;inset:0;background:#6d4aff;transform:translateY(101%);transition:transform .35s;z-index:-1}&:hover{color:#fff}&:hover::before{transform:none}'],
    ['Isi bulat dari tengah', 'C', '&{background:#fff;color:#ff4f7b;box-shadow:inset 0 0 0 2px #ff4f7b;transition:color .35s}&::before{content:"";position:absolute;left:50%;top:50%;width:220%;aspect-ratio:1;margin:-110% 0 0 -110%;border-radius:50%;background:#ff4f7b;transform:scale(0);transition:transform .45s;z-index:-1}&:hover{color:#fff}&:hover::before{transform:scale(1)}'],
    ['Isi serong', 'C', '&{background:#fff;color:#16b8a6;box-shadow:inset 0 0 0 2px #16b8a6;transition:color .3s}&::before{content:"";position:absolute;inset:0 -20px;background:#16b8a6;transform:translateX(-110%) skewX(-20deg);transition:transform .4s;z-index:-1}&:hover{color:#fff}&:hover::before{transform:skewX(-20deg)}'],
    ['Garis bawah tumbuh', 'P', '&{background:none;color:#1c1b1f;padding:6px 2px;border-radius:0;background-image:linear-gradient(#6d4aff,#6d4aff);background-size:0 3px;background-position:left bottom;background-repeat:no-repeat;transition:background-size .35s}&:hover{background-size:100% 3px}'],
    ['Garis dari tengah', 'C', '&{background:none;color:#1c1b1f;padding:6px 2px;border-radius:0}&::after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;background:#ff4f7b;transform:scaleX(0);transition:transform .3s}&:hover::after{transform:scaleX(1)}'],
    ['Garis atas & bawah', 'C', '&{background:none;color:#1c1b1f;border-radius:0}&::before,&::after{content:"";position:absolute;left:0;right:0;height:2px;background:#1c1b1f;transform:scaleX(0);transition:transform .35s}&::before{top:0;transform-origin:left}&::after{bottom:0;transform-origin:right}&:hover::before,&:hover::after{transform:scaleX(1)}'],
    ['Anak panah muncul', 'C', '&{padding-right:30px}&::after{content:"→";position:absolute;right:12px;opacity:0;transform:translateX(-8px);transition:opacity .25s,transform .25s}&:hover::after{opacity:1;transform:none}'],
    ['Teks bergolek ke atas', 'C', '&{line-height:20px;height:40px}& span{display:inline-block;transition:transform .35s cubic-bezier(.7,0,.3,1);text-shadow:0 30px 0 #fff}&:hover span{transform:translateY(-30px)}', '<button class="&"><span>Hover saya</span></button>'],
    ['Gradient bergerak', 'P', '&{background:linear-gradient(90deg,#6d4aff,#ff4f7b,#6d4aff);background-size:200% 100%;transition:background-position .5s}&:hover{background-position:100% 0}'],
    ['Cahaya (glow)', 'P', '&{transition:box-shadow .3s}&:hover{box-shadow:0 0 0 3px #fff,0 0 22px 4px #6d4aff}'],
    ['Neon outline', 'P', '&{background:#14101c;color:#00f0ff;box-shadow:inset 0 0 0 1px #00f0ff;transition:box-shadow .3s,text-shadow .3s}&:hover{box-shadow:inset 0 0 0 1px #00f0ff,0 0 18px #00f0ff88,inset 0 0 12px #00f0ff55;text-shadow:0 0 8px #00f0ff}', 0, 'background:#0b0a12'],
    ['Kilauan lalu', 'C', '&::before{content:"";position:absolute;top:0;bottom:0;width:40%;left:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);transform:translateX(-150%) skewX(-20deg);transition:transform .6s}&:hover::before{transform:translateX(300%) skewX(-20deg)}'],
    ['Neo-brutal tekan', 'P', '&{background:#ffe066;color:#111;border:2px solid #111;box-shadow:4px 4px 0 #111;transition:transform .12s,box-shadow .12s}&:hover{transform:translate(-2px,-2px);box-shadow:6px 6px 0 #111}&:active{transform:translate(3px,3px);box-shadow:1px 1px 0 #111}'],
    ['3D ditekan', 'P', '&{box-shadow:0 6px 0 #4a2fc2;transition:transform .1s,box-shadow .1s}&:active{transform:translateY(6px);box-shadow:0 0 0 #4a2fc2}', '<button class="&">Tekan saya</button>'],
    ['Gegar bila hover', 'C', '&:hover{animation:pk-shakeX .6s}'],
    ['Lantun bila hover', 'C', '&:hover{animation:pk-bounce 1s}'],
    ['Denyut CTA berterusan', 'P', '&{animation:pk-glowPulse 1.6s infinite}'],
    ['Ikon berpusing', 'C', '& i{display:inline-block;font-style:normal;transition:transform .4s;margin-right:6px}&:hover i{transform:rotate(180deg)}', '<button class="&"><i>⚙</i>Tetapan</button>'],
    ['Outline → isi', 'P', '&{background:transparent;color:#6d4aff;box-shadow:inset 0 0 0 2px #6d4aff;transition:background .25s,color .25s}&:hover{background:#6d4aff;color:#fff}'],
    ['Bucu jadi bulat', 'P', '&{border-radius:4px;transition:border-radius .3s}&:hover{border-radius:999px}'],
    ['Lebar bertambah (cara salah)', 'L', '&{transition:padding .3s}&:hover{padding:10px 34px}'],
    ['Kaca (backdrop blur)', 'H', '&{background:rgba(255,255,255,.2);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.5);transition:background .3s}&:hover{background:rgba(255,255,255,.35)}', 0, 'background:radial-gradient(circle at 30% 40%,#ff4f7b 0 25%,transparent 26%),radial-gradient(circle at 70% 60%,#6d4aff 0 28%,transparent 29%),#ffe9a8'],
    ['Gelembung isi', 'C', '&{background:#fff;color:#1c1b1f;box-shadow:inset 0 0 0 2px #1c1b1f;transition:color .4s}&::before,&::after{content:"";position:absolute;width:60%;aspect-ratio:1;border-radius:50%;background:#1c1b1f;transform:scale(0);transition:transform .45s;z-index:-1}&::before{left:-10%;top:-40%}&::after{right:-10%;bottom:-40%}&:hover{color:#fff}&:hover::before,&:hover::after{transform:scale(2)}'],
    ['Huruf merenggang (Layout)', 'L', '&{transition:letter-spacing .3s}&:hover{letter-spacing:.15em}'],
    ['Bayang berwarna lembut', 'P', '&{position:relative}&::after{content:"";position:absolute;inset:6px 10px -6px;background:inherit;filter:blur(12px);opacity:0;transition:opacity .3s;z-index:-1}&:hover::after{opacity:.8}', 0],
    ['Senget', 'C', '&{transition:transform .2s}&:hover{transform:skewX(-10deg)}'],
    ['Flip 3D teks', 'C', '&{background:none;padding:0;overflow:visible;perspective:400px}& span{display:block;position:relative;transform-style:preserve-3d;transition:transform .5s}& b,& em{display:block;padding:10px 18px;border-radius:10px;backface-visibility:hidden;font-style:normal}& b{background:#6d4aff}& em{position:absolute;inset:0;background:#ff4f7b;transform:rotateX(180deg)}&:hover span{transform:rotateX(180deg)}', '<button class="&"><span><b>Hover saya</b><em>Hai! 👋</em></span></button>'],
    ['Border berputar (@property)', 'P', '@property --pkang{syntax:"<angle>";inherits:false;initial-value:0deg}&{background:conic-gradient(from var(--pkang),#ff4f7b,#ffb020,#16b8a6,#6d4aff,#ff4f7b);padding:2px}& span{display:block;background:#fff;color:#1c1b1f;padding:8px 16px;border-radius:8px}&:hover{animation:pkspin 2s linear infinite}@keyframes pkspin{to{--pkang:360deg}}', '<button class="&"><span>Hover saya</span></button>'],
    ['Ikon gelongsor masuk', 'C', '& span{display:inline-block;transition:transform .3s}& i{position:absolute;right:14px;font-style:normal;opacity:0;transform:translateX(10px);transition:opacity .3s,transform .3s}&:hover span{transform:translateX(-8px)}&:hover i{opacity:1;transform:none}', '<button class="&"><span>Muat turun</span><i>⬇</i></button>'],
    ['Pudar (opacity)', 'C', '&{transition:opacity .2s}&:hover{opacity:.75}'],
    ['Tenggelam (inset)', 'P', '&{background:#e6e1da;color:#4a4540;box-shadow:5px 5px 10px #c4bfb8,-5px -5px 10px #fff;transition:box-shadow .2s}&:hover{box-shadow:inset 4px 4px 8px #c4bfb8,inset -4px -4px 8px #fff}', 0, 'background:#e6e1da'],
    ['Bucu terpotong', 'P', '&{clip-path:polygon(0 0,100% 0,100% 100%,0 100%);border-radius:0;transition:clip-path .3s}&:hover{clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%)}'],
    ['Jalur bergerak', 'P', '&:hover{background:repeating-linear-gradient(45deg,#6d4aff 0 10px,#5a37f0 10px 20px);background-size:28px 28px;animation:pkstripe .6s linear infinite}@keyframes pkstripe{to{background-position:28px 0}}'],
    ['Teks gradient', 'P', '&{background:#fff;box-shadow:inset 0 0 0 2px #1c1b1f;color:#1c1b1f}& span{transition:color .3s}&:hover span{background:linear-gradient(90deg,#6d4aff,#ff4f7b);-webkit-background-clip:text;background-clip:text;color:transparent}', '<button class="&"><span>Hover saya</span></button>'],
    ['Berpusing sikit', 'C', '&{transition:transform .3s cubic-bezier(.3,1.6,.5,1)}&:hover{transform:rotate(-4deg) scale(1.05)}'],
    ['Tali timbul (border offset)', 'P', '&{outline:2px solid #6d4aff;outline-offset:0;transition:outline-offset .25s}&:hover{outline-offset:5px}']
  ].map(x => x[3] ? x : [x[0], x[1], x[2], `<button class="&">${T}</button>`, x[4]]);

  const C = '<div class="&"><div class="im">🏝️</div><div class="tx"><b>Pulau Tioman</b><small>3 hari 2 malam</small></div></div>';
  const card = [
    ['Angkat + bayang', 'P', '&{transition:transform .3s,box-shadow .3s}&:hover{transform:translateY(-6px);box-shadow:0 16px 30px rgba(0,0,0,.15)}'],
    ['Zoom gambar dalam bingkai', 'C', '& .im{transition:transform .5s}&:hover .im{transform:scale(1.2)}'],
    ['Tindanan + butang', 'C', '&::after{content:"Lihat →";position:absolute;inset:0;display:grid;place-items:center;background:rgba(28,27,31,.65);color:#fff;font-weight:700;opacity:0;transition:opacity .3s}&:hover::after{opacity:1}'],
    ['Kapsyen naik dari bawah', 'C', '& .tx{position:absolute;left:0;right:0;bottom:0;background:#fff;transform:translateY(100%);transition:transform .35s}&:hover .tx{transform:none}& .im{height:100%}'],
    ['Condong 3D', 'C', '&{transition:transform .4s}&:hover{transform:perspective(500px) rotateX(8deg) rotateY(-10deg)}'],
    ['Flip kad', 'C', '&{background:none;overflow:visible;perspective:600px}& .in{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .6s}& .f,& .b{position:absolute;inset:0;border-radius:12px;backface-visibility:hidden;display:grid;place-items:center;font-size:30px}& .f{background:#ffe9a8}& .b{background:#1c1b1f;color:#fff;font-size:13px;transform:rotateY(180deg);padding:10px;text-align:center}&:hover .in{transform:rotateY(180deg)}', '<div class="&"><div class="in"><div class="f">🏝️</div><div class="b">Pulau Tioman<br>RM 499 seorang</div></div></div>'],
    ['Border gradient muncul', 'P', '&{border:2px solid transparent;background:linear-gradient(#fff,#fff) padding-box,linear-gradient(135deg,#ccc,#ccc) border-box;transition:background .3s}&:hover{background:linear-gradient(#fff,#fff) padding-box,linear-gradient(135deg,#6d4aff,#ff4f7b) border-box}'],
    ['Kelabu → warna', 'P', '& .im{filter:grayscale(1);transition:filter .4s}&:hover .im{filter:none}'],
    ['Kabur → jelas (berat)', 'H', '& .im{filter:blur(4px);transition:filter .4s}&:hover .im{filter:none}'],
    ['Garis atas tumbuh', 'C', '&::before{content:"";position:absolute;top:0;left:0;right:0;height:4px;background:#ff4f7b;transform:scaleX(0);transform-origin:left;transition:transform .35s;z-index:2}&:hover::before{transform:scaleX(1)}'],
    ['Ikon pusing', 'C', '& .im span{display:inline-block;transition:transform .5s cubic-bezier(.3,1.6,.5,1)}&:hover .im span{transform:rotate(20deg) scale(1.3)}', '<div class="&"><div class="im"><span>🏝️</span></div><div class="tx"><b>Pulau Tioman</b><small>3 hari 2 malam</small></div></div>'],
    ['Kad bertindan muncul', 'C', '&{overflow:visible;background:none}& .in{position:relative;height:100%;background:#fff;border-radius:12px;overflow:hidden;z-index:1}&::before,&::after{content:"";position:absolute;inset:0;border-radius:12px;transition:transform .35s}&::before{background:#ffb020}&::after{background:#16b8a6}&:hover::before{transform:rotate(-6deg) translate(-6px,4px)}&:hover::after{transform:rotate(6deg) translate(6px,4px)}', '<div class="&"><div class="in"><div class="im">🏝️</div><div class="tx"><b>Pulau Tioman</b><small>3 hari 2 malam</small></div></div></div>'],
    ['Cahaya lalu', 'C', '&::after{content:"";position:absolute;top:-50%;bottom:-50%;width:40%;left:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.6),transparent);transform:translateX(-200%) rotate(20deg);transition:transform .7s}&:hover::after{transform:translateX(400%) rotate(20deg)}'],
    ['Goyang bila hover', 'C', '&:hover{animation:pk-wiggle .6s}'],
    ['Info tersembunyi naik', 'C', '& .tx small{display:block;max-height:0;opacity:0;transition:opacity .3s}& .tx{transition:transform .35s;transform:translateY(8px)}&:hover .tx{transform:none}&:hover .tx small{max-height:none;opacity:1}'],
    ['Zoom + putar gambar', 'C', '& .im{transition:transform .6s}&:hover .im{transform:scale(1.25) rotate(-6deg)}'],
    ['Neo-brutal anjak', 'P', '&{border:2px solid #111;box-shadow:5px 5px 0 #111;transition:transform .15s,box-shadow .15s}&:hover{transform:translate(-3px,-3px);box-shadow:8px 8px 0 #111}'],
    ['Lencana muncul', 'C', '&::before{content:"-30%";position:absolute;top:8px;right:8px;background:#ff4f7b;color:#fff;font:700 11px system-ui;padding:3px 8px;border-radius:999px;transform:scale(0) rotate(-20deg);transition:transform .35s cubic-bezier(.3,1.6,.5,1);z-index:2}&:hover::before{transform:none}'],
    ['Duotone (blend)', 'P', '& .im{background:#16b8a6;transition:background .3s}& .im span{mix-blend-mode:luminosity;filter:grayscale(1)}&:hover .im{background:#ff4f7b}', '<div class="&"><div class="im"><span>🏝️</span></div><div class="tx"><b>Pulau Tioman</b><small>3 hari 2 malam</small></div></div>'],
    ['Sudut dilipat', 'C', '&::after{content:"";position:absolute;top:0;right:0;border-style:solid;border-width:0;border-color:#f0ece6 #f0ece6 #c9c1b5 #c9c1b5;transition:border-width .3s;z-index:2}&:hover::after{border-width:0 26px 26px 0}']
  ].map(x => [x[0], x[1], x[2], x[3] || C, 'background:#f0ece6']);

  const loaders = [
    ['Cincin berputar', '&{width:40px;height:40px;border-radius:50%;border:4px solid #ddd6ff;border-top-color:#6d4aff;animation:pk-spin .8s linear infinite}', '<i class="&"></i>'],
    ['Cincin berganda', '&{width:44px;height:44px;border-radius:50%;border:4px solid transparent;border-top-color:#6d4aff;border-bottom-color:#ff4f7b;animation:pk-spin 1s linear infinite}', '<i class="&"></i>'],
    ['Titik melompat', '&{display:flex;gap:6px}& i{width:12px;height:12px;border-radius:50%;background:#6d4aff;animation:pkdb .6s ease-in-out infinite alternate}& i:nth-child(2){animation-delay:.2s}& i:nth-child(3){animation-delay:.4s}@keyframes pkdb{to{transform:translateY(-14px)}}', '<div class="&"><i></i><i></i><i></i></div>'],
    ['Titik berdenyut', '&{display:flex;gap:6px}& i{width:12px;height:12px;border-radius:50%;background:#ff4f7b;animation:pkdp 1.2s infinite}& i:nth-child(2){animation-delay:.15s}& i:nth-child(3){animation-delay:.3s}@keyframes pkdp{0%,80%,100%{transform:scale(.4);opacity:.4}40%{transform:scale(1);opacity:1}}', '<div class="&"><i></i><i></i><i></i></div>'],
    ['Equalizer', '&{display:flex;gap:4px;align-items:flex-end;height:36px}& i{width:6px;height:100%;background:#16b8a6;border-radius:3px;transform-origin:bottom;animation:pkeq 1s ease-in-out infinite}& i:nth-child(2){animation-delay:-.8s}& i:nth-child(3){animation-delay:-.6s}& i:nth-child(4){animation-delay:-.4s}& i:nth-child(5){animation-delay:-.2s}@keyframes pkeq{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}', '<div class="&"><i></i><i></i><i></i><i></i><i></i></div>'],
    ['Bar tak tentu', '&{width:140px;height:6px;border-radius:3px;background:#ddd6ff;overflow:hidden}& i{display:block;width:40%;height:100%;background:#6d4aff;border-radius:3px;animation:pkind 1.3s ease-in-out infinite}@keyframes pkind{from{transform:translateX(-100%)}to{transform:translateX(250%)}}', '<div class="&"><i></i></div>'],
    ['Segi empat flip', '&{width:34px;height:34px;background:#6d4aff;animation:pksf 1.2s infinite ease-in-out}@keyframes pksf{0%{transform:perspective(120px)}50%{transform:perspective(120px) rotateY(180deg)}100%{transform:perspective(120px) rotateY(180deg) rotateX(180deg)}}', '<i class="&"></i>'],
    ['Grid kiub', '&{display:grid;grid-template-columns:repeat(3,12px);gap:2px}& i{width:12px;height:12px;background:#ff4f7b;animation:pkcg 1.3s infinite ease-in-out}& i:nth-child(3n+1){animation-delay:.2s}& i:nth-child(3n+2){animation-delay:.3s}& i:nth-child(n+4){animation-delay:.1s}& i:nth-child(n+7){animation-delay:0s}@keyframes pkcg{0%,70%,100%{transform:scale(1)}35%{transform:scale(0)}}', '<div class="&"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>'],
    ['Riak air', '&{position:relative;width:50px;height:50px}& i{position:absolute;inset:0;border:3px solid #6d4aff;border-radius:50%;animation:pkrip 1.4s cubic-bezier(0,.2,.8,1) infinite;opacity:0}& i:nth-child(2){animation-delay:-.7s}@keyframes pkrip{0%{transform:scale(0);opacity:1}100%{transform:scale(1);opacity:0}}', '<div class="&"><i></i><i></i></div>'],
    ['Orbit', '&{width:46px;height:46px;border-radius:50%;border:2px dashed #ddd6ff;position:relative;animation:pk-spin 1.2s linear infinite}&::after{content:"";position:absolute;top:-5px;left:50%;margin-left:-5px;width:10px;height:10px;border-radius:50%;background:#6d4aff}', '<i class="&"></i>'],
    ['Jam pasir', '&{font-size:30px;animation:pkhg 2s ease-in-out infinite}@keyframes pkhg{0%,40%{transform:rotate(0)}50%,90%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}', '<span class="&">⌛</span>'],
    ['Garis degupan (SVG)', '& path{fill:none;stroke:#e0445a;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:180;stroke-dashoffset:180;animation:pkecg 1.6s linear infinite}@keyframes pkecg{to{stroke-dashoffset:-180}}', '<svg class="&" width="120" height="40" viewBox="0 0 120 40"><path d="M0 20h35l6-14 8 28 7-20 5 6h59"/></svg>'],
    ['Gelembung menaip', '&{background:#fff;border-radius:16px 16px 16px 4px;padding:10px 14px;display:flex;gap:4px;box-shadow:0 4px 12px rgba(0,0,0,.08)}& i{width:8px;height:8px;border-radius:50%;background:#9a95a3;animation:pkdp 1.2s infinite}& i:nth-child(2){animation-delay:.15s}& i:nth-child(3){animation-delay:.3s}', '<div class="&"><i></i><i></i><i></i></div>'],
    ['Spinner gaya iOS', '&{position:relative;width:40px;height:40px}& i{position:absolute;left:18px;top:2px;width:4px;height:10px;border-radius:2px;background:#1c1b1f;transform-origin:2px 18px;animation:pkios 1s linear infinite}' + [0, 1, 2, 3, 4, 5, 6, 7].map(k => `& i:nth-child(${k + 1}){transform:rotate(${k * 45}deg);animation-delay:${(k - 8) / 8}s}`).join('') + '@keyframes pkios{from{opacity:1}to{opacity:.15}}', '<div class="&"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>'],
    ['Bola + bayang', '&{position:relative;width:40px;height:56px}& i{position:absolute;left:10px;top:0;width:20px;height:20px;border-radius:50%;background:#ff4f7b;animation:pkbb .6s cubic-bezier(.5,0,.5,1) infinite alternate}& b{position:absolute;left:8px;bottom:0;width:24px;height:6px;border-radius:50%;background:rgba(0,0,0,.2);animation:pkbs .6s cubic-bezier(.5,0,.5,1) infinite alternate}@keyframes pkbb{to{transform:translateY(30px) scale(1.15,.85)}}@keyframes pkbs{from{transform:scale(.4);opacity:.4}}', '<div class="&"><i></i><b></b></div>'],
    ['Jam berdetik', '&{width:42px;height:42px;border-radius:50%;border:3px solid #1c1b1f;position:relative}&::before,&::after{content:"";position:absolute;left:50%;bottom:50%;width:3px;margin-left:-1.5px;background:#1c1b1f;border-radius:2px;transform-origin:bottom}&::before{height:14px;animation:pk-spin 1.2s linear infinite}&::after{height:10px;animation:pk-spin 7.2s linear infinite}', '<i class="&"></i>'],
    ['Cincin gradient', '&{width:44px;height:44px;border-radius:50%;background:conic-gradient(#6d4aff00,#6d4aff);-webkit-mask:radial-gradient(farthest-side,#0000 calc(100% - 5px),#000 0);mask:radial-gradient(farthest-side,#0000 calc(100% - 5px),#000 0);animation:pk-spin .9s linear infinite}', '<i class="&"></i>'],
    ['Bulatan putus-putus', '&{width:44px;height:44px;border-radius:50%;border:4px dotted #16b8a6;animation:pk-spin 2s linear infinite}', '<i class="&"></i>'],
    ['Spinner Material (SVG)', '& circle{fill:none;stroke:#6d4aff;stroke-width:4;stroke-linecap:round;transform-origin:center;animation:pk-spin 1.4s linear infinite,pkmd 1.4s ease-in-out infinite}@keyframes pkmd{0%{stroke-dasharray:1 150;stroke-dashoffset:0}50%{stroke-dasharray:90 150;stroke-dashoffset:-35}100%{stroke-dasharray:90 150;stroke-dashoffset:-124}}', '<svg class="&" width="44" height="44" viewBox="0 0 50 50"><circle cx="25" cy="25" r="20"/></svg>'],
    ['Pac-man', '&{width:40px;height:40px;border-radius:50%;background:#ffb020;animation:pkpac .5s linear infinite alternate}@keyframes pkpac{from{clip-path:polygon(50% 50%,100% 0,100% 0,100% 100%,100% 100%,0 100%,0 0,100% 0)}to{clip-path:polygon(50% 50%,100% 40%,100% 0,100% 0,100% 100%,0 100%,0 0,100% 0)}}', '<i class="&"></i>'],
    ['Teks beralun', '&{display:flex;font:800 18px system-ui;color:#6d4aff}& span{animation:pkdb .5s ease-in-out infinite alternate}' + [1, 2, 3, 4, 5, 6, 7, 8].map(k => `& span:nth-child(${k}){animation-delay:${k * .08}s}`).join(''), '<div class="&">' + [...'Memuat…'].map(c => `<span>${c}</span>`).join('') + '</div>'],
    ['Bar berjalur', '&{width:150px;height:14px;border-radius:7px;background:repeating-linear-gradient(45deg,#6d4aff 0 8px,#8b6dff 8px 16px);background-size:22px 22px;animation:pkst 1s linear infinite}@keyframes pkst{to{background-position:22px 0}}', '<i class="&"></i>'],
    ['Skeleton kad', '&{width:150px;display:grid;gap:6px}& i{height:12px;border-radius:6px;background:linear-gradient(90deg,#e3ded6 30%,#f5f2ec 50%,#e3ded6 70%);background-size:300% 100%;animation:pksk 1.3s linear infinite}& i:first-child{height:50px}& i:last-child{width:60%}@keyframes pksk{from{background-position:100% 0}to{background-position:0 0}}', '<div class="&"><i></i><i></i><i></i></div>'],
    ['Bateri mengecas', '&{width:60px;height:28px;border:3px solid #1c1b1f;border-radius:6px;position:relative;padding:3px}&::after{content:"";position:absolute;right:-8px;top:7px;width:4px;height:9px;background:#1c1b1f;border-radius:0 2px 2px 0}& i{display:block;height:100%;background:#2fb36b;border-radius:2px;transform-origin:left;animation:pkbat 2s steps(4) infinite}@keyframes pkbat{from{transform:scaleX(.05)}to{transform:scaleX(1)}}', '<div class="&"><i></i></div>'],
    ['Dua kotak berkejaran', '&{position:relative;width:44px;height:44px;animation:pk-spin 2s linear infinite}& i{position:absolute;width:18px;height:18px;background:#6d4aff;animation:pkch 1s ease-in-out infinite alternate}& i:last-child{right:0;bottom:0;background:#ff4f7b;animation-delay:-1s}@keyframes pkch{to{transform:scale(.4)}}', '<div class="&"><i></i><i></i></div>'],
    ['Kotak → bulat', '&{width:34px;height:34px;background:#16b8a6;animation:pk-squareToCircle 1.6s ease-in-out infinite}', '<i class="&"></i>'],
    ['Tiga titik berputar', '&{position:relative;width:44px;height:44px;animation:pk-spin 1.2s linear infinite}& i{position:absolute;width:12px;height:12px;border-radius:50%;background:#6d4aff}& i:nth-child(1){left:16px;top:0}& i:nth-child(2){left:0;bottom:4px;background:#ff4f7b}& i:nth-child(3){right:0;bottom:4px;background:#16b8a6}', '<div class="&"><i></i><i></i><i></i></div>'],
    ['Bar kira detik', '&{width:150px;height:8px;border-radius:4px;background:#e3ded6;overflow:hidden}& i{display:block;height:100%;background:#ff4f7b;transform-origin:left;animation:pkcd 3s linear infinite}@keyframes pkcd{from{transform:scaleX(1)}to{transform:scaleX(0)}}', '<div class="&"><i></i></div>'],
    ['Huruf berkelip', '&{font:800 20px ui-monospace,monospace;color:#1c1b1f}&::after{content:"▍";animation:pk-blink 1s steps(1) infinite;color:#6d4aff}', '<span class="&">Memuat</span>'],
    ['Daun berputar', '&{width:40px;height:40px;position:relative;animation:pk-spin 1.6s linear infinite}& i{position:absolute;left:14px;top:0;width:12px;height:20px;border-radius:50% 50% 0 0;background:#2fb36b;transform-origin:6px 20px}& i:nth-child(2){transform:rotate(120deg);background:#16b8a6}& i:nth-child(3){transform:rotate(240deg);background:#a3d977}', '<div class="&"><i></i><i></i><i></i></div>']
  ].map(([n, c, h]) => [n, /mask|clip-path|stroke|background-position|box-shadow/.test(c) ? 'P' : 'C', c, h]);

  const W = t => [...t].map((c, i) => `<span style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
  const text = [
    ['Gradient mengalir', 'P', '&{font:900 30px system-ui;background:linear-gradient(90deg,#6d4aff,#ff4f7b,#ffb020,#6d4aff);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:pkgf 4s linear infinite}@keyframes pkgf{to{background-position:300% 0}}', 'KILAUAN'],
    ['Outline → isi (hover)', 'P', '&{font:900 34px system-ui;color:transparent;-webkit-text-stroke:1.5px #1c1b1f;transition:color .4s}&:hover{color:#6d4aff}', 'HOVER'],
    ['Teks 3D berlapis', 'P', '&{font:900 34px system-ui;color:#fff;text-shadow:1px 1px 0 #ff4f7b,2px 2px 0 #f0446d,3px 3px 0 #e03b62,4px 4px 0 #c93356,5px 5px 0 #b02b4a,6px 6px 10px rgba(0,0,0,.3)}', 'TIMBUL', 'background:#ffd9e0'],
    ['Neon berkelip', 'P', '&{font:800 32px system-ui;color:#ffe3ea;text-shadow:0 0 4px #fff,0 0 12px #ff4f7b,0 0 26px #ff4f7b;animation:pk-flicker 2.4s infinite}', 'BUKA', 'background:#120e1a'],
    ['Glitch', 'C', '&{font:900 30px system-ui;color:#fff;position:relative}&::before,&::after{content:"GLITCH";position:absolute;inset:0}&::before{color:#0ff;clip-path:inset(0 0 55% 0);animation:pkg1 2s steps(1) infinite}&::after{color:#f0f;clip-path:inset(55% 0 0 0);animation:pkg2 2s steps(1) infinite}@keyframes pkg1{0%,85%,100%{transform:none}88%{transform:translate(-4px,-2px)}94%{transform:translate(3px,1px)}}@keyframes pkg2{0%,83%,100%{transform:none}87%{transform:translate(4px,2px)}95%{transform:translate(-3px,-1px)}}', 'GLITCH', 'background:#0e0d12'],
    ['Kilauan lalu (shimmer)', 'P', '&{font:900 30px system-ui;color:#c9c1b5;background:linear-gradient(110deg,#c9c1b5 40%,#fff 50%,#c9c1b5 60%) 0/250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:pksh 2.4s linear infinite}@keyframes pksh{from{background-position:100% 0}to{background-position:-100% 0}}', 'PREMIUM', 'background:#1c1b1f'],
    ['Mesin taip', 'L', '&{font:600 18px ui-monospace,monospace;white-space:nowrap;overflow:hidden;border-right:2px solid;width:12ch;animation:pktw 2.4s steps(12) infinite alternate,pk-blink .7s steps(1) infinite}@keyframes pktw{from{width:0}}', 'Selamat pagi'],
    ['Huruf beralun', 'C', '&{font:800 28px system-ui;color:#6d4aff;display:flex}& span{display:inline-block;animation:pkwv 1.6s ease-in-out infinite;animation-delay:calc(var(--i) * .1s)}@keyframes pkwv{0%,60%,100%{transform:none}30%{transform:translateY(-12px)}}', W('Ombak!')],
    ['Penanda (highlighter)', 'P', '&{font:700 22px system-ui}& mark{background:linear-gradient(transparent 55%,#ffe066 55%) left/0 100% no-repeat;color:inherit;animation:pkhl 2.5s ease infinite}@keyframes pkhl{30%,80%{background-size:100% 100%}100%{background-size:100% 100%}}', 'Ini <mark>penting</mark>'],
    ['Garis potong (strike)', 'C', '&{font:700 24px system-ui;position:relative;color:#6f6a64}&::after{content:"";position:absolute;left:-4px;right:-4px;top:52%;height:3px;background:#e0445a;transform:scaleX(0);transform-origin:left;animation:pkstr 2.4s ease infinite}@keyframes pkstr{30%,80%{transform:scaleX(1)}100%{transform:scaleX(1);opacity:0}}', 'RM 199'],
    ['Garis bawah beralun', 'P', '&{font:700 24px system-ui;text-decoration:underline wavy #ff4f7b 2px;text-underline-offset:8px}', 'Istimewa'],
    ['Bayang panjang', 'P', '&{font:900 34px system-ui;color:#fff;text-shadow:' + Array.from({ length: 14 }, (_, i) => `${i + 1}px ${i + 1}px 0 #c98400`).join(',') + '}', 'PANJANG', 'background:#ffb020'],
    ['Huruf terbang masuk', 'C', '&{font:800 28px system-ui;display:flex}& span{display:inline-block;animation:pkfly 2.6s cubic-bezier(.3,1.4,.5,1) infinite;animation-delay:calc(var(--i) * .07s)}@keyframes pkfly{0%{opacity:0;transform:translateY(24px) rotate(15deg)}25%,80%{opacity:1;transform:none}100%{opacity:0}}', W('Masuk!')],
    ['Kabur → jelas (berat)', 'H', '&{font:800 28px system-ui;animation:pkbt 2.4s ease infinite alternate}@keyframes pkbt{from{filter:blur(8px);opacity:.2;letter-spacing:.3em}to{filter:blur(0);opacity:1}}', 'FOKUS'],
    ['Huruf melompat (hover)', 'C', '&{font:800 28px system-ui;display:flex;cursor:default}& span{display:inline-block;transition:transform .3s cubic-bezier(.3,1.8,.5,1);transition-delay:calc(var(--i) * .03s)}&:hover span{transform:translateY(-10px)}', W('Lompat')],
    ['Pelangi setiap huruf', 'P', '&{font:900 30px system-ui;display:flex}& span{color:hsl(calc(var(--i) * 50) 85% 55%);animation:pk-colorCycle 3s linear infinite}', W('WARNA')],
    ['Teks bercorak', 'P', '&{font:900 38px system-ui;background:repeating-linear-gradient(45deg,#6d4aff 0 6px,#ff4f7b 6px 12px);-webkit-background-clip:text;background-clip:text;color:transparent}', 'CORAK'],
    ['Perkataan berputar', 'C', '&{font:700 20px system-ui;display:flex;gap:6px}& .w{height:1.3em;overflow:hidden}& .w b{display:block;color:#ff4f7b;animation:pkwr 6s cubic-bezier(.7,0,.3,1) infinite}@keyframes pkwr{0%,25%{transform:none}33%,58%{transform:translateY(-1.3em)}66%,91%{transform:translateY(-2.6em)}100%{transform:translateY(-3.9em)}}', 'Kami <span class="w"><b>reka.<br>bina.<br>jual.<br>reka.</b></span>'],
    ['Warna terbelah', 'P', '&{font:900 34px system-ui;background:linear-gradient(180deg,#1c1b1f 50%,#ff4f7b 50%);-webkit-background-clip:text;background-clip:text;color:transparent}', 'BELAH'],
    ['Retro stroke anjak', 'P', '&{font:900 34px system-ui;color:#ffe066;-webkit-text-stroke:1.5px #1c1b1f;text-shadow:4px 4px 0 #1c1b1f}', 'RETRO', 'background:#ff8fab'],
    ['Teks knockout', 'P', '&{font:900 36px system-ui;color:#000;background:#fff;mix-blend-mode:screen;padding:0 8px}', 'TEMBUS', 'background:linear-gradient(135deg,#ffb04a,#ff4f7b,#6d4aff)'],
    ['Teks menegak', 'C', '&{writing-mode:vertical-rl;font:800 20px system-ui;letter-spacing:.2em;color:#6d4aff}', 'MENEGAK']
  ].map(([n, k, c, h, s]) => [n, k, c, `<span class="&">${h}</span>`, s]);

  const bg = [
    ['Titik (polka)', '&{background:radial-gradient(#6d4aff 2px,transparent 2.5px) 0 0/16px 16px,#fff}'],
    ['Grid garis', '&{background:linear-gradient(#e3ded6 1px,transparent 1px) 0 0/20px 20px,linear-gradient(90deg,#e3ded6 1px,transparent 1px) 0 0/20px 20px,#fff}'],
    ['Blueprint', '&{background:linear-gradient(rgba(255,255,255,.15) 1px,transparent 1px) 0 0/20px 20px,linear-gradient(90deg,rgba(255,255,255,.15) 1px,transparent 1px) 0 0/20px 20px,linear-gradient(rgba(255,255,255,.3) 1px,transparent 1px) 0 0/100px 100px,linear-gradient(90deg,rgba(255,255,255,.3) 1px,transparent 1px) 0 0/100px 100px,#1f4fb5}'],
    ['Jalur serong', '&{background:repeating-linear-gradient(45deg,#ffe066 0 10px,#1c1b1f 10px 20px)}'],
    ['Papan dam', '&{background:conic-gradient(#1c1b1f 25%,#fff 0 50%,#1c1b1f 0 75%,#fff 0) 0 0/24px 24px}'],
    ['Zig-zag', '&{background:linear-gradient(135deg,#ff4f7b 25%,transparent 25%) -10px 0/20px 20px,linear-gradient(225deg,#ff4f7b 25%,transparent 25%) -10px 0/20px 20px,linear-gradient(315deg,#ff4f7b 25%,transparent 25%) 0 0/20px 20px,linear-gradient(45deg,#ff4f7b 25%,transparent 25%) 0 0/20px 20px,#ffd9e0}'],
    ['Gelombang', '&{background:radial-gradient(circle at 50% 0,transparent 9px,#16b8a6 10px) 0 0/20px 20px,#16b8a6;background:radial-gradient(circle at 10px -5px,transparent 12px,#16b8a6 13px) 0 0/20px 20px,#bff1ea}'],
    ['Segi tiga', '&{background:linear-gradient(60deg,#6d4aff 25%,transparent 25.5%,transparent 75%,#6d4aff 75%) 0 0/30px 52px,linear-gradient(-60deg,#8b6dff 25%,transparent 25.5%,transparent 75%,#8b6dff 75%) 0 0/30px 52px,#efeaff}'],
    ['Kotak-kotak (plaid)', '&{background:repeating-linear-gradient(0deg,rgba(224,68,90,.35) 0 10px,transparent 10px 30px),repeating-linear-gradient(90deg,rgba(224,68,90,.35) 0 10px,transparent 10px 30px),#fff7e6}'],
    ['Mesh gradient', '&{background:radial-gradient(at 20% 20%,#ffb04a 0,transparent 50%),radial-gradient(at 80% 20%,#ff4f7b 0,transparent 50%),radial-gradient(at 50% 90%,#6d4aff 0,transparent 55%),#fff}'],
    ['Sunburst (conic)', '&{background:repeating-conic-gradient(from 0deg at 50% 100%,#ffb020 0 10deg,#ffd166 10deg 20deg)}'],
    ['Bintang malam', '&{background:radial-gradient(1px 1px at 20% 30%,#fff,transparent),radial-gradient(1.5px 1.5px at 70% 60%,#fff,transparent),radial-gradient(1px 1px at 40% 80%,#fff,transparent),radial-gradient(2px 2px at 85% 20%,#fff,transparent),radial-gradient(1px 1px at 10% 70%,#fff,transparent),linear-gradient(#0b1026,#1d2b64)}'],
    ['Vignette spotlight', '&{background:radial-gradient(circle at 50% 40%,#fff 0,#e9e4dc 45%,#9a9080 100%)}'],
    ['Grain (noise SVG)', '&{background:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'120\' height=\'120\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'.9\' numOctaves=\'2\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'.35\'/%3E%3C/svg%3E"),linear-gradient(135deg,#ffb04a,#ff4f7b)}'],
    ['Titik pudar (mask)', '&{background:radial-gradient(#1c1b1f 1.5px,transparent 2px) 0 0/14px 14px;-webkit-mask:radial-gradient(circle,#000 20%,transparent 70%);mask:radial-gradient(circle,#000 20%,transparent 70%)}'],
    ['Jalur bergerak', '&{background:repeating-linear-gradient(-45deg,#6d4aff 0 12px,#7f5fff 12px 24px);background-size:34px 34px;animation:pkst2 1.2s linear infinite}@keyframes pkst2{to{background-position:34px 0}}'],
    ['Gradient beranimasi', '&{background:linear-gradient(120deg,#6d4aff,#ff4f7b,#ffb020,#16b8a6);background-size:300% 300%;animation:pkga 6s ease infinite}@keyframes pkga{50%{background-position:100% 50%}}'],
    ['Aurora (berat)', '&{background:#0b0a1a;position:relative;overflow:hidden}&::before,&::after{content:"";position:absolute;width:70%;height:90%;border-radius:50%;filter:blur(28px);opacity:.8;animation:pk-drift 6s ease-in-out infinite}&::before{background:#16b8a6;left:-10%;top:-20%}&::after{background:#6d4aff;right:-10%;bottom:-30%;animation-delay:-3s}'],
    ['Isometrik', '&{background:linear-gradient(30deg,#c9c1b5 12%,transparent 12.5%,transparent 87%,#c9c1b5 87.5%) 0 0/40px 70px,linear-gradient(150deg,#c9c1b5 12%,transparent 12.5%,transparent 87%,#c9c1b5 87.5%) 0 0/40px 70px,linear-gradient(30deg,#c9c1b5 12%,transparent 12.5%,transparent 87%,#c9c1b5 87.5%) 20px 35px/40px 70px,linear-gradient(150deg,#c9c1b5 12%,transparent 12.5%,transparent 87%,#c9c1b5 87.5%) 20px 35px/40px 70px,linear-gradient(60deg,#e3ded6 25%,transparent 25.5%,transparent 75%,#e3ded6 75%) 0 0/40px 70px,#f6f4f1}'],
    ['Kaca berbintik', '&{background:radial-gradient(circle at 25% 30%,rgba(255,255,255,.6) 0 8%,transparent 9%),radial-gradient(circle at 70% 65%,rgba(255,255,255,.4) 0 6%,transparent 7%),linear-gradient(135deg,#7fd8cf,#0fa39a)}']
  ].map(([n, c]) => [n, /animation/.test(c) ? (/blur/.test(c) ? 'H' : 'P') : 'P', c, '<div class="&"></div>']);

  /* ---------- 4. RUJUKAN ---------- */
  const props = [
    ['transform', 'C', 'Gerak, besar, putar, senget. Pilihan utama untuk animasi.'], ['opacity', 'C', 'Lut sinar. Bersama transform, hampir percuma.'],
    ['translate / scale / rotate (sifat berasingan)', 'C', 'Sifat individu CSS moden; sama murah dengan transform.'], ['filter', 'P', 'Ubah piksel elemen. blur() paling mahal.'],
    ['backdrop-filter', 'P', 'Ubah piksel di belakang elemen. Mahal, terutama blur.'], ['clip-path', 'P', 'Potong bentuk. Dianimasi = Paint setiap frame.'],
    ['mask / mask-image', 'P', 'Sorok sebahagian dengan gradient atau gambar.'], ['color', 'P', 'Warna teks.'], ['background-color', 'P', 'Warna latar.'],
    ['background-position', 'P', 'Gerakkan latar (gradient bergerak).'], ['background-size', 'P', 'Garis bawah tumbuh, zoom latar.'], ['background-image', 'P', 'Tukar gambar/gradient (tak boleh interpolasi kecuali dengan @property).'],
    ['box-shadow', 'P', 'Bayang. Bayang besar dan kabur paling mahal.'], ['text-shadow', 'P', 'Bayang teks, neon.'], ['border-radius', 'P', 'Bucu; blob morph.'],
    ['border-color', 'P', 'Warna border.'], ['outline / outline-offset', 'P', 'Garis fokus; tak mengubah layout.'], ['visibility', 'P', 'Tunjuk/sorok tanpa ubah layout.'],
    ['stroke-dashoffset (SVG)', 'P', 'Lukisan garis SVG.'], ['fill / stroke (SVG)', 'P', 'Warna bentuk SVG.'], ['accent-color', 'P', 'Warna kawalan borang.'],
    ['width / height', 'L', 'Kira semula layout setiap frame. Ganti dengan scale.'], ['min/max-width, min/max-height', 'L', 'Sama seperti width/height.'],
    ['top / right / bottom / left', 'L', 'Kedudukan; ganti dengan translate.'], ['margin', 'L', 'Jarak luar; menolak elemen lain.'], ['padding', 'L', 'Jarak dalam; ubah saiz kotak.'],
    ['border-width', 'L', 'Tebal border mengubah saiz kotak.'], ['font-size', 'L', 'Ubah saiz teks → layout semula. Guna scale untuk animasi.'], ['font-weight', 'L', 'Lebar huruf berubah.'],
    ['letter-spacing / word-spacing', 'L', 'Jarak huruf; teks dibalut semula.'], ['line-height', 'L', 'Tinggi baris.'], ['display', 'L', 'Tak boleh dianimasi biasa; guna @starting-style + transition-behavior.'],
    ['position', 'L', 'Tukar jenis kedudukan.'], ['flex-grow / flex-basis', 'L', 'Saiz item flex.'], ['grid-template-columns / rows', 'L', 'Boleh dianimasi (trik accordion 0fr→1fr) tapi Layout.'],
    ['gap', 'L', 'Jarak antara item.'], ['inset', 'L', 'Kependekan top/right/bottom/left.'], ['height: auto (interpolate-size)', 'L', 'Baru: animasi ke auto, masih Layout.'],
    ['will-change', 'C', 'Petunjuk kepada browser untuk sediakan lapisan GPU. Guna sedikit sahaja.'], ['contain', 'C', 'Hadkan kerja layout/paint pada satu kawasan. Bantu prestasi.'], ['content-visibility: auto', 'C', 'Langkau lukisan bahagian luar skrin. Laju untuk page panjang.']
  ];
  const tw = [
    ['animate-spin', 'animation: spin 1s linear infinite'], ['animate-ping', 'animation: ping 1s cubic-bezier(0,0,.2,1) infinite'], ['animate-pulse', 'animation: pulse 2s cubic-bezier(.4,0,.6,1) infinite (opacity)'], ['animate-bounce', 'animation: bounce 1s infinite'], ['animate-none', 'animation: none'],
    ['transition', 'transition-property: color, background, border, opacity, shadow, transform, filter…; 150ms'], ['transition-all', 'transition-property: all'], ['transition-colors', 'color, background-color, border-color…'], ['transition-opacity', 'opacity'], ['transition-shadow', 'box-shadow'], ['transition-transform', 'transform, translate, scale, rotate'], ['transition-none', 'transition-property: none'],
    ['duration-75 … duration-1000', 'transition-duration: 75ms … 1000ms'], ['delay-75 … delay-1000', 'transition-delay'], ['ease-linear', 'linear'], ['ease-in', 'cubic-bezier(.4,0,1,1)'], ['ease-out', 'cubic-bezier(0,0,.2,1)'], ['ease-in-out', 'cubic-bezier(.4,0,.2,1)'],
    ['scale-50 … scale-150', 'scale: .5 … 1.5'], ['scale-x-* / scale-y-*', 'skala paksi'], ['rotate-1 … rotate-180', 'rotate: 1deg … 180deg'], ['-rotate-*', 'putaran negatif'], ['translate-x-* / translate-y-*', 'translate ikut skala ruang (4 = 1rem)'], ['-translate-y-1', 'naik 0.25rem (hover angkat)'], ['skew-x-* / skew-y-*', 'skew'], ['origin-center / origin-top-left …', 'transform-origin'],
    ['rotate-x-* / rotate-y-* (v4)', 'putaran 3D'], ['perspective-* (v4)', 'perspective'], ['transform-3d (v4)', 'transform-style: preserve-3d'], ['backface-hidden (v4)', 'backface-visibility: hidden'],
    ['hover:', 'gaya bila tetikus di atas'], ['focus: / focus-visible:', 'gaya bila fokus'], ['active:', 'gaya bila ditekan'], ['group + group-hover:', 'anak berubah bila induk di-hover'], ['peer + peer-checked:', 'elemen berubah ikut adik-beradik (contoh: checkbox)'], ['has-[:checked]: (v4)', 'guna :has()'],
    ['motion-safe:', 'hanya jika pengguna tak minta kurang gerakan'], ['motion-reduce:', 'gaya untuk prefers-reduced-motion'], ['starting: (v4)', '@starting-style untuk animasi masuk'], ['open:', 'gaya bila <details>/<dialog> terbuka'],
    ['blur-sm … blur-3xl', 'filter: blur(4px … 64px)'], ['brightness-* / contrast-*', 'filter'], ['grayscale / grayscale-0', 'filter: grayscale(1/0)'], ['hue-rotate-*', 'filter: hue-rotate'], ['invert / sepia / saturate-*', 'filter'], ['drop-shadow-*', 'filter: drop-shadow'],
    ['backdrop-blur-*', 'backdrop-filter: blur (kaca)'], ['backdrop-brightness-* / backdrop-saturate-*', 'backdrop-filter'], ['shadow-sm … shadow-2xl', 'box-shadow berlapis'], ['shadow-{warna}/50', 'warna bayang'], ['ring-* / ring-offset-*', 'box-shadow sebagai bingkai'],
    ['opacity-0 … opacity-100', 'opacity'], ['bg-gradient-to-r / bg-linear-to-r (v4)', 'linear-gradient'], ['from-* via-* to-*', 'warna gradient'], ['bg-clip-text text-transparent', 'teks gradient'], ['bg-[length:200%_100%]', 'nilai custom'],
    ['will-change-transform', 'will-change: transform'], ['snap-x snap-mandatory / snap-center', 'scroll-snap'], ['scroll-smooth', 'scroll-behavior: smooth'], ['sticky top-0', 'position: sticky'], ['overscroll-contain', 'overscroll-behavior: contain'],
    ['animate-[wiggle_1s_ease-in-out_infinite]', 'animasi custom dengan nilai arbitrari'], ['@keyframes dalam @theme (v4) / theme.extend.keyframes (v3)', 'daftar animasi sendiri'], ['@utility (v4)', 'cipta kelas utiliti sendiri']
  ];
  const bs = [
    ['.fade + .show', 'Fade masuk/keluar (modal, alert, tab).'], ['.collapse / .collapsing', 'Accordion dan menu runtuh dengan animasi tinggi.'], ['.carousel-fade', 'Karusel bertukar dengan fade, bukan slide.'], ['.carousel-item-next/prev', 'Kelas peralihan slide.'],
    ['.spinner-border', 'Spinner cincin berputar.'], ['.spinner-grow', 'Spinner titik membesar & pudar.'], ['.placeholder-glow', 'Skeleton berdenyut.'], ['.placeholder-wave', 'Skeleton dengan gelombang kilauan.'],
    ['.progress-bar-striped', 'Bar berjalur.'], ['.progress-bar-animated', 'Jalur bergerak.'], ['.btn (transition terbina)', 'Warna, border, bayang beralih 0.15s.'], ['.modal.fade .modal-dialog', 'Modal turun sedikit + fade.'],
    ['.offcanvas', 'Panel laci menggelongsor dari tepi.'], ['.toast', 'Notifikasi kecil dengan fade.'], ['.tooltip / .popover', 'Label & kotak info dengan fade (perlukan Popper).'], ['.dropdown-menu', 'Menu dropdown.'],
    ['.accordion-button::after', 'Ikon anak panah berpusing bila dibuka.'], ['.nav-tabs + .tab-pane.fade', 'Tab dengan fade.'], ['.stretched-link', 'Seluruh kad boleh diklik.'], ['.shadow-sm / .shadow / .shadow-lg', 'Bayang siap.'],
    ['.opacity-25 … .opacity-100', 'Lut sinar.'], ['.rounded-* / .rounded-pill', 'Bucu.'], ['.ratio-16x9', 'Nisbah video/gambar.'], ['.sticky-top', 'Melekat di atas.'], ['.visually-hidden', 'Sorok tapi boleh dibaca pembaca skrin.'],
    ['data-bs-toggle="collapse|modal|tab|dropdown|offcanvas"', 'Aktifkan komponen tanpa tulis JS.'], ['data-bs-ride="carousel"', 'Karusel auto main.'], ['--bs-transition / $enable-transitions', 'Matikan semua transisi Bootstrap (Sass).'], ['$enable-reduced-motion', 'Hormat prefers-reduced-motion (lalai: aktif).'],
    ['scroll-behavior (reboot)', 'Bootstrap aktifkan smooth scroll pada :root.'], ['Scrollspy (data-bs-spy="scroll")', 'Menu ikut bahagian semasa.'], ['.form-floating', 'Label terapung pada input.'], ['.form-switch', 'Suis toggle.'], ['.btn-close', 'Butang tutup.'], ['.list-group-item-action', 'Senarai dengan hover.']
  ];
  const jsapi = [
    ['element.animate(keyframes, opsyen)', 'Web Animations API: animasi keyframes dari JS, laju macam CSS.'], ['animation.play() / pause() / reverse() / cancel()', 'Kawal animasi WAAPI.'], ['animation.finished', 'Promise bila animasi tamat; boleh await.'], ['animation.commitStyles()', 'Simpan gaya akhir terus ke elemen.'], ['document.getAnimations()', 'Senarai semua animasi aktif (CSS & JS).'], ['new KeyframeEffect() + new Animation()', 'Bina animasi secara manual.'],
    ['requestAnimationFrame(cb)', 'Jalankan kod sebelum frame seterusnya; asas semua gelung animasi JS.'], ['performance.now()', 'Masa tepat untuk kira kemajuan animasi.'], ['IntersectionObserver', 'Tahu bila elemen masuk/keluar skrin: reveal, lazy load, jeda animasi.'], ['ResizeObserver', 'Tahu bila saiz elemen berubah.'], ['MutationObserver', 'Tahu bila DOM berubah.'],
    ['document.startViewTransition(cb)', 'Animasi automatik antara dua keadaan DOM.'], ['@view-transition { navigation: auto }', 'Peralihan antara halaman (MPA) dengan CSS.'], ['new ScrollTimeline() / ViewTimeline()', 'Animasi WAAPI dipandu scroll.'],
    ['matchMedia("(prefers-reduced-motion: reduce)")', 'Semak jika pengguna mahu kurang gerakan.'], ['pointermove / pointerdown', 'Event tetikus + sentuh dalam satu API.'], ['setPointerCapture()', 'Terus terima event semasa drag walaupun keluar elemen.'],
    ['CSS.registerProperty()', 'Versi JS untuk @property.'], ['el.style.setProperty("--x", v)', 'Ubah CSS variable dari JS (spotlight, tilt).'], ['getComputedStyle()', 'Baca gaya semasa (hati-hati: boleh paksa layout).'],
    ['canvas.getContext("2d")', 'Lukis 2D: partikel, game, carta.'], ['canvas.getContext("webgl2")', 'Grafik GPU; asas Three.js.'], ['OffscreenCanvas', 'Lukis canvas dalam Web Worker supaya UI tak tersekat.'], ['navigator.vibrate()', 'Getaran telefon untuk maklum balas (Android).']
  ];
  const gsap = [
    ['gsap.to(el, {x:100, duration:1})', 'Animasi ke nilai baru.'], ['gsap.from(el, {opacity:0, y:40})', 'Animasi dari nilai ke keadaan semasa (masuk).'], ['gsap.fromTo(el, {...}, {...})', 'Tetapkan mula dan akhir.'], ['gsap.set(el, {...})', 'Tetap nilai serta-merta.'],
    ['gsap.timeline()', 'Susun banyak animasi berurutan.'], ['tl.to(...).to(..., "<")', 'Kedudukan: "<" mula serentak, "+=0.5" selepas jeda.'], ['stagger: 0.1', 'Setiap elemen mula lewat sedikit.'], ['ease: "power3.out" / "back.out(1.7)" / "elastic"', 'Pelbagai easing siap.'],
    ['repeat: -1, yoyo: true', 'Ulang selamanya, pergi-balik.'], ['ScrollTrigger: {trigger, start:"top 80%", end, scrub:true, pin:true, markers:true}', 'Animasi dipandu scroll, pin bahagian.'], ['ScrollTrigger.batch()', 'Reveal banyak elemen dengan prestasi baik.'], ['SplitText', 'Pecah teks ke huruf/perkataan/baris.'],
    ['Flip.getState() + Flip.from()', 'Teknik FLIP: susun semula dengan licin.'], ['Draggable', 'Seret dengan inersia.'], ['MotionPathPlugin', 'Gerak ikut laluan SVG.'], ['DrawSVGPlugin', 'Lukisan garis SVG.'], ['MorphSVGPlugin', 'Tukar bentuk SVG.'],
    ['gsap.quickTo(el, "x")', 'Fungsi laju untuk ikut tetikus.'], ['gsap.matchMedia()', 'Animasi berbeza ikut saiz skrin / reduced motion.'], ['gsap.utils.toArray() / random() / wrap()', 'Fungsi utiliti.'], ['gsap.context() / revert()', 'Bersihkan animasi (React).']
  ];
  const motion = [
    ['<motion.div animate={{x:100}} />', 'Animasi elemen React.'], ['initial / animate / exit', 'Keadaan mula, aktif dan keluar.'], ['<AnimatePresence>', 'Benarkan animasi keluar sebelum elemen dibuang.'], ['whileHover / whileTap', 'Animasi bila hover / tekan.'], ['whileInView + viewport={{once:true}}', 'Reveal bila masuk skrin.'],
    ['layout', 'Animasi automatik bila susun atur berubah (FLIP).'], ['layoutId', 'Elemen "terbang" antara dua komponen (shared element).'], ['variants + staggerChildren', 'Kumpulan animasi berperingkat.'], ["transition={{type:'spring', stiffness, damping}}", 'Fizik spring.'],
    ['drag / dragConstraints', 'Seret dengan had.'], ['useScroll() + useTransform()', 'Nilai ikut scroll (parallax).'], ['useSpring() / useMotionValue()', 'Nilai beranimasi tanpa render semula.'], ['animate() (JS biasa)', 'Versi tanpa React; boleh guna dalam HTML biasa.']
  ];
  const aos = [
    ['data-aos="fade-up | fade-down | fade-left | fade-right"', 'Muncul dengan fade dari arah.'], ['data-aos="fade-up-right | fade-up-left | fade-down-right | fade-down-left"', 'Fade dari pepenjuru.'], ['data-aos="flip-left | flip-right | flip-up | flip-down"', 'Flip 3D.'], ['data-aos="zoom-in | zoom-in-up | zoom-in-down | zoom-out…"', 'Zoom.'], ['data-aos="slide-up | slide-down | slide-left | slide-right"', 'Gelongsor.'],
    ['data-aos-duration="800"', 'Tempoh (ms).'], ['data-aos-delay="200"', 'Lengah (ms).'], ['data-aos-easing="ease-out-cubic"', 'Easing.'], ['data-aos-offset="120"', 'Jarak sebelum mula (px).'], ['data-aos-once="true"', 'Main sekali sahaja.'], ['data-aos-anchor-placement="top-bottom"', 'Bila animasi bermula.'], ['AOS.init({ once:true, duration:700 })', 'Tetapan global.']
  ];
  return { kf, ease, btn, card, loaders, text, bg, props, tw, bs, jsapi, gsap, motion, aos };
})();

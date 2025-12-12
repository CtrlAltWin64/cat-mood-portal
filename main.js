// main.js
// tiny interactive flourishes for index.html

// 1) Typewriter for the H1
(function typeWriter(){
  const el = document.querySelector('.left-inner h1');
  if(!el) return;
  const text = el.textContent.trim();
  el.textContent = '';
  let i = 0;
  const speed = 40;
  function step(){
    if(i <= text.length){
      el.textContent = text.slice(0,i++);
      setTimeout(step, speed);
    }
  }
  step();
})();

// 2) Button bounce + click feedback + optional meow sound
(function buttonFun(){
  const btn = document.getElementById('enterBtn');
  if(!btn) return;

  // preload optional meow (place file at sounds/meow.mp3 if you want)
  const meow = new Audio('sounds/meow.mp3');
  meow.volume = 0.18;
  meow.preload = 'auto';

  btn.addEventListener('click', (e) => {
    // tiny bounce animation using transform
    btn.style.transition = 'transform 220ms cubic-bezier(.2,.9,.3,1)';
    btn.style.transform = 'translateY(-8px) scale(1.03)';
    setTimeout(()=> btn.style.transform = '', 220);

    // play meow if file exists (fail silently)
    meow.play().catch(()=>{});

    // existing nav behaviour (if present) will still run
  });
})();

// 3) Floating paw generator (subtle decorative particles)
(function floatingPaws(){
  const container = document.body;
  const emojis = ['🐾','😽','😺'];
  // small probability so it's not spammy
  setInterval(()=>{
    if(Math.random() > 0.72) return; // ~28% chance each tick
    const span = document.createElement('span');
    span.className = 'float-paw';
    span.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    const size = 12 + Math.random()*18;
    span.style.fontSize = size + 'px';
    span.style.left = (10 + Math.random()*80) + '%';
    container.appendChild(span);
    // remove after animation
    setTimeout(()=> span.remove(), 4200);
  }, 800);
})();

console.log('mood.js loaded ✅');

const moods = [
  { label: 'Sleepy Nap Car', type: 'video', src: 'sleepy_cat.mp4', caption: 'Nap time: do not disturb — dreams are loading 😴' },
  { label: 'Chaotic Crazy Car', type: 'video', src: 'chaotic_cat.mp4', caption: 'Energy: 9000% — may destroy socks and dignity ⚡️' },
  { label: 'Jumping Car', type: 'video', src: 'jumping_cat.mp4', caption: 'Legs go bouncy — airborne zoomies incoming! 🐾' },
  { label: 'Proud Car', type: 'video', src: 'proud_cat.mp4', caption: 'Strut mode: engaged. Admire my floof. 👑' },
  { label: 'Rough Day Car', type: 'video', src: 'rough_cat.mp4', caption: 'Took an L today — but still purring through it. 💪💤' },
  { label: 'Drama Slap Car', type: 'video', src: 'drama_cat.mp4', caption: 'Immediate hand-to-face justice. Very theatrical. 😼' }
];


const mediaWrap = document.getElementById('mediaWrap');
const moodDesc = document.getElementById('moodDesc');
const captionEl = document.getElementById('caption');
const revealBtn = document.getElementById('revealBtn');
const anotherBtn = document.getElementById('anotherBtn');
const saveBtn = document.getElementById('saveBtn');

function randomMood(){ return moods[Math.floor(Math.random()*moods.length)]; }

function showMood(m){
  mediaWrap.innerHTML = '';
  if(m.type === 'img'){
    const img = document.createElement('img');
    img.src = m.src;
    img.alt = m.label;
    mediaWrap.appendChild(img);
  } else {
    const vid = document.createElement('video');
    vid.src = m.src;
    vid.autoplay = true;
    vid.loop = true;
    vid.muted = true;
    vid.playsInline = true;
    mediaWrap.appendChild(vid);
  }
  moodDesc.textContent = m.label + ' — ' + m.caption;
  captionEl.textContent = m.caption;
}

document.addEventListener('DOMContentLoaded', () => {
  showMood(randomMood());
});

function tempDisable(btn, text='Loading...'){
  const old = btn.textContent;
  btn.textContent = text;
  btn.disabled = true;
  setTimeout(() => { btn.textContent = old; btn.disabled = false; }, 700);
}

revealBtn.addEventListener('click', () => {
  tempDisable(revealBtn, 'Revealing... 😼');
  setTimeout(() => showMood(randomMood()), 450);
});

anotherBtn.addEventListener('click', () => {
  tempDisable(anotherBtn, 'Searching... 🔎');
  setTimeout(() => showMood(randomMood()), 350);
});

saveBtn.addEventListener('click', () => {
  const saved = JSON.parse(localStorage.getItem('savedMoods') || '[]');
  const now = { time: Date.now(), mood: moodDesc.textContent };
  saved.push(now);
  localStorage.setItem('savedMoods', JSON.stringify(saved));
  saveBtn.textContent = 'Saved ✅';
  saveBtn.disabled = true;
  setTimeout(()=> { saveBtn.textContent = 'Save to Paw Manager 🐾'; saveBtn.disabled = false; }, 900);
});

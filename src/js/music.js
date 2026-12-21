import { content } from './content.js';

const audio = new Audio();
audio.loop = true;
let timer, muted = false;

function fade(target, done) {
  clearInterval(timer);
  timer = setInterval(() => {
    const step = Math.sign(target - audio.volume) * 0.05;
    const next = Math.abs(target - audio.volume) <= 0.05 ?
        target : audio.volume + step;
    audio.volume = Math.min(1, Math.max(0, next));
    if (next === target) {
      clearInterval(timer);
      done?.();
    }
  }, 40);
}

export function playTrack(id) {
  const start = () => {
    audio.src = content.music[id];
    audio.volume = 0;
    audio.play().catch(
        () => {});
    fade(0.7);
  };
  if (audio.paused) start();
  else fade(0, start);
}

export function createMusicToggle() {
  const button = document.createElement('button');
  button.className = 'pill music';
  const label = () => {
    button.textContent = muted ? '♪ Music off' : '♪ Music on';
  };
  button.onclick = () => {
    muted = audio.muted = !muted;
    if (!muted) audio.play().catch(() => {});
    label();
  };
  label();
  document.body.append(button);
}
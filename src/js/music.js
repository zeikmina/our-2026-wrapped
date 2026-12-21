import { content } from './content.js';

const audio = new Audio();
audio.loop = true;
let timer, level = 0, muted = false;

function fade(target, done) {
  clearInterval(timer);
  timer = setInterval(() => {
    const gap = target - level;
    level = Math.abs(gap) <= 0.05 ? target : level + Math.sign(gap) * 0.05;
    audio.volume = level;
    if (level === target) {
      clearInterval(timer);
      done?.();
    }
  }, 40);
}
export function playTrack(id) {
  const start = () => {
    audio.src = content.music[id];
    level = audio.volume = 0;
    audio.play().catch(
        () => {});
    fade(0.05);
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
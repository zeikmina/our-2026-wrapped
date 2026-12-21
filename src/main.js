import './css/style.css';
import './css/slides.css';
import './css/animations.css';

import { initializePresentation } from './js/main.js';
import { playTrack } from './js/music.js';
import { showIntro } from './js/intro.js';
import { unlock } from './js/gate.js';

unlock().then(() => showIntro(initializePresentation, () => playTrack('greeting')));
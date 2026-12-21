import { content } from '../content.js';
import { lines } from './helpers.js';

export const letterSlide = {
    id: 'letter',
    title: 'To Kirsten',
    subtitle: 'A little something from my heart.',
    body: () => `<div class="prose letter">${lines(content.letter)}</div>`
};

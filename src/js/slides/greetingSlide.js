import { content } from '../content.js';
import { lines } from './helpers.js';

export const greetingSlide = {
    id: 'greeting',
    title: '2026 Wrapped',
    subtitle: 'This is our',
    body: () => `<div class="prose">${lines(content.greeting)}</div>`
};

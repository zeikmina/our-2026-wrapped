import { content } from '../content.js';
import { tween } from './helpers.js';

export const smilesSlide = {
    id: 'smiles',
    title: 'All the reasons to smile',
    subtitle: 'And many more to come.',
    body: () =>
        `<p>Amount of times you've made me smile:</p><p class="big smiled">∞</p>
        <p>Amount of times I'll continue to make you smile:</p><p class="big">∞</p>`,

    mount: element => tween(2500, progress => {
        element.querySelector('.smiled').textContent =
            Math.round(content.smileCount * progress).toLocaleString();
    })
};

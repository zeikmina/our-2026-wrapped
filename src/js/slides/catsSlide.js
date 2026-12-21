import { content } from '../content.js';
import { photo } from './helpers.js';

export const catsSlide = {
    id: 'cats',
    title: "The cats we've petted",
    subtitle: "Tap to reveal how many cats we've petted.",
    body: () => `<button class="pill count">🐾 <output>0</output></button>`,

    mount(element) {
        const steps = [1, 3, 8, 15, 30, 55, 80, 101];
        let taps = 0;
        const button = element.querySelector('.count');

        button.onclick = () => {
            button.querySelector('output').textContent = steps[taps++];

            if (taps < steps.length) return;

            const createColumn = columnIndex => {
                const items = content.cats
                    .map((src, index) => [src, index])
                    .filter(([, index]) => index % 3 === columnIndex)
                    .map(([src, index]) => photo(src, `[ADD_CAT_PHOTO_${index + 1}]`))
                    .join('');

                return `<div class="column"><div>${items}</div><div aria-hidden="true">${items}</div></div>`;
            };

            button.outerHTML =
                `<p class="reveal">${content.catMessage}</p><div class="gallery">${[0, 1, 2].map(createColumn).join('')}</div>`;
        };
    }
};

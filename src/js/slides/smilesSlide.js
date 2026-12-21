import { content } from '../content.js';

export const smilesSlide = {
    id: 'smiles',
    title: 'All the reasons to smile',
    subtitle: 'And many more to come.',
    body: () =>
        `<p>Amount of times you've made me smile:</p><p class="big">${content.smileStart.toLocaleString()}</p>
        <p>Amount of times I'll continue to make you smile:</p><p class="big">${content.futureSmileStart.toLocaleString()}</p>`,

    mount(element) {
        const [past, future] = element.querySelectorAll('.big');
        let ticks = 0;

        const timer = setInterval(() => {
            ticks += 1;
            past.textContent = (content.smileStart + ticks * 137).toLocaleString();
            future.textContent = (content.futureSmileStart + ticks * 9973).toLocaleString();
        }, 50);

        return () => clearInterval(timer);
    }
};

export const promisesSlide = {
    id: 'promises',
    title: 'Expect the following from me',
    subtitle: 'And this is just the beginning.',
    body: () =>
        `<dl class="counters">${['Kisses', 'Hugs', 'Compliments', "I love you's"].map(label =>
            `<div><dd>0</dd><dt>${label}</dt></div>`
        ).join('')}</dl>`,

    mount(element) {
        const counters = [...element.querySelectorAll('dd')];
        let count = 0;

        const timer = setInterval(() => {
            count += 137;
            counters.forEach((counter, index) => {
                counter.textContent = (count * [25, 20, 21, 24][index]).toLocaleString();
            });
        }, 50);

        return () => clearInterval(timer);
    }
};

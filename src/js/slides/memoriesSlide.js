export const memoriesSlide = {
    id: 'memories',
    title: 'A Year of Us and Five Months of Being Eachother\'s',
    subtitle: "We've made so many memories together.",
    body: () =>
        `<ol class="timeline" aria-label="2026; officially together from July">${[...'EZKI'].map((letter, index) =>
            `<li class="${index > -4 ? 'ours' : ''}" style="--i:${index}">${letter}</li>`
        ).join('')}</ol><p>Officially us since July 22.</p>`
};

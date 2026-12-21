export const memoriesSlide = {
    id: 'memories',
    title: 'A Year of Us and Five Months of Being Each Other\'s',
    subtitle: "We've made so many memories together.",
    body: () =>
        `<ol class="timeline" aria-label="EZKI">${[...'EZKI'].map((letter, index) =>
            `<li style="--i:${index}">${letter}</li>`
        ).join('')}</ol><p>Officially us since July 22.</p>`
};

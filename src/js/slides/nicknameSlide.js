import { content } from '../content.js';

const nicknames = {
    firstRow: [
        "Ezekiel",
        "Ez",
        "Daddy",
        "Sexy",
        "Baby",
        "Babygirl",
        "Honey",
        "Princess",
        "Kitten",
        "Beautiful princess with a disorder",
        "Good Boy",
        "Ryan Gosling",
        "Warm",
        "Reihen",
        "Handsome",
        "King",
        "Cutie Patootie",
        "Cutiepie",
        "Prince",
        "Princey",
        "Sunshine",
        "Dear",
        "Hun",
        "Honey"
    ],

    secondRow: [
        "Kirsten",
        "Mommy",
        "Kitten",
        "Kitten Whiskers",
        "Princess",
        "Rivos",
        "Queen",
        "Dear",
        "Dearest",
        "Cutie",
        "Cutiepie",
        "Cutie Patootie",
        "Baby Girl",
        "Sweet",
        "Sweetheart",
        "Honey",
        "Love"
    ]
};

function shuffleNames(names) {
    const shuffled = [...names];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

function createNicknameTrack(names) {
    const shuffled = shuffleNames(names);
    const items = [...shuffled, ...shuffled];

    return items.map(name => `
        <span class="nickname-item">${name}</span>
    `).join('');
}

export function renderNicknameSlide() {
    return `
        <section class="nickname-slide">

            <div class="nickname-heading">
                <h1>We've called each other...</h1>
                <span>And somehow, every name feels special.</span>
            </div>

            <div class="nickname-marquee">

                <div class="slide-navigation">
                    <button id="previous">←</button>
                    <button id="next">→</button>
                </div>
                
                <div class="nickname-track track-forward">
                    ${createNicknameTrack(nicknames.firstRow)}
                </div>

                <div class="nickname-track track-backward">
                    ${createNicknameTrack(nicknames.secondRow)}
                </div>

            </div>

        </section>
    `;
}

export const nicknameSlide = {
    id: 'nicknames',
    title: 'Our Nicknames',
    body: renderNicknameSlide
};

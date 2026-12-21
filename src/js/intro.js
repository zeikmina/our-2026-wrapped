export function showIntro(onComplete, onStart) {
    const app = document.querySelector('#app');

    app.innerHTML = `
        <section class="intro-screen">

            <div class="stars">
                <span>✦</span>
                <span>✦</span>
                <span>✦</span>
                <span>✦</span>
                <span>✦</span>
                <span>✦</span>
                <span>✦</span>
            </div>

            <div class="intro-content">

                <h1>To my love,</h1>

                <p class="intro-message">
                    It's been quite a year, hasn't it?
                </p>

                <p class="intro-description">
                    Before this year comes to an end,
                    let's take a little look back.
                </p>

                <button class="star-button" aria-label="Begin presentation">
                    ✦
                </button>

            </div>

        </section>
    `;

    const intro = app.querySelector('.intro-screen');
    const starButton = app.querySelector('.star-button');

    starButton.addEventListener('click', () => {
        starButton.disabled = true;
        onStart?.();

        intro.classList.add('fade-out');

        setTimeout(() => {
            intro.remove();
            onComplete();
        }, 1500);
    });
}

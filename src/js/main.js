import { slides } from './slides.js';
import { initializeNavigation } from './navigation.js';
import { renderNicknameSlide } from './slides/nicknameSlide.js';
import { playTrack, createMusicToggle } from './music.js';

export function initializePresentation() {
    const app = document.querySelector('#app');
    let currentIndex = 0;
    let cleanup;

    function renderSlide() {
        const slide = slides[currentIndex];
        const count = `${currentIndex + 1} / ${slides.length}`;

        const slideContent = slide.id === 'nicknames'
            ? renderNicknameSlide()
            : `<section class="slide slide-${slide.id}">
                    <div class="slide-content">
                        <p class="slide-subtitle">${slide.subtitle}</p>
                        <h1>${slide.title}</h1>
                        ${slide.body()}
                    </div>
                    <div class="slide-navigation">
                        <button id="previous" aria-label="Previous slide">←</button>
                        <button id="next" aria-label="Next slide">→</button>
                    </div>
                </section>`;

        cleanup?.();
        app.innerHTML = `<div class="presentation">
                <div class="progress-container"><div class="progress-bar"
                    style="width: ${((currentIndex + 1) / slides.length) * 100}%"></div></div>
                <p class="slide-number">${count}</p>
                ${slideContent}
            </div>`;
        window.scrollTo(0, 0);
        cleanup = slide.mount?.(app);

        const previous = app.querySelector('#previous');
        const next = app.querySelector('#next');
        previous.disabled = currentIndex === 0;
        next.disabled = currentIndex === slides.length - 1;
        previous.addEventListener('click', () => go(currentIndex - 1));
        next.addEventListener('click', () => go(currentIndex + 1));
        app.querySelector('.replay')?.addEventListener('click', () => go(0));

        const presentation = app.querySelector('.presentation');
        presentation.getBoundingClientRect();
        requestAnimationFrame(() => presentation.classList.add('visible'));
    }

    function go(index) {
        if (index < 0 || index >= slides.length || index === currentIndex) return;
        currentIndex = index;
        renderSlide();
        playTrack(slides[index].id);
    }

    createMusicToggle();
    renderSlide();
    initializeNavigation(app, () => go(currentIndex - 1), () => go(currentIndex + 1));
}

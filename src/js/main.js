import { slides } from './slides';
import { initializeNavigation } from './navigation';

export function initializePresentation() {
    const app = document.querySelector('#app');

    let currentIndex = 0;

    function renderSlide() {
        const slide = slides[currentIndex];

        app.innerHTML = `
            <div class="presentation">
                <div class="progress-container">
                    <div class="progress-bar" style="width: ${((currentIndex + 1) / slides.length) * 100}%"></div>
                </div>

                <section class="slide">
                    <p class="slide-number">
                        ${String(currentIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}
                    </p>

                    <div class="slide-content">
                        <p class="slide-subtitle">${slide.subtitle}</p>
                        <h1>${slide.title}</h1>
                    </div>

                    <div class="slide-navigation">
                        <button id="previous" ${currentIndex === 0 ? 'disabled' : ''}>←</button>
                        <button id="next" ${currentIndex === slides.length - 1 ? 'disabled' : ''}>→</button>
                    </div>
                </section>
            </div>
        `;

        document.querySelector('#previous').addEventListener('click', previousSlide);
        document.querySelector('#next').addEventListener('click', nextSlide);
    }

    function nextSlide() {
        if (currentIndex < slides.length - 1) {
            currentIndex++;
            renderSlide();
        }
    }

    function previousSlide() {
        if (currentIndex > 0) {
            currentIndex--;
            renderSlide();
        }
    }

    renderSlide();

    const presentation = app.querySelector('.presentation');

    presentation.getBoundingClientRect();

    requestAnimationFrame(() => {
        presentation.classList.add('visible');
    });

    initializeNavigation(app, previousSlide, nextSlide);
}

export function initializeNavigation(root, onPrevious, onNext) {

    function handleKeydown(event) {
        if (event.key === 'ArrowLeft') {
            onPrevious();
        } else if (event.key === 'ArrowRight') {
            onNext();
        }
    }

    window.addEventListener('keydown', handleKeydown);

    let touchStartX = 0;

    root.addEventListener('touchstart', (event) => {
        touchStartX = event.changedTouches[0].screenX;
        }, {
            passive: true
        });

    root.addEventListener('touchend', (event) => {
        const touchEndX = event.changedTouches[0].screenX;
        const difference = touchEndX - touchStartX;

        if (Math.abs(difference) < 50) {
            return;
        }

        if (difference < 0) {
            onNext();
        } else {
            onPrevious();
        }

        }, {
            passive: true
        }
        );
}
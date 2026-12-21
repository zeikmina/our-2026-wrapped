export function initializeNavigation(root, onPrevious, onNext) {

    function handleKeydown(event) {
        if (event.key === 'ArrowLeft') {
            onPrevious();
        } else if (event.key === 'ArrowRight') {
            onNext();
        }
    }

    window.addEventListener('keydown', handleKeydown);

    let touchStartX = null;
    let touchStartY = 0;

    root.addEventListener('touchstart', (event) => {
        touchStartX = event.target.closest('button') ? null : event.changedTouches[0].screenX;
        touchStartY = event.changedTouches[0].screenY;
        }, {
            passive: true
        });

    root.addEventListener('touchend', (event) => {
        const touchEndX = event.changedTouches[0].screenX;
        const difference = touchEndX - touchStartX;

        const vertical = Math.abs(event.changedTouches[0].screenY - touchStartY);

        if (touchStartX === null || Math.abs(difference) < 50 || vertical > Math.abs(difference)) {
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
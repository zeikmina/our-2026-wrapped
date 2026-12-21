// Shared rendering and animation helpers used by individual slides.
export const photo = (src, label) =>
    `<figure class="photo"><span>${label}</span>${src ? `<img src="${src}" alt="" onerror="this.remove()">` : ''}</figure>`;

export const cards = (list, kind, key) =>
    `<ol class="cards ${kind}">${list.map((item, index) =>
        `<li>${photo(item.image, `[ADD_${key}_${index + 1}_IMAGE]`)}<h2>${kind === 'ranked' ? `<b>${index + 1}</b> ` : ''}${item.name}</h2><p>${item.text}</p></li>`
    ).join('')}</ol>`;

export const lines = list =>
    list.map((line, index) =>
        `<p class="line" style="--i:${index}">${line}</p>`
    ).join('');

// Calls draw(0..1) over the requested duration and returns a stop function.
export function tween(duration, draw) {
    let frame;
    const start = performance.now();

    const tick = now => {
        const progress = Math.min(Math.max((now - start) / duration, 0), 1);
        draw(progress);

        if (progress < 1) {
            frame = requestAnimationFrame(tick);
        }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
}

import { content } from './content.js';

const endpoint = import.meta.env.VITE_PHOTOS_URL;

// Swap file paths in content for temporary signed URLs (held in memory only).
function applyUrls(urls) {
  const link = path => urls[path] ?? path;
  [...content.foods, ...content.movies].forEach(item => { item.image = link(item.image); });
  content.cats = content.cats.map(link);
  for (const id in content.music) content.music[id] = link(content.music[id]);
}

async function preload() {
  [...content.foods, ...content.movies].map(item => item.image)
      .concat(content.cats)
      .filter(Boolean)
      .forEach(src => { new Image().src = src; });

  for (const [id, url] of Object.entries(content.music)) {
    try {
      const response = await fetch(url);
      if (response.ok) content.music[id] = URL.createObjectURL(await response.blob());
    } catch {
      // keep the original link
    }
  }
}

export function unlock() {
  if (!endpoint) return Promise.resolve(); // no Supabase configured: local files

  const app = document.querySelector('#app');
  app.innerHTML = `<section class="intro-screen"><form class="intro-content">
      <input class="password-line" type="password" aria-label="Password" placeholder="Password" required>
      <button class="star-button" aria-label="Open">✦</button>
      <p class="intro-message" role="alert"></p>
    </form></section>`;
  const form = app.querySelector('form');
  const [input, button] = form.querySelectorAll('input, button');
  const message = form.querySelector('[role="alert"]');

  return new Promise(resolve => {
    form.onsubmit = async event => {
      event.preventDefault();
      button.disabled = true;
      message.textContent = 'Opening…';
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ password: input.value }),
        });
        if (!response.ok) {
          throw new Error(response.status === 401 ? 'Nuh Uhh' : 'Something went wrong. Try again.');
        }
        applyUrls(await response.json());
        preload();
        setTimeout(() => location.reload(), 3600_000); // links expire after an hour
        resolve();
      } catch (error) {
        message.textContent = error instanceof TypeError ? 'No connection. Try again.' : error.message;
        button.disabled = false;
      }
    };
  });
}

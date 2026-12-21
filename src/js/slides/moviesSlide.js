import { content } from '../content.js';
import { cards } from './helpers.js';

export const moviesSlide = {
    id: 'movies',
    title: 'Our memorable movies',
    subtitle: 'Stories we got to experience together.',
    body: () => cards(content.movies, 'posters', 'MOVIE')
};

import { content } from '../content.js';
import { cards } from './helpers.js';

export const foodSlide = {
    id: 'food',
    title: 'A taste of our year',
    subtitle: 'Some of our favorite things to eat.',
    body: () => cards(content.foods, 'ranked', 'FOOD')
};

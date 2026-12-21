// ALL PERSONAL CONTENT. Image paths are relative to public/, e.g. 'photos/ramen.jpg' ('' = placeholder).
export const content = {
  greeting: [
    "We've shared so many moments, made so many memories, and experienced so many little things together. And somewhere along the way, what we had became something even more special.",
    "We've spent this year together, and for five of those months, I've had the privilege of calling you mine.",
    "So, before this year comes to an end, let's take a little step back and look at everything we've shared."
  ],
  foods: [1, 2, 3].map(n => ({
    name: `[ADD_FOOD_${n}_NAME]`,
    text: `[ADD_FOOD_${n}_DESCRIPTION]`,
    image: ''
  })),
  catMessage: 'MORE THAN A HUNDRED CATS',
  cats: ['', '', '', '', '', '', '', '', ''],
  movies: ['La La Land', 'Project Hail Mary', 'The Notebook']
      .map(name => ({
        name,
        text: '[ADD_MOVIE_COMMENT]',
        image: ''
      })),
  smileStart: 10000,
  futureSmileStart: 1000000,
  letter: ['To Kirsten,',
    'you have made me smile more times than I can count.',
    'You have filled my life with so much care, love, and joy, and I hope to do the same for you, and more.',
    'Spending this entire year with you has been a blessing.',
    "And I can't wait to spend more amazing years to come with you."
  ],
  music: Object.fromEntries(['greeting', 'memories',
    'nicknames', 'food', 'cats', 'movies', 'promises',
    'smiles', 'letter', 'ending'
  ]
      .map(id => [id, `audio/${id}.mp3`])),
};
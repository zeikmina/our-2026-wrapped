// ALL PERSONAL CONTENT. Image paths are relative to public/, e.g. 'photos/ramen.jpg' ('' = placeholder).
export const content = {
  greeting: [
    "We've shared so many moments, made so many memories, and experienced so many little things together. And somewhere along the way, what we had became something even more special.",
    "We've spent this year together, and for five of those months, I've had the privilege of calling you mine.",
    "So, before this year comes to an end, let's take a little step back and look at everything we've shared."
  ],
  foods: [
    { name: 'MACARONS', text: 'Soo goood, even remembered our first couple attempts lmao', image: 'photos/food1.jpg' },
    { name: 'MOZZARELLA BRICKS', text: 'HOLY MOLY WORTH THE WAIT AND SO FULLL AND GOOD', image: 'photos/food2.JPG' },
    { name: 'OMU RICE', text: 'We\'ve both been wanting to go here for some time and it\'s so worthh', image: 'photos/food3.JPG' },
  ],
  catMessage: 'MORE THAN A HUNDRED CATS',
  cats: ['photos/cat1.jpg', 'photos/cat2.jpg', 'photos/cat3.jpg', 'photos/cat4.jpg', 'photos/cat5.jpg',
    'photos/cat6.jpg', 'photos/cat7.jpg', 'photos/cat8.jpg', 'photos/cat9.jpg', 'photos/cat10.jpg',
    'photos/cat11.jpg', 'photos/cat12.jpg', 'photos/cat13.jpg', 'photos/cat14.jpg', 'photos/cat15.jpg',
    'photos/cat16.jpg', 'photos/cat17.jpg', 'photos/cat18.jpg', 'photos/cat19.jpg', 'photos/cat20.jpg',
    'photos/cat21.jpg', 'photos/cat22.jpg', 'photos/cat23.jpg', 'photos/cat24.jpg', 'photos/cat25.jpg',
    'photos/cat26.jpg', 'photos/cat27.jpg', 'photos/cat28.jpg', 'photos/cat29.jpg', 'photos/cat30.jpg',
    'photos/cat31.jpg', 'photos/cat32.jpg', 'photos/cat33.jpg', 'photos/cat34.jpg', 'photos/cat35.jpg',
    'photos/cat36.jpg', 'photos/cat37.jpg', 'photos/cat38.jpg', 'photos/cat39.jpg', 'photos/cat40.jpg',
    'photos/cat41.jpg', 'photos/cat42.jpg', 'photos/cat43.jpg', 'photos/cat44.jpg'],
  movies: [
    { name: 'La La Land', text: 'Welcome to Seb\'s', image: 'photos/lalaland.jpg' },
    { name: 'Project Hail Mary', text: 'AMAZE AMAZE AMAZE', image: 'photos/hailmary.jpg' },
    { name: 'The Notebook', text: 'I still remember that day', image: 'photos/notebook.jpg' },
  ],
  smileStart: 1000000,
  futureSmileStart: 1000000,
  letter: [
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
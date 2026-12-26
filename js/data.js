/* ============================================================
   UNIQ BURGER — data
   All dishes, prices and offers are made up (as in the brief).
   ============================================================ */
window.UNIQ_DATA = {

  /* ---- 1. Combos ---- */
  combos: [
    { id: 'crunch', name: 'THE CRUNCH', color: '#f4c20d', bg: 'screenshots/03-the-crunch.jpg',
      food: '🍗', weight: 720, price: 9.9, line: 'Crispy chicken that bites back.' },
    { id: 'lot',    name: 'THE LOT',    color: '#1f6feb', bg: 'screenshots/04-the-lot.jpg',
      food: '🍔', weight: 1180, price: 14.9, line: 'Everything we own, on one tray.' },
    { id: 'classic',name: 'THE CLASSIC',color: '#e3122b', bg: 'screenshots/06-burger.jpg',
      food: '🍔', weight: 540, price: 7.9, line: 'The one you came back for.' },
    { id: 'veggie', name: 'THE GARDEN', color: '#2fae4e', bg: 'screenshots/09-range-fries.jpg',
      food: '🥗', weight: 480, price: 8.9, line: 'Plants, but make them loud.' }
  ],

  /* ---- 2. Burger layers (11) ---- */
  burgerLayers: [
    { name: 'Bottom bun',   w: 70,  c: '#e7a23b', h: 26, line: 'The floor. Holds it all together.' },
    { name: 'Secret sauce', w: 12,  c: '#d6452a', h: 10, line: 'Secret because we will not tell.' },
    { name: 'Beef patty',   w: 110, c: '#5a3320', h: 22, line: 'Sizzled until it argues with you.' },
    { name: 'Cheddar',      w: 28,  c: '#f2a900', h: 12, line: 'Melted into the cracks.' },
    { name: 'Lettuce',      w: 18,  c: '#4f9d3a', h: 16, line: 'Crunch you did not expect.' },
    { name: 'Tomato',       w: 24,  c: '#e23b2e', h: 12, line: 'One slice. Do not ask for two.' },
    { name: 'Second patty', w: 110, c: '#5a3320', h: 22, line: 'Because one was not enough.' },
    { name: 'Bacon',        w: 36,  c: '#b9472f', h: 12, line: 'The loudest thing on the stack.' },
    { name: 'Onion rings',  w: 22,  c: '#efe4c8', h: 16, line: 'Crunch again, different pitch.' },
    { name: 'Pickles',      w: 14,  c: '#3f7d2e', h: 10, line: 'Little green troublemakers.' },
    { name: 'Top bun',      w: 80,  c: '#e7a23b', h: 40, line: 'The lid on the chaos.' }
  ],

  /* ---- 4. Range ---- */
  range: {
    Burgers: { color: '#e3122b', items: [
      { name: 'Classic', price: 7.9, w: 540, big: true },
      { name: 'Double', price: 10.9, w: 760 },
      { name: 'Bacon', price: 9.9, w: 690 },
      { name: 'Cheese', price: 8.9, w: 610 },
      { name: 'Spicy', price: 9.4, w: 650 },
      { name: 'Veggie', price: 8.4, w: 520 } ] },
    Fries: { color: '#f4c20d', items: [
      { name: 'Skin-on', price: 3.9, w: 180, big: true },
      { name: 'Curly', price: 4.4, w: 200 },
      { name: 'Loaded', price: 5.9, w: 320 },
      { name: 'Sweet', price: 4.2, w: 210 },
      { name: 'Cheese', price: 4.9, w: 260 },
      { name: 'Bucket', price: 7.9, w: 540 } ] },
    Combos: { color: '#2fae4e', items: [
      { name: 'The Crunch', price: 9.9, w: 720, big: true },
      { name: 'The Lot', price: 14.9, w: 1180 },
      { name: 'The Classic', price: 7.9, w: 540 },
      { name: 'The Garden', price: 8.9, w: 480 },
      { name: 'Date Night', price: 19.9, w: 1400 },
      { name: 'Solo', price: 6.9, w: 430 } ] }
  },

  /* ---- 5. Scale ---- */
  scaleItems: [
    { id: 'fries',  name: 'Fries',   emoji: '🍟', w: 180, price: 3.9 },
    { id: 'burger', name: 'Burger',  emoji: '🍔', w: 540, price: 7.9 },
    { id: 'nuggets',name: 'Nuggets', emoji: '🍗', w: 220, price: 4.9 },
    { id: 'drink',  name: 'Cola',    emoji: '🥤', w: 350, price: 2.9 },
    { id: 'pizza',  name: 'Pizza',   emoji: '🍕', w: 800, price: 11.9 },
    { id: 'donut',  name: 'Donut',   emoji: '🍩', w: 120, price: 2.4 }
  ],
  // combos the scale recognises
  scaleCombos: [
    { match: ['fries','burger','drink'], name: 'The Classic', price: 7.9 },
    { match: ['nuggets','fries','drink'], name: 'The Crunch', price: 9.9 },
    { match: ['pizza','drink'], name: 'Pizza Night', price: 13.9 }
  ],

  /* ---- 6. Pizza toppings ---- */
  pizzaToppings: [
    { id: 'pepperoni', name: 'Pepperoni', dots: '#c0392b' },
    { id: 'mushroom',  name: 'Mushroom',  dots: '#b08d57' },
    { id: 'veggie',    name: 'Veggie',    dots: '#3f9d3a' }
  ],

  /* ---- 7. Offers ---- */
  offers: [
    { id: 'double',  title: 'DOUBLE DATE', color: '#e3122b', sub: '2 burgers · 2 colas', price: '2 for $15', bg: 'screenshots/13-offer.jpg' },
    { id: 'family',  title: 'FAMILY LOT',  color: '#2fae4e', sub: '1 lot · 1 pizza',    price: '$22',        bg: 'screenshots/04-the-lot.jpg' },
    { id: 'solo',    title: 'SOLO HUNGER',color: '#1f6feb', sub: '1 classic · fries',  price: '$10',        bg: 'screenshots/06-burger.jpg' },
    { id: 'sweet',   title: 'SWEET END',  color: '#f4c20d', sub: 'donut + cola',        price: '$4',         bg: 'screenshots/09-range-fries.jpg' },
    { id: 'veggie',  title: 'GREEN DAY',  color: '#2fae4e', sub: 'garden + salad',      price: '$12',        bg: 'screenshots/15-photo-blocks.jpg' }
  ],

  /* ---- 8. Photo blocks ---- */
  photos: [
    { id: 'p1', img: 'screenshots/15-photo-blocks.jpg', caption: 'He bit the whole thing. No regrets.', dish: 'The Lot' },
    { id: 'p2', img: 'screenshots/18-footer.jpg',       caption: 'Fell into the letters. Stayed.',   dish: 'Fries' },
    { id: 'p3', img: 'screenshots/12-pizza.jpg',        caption: 'Cheese reached the other room.',   dish: 'Pizza' },
    { id: 'p4', img: 'screenshots/03-the-crunch.jpg',   caption: 'Chicken, mid-scream.',             dish: 'The Crunch' }
  ],

  /* ---- footer food ---- */
  footerFood: ['🍔','🍟','🍕','🥤','🍗','🍩','🌭','🧅']
};

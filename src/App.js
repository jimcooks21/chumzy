import { useEffect, useMemo, useState } from 'react';
import './App.css';
import chumzyLogo from './assets/brand/chumzy-logo.png';
import jollofImage from './assets/food/jollof.jpg';
import egusiImage from './assets/food/egusi.jpg';
import asaroImage from './assets/food/asaro.jpg';
import ewaAgoyinImage from './assets/food/ewa-agoyin.jpg';
import suyaImage from './assets/food/suya.jpg';
import fishermanSoupImage from './assets/food/fisherman-soup.jpg';
import puffPuffImage from './assets/food/puff-puff.jpg';
import abachaImage from './assets/food/abacha.jpg';
import akaraPapImage from './assets/food/akara-pap.jpg';
import zoboImage from './assets/food/zobo.jpg';
import chinChinImage from './assets/food/chin-chin.jpg';
const localMealImages = require.context('./assets/food/meals', false, /\.\/meal-\d+\.(jpg|png|webp|avif)$/);
const mealImageById = localMealImages.keys().reduce((imageMap, imagePath) => {
  const match = imagePath.match(/meal-(\d+)\./);
  if (match) imageMap[Number(match[1])] = localMealImages(imagePath);
  return imageMap;
}, {});

const menuGroups = [
  {
    name: 'Rice & grains', image: jollofImage, extras: [{ name: 'Fried plantain', price: 1200 }, { name: 'Grilled chicken', price: 2800 }, { name: 'Coleslaw', price: 900 }], meals: [
      ['Party Jollof Rice', 'Smoky long-grain rice cooked in a slow-roasted tomato and pepper base, served with a crisp salad.', 6500, 'Parboiled rice, tomatoes, red bell pepper, scotch bonnet, onion, thyme, bay leaf'],
      ['Nigerian Fried Rice', 'Colourful fried rice tossed with tender vegetables, liver, and a fragrant curry seasoning.', 7200, 'Rice, carrots, green beans, peas, sweetcorn, liver, curry, stock'],
      ['Coconut Rice', 'Aromatic rice simmered in coconut milk with peppers and a gentle coastal spice blend.', 7600, 'Rice, coconut milk, pepper, onion, thyme, stock, smoked fish'],
      ['Ofada Rice & Ayamase', 'Earthy local rice paired with slow-fried green pepper sauce and assorted meats.', 8900, 'Ofada rice, green bell pepper, scotch bonnet, locust beans, palm oil, assorted meat'],
      ['Native Palm Oil Rice', 'Homestyle rice enriched with palm oil, smoked fish, crayfish, and scent leaf.', 7400, 'Rice, palm oil, smoked fish, crayfish, pepper, onion, scent leaf'],
      ['Banga Rice', 'Rice cooked in a spiced palm-fruit sauce with fish and aromatic leaves.', 8200, 'Rice, palm fruit extract, catfish, banga spice, pepper, beletete'],
      ['Rice & Beans', 'A filling mix of soft beans and seasoned rice, finished with a tomato stew.', 6800, 'Rice, honey beans, tomato, pepper, onion, palm oil'],
      ['White Rice & Stew', 'Fluffy steamed rice served with a bright Nigerian tomato stew.', 5900, 'Rice, tomatoes, red pepper, onion, vegetable oil, stock'],
      ['Rice, Beans & Dodo', 'Rice and beans served with caramelised ripe plantain and pepper sauce.', 7600, 'Rice, honey beans, ripe plantain, tomato, pepper, onion'],
      ['Acha Porridge', 'Nutty fonio grains gently cooked with vegetables, pepper, and local seasoning.', 7800, 'Acha (fonio), spinach, tomato, pepper, onion, stock, crayfish'],
    ]
  },
  {
    name: 'Soups & swallows', image: egusiImage, extras: [{ name: 'Extra assorted meat', price: 2500 }, { name: 'Extra fish', price: 2000 }, { name: 'Extra swallow', price: 1500 }], meals: [
      ['Egusi & Pounded Yam', 'Ground melon seed soup with leafy greens and assorted protein, paired with smooth pounded yam.', 9800, 'Egusi, spinach, palm oil, crayfish, stockfish, beef, yam'],
      ['Efo Riro & Eba', 'Yoruba-style spinach stew simmered with peppers, locust beans, and assorted meat; served with eba.', 8900, 'Spinach, red pepper, tomato, palm oil, locust beans, beef, garri'],
      ['Ogbono & Fufu', 'Silky draw soup made with wild mango seed, leafy vegetables, and tender meat.', 9200, 'Ogbono, palm oil, uziza, crayfish, stockfish, beef, cassava fufu'],
      ['Okra Soup & Amala', 'Fresh okra soup with fish and beef, served beside soft yam-flour amala.', 8800, 'Okra, pepper, palm oil, smoked fish, beef, amala flour'],
      ['Edikang Ikong & Pounded Yam', 'A rich Calabar vegetable soup loaded with greens and generous pieces of meat and seafood.', 11200, 'Waterleaf, ugu, palm oil, beef, periwinkle, stockfish, yam'],
      ['Oha Soup & Fufu', 'A comforting Igbo soup of tender oha leaves, cocoyam thickener, and assorted meats.', 9900, 'Oha leaves, cocoyam, palm oil, uziza, beef, stockfish, cassava fufu'],
      ['Nsala Soup & Pounded Yam', 'Light, peppery white soup with catfish and aromatic utazi, served with pounded yam.', 10500, 'Catfish, yam thickener, utazi, uziza, crayfish, pepper, yam'],
      ['Banga Soup & Starch', 'Delta-style palm-fruit soup seasoned with local spices and served with soft starch.', 10800, 'Palm fruit extract, banga spice, catfish, beef, beletete, starch'],
      ['Afang Soup & Eba', 'Leafy Afang soup with waterleaf, ground afang, fish, and assorted meat.', 10300, 'Afang leaves, waterleaf, palm oil, crayfish, smoked fish, beef, garri'],
      ['Groundnut Soup & Rice', 'Creamy peanut soup with warm spices and tender chicken, paired with steamed rice.', 8700, 'Groundnut, chicken, tomato, pepper, onion, ginger, rice'],
    ]
  },
  {
    name: 'Yam & plantain', image: asaroImage, extras: [{ name: 'Fried egg', price: 1000 }, { name: 'Grilled fish', price: 2800 }, { name: 'Pepper sauce', price: 700 }], meals: [
      ['Yam Porridge (Asaro)', 'Yam cubes simmered until tender in a peppery palm-oil sauce with greens.', 6500, 'White yam, palm oil, tomato, pepper, onion, spinach, crayfish'],
      ['Dundun & Ata Dindin', 'Crisp fried yam slices served with a deeply reduced Yoruba pepper sauce.', 6200, 'Yam, palm oil, scotch bonnet, red pepper, onion, locust beans'],
      ['Yam & Egg Sauce', 'Boiled yam paired with soft eggs cooked in tomato, pepper, and onion.', 5900, 'White yam, eggs, tomato, red pepper, onion, vegetable oil'],
      ['Boiled Yam & Garden Egg Sauce', 'Soft yam with a savoury garden-egg sauce and a little smoky heat.', 6200, 'Yam, garden eggs, tomato, pepper, onion, smoked fish'],
      ['Boli & Groundnut', 'Char-roasted ripe plantain served with roasted groundnuts and pepper sauce.', 4200, 'Ripe plantain, groundnuts, pepper, onion'],
      ['Ikokore', 'Ijebu water-yam pottage cooked with palm oil, pepper, and smoked fish.', 7600, 'Water yam, palm oil, smoked fish, crayfish, pepper, seasoning'],
      ['Unripe Plantain Porridge', 'Firm green plantain cooked in a savoury palm-oil broth with greens.', 6900, 'Unripe plantain, palm oil, scent leaf, pepper, smoked fish, crayfish'],
      ['Fried Plantain & Beans', 'Golden dodo served with soft beans and a rich tomato-pepper stew.', 6500, 'Ripe plantain, honey beans, tomato, pepper, onion'],
      ['Yam Chips & Pepper Dip', 'Crunchy yam batons with a tangy, freshly blended pepper dip.', 4900, 'Yam, vegetable oil, salt, tomato, scotch bonnet, onion'],
      ['Plantain Pottage', 'Ripe plantain cooked slowly with peppers, greens, and a light palm-oil base.', 6700, 'Ripe plantain, palm oil, spinach, pepper, onion, crayfish'],
    ]
  },
  {
    name: 'Beans & legumes', image: ewaAgoyinImage, extras: [{ name: 'Agege bread', price: 900 }, { name: 'Fried plantain', price: 1200 }, { name: 'Extra pepper sauce', price: 700 }], meals: [
      ['Ewa Agoyin', 'Very soft beans topped with smoky, slow-fried pepper sauce.', 5200, 'Honey beans, dried pepper, onion, palm oil, crayfish'],
      ['Beans Porridge', 'Creamy beans simmered with tomato, pepper, and a little palm oil.', 5100, 'Honey beans, tomato, red pepper, onion, palm oil'],
      ['Moi Moi with Egg', 'Steamed bean pudding with boiled egg folded into a smooth pepper blend.', 3800, 'Black-eyed beans, red pepper, onion, egg, vegetable oil'],
      ['Moi Moi with Fish', 'Soft steamed bean pudding filled with seasoned flaked fish.', 4200, 'Black-eyed beans, smoked fish, red pepper, onion, vegetable oil'],
      ['Akara Bean Cakes', 'Freshly fried bean fritters with a crisp shell and soft centre.', 3500, 'Black-eyed beans, onion, scotch bonnet, salt, vegetable oil'],
      ['Adalu (Beans & Corn)', 'A hearty one-pot blend of beans and sweet corn with gentle pepper.', 5200, 'Honey beans, sweetcorn, tomato, pepper, onion, palm oil'],
      ['Gbegiri & Ewedu Bowl', 'Velvety peeled-bean soup with ewedu and a savoury stew topping.', 7600, 'Honey beans, ewedu, locust beans, pepper, palm oil, beef'],
      ['Okpa', 'Steamed Bambara-nut pudding with a warming pepper and palm-oil aroma.', 3000, 'Bambara nut flour, palm oil, pepper, crayfish, seasoning'],
      ['Beans & Fried Fish', 'Soft beans served with crisp fried fish and pepper sauce.', 6900, 'Honey beans, croaker, tomato, pepper, onion, vegetable oil'],
      ['Beans, Rice & Stew', 'A generous bowl of beans and rice with slow-cooked tomato stew.', 6500, 'Honey beans, rice, tomato, red pepper, onion, thyme'],
    ]
  },
  {
    name: 'Grills & suya', image: suyaImage, extras: [{ name: 'Extra yaji spice', price: 500 }, { name: 'Onion & tomato salad', price: 800 }, { name: 'Roasted plantain', price: 1500 }], meals: [
      ['Beef Suya', 'Thin beef strips grilled over high heat and dusted with northern yaji spice.', 7200, 'Beef, yaji, groundnut, ginger, garlic, onion, chilli'],
      ['Chicken Suya', 'Juicy chicken pieces coated in a nutty, peppery suya rub and char-grilled.', 6900, 'Chicken, yaji, groundnut, paprika, ginger, garlic'],
      ['Gizzard Suya', 'Tender chicken gizzard skewers grilled with a bold suya seasoning.', 6800, 'Chicken gizzard, yaji, groundnut, pepper, onion'],
      ['Asun (Peppered Goat)', 'Smoky grilled goat tossed with hot peppers and onions.', 9800, 'Goat meat, scotch bonnet, red pepper, onion, thyme'],
      ['Grilled Turkey', 'Marinated turkey grilled until smoky outside and tender within.', 9200, 'Turkey, ginger, garlic, paprika, thyme, pepper'],
      ['Kilishi', 'Thin, air-dried beef coated in a traditional spicy peanut paste.', 6500, 'Beef, groundnut, chilli, ginger, garlic, spices'],
      ['Grilled Beef Kebabs', 'Charred beef kebabs with onions and peppers in a savoury marinade.', 7900, 'Beef, bell pepper, onion, ginger, garlic, suya spice'],
      ['Peppered Chicken Wings', 'Grilled wings tossed in a sticky, fiery Nigerian pepper glaze.', 7400, 'Chicken wings, scotch bonnet, tomato, onion, ginger'],
      ['Grilled Goat Chops', 'Slow-marinated goat chops finished over flame with aromatic spice.', 10200, 'Goat, thyme, garlic, ginger, black pepper, onion'],
      ['Peppered Beef', 'Sauteed beef strips with caramelised onions and a bright pepper sauce.', 7600, 'Beef, tomato, scotch bonnet, red pepper, onion, stock'],
    ]
  },
  {
    name: 'Seafood & pepper soup', image: fishermanSoupImage, extras: [{ name: 'Extra fish', price: 2500 }, { name: 'Extra prawns', price: 2800 }, { name: 'Boiled yam', price: 1600 }], meals: [
      ['Fisherman Soup', 'Coastal seafood soup with fish and shellfish in a spicy, richly seasoned broth.', 12500, 'Fish, prawns, crab, pepper, palm oil, okra, crayfish'],
      ['Catfish Pepper Soup', 'Fresh catfish in a light, aromatic broth with traditional pepper-soup spice.', 10200, 'Catfish, uziza, scent leaf, pepper-soup spice, ginger'],
      ['Goat Meat Pepper Soup', 'Tender goat simmered in a clear, fragrant broth with warm native spices.', 10800, 'Goat meat, uda, calabash nutmeg, uziza, ginger, pepper'],
      ['Assorted Meat Pepper Soup', 'A warming pepper soup with a variety of well-cooked meats and herbs.', 9900, 'Beef, tripe, cow skin, uda, uziza, ginger, chilli'],
      ['Grilled Catfish', 'Whole catfish marinated, flame-grilled, and finished with pepper sauce.', 14500, 'Catfish, pepper, tomato, onion, ginger, garlic, lemon'],
      ['Prawn Pepper Soup', 'Plump prawns in a light, spicy broth with scent leaf and ginger.', 11900, 'Prawns, uda, uziza, ginger, garlic, chilli, scent leaf'],
      ['Fresh Fish Stew', 'Flaky fish simmered in a bright tomato-pepper stew.', 10500, 'Croaker, tomato, red pepper, onion, vegetable oil, thyme'],
      ['Seafood Okra', 'Draw okra soup loaded with prawns, fish, and a savoury seafood stock.', 12800, 'Okra, prawns, fish, crayfish, palm oil, pepper, uziza'],
      ['Smoked Fish Pepper Soup', 'Smoky fish and native spices in a comforting pepper broth.', 9800, 'Smoked fish, uda, uziza, ginger, pepper, scent leaf'],
      ['Snail Pepper Soup', 'Tender snails cooked gently in a bold, aromatic pepper-soup broth.', 11800, 'Snail, uda, calabash nutmeg, ginger, chilli, uziza'],
    ]
  },
  {
    name: 'Snacks & small chops', image: puffPuffImage, extras: [{ name: 'Extra dipping sauce', price: 500 }, { name: 'Add 5 pieces', price: 1200 }, { name: 'Chilled soft drink', price: 1200 }], meals: [
      ['Puff-Puff', 'Golden, lightly sweet dough balls with a soft, airy centre.', 2800, 'Flour, yeast, sugar, nutmeg, water, salt'],
      ['Nigerian Meat Pie', 'Flaky pastry filled with seasoned minced beef, potato, and carrot.', 2500, 'Flour, butter, beef, potato, carrot, onion, thyme'],
      ['Scotch Egg', 'A boiled egg wrapped in seasoned sausage meat and crisp crumbs.', 2400, 'Egg, sausage meat, breadcrumbs, pepper, seasoning'],
      ['Samosa', 'Crisp pastry triangles filled with gently spiced vegetables.', 2200, 'Pastry, potato, carrot, peas, curry, onion'],
      ['Spring Rolls', 'Crunchy rolls filled with cabbage, carrot, and savoury seasoning.', 2200, 'Pastry, cabbage, carrot, onion, pepper, seasoning'],
      ['Mosa (Ripe Plantain Fritters)', 'Soft, sweet plantain fritters with a lightly crisp outside.', 2600, 'Ripe plantain, flour, yeast, pepper, onion'],
      ['Nigerian Buns', 'A satisfying fried dough snack with a lightly crisp crust.', 2500, 'Flour, sugar, butter, milk, baking powder, nutmeg'],
      ['Yam Balls', 'Mashed yam bites seasoned with pepper and fried until golden.', 3200, 'Yam, egg, pepper, onion, breadcrumbs, seasoning'],
      ['Abacha & Ugba', 'An Igbo cassava salad dressed with palm oil, pepper, onions, and fermented oil bean.', 4200, 'Abacha, ugba, palm oil, garden egg leaves, pepper, onion', abachaImage],
      ['Peppered Gizzard Bites', 'Tender gizzard pieces tossed in a rich tomato-pepper sauce.', 4600, 'Chicken gizzard, tomato, scotch bonnet, onion, ginger'],
    ]
  },
  {
    name: 'Nigerian breakfast', image: akaraPapImage, extras: [{ name: 'Agege bread', price: 900 }, { name: 'Extra pap', price: 800 }, { name: 'Boiled egg', price: 700 }], meals: [
      ['Akara & Pap', 'Crisp bean cakes paired with smooth, warm fermented corn pap.', 4200, 'Black-eyed beans, onion, chilli, corn pap, milk'],
      ['Yam & Fried Eggs', 'Golden yam slices with fluffy eggs cooked in tomato and pepper.', 5400, 'Yam, egg, tomato, pepper, onion, vegetable oil'],
      ['Moi Moi & Pap', 'Steamed bean pudding and warm pap for a soft, savoury breakfast.', 4400, 'Black-eyed beans, pepper, onion, vegetable oil, corn pap'],
      ['Agege Bread & Ewa Agoyin', 'Soft Lagos bread served with tender beans and smoky pepper sauce.', 4900, 'Agege bread, honey beans, dried pepper, onion, palm oil'],
      ['Masa & Miyan Taushe', 'Fermented rice cakes served with a gently spiced pumpkin sauce.', 5800, 'Rice, yeast, pumpkin, groundnut, spinach, ginger'],
      ['Hausa Koko & Koose', 'Spiced millet porridge with freshly fried bean fritters.', 4500, 'Millet, ginger, cloves, black-eyed beans, onion, chilli'],
      ['Gurasa & Egg Sauce', 'Northern-style soft bread with a rich tomato and egg sauce.', 4900, 'Gurasa bread, egg, tomato, pepper, onion, oil'],
      ['Boiled Yam & Garden Egg', 'Tender yam with mashed garden-egg sauce and smoked fish.', 5600, 'Yam, garden egg, smoked fish, pepper, onion, palm oil'],
      ['Plantain & Scrambled Eggs', 'Sweet fried plantain beside soft eggs with tomato and herbs.', 5200, 'Ripe plantain, egg, tomato, onion, scent leaf'],
      ['Ogi, Moi Moi & Akara', 'A generous breakfast trio of fermented corn porridge and bean favourites.', 6200, 'Corn pap, moi moi, black-eyed beans, onion, chilli'],
    ]
  },
  {
    name: 'Traditional drinks', image: zoboImage, extras: [{ name: 'Add ginger shot', price: 500 }, { name: 'Add pineapple', price: 700 }, { name: 'Large bottle', price: 800 }], meals: [
      ['Chilled Zobo', 'Tangy hibiscus drink steeped with ginger and warming spices, served cold.', 1800, 'Hibiscus petals, ginger, cloves, pineapple, water'],
      ['Kunu Aya', 'Creamy tiger-nut drink blended smooth and served chilled.', 2500, 'Tiger nuts, dates, coconut, ginger, water'],
      ['Kunun Zaki', 'A lightly sweet millet drink infused with ginger and local spice.', 2000, 'Millet, ginger, cloves, dates, water'],
      ['Fresh Chapman', 'A Nigerian party classic with citrus, bitters, and a sparkling finish.', 2800, 'Orange, lemon, grenadine, cucumber, bitters, soda'],
      ['Ginger-Pineapple Drink', 'Fresh pineapple and ginger blended into a bright, gently spicy cooler.', 2400, 'Pineapple, ginger, lime, water, honey'],
      ['Tamarind Juice', 'Sweet-sour tamarind steeped and served over ice.', 2200, 'Tamarind, water, ginger, lime, sugar'],
      ['Coconut Water', 'Naturally refreshing chilled coconut water.', 1800, 'Fresh coconut water'],
      ['Palm Wine (Seasonal)', 'Fresh palm sap with a gently sweet, earthy taste; availability varies.', 3200, 'Fresh palm sap'],
      ['Kunu Gyada', 'A smooth northern groundnut and grain drink with a nutty finish.', 2400, 'Groundnut, rice, ginger, dates, water'],
      ['Lemon-Mint Zobo', 'Hibiscus brewed with fresh mint and lemon for a crisp finish.', 2100, 'Hibiscus petals, mint, lemon, ginger, water'],
    ]
  },
  {
    name: 'Sweet treats', image: chinChinImage, extras: [{ name: 'Gift pouch', price: 700 }, { name: 'Add 100 g', price: 900 }, { name: 'Chocolate dip', price: 800 }], meals: [
      ['Crunchy Chin Chin', 'Small fried dough bites with a gentle sweetness and hint of nutmeg.', 2600, 'Flour, butter, milk, egg, sugar, nutmeg'],
      ['Coconut Candy', 'Chewy caramelised coconut shreds with a toasted, nutty finish.', 2400, 'Coconut, sugar, ginger'],
      ['Donkwa', 'A crumbly northern snack of roasted groundnut and maize with mild spice.', 2300, 'Groundnut, roasted maize, chilli, ginger'],
      ['Kokoro', 'Crunchy baked cornmeal rings with a savoury pepper note.', 1800, 'Cornmeal, cassava flour, chilli, salt'],
      ['Plantain Chips', 'Thinly sliced plantain fried crisp, available lightly salted.', 2000, 'Unripe plantain, vegetable oil, salt'],
      ['Groundnut Candy', 'Roasted groundnuts bound in a crisp caramel coating.', 2200, 'Groundnut, sugar, water'],
      ['Sweet Buns', 'Soft, lightly sweet fried buns with a tender centre.', 2400, 'Flour, yeast, sugar, milk, butter'],
      ['Coconut Chin Chin', 'Crunchy chin chin with extra coconut aroma and a buttery crumb.', 2900, 'Flour, coconut milk, butter, sugar, egg, nutmeg'],
      ['Spiced Plantain Crisps', 'Crisp plantain chips dusted with a touch of warming spice.', 2200, 'Plantain, vegetable oil, ginger, salt'],
      ['Masa with Honey', 'Soft fermented rice cakes finished with a light honey drizzle.', 2800, 'Rice, yeast, sugar, honey, oil'],
    ]
  },
];
const categories = ['Popular', ...menuGroups.map(group => group.name)];
const foods = menuGroups.flatMap((group, groupIndex) => group.meals.map(([name, description, price, ingredients, mealImage], mealIndex) => ({
  id: groupIndex * 10 + mealIndex + 1,
  name,
  category: group.name,
  price,
  time: `${15 + (mealIndex % 4) * 5}-${20 + (mealIndex % 4) * 5} min`,
  image: mealImageById[groupIndex * 10 + mealIndex + 1] || mealImage || group.image,
  fallbackImage: mealImage || group.image,
  description,
  ingredients,
  extras: group.extras,
  portions: [{ name: 'Regular', price: 0 }, { name: 'Large', price: 1800 }],
})));
const naira = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 });
const money = amount => naira.format(Math.round(amount / 100) * 100);

function Icon({ name, size = 20 }) {
  const base = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.55, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  const paths = {
    search: <><circle cx="10.4" cy="10.4" r="6.9"/><path d="m15.5 15.5 5 5"/></>, heart: <path d="M20.4 8.8c0 4.8-8.4 9.6-8.4 9.6S3.6 13.6 3.6 8.8a4.55 4.55 0 0 1 8.4-2.4 4.55 4.55 0 0 1 8.4 2.4Z"/>,
    cart: <><path d="M3.2 4.5h2.1l2.1 10.2a2 2 0 0 0 2 1.6h8.1a2 2 0 0 0 1.9-1.4l2-6.4H6.1"/><circle cx="9.8" cy="20" r="1.2"/><circle cx="18" cy="20" r="1.2"/></>, pin: <><path d="M19.2 9.8c0 4.7-7.2 11-7.2 11s-7.2-6.3-7.2-11a7.2 7.2 0 1 1 14.4 0Z"/><circle cx="12" cy="9.5" r="2.25"/></>, arrow: <><path d="M4.5 12h14"/><path d="m12.5 5.8 6.2 6.2-6.2 6.2"/></>, back: <><path d="m14.8 18-6-6 6-6"/><path d="M8.8 12h10.7"/></>, plus: <><path d="M12 5.2v13.6M5.2 12h13.6"/></>, minus: <path d="M5.2 12h13.6"/>, close: <><path d="m17.5 6.5-11 11M6.5 6.5l11 11"/></>, check: <path d="m5.2 12.2 4.2 4.1 9.4-9.2"/>,
    fries: <><path d="m6.8 8.2 1-4.7M10.2 8 10 3.5M13.8 8l.6-4.8M17.2 8l1.1-4.1"/><path d="M5 8h14l-1.4 12H6.4L5 8Z"/><path d="M8.5 12h7"/></>, shield: <><path d="M12 3.2 19 6v5.3c0 4.6-3 7.8-7 9.5-4-1.7-7-4.9-7-9.5V6l7-2.8Z"/><path d="m9 12 2 2 4-4"/></>, ticket: <><path d="M4 6.5h16v4a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4v-4Z"/><path d="M14.5 7.5v9" strokeDasharray="1.7 2"/></>
  };
  return <svg {...base}>{paths[name]}</svg>;
}

function FoodPhoto({ src, fallbackSrc, alt, className = '', priority = false }) {
  const [photoState, setPhotoState] = useState({ src, loaded: false, triedFallback: false, failed: false });
  useEffect(() => setPhotoState({ src, loaded: false, triedFallback: false, failed: false }), [src]);

  const handleError = () => setPhotoState(current => {
    if (!current.triedFallback && fallbackSrc && current.src !== fallbackSrc) {
      return { src: fallbackSrc, loaded: false, triedFallback: true, failed: false };
    }
    return { ...current, failed: true };
  });
  return <span className={`food-photo ${photoState.loaded ? 'food-photo-loaded' : ''} ${photoState.failed ? 'food-photo-failed' : ''} ${className}`}>
    {!photoState.failed && <img src={photoState.src} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" onLoad={() => setPhotoState(current => ({ ...current, loaded: true }))} onError={handleError} />}
    {!photoState.loaded && <span className="food-photo-placeholder" aria-hidden="true">{photoState.failed ? 'Photo unavailable' : ''}</span>}
  </span>;
}

function App() {
  const [category, setCategory] = useState('Popular');
  const [query, setQuery] = useState('');
  const [counts, setCounts] = useState({});
  const [favorites, setFavorites] = useState([1, 4]);
  const [page, setPage] = useState('home');
  const [selected, setSelected] = useState(foods[1]);
  const [size, setSize] = useState('Regular');
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [detailQuantity, setDetailQuantity] = useState(1);
  const [cartChoices, setCartChoices] = useState({});
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryInstructions, setDeliveryInstructions] = useState('');
  const [toast, setToast] = useState('');
  const filtered = useMemo(() => foods.filter(food => (category === 'Popular' || food.category === category) && food.name.toLowerCase().includes(query.toLowerCase())), [category, query]);
  const cartItems = foods.filter(food => counts[food.id]);
  const itemCount = Object.values(counts).reduce((sum, count) => sum + count, 0);
  const choicePrice = (food, choice = cartChoices[food.id]) => {
    const portion = food.portions.find(option => option.name === (choice?.size || 'Regular')) || food.portions[0];
    const extraTotal = (choice?.extras || []).reduce((sum, extraName) => sum + (food.extras.find(extra => extra.name === extraName)?.price || 0), 0);
    return food.price + portion.price + extraTotal;
  };
  const choiceSummary = food => {
    const choice = cartChoices[food.id] || { size: 'Regular', extras: [] };
    return [choice.size, ...(choice.extras || [])].join(' / ');
  };
  const subtotal = cartItems.reduce((sum, food) => sum + choicePrice(food) * counts[food.id], 0);
  const tax = subtotal * 0.025;
  const total = subtotal + tax;
  const updateCount = (id, delta) => setCounts(current => { const count = (current[id] || 0) + delta; const next = { ...current }; if (count <= 0) delete next[id]; else next[id] = count; return next; });
  const detailPrice = choicePrice(selected, { size, extras: selectedExtras });
  const openDetail = food => { setSelected(food); setSize('Regular'); setSelectedExtras([]); setDetailQuantity(1); setPage('detail'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const toggleExtra = name => setSelectedExtras(current => current.includes(name) ? current.filter(extra => extra !== name) : [...current, name]);
  const addSelectedToCart = () => {
    setCartChoices(current => ({ ...current, [selected.id]: { size, extras: selectedExtras } }));
    updateCount(selected.id, detailQuantity);
    notify(`${detailQuantity} x ${selected.name} added to your cart`);
  };
  const toggleFavorite = id => setFavorites(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  const notify = message => { setToast(message); window.clearTimeout(window.__chumzyToast); window.__chumzyToast = window.setTimeout(() => setToast(''), 2600); };
  const openAboutWhatsApp = () => {
    const phone = '2348067555832';
    const message = 'Hi Chumzy’s Kitchen! I’d like to know more about your food and services.';
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };  const openWhatsAppOrder = () => {
    if (!deliveryAddress.trim()) { notify('Add your delivery address to continue.'); document.getElementById('delivery-address')?.focus(); return; }
    const phone = '2349163781164';
    const lines = cartItems.map(food => `- ${food.name} (${choiceSummary(food)}) x ${counts[food.id]} - ${money(choicePrice(food) * counts[food.id])}`);
    const message = [`Hi! I would like to place this order with Chumzy:`, '', ...lines, '', `Food subtotal: ${money(subtotal)}`, `Tax: ${money(tax)}`, `Food total before delivery: ${money(total)}`, `Delivery fee: To discuss directly with the vendor`, `Delivery address: ${deliveryAddress.trim()}`, `Order instructions: ${deliveryInstructions.trim() || 'None'}`, '', `Please confirm the order and delivery fee. Thank you!`].join('\n');
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return <div className="site-shell">
    <header className="site-header"><a className="logo" href="#home" onClick={e => { e.preventDefault(); setPage('home'); }}><img className="brand-logo-image" src={chumzyLogo} alt="Chumzy&#39;s Kitchen" /></a><nav className="main-links"><a className={page === 'home' ? 'current' : ''} href="#menu" onClick={e => { e.preventDefault(); setPage('home'); document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' }); }}>Explore menu</a><a href="#about" onClick={e => { e.preventDefault(); openAboutWhatsApp(); }}>About us</a></nav><div className="header-actions"><button className="location-select" onClick={() => notify('Delivering within Lagos')}><Icon name="pin" size={18}/><span><small>Deliver to</small>Lagos, Nigeria</span></button><button className="header-icon favorite-link" aria-label="Favorites" onClick={() => { setPage('home'); setCategory('Popular'); setQuery(''); notify(`${favorites.length} dishes saved to favorites`); }}><Icon name="heart"/></button><button className="header-cart" onClick={() => setPage('cart')}><Icon name="cart" size={19}/><span>Cart</span>{itemCount > 0 && <b>{itemCount}</b>}</button></div></header>

    {page === 'home' && <><main>
      <section className="hero"><div className="hero-copy"><div className="hero-pill"><span/> GOOD FOOD, GOOD MOOD</div><h1>Your favourite<br/><em>Naija kitchen.</em></h1><p>Discover local favorites and the little things you are craving, delivered fresh to your door.</p><button className="primary-button" onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}>Explore the menu <Icon name="arrow" size={18}/></button><div className="hero-proof"><div className="proof-avatars"><span>J</span><span>M</span><span>A</span><span>+</span></div><div><b>Neighborhood favorite</b><small>2,000+ happy foodies</small></div></div></div><div className="hero-visual"><div className="hero-image"><FoodPhoto src={foods[1].image} fallbackSrc={foods[1].fallbackImage} alt={foods[1].name} priority/></div><div className="floating-note note-delivery"><span className="note-icon">&rarr;</span><div><b>Fresh & fast</b><small>At your door in 25 min</small></div></div><div className="hero-scribble">made with<br/><em>love</em> & flavor</div></div><div className="hero-decoration"/></section>
      <section className="menu-section" id="menu"><div className="menu-heading"><div><span className="eyebrow">NIGERIAN FOOD, MADE FRESH</span><h2>Explore Nigerian favourites</h2></div><label className="menu-search"><Icon name="search" size={19}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search dishes..." aria-label="Search dishes"/>{query && <button onClick={() => setQuery('')} aria-label="Clear search"><Icon name="close" size={15}/></button>}</label></div><div className="menu-controls"><div className="category-list">{categories.map(item => <button key={item} className={`category ${category === item ? 'active' : ''}`} onClick={() => setCategory(item)}>{item}</button>)}</div><span className="dish-count">Everyday favourites</span></div>
        {filtered.length ? <div className="dish-grid">{filtered.map(food => <article className="dish-card" key={food.id} onClick={event => { if (event.target.closest?.('button')) return; openDetail(food); }}><button className="dish-image" onClick={() => openDetail(food)} aria-label={`View ${food.name}`}><FoodPhoto src={food.image} fallbackSrc={food.fallbackImage} alt={food.name}/><span className="image-label">{food.category}</span></button><button className={`save-dish ${favorites.includes(food.id) ? 'saved' : ''}`} aria-label="Toggle favorite" onClick={() => toggleFavorite(food.id)}><Icon name="heart" size={19}/></button><div className="dish-content"><div className="dish-title-row"><button className="dish-title" onClick={() => openDetail(food)}>{food.name}</button></div><p>{food.description}</p><div className="dish-bottom"><div><b>{money(food.price)}</b><span> &middot; {food.time}</span></div><div className="menu-qty-controls">{counts[food.id] > 0 && <><button className="round-qty" aria-label={`Remove one ${food.name}`} onClick={() => updateCount(food.id, -1)}><Icon name="minus" size={16}/></button><span>{counts[food.id]}</span></>}<button className="round-add" aria-label={`Add ${food.name} to cart`} onClick={() => updateCount(food.id, 1)}><Icon name="plus" size={18}/></button></div></div></div></article>)}</div> : <div className="no-results"><h3>No dishes found</h3><p>Try another search or choose a different category.</p><button onClick={() => { setQuery(''); setCategory('Popular'); }}>Show popular dishes</button></div>}</section>

    </main><footer className="site-footer"><a className="logo" href="#home" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}><img className="brand-logo-image" src={chumzyLogo} alt="Chumzy&#39;s Kitchen" /></a><span>Good food, good mood. &copy; 2027 Chumzy</span><span>Made with love</span></footer></>}

    {page === 'detail' && <main className="detail-page"><button className="back-link" onClick={() => setPage('home')}><Icon name="back" size={18}/> Back to menu</button><div className="detail-layout"><div className="detail-photo"><FoodPhoto src={selected.image} fallbackSrc={selected.fallbackImage} alt={selected.name} priority/><button className={`detail-favorite ${favorites.includes(selected.id) ? 'saved' : ''}`} onClick={() => toggleFavorite(selected.id)}><Icon name="heart"/> Save</button></div><section className="detail-info"><span className="eyebrow">{selected.category.toUpperCase()}  |  NIGERIAN FAVOURITE</span><h1>{selected.name}</h1><div className="detail-meta">{selected.time}<i/>Prepared fresh to order</div><p className="detail-description">{selected.description}</p><div className="meal-details"><b>What is in it</b><p>{selected.ingredients}</p><small>One hearty serving  |  Ask us about allergens or ingredient changes.</small></div><div className="option-block"><h3>Choose a portion <span>Required</span></h3><div className="size-options">{selected.portions.map(option => <button className={size === option.name ? 'chosen' : ''} key={option.name} onClick={() => setSize(option.name)}><i/>{option.name}<span>{option.price ? `+ ${money(option.price)}` : 'Included'}</span></button>)}</div></div><div className="option-block"><h3>Add extras <span>Optional</span></h3><div className="extra-options">{selected.extras.map(extra => <button className={`ingredient-option ${selectedExtras.includes(extra.name) ? 'ingredient-selected' : ''}`} key={extra.name} onClick={() => toggleExtra(extra.name)}><span><b>{extra.name}</b><small>Prepared with your meal</small></span><em>+{money(extra.price)}</em><i className="checkbox">{selectedExtras.includes(extra.name) && <Icon name="check" size={14}/>}</i></button>)}</div></div><div className="detail-cta"><div className="quantity"><button aria-label="Remove one" onClick={() => setDetailQuantity(value => Math.max(1, value - 1))}><Icon name="minus" size={16}/></button><span>{detailQuantity}</span><button aria-label="Add one" onClick={() => setDetailQuantity(value => value + 1)}><Icon name="plus" size={16}/></button></div><button className="primary-button add-to-cart" onClick={addSelectedToCart}><Icon name="cart" size={18}/> Add to cart <span> &middot; {money(detailPrice * detailQuantity)}</span></button></div></section></div></main>}

    {page === 'cart' && <main className="cart-page"><button className="back-link" onClick={() => setPage('home')}><Icon name="back" size={18}/> Continue exploring</button><div className="cart-heading"><div><span className="eyebrow">THE GOOD STUFF</span><h1>Your cart</h1></div><div className="cart-count">{itemCount} {itemCount === 1 ? 'item' : 'items'}</div></div>{cartItems.length ? <div className="cart-layout"><section className="cart-list">{cartItems.map(food => <article className="cart-item" key={food.id}><FoodPhoto src={food.image} fallbackSrc={food.fallbackImage} alt={food.name}/><div className="cart-item-info"><h3>{food.name}</h3><p>{choiceSummary(food)}</p><b>{money(choicePrice(food) * counts[food.id])}</b></div><div className="cart-quantity"><button onClick={() => updateCount(food.id, -1)}><Icon name="minus" size={14}/></button><span>{counts[food.id]}</span><button onClick={() => updateCount(food.id, 1)}><Icon name="plus" size={14}/></button></div></article>)}<div className="delivery-form"><label htmlFor="delivery-address">Delivery address <span className="required-label">Required</span></label><input id="delivery-address" value={deliveryAddress} onChange={event => setDeliveryAddress(event.target.value)} placeholder="Enter your full delivery address" autoComplete="street-address" required aria-required="true"/><small className="address-required-note">Required before you can send your order.</small><label htmlFor="delivery-instructions">Order instructions <span>Optional</span></label><textarea id="delivery-instructions" value={deliveryInstructions} onChange={event => setDeliveryInstructions(event.target.value)} placeholder="Preparation requests, substitutions, or other order notes" rows="3"/></div></section><aside className="order-summary"><h2>Order summary</h2><div className="summary-line"><span>Subtotal</span><span>{money(subtotal)}</span></div><div className="summary-line"><span>Delivery fee</span><span>Discuss with vendor</span></div><div className="summary-line"><span>Tax</span><span>{money(tax)}</span></div><div className="summary-total"><b>Food total before delivery</b><strong>{money(total)}</strong></div><button className="primary-button checkout-button" onClick={openWhatsAppOrder}><span className="whatsapp-logo-holder"><img src={`${process.env.PUBLIC_URL}/whatsapp-logo.svg?v=2`} alt="" aria-hidden="true"/></span> Send order to WhatsApp</button></aside></div> : <div className="cart-empty"><div className="empty-bag"><Icon name="cart" size={36}/></div><h2>Your cart is feeling lonely.</h2><p>Let's find something delicious to fill it up.</p><button className="primary-button" onClick={() => setPage('home')}>Explore the menu <Icon name="arrow" size={17}/></button></div>}</main>}
    {toast && <div className="toast"><span className="toast-check"><Icon name="check" size={14}/></span>{toast}<button onClick={() => setToast('')}><Icon name="close" size={15}/></button></div>}
    {page !== 'home' && <footer className="site-footer"><a className="logo" href="#home" onClick={e => { e.preventDefault(); setPage('home'); }}><img className="brand-logo-image" src={chumzyLogo} alt="Chumzy&#39;s Kitchen" /></a><span>Good food, good mood. &copy; 2027 Chumzy</span><span>Made with love</span></footer>}
  </div>;
}

export default App;

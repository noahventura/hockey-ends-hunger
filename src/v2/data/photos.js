// every photo is resized and re-encoded at build time (avif, webp, jpg at four widths)
// so phones download a few hundred KB instead of the 1–5 MB originals
import groupIce2025 from '../../images/2025/group_ice.jpg?w=480;800;1200;1800&format=avif;webp;jpg&as=picture';
import faceoff2025 from '../../images/2025/faceoff_mayor.jpg?w=480;800;1170&format=avif;webp;jpg&as=picture';
import foodBins2025 from '../../images/2025/food_collection.jpg?w=480;800;1200&format=avif;webp;jpg&as=picture';
import foodTable2025 from '../../images/2025/food_collection_2.jpg?w=480;800;1200;1800&format=avif;webp;jpg&as=picture';
import mayorFood2025 from '../../images/2025/mayor_food_collection.jpg?w=480;800;1170&format=avif;webp;jpg&as=picture';
import raffle2025 from '../../images/2025/raffle_prizes.jpg?w=480;800;1200;1800&format=avif;webp;jpg&as=picture';
import team2024 from '../../images/rink.jpg?w=480;800;1200;1800&format=avif;webp;jpg&as=picture';
import trio2024 from '../../images/group.jpg?w=480;800;960&format=avif;webp;jpg&as=picture';
import faceoff2024 from '../../images/handshake.jpg?w=480;800;960&format=avif;webp;jpg&as=picture';
import volunteers2024 from '../../images/charity.jpg?w=480;800;1200;1800&format=avif;webp;jpg&as=picture';
import team2026 from '../../images/2026/team_ice.jpg?w=480;800;1200;1600&format=avif;webp;jpg&as=picture';
import mvp2026 from '../../images/2026/mvp.jpg?w=480;800;1200;1600&format=avif;webp;jpg&as=picture';
import foodTable2026 from '../../images/2026/food_table.jpg?w=480;800;1200;1600&format=avif;webp;jpg&as=picture';
import pantryDropoff2026 from '../../images/2026/pantry_dropoff.jpg?w=480;800;1200;1600&format=avif;webp;jpg&as=picture';
import pantryScale2026 from '../../images/2026/pantry_scale.jpg?w=480;800;1200;1600&format=avif;webp;jpg&as=picture';
import poster2026 from '../../images/2026/poster.jpg?w=480;800;1093&format=avif;webp;jpg&as=picture';

// `pos` is the object-position that keeps the faces in frame when the photo is cropped
export const photos = {
  team2026: {
    pic: team2026,
    year: '2026',
    title: 'Team photo',
    caption: 'Both teams on the ice after the 2026 game',
    alt: 'Hockey Ends Hunger 2026 players from both teams, in white and blue jerseys, posing together at centre ice after the game',
    pos: '50% 62%',
  },
  mvp2026: {
    pic: mvp2026,
    year: '2026',
    title: 'Player of the Game',
    caption: 'The game MVP with the Player of the Game plaque, the Frank Antonini Memorial Award',
    alt: 'Four men at the after party, one holding the Player of the Game plaque, the Frank Antonini Memorial Award',
    pos: '50% 40%',
  },
  foodTable2026: {
    pic: foodTable2026,
    year: '2026',
    title: 'Food drive table',
    caption: 'The food drive table at the rink, surrounded by donations',
    alt: 'Volunteers behind the 2026 food drive table at the Aurora Recreation Complex, with bags of donated food in front and an Aurora Food Pantry donation sign',
    pos: '50% 55%',
  },
  pantryDropoff2026: {
    pic: pantryDropoff2026,
    year: '2026',
    title: 'Delivered',
    caption: 'Pallets of donations at the Aurora Food Pantry',
    alt: 'Two pallets stacked with cans, boxes and bags of donated food in the Aurora Food Pantry warehouse, under a thank-you sign',
    pos: '50% 60%',
  },
  pantryScale2026: {
    pic: pantryScale2026,
    year: '2026',
    title: 'Weighed in',
    caption: 'Weighing the 2026 donations at the Aurora Food Pantry',
    alt: 'Four men beside pallets of donated food and a pallet scale at the Aurora Food Pantry',
    pos: '50% 50%',
  },
  groupIce2025: {
    pic: groupIce2025,
    year: '2025',
    title: 'Team photo',
    caption: 'Both teams on the ice after the 2025 game',
    alt: 'Hockey Ends Hunger 2025 players from both teams posing together on the ice after the charity game',
    pos: '50% 55%',
  },
  faceoff2025: {
    pic: faceoff2025,
    year: '2025',
    title: 'Ceremonial faceoff',
    caption: 'Local officials drop the first puck in 2025',
    alt: 'Ceremonial faceoff with local officials and both teams at the 2025 Hockey Ends Hunger game',
    pos: '50% 50%',
  },
  foodBins2025: {
    pic: foodBins2025,
    year: '2025',
    title: 'Delivered',
    caption: 'Three full bins dropped off at the Aurora Food Pantry',
    alt: 'Three volunteers behind wire bins full of donated food at the Aurora Food Pantry warehouse',
    pos: '50% 55%',
  },
  foodTable2025: {
    pic: foodTable2025,
    year: '2025',
    title: 'Food drive table',
    caption: 'Volunteers behind the 2025 donation table',
    alt: 'Volunteers standing behind the 2025 food drive table with boxes and bags of donated food in front of them',
    pos: '50% 40%',
  },
  mayorFood2025: {
    pic: mayorFood2025,
    year: '2025',
    title: 'Food drive',
    caption: 'Bags and boxes of donations collected at the rink',
    alt: 'Two players and a local official holding pucks behind rows of donated groceries in bags and crates',
    pos: '50% 35%',
  },
  raffle2025: {
    pic: raffle2025,
    year: '2025',
    title: 'Raffle prizes',
    caption: 'Raffle prizes at the 2025 after party',
    alt: 'Table of raffle prizes at the 2025 after party, including Maple Leafs tickets and gift baskets',
    pos: '50% 60%',
  },
  team2024: {
    pic: team2024,
    year: '2024',
    title: 'Team photo',
    caption: 'Players, officials and volunteers after the 2024 game',
    alt: 'Hockey Ends Hunger 2024 team photo on the ice with players, a local official and volunteers',
    pos: '50% 50%',
  },
  trio2024: {
    pic: trio2024,
    year: '2024',
    title: 'Before puck drop',
    caption: 'Three players in the Hockey Ends Hunger white jerseys',
    alt: 'Three players in white Hockey Ends Hunger jerseys with blue maple leaf crests in the arena hallway',
    pos: '50% 35%',
  },
  faceoff2024: {
    pic: faceoff2024,
    year: '2024',
    title: 'Ceremonial faceoff',
    caption: 'The first puck of the 2024 game',
    alt: 'Ceremonial faceoff at the 2024 Hockey Ends Hunger game with both teams lined up behind',
    pos: '50% 60%',
  },
  volunteers2024: {
    pic: volunteers2024,
    year: '2024',
    title: 'Food drive table',
    caption: 'Volunteers collecting donations in 2024',
    alt: 'Five Hockey Ends Hunger volunteers in grey hoodies behind the 2024 food drive table',
    pos: '50% 40%',
  },
};

export const poster = {
  pic: poster2026,
  alt: 'Poster for the 4th annual Hockey Ends Hunger food drive, charity game and after party on Saturday, November 28, 2026',
};

export const gallery2026 = ['team2026', 'foodTable2026', 'pantryDropoff2026', 'pantryScale2026', 'mvp2026'].map((k) => photos[k]);
export const gallery2025 = ['groupIce2025', 'faceoff2025', 'mayorFood2025', 'foodTable2025', 'foodBins2025', 'raffle2025'].map((k) => photos[k]);
export const gallery2024 = ['faceoff2024', 'team2024', 'trio2024', 'volunteers2024'].map((k) => photos[k]);

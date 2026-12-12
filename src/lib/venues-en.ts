/**
 * Textes anglais des fiches lieux (site en /en, 9 déc. 2026).
 * Même ordre que dans venues.ts : espaces, menus et photos dans l'ordre de la fiche française.
 * Une info qui change en français doit aussi changer ici.
 */
export type VenueEn = {
  type: string;
  accroche: string;
  description: string;
  espaces: string[];
  menus: { nom: string; detail: string }[];
  /** Textes alternatifs des photos, dans l'ordre de `photos`. */
  photos: string[];
  couverture?: string;
  horaires?: string;
};

export const VENUES_EN: Record<string, VenueEn> = {
  "l-odeon": {
    type: "Brasserie",
    accroche: "A grand brasserie to book in full or room by room.",
    description:
      "Banquettes, mirrors and long tables: a brasserie made for birthdays and company dinners alike. Book the whole place for the evening, or the upstairs room for smaller groups.",
    espaces: ["Main dining room", "Upstairs lounge"],
    menus: [
      { nom: "Brasserie menu", detail: "Starter, main, dessert, aperitif included" },
      { nom: "Prestige menu", detail: "Four courses, wine pairing" },
    ],
    couverture: "L'Odéon's dining room set for dinner, stone wall and vintage posters",
    photos: [
      "Guests around a long table at L'Odéon, wine and starters to share",
      "Ravioli in broth with fresh chives at L'Odéon",
      "Homemade pâté en croûte and pickles at L'Odéon",
      "Green asparagus and shoots on slate at L'Odéon",
      "Friends sharing a meal at L'Odéon, glasses of white wine",
    ],
  },
  mu: {
    type: "Restaurant",
    accroche: "A chef's table for more intimate private dinners.",
    description:
      "A cosy dining room and seasonal cooking. Ideal for a team dinner or a birthday among close friends.",
    espaces: ["Whole restaurant"],
    menus: [
      { nom: "Tasting menu", detail: "Five courses, served to the whole table" },
      { nom: "Cocktail dinner", detail: "Twelve bites per person" },
    ],
    photos: [
      "MÙ's dining room, tables set and orange armchairs",
      "MÙ's dining room, orchids and orange armchairs",
      "Long candlelit table set at MÙ",
      "Plated cut of beef at MÙ",
      "MÙ's chef in the kitchen",
      "Scallops and edible flowers at MÙ",
    ],
  },
  alma: {
    type: "Restaurant",
    accroche: "Peruvian sharing plates, a long pisco bar and a secret speakeasy.",
    description:
      "On rue Henri-Blanvalet in Eaux-Vives, chef César Ortiz cooks Peruvian food with South American and Japanese influences: ceviches, tiraditos and lomo saltado, served in the middle of the table to share. There's a long bar devoted to pisco sours and South American spirits, a terrace and, behind a secret door, Cobá, a mezcal and tequila speakeasy you can book with its own bartender. At Alma, there's always something going on.",
    espaces: ["Restaurant and bar", "Cobá, mezcal and tequila speakeasy"],
    menus: [
      { nom: "Lunch menu", detail: "Empanadas, guacamole, ceviche clásico, lomo saltado and dessert, to share" },
      { nom: "Cocktail dinner", detail: "Bowls and bites to nibble, served on trays or as a buffet" },
      { nom: "Group menus", detail: "Three sharing menus, from ceviches to hamachi tiradito" },
      { nom: "All-inclusive menus", detail: "Signature cocktail, wine package, water and coffee included" },
    ],
    photos: [
      "Alma's dining room: lit bar, golden pendant lights and rattan chairs",
      "Guests raising a toast around a full table at Alma",
      "Scallops in the shell shared at the table at Alma",
      "Friends laughing at the table at Alma",
      "A waiter presenting dishes to a table at Alma",
      "Shared table from above, dishes and cocktails at Alma",
    ],
  },
  "la-chaumiere": {
    type: "Restaurant",
    accroche: "A country setting for big receptions.",
    description:
      "The place for big occasions: a garden, several rooms and a team used to receptions. For company dinners, birthdays and big celebrations.",
    espaces: ["Main hall", "Garden (in season)"],
    menus: [
      { nom: "Reception menu", detail: "Aperitif, three courses, dessert" },
      { nom: "Party buffet", detail: "Hot and cold stations, desserts" },
    ],
    photos: [
      "La Chaumière's bright dining room, tables set facing the garden",
      "Long table set for a private reception at La Chaumière",
      "Orange banquettes and a set table at La Chaumière",
      "Glasses of red wine and a cut of meat served at La Chaumière",
      "Grilled meat sliced on a board at La Chaumière",
      "Fine-dining plate at La Chaumière",
    ],
  },
  "le-patio": {
    type: "Restaurant",
    accroche: "Exposed stone, glass chandeliers and a cocktail bar.",
    description:
      "Stone walls, glass chandeliers, forest-green armchairs and a big cocktail bar: the whole restaurant can be booked for big nights out.",
    espaces: ["The restaurant"],
    menus: [{ nom: "Cocktail dinner", detail: "Savoury and sweet bites, two drinks" }],
    photos: [
      "Le Patio's bar and dining room, green armchairs and pendant lights",
      "Le Patio's dining room set for dinner, stone walls and glass chandelier",
      "Sauce poured at the table over roast poultry at Le Patio",
      "Crayfish and vegetables with sauce at Le Patio",
      "Truffle dish with foam at Le Patio",
    ],
  },
  "le-patio-private": {
    type: "Private lounge",
    accroche: "A midnight-blue lounge, wine cellar and fireplace, all to yourselves.",
    description:
      "Le Patio's private lounge: midnight-blue velvet armchairs, a glass-walled wine cellar and a fireplace. Ideal for intimate tables, business dinners and small birthday parties.",
    espaces: ["The Private"],
    menus: [],
    photos: [
      "Le Patio Private: set table, midnight-blue armchairs and white flowers",
      "Le Patio Private: round table and blue tableware",
      "Le Patio Private's lounge, fireplace, candles and velvet armchair",
      "Le Patio Private's lounge and its glass-walled wine cellar",
    ],
  },
  "les-trois-verres": {
    type: "Restaurant",
    accroche: "Refined Italian food and a 240-wine cellar, a stone's throw from Victoria Hall.",
    description:
      "On rue Hornung, between the banking district and the theatres, a smart Italian bistro with its own wine library. Exposed stone, parquet floors, big bay windows and three Murano glass chandeliers, including a one-off piece with 2,000 hand-blown ornaments. Chef Daniele Piccinini cooks seasonal bistronomy, and the cellar lines up more than 240 wines from Italy, Switzerland and France. Seated lunch or dinner, cocktail party with or without a dance floor: the events team looks after you until the last guest leaves.",
    espaces: ["Main dining room", "Bar", "Terrace, open all year round"],
    menus: [
      { nom: "Cocktail party", detail: "From 20 people: hot and cold bites, savoury and sweet, plus a selection of drinks" },
      { nom: "Sit-down meal", detail: "From 16 people: 3, 4 or 5-course or bespoke menu, birthday cake and drinks" },
    ],
    horaires: "Monday to Wednesday 8 am to midnight, Thursday until 1 am, Friday and Saturday until 2 am",
    photos: [
      "Les Trois Verres' dining room, chandelier, stone walls and a large logo fresco",
      "Table set at Les Trois Verres, dishes and glasses of wine",
      "Truffle grated over fried eggs at Les Trois Verres",
      "Chocolate fondant, cream and cherries at Les Trois Verres",
      "The bar and chandeliers at Les Trois Verres",
    ],
  },
  "ciro-trattoria": {
    type: "Trattoria",
    accroche: "A trattoria for big Italian-style tables.",
    description:
      "Fresh pasta, antipasti to share and a family feel: a place for birthdays and company dinners.",
    espaces: ["Small room", "Large room"],
    menus: [{ nom: "Trattoria menu", detail: "Antipasti to share, pasta, dessert" }],
    photos: [
      "Ciro Trattoria's bright dining room, white tablecloths and sage-green chairs",
      "Ciro Trattoria's stone room, leather banquette",
      "Mushroom ravioli at Ciro Trattoria",
      "Paccheri with pesto served at the table at Ciro Trattoria",
      "Gnocchi and parmesan at Ciro Trattoria",
    ],
  },
  "ciro-pizzeria": {
    type: "Pizzeria",
    accroche: "Neapolitan pizza and a laid-back evening.",
    description:
      "The wood-fired oven at the heart of the party: ideal for a birthday, a hen party or a no-fuss team night out.",
    espaces: ["Whole restaurant"],
    menus: [{ nom: "Pizza night", detail: "Antipasti, all-you-can-eat pizza, dessert" }],
    photos: [
      "Ciro Pizzeria's dining room, green tiles and set tables",
      "Banquette and green chairs along Ciro Pizzeria's dining room",
      "Ciro Pizzeria's wood-fired oven",
      "Neapolitan pizzas fresh out of the oven at Ciro Pizzeria",
      "Pizzas, antipasti and spritz on a table at Ciro Pizzeria",
    ],
  },
  "creperie-du-molard": {
    type: "Crêperie",
    accroche: "Buckwheat galettes and Breton cider, right in the centre of Geneva.",
    description:
      "At Rue Neuve-du-Molard 19, a bright Breton crêperie in the heart of the Rues Basses: big shop windows, a long leather banquette, wooden tables and a terrace outside. 100% buckwheat gluten-free galettes, Breton crêpes with homemade salted butter caramel, Breton cider and Geneva wines. 40 seats inside and 40 on the terrace, for a birthday, a team meal or a hen or stag party with a twist. Vegetarian, vegan and halal options.",
    espaces: ["Indoor dining room", "Terrace"],
    menus: [
      { nom: "Group menu (20 guests and more)", detail: "A gluten-free buckwheat galette, a sweet Breton crêpe and a drink of your choice: Breton cider, Geneva wine, craft apple juice or lemonade" },
      { nom: "Fewer than 20 guests", detail: "À la carte" },
    ],
    photos: [
      "The dining room at Crêperie du Molard, leather banquette, wooden tables and big windows",
      "Buckwheat galettes with salmon and pesto, bowls of cider, at Crêperie du Molard",
    ],
  },
  "le-bolero": {
    type: "Bistro",
    accroche: "Mediterranean food, cocktails and tapas in Versoix.",
    description:
      "A warm Mediterranean bistro in Versoix that you can book in part or in full. Four moods: the Musica space with its wine barrels, the Dolce Vita space with high tables, the designer Mangia bene dining room and the Solaire terrace lined with citrus trees. Up to 90 guests seated, 200 for a cocktail party and 300 on the terrace. Cocktail packages, set menus, buffets and live food stations (oyster bar, Iberian ham carving, pasta tossed in a parmesan wheel), or a bespoke package. Reachable by train (CFF and Léman Express), with a large underground car park.",
    espaces: [
      "Whole restaurant",
      "Musica space (wine barrels)",
      "Dolce Vita space (high tables)",
      "Mangia bene dining room",
      "Solaire terrace",
    ],
    menus: [
      { nom: "Cocktail parties", detail: "10, 15 or 20 pieces: Mediterranean bites, seafood, mini desserts" },
      { nom: "Party menus", detail: "Riviera, Costa Azzurra or Mare Nostrum, Le Boléro's signature" },
      { nom: "Buffets", detail: "Antipasti, burrata, grills, risotto, oyster bar, homemade desserts" },
      { nom: "Afterwork", detail: "Charcuterie board and 3 to 12 cocktail pieces chosen by the chef" },
    ],
    horaires: "Monday to Saturday, lunchtime (until 4.30 pm) or evening (until 2 am). On Sundays, whole-venue bookings only",
    photos: [
      "Le Boléro's dining room, long high tables, pendant lights and flowers",
      "High tables by Le Boléro's bay windows",
      "Fried squid, panisse and a glass of white at Le Boléro",
      "Board of bruschetta with tomato, burrata and pesto at Le Boléro",
      "Hummus and toasted bread crisps at Le Boléro",
      "Burger, fries and draught beer at Le Boléro",
    ],
  },
  fresha: {
    type: "Restaurant",
    accroche: "Restaurant, pizzeria, bar and coffee shop: six spaces to book.",
    description:
      "On route de Saint-Julien, a big, bright venue bringing together a restaurant, pizzeria, bar, healthy counter and coffee shop, with two terraces. 390 m² indoors, 350 m² outside, up to 550 guests. The six spaces can be booked together or separately, from 20 people: a private lounge for a meeting, a terrace for a walking buffet, the bar and its lounge corner for drinks, the main room for a seated dinner or a cocktail party with a dance floor. An events team handles everything, from set design to entertainment.",
    espaces: [
      "Restaurant dining room (130 m²)",
      "Large terrace (260 m²)",
      "Fresha lounge (88 m²)",
      "Bar (90 m²)",
      "Small terrace (89 m²)",
      "Coffee shop (80 m²)",
    ],
    menus: [
      { nom: "Cocktail party", detail: "From 20 people: savoury and sweet bites, sharing plates and drinks" },
      { nom: "Sit-down meal", detail: "From 15 people: 3, 4 or 5-course or bespoke menu, with drinks" },
    ],
    horaires: "Every day from 8 am to midnight, hours can be adjusted on request",
    photos: [
      "Fresha's big, bright dining room, set tables and bay windows",
      "Fresha's dining room, blue banquettes and a bonsai by the bay windows",
      "Blue velvet banquettes and a green wall at Fresha",
      "Banquette corner, stone wall and green wall at Fresha",
      "Long tables set in Fresha's dining room",
    ],
  },
  silex: {
    type: "Restaurant",
    accroche: "A polished table for the dinners that matter.",
    description: "An intimate dining room for business dinners and small birthday parties.",
    espaces: ["Whole restaurant"],
    menus: [{ nom: "Tasting menu", detail: "Five courses, wine pairing optional" }],
    photos: [
      "Orange velvet banquette and a wall of bottles at Silex",
      "Table set in front of Silex's orange banquette",
      "Sliced beef with sauce at Silex",
      "Grilled meat and chimichurri on a board at Silex",
      "Board of meat, sauce and red wine at Silex",
      "Knife on the board engraved with Silex's name",
    ],
  },
  "kiosque-des-bastions": {
    type: "Café",
    accroche: "A pavilion in the heart of Parc des Bastions.",
    description:
      "A terrace under the trees and a glass-walled dining room: for brunches, birthdays and company drinks.",
    espaces: ["Dining room", "Terrace (in season)"],
    menus: [{ nom: "Drinks in the park", detail: "Sharing boards, savoury bites, drinks" }],
    photos: [
      "The Kiosque des Bastions pavilion and its chandeliers, in the heart of the park",
      "Sharing table at the Kiosque des Bastions, dishes and a glass of white",
      "Beetroot, citrus and fennel at the Kiosque des Bastions",
      "Scallop carpaccio at the Kiosque des Bastions",
      "Spinach, radish and hazelnut salad at the Kiosque des Bastions",
      "The tree-lined path of Parc des Bastions in autumn",
    ],
  },
  wynwood: {
    type: "Cocktail bar",
    accroche: "Cocktails, neon lights and a private lounge.",
    description:
      "At rue Dancet 17, a warm cocktail bar: a big room with high tables, a brick-walled room, a private lounge around a large wooden table and a neon-lit bar. House cocktails and sharing boards.",
    espaces: ["Main room (high tables)", "Brick room", "Private lounge"],
    menus: [],
    photos: [
      "The Wynwood's main room, high tables and leather stools",
      "The Wynwood's private lounge, big wooden table and a bike on the wall",
      "The Wynwood's brick-walled room",
      "The Wynwood's bar, neon lights and bottles",
      "Charcuterie board and cocktails at the Wynwood",
      "House cocktail with flowers and citrus at the Wynwood",
    ],
  },
};

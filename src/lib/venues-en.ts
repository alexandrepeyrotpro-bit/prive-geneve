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
  "la-cantine-des-commercants": {
    type: "Bistro",
    accroche: "Seasonal Basque bistronomy, listed in the Michelin Guide.",
    description:
      "At Boulevard Carl-Vogt 29, Didier and Nathalie Taraud have made La Cantine des Commerçants a Basque-spirited bistro: generous, refined seasonal bistronomy from local suppliers, listed in the Michelin Guide for several years and selected in the guide to Switzerland's best restaurants. Big shop windows, a giant clock, wooden tables and red-striped Basque table linen. Up to 100 guests in the dining room and 40 on the terrace, seated or standing, for a full or partial private hire: business lunches, company dinners, birthdays or family celebrations.",
    espaces: ["Dining room", "Terrace"],
    menus: [
      { nom: "Group menus", detail: "Up to CHF 110 depending on the package. One menu for the whole table from 10 guests" },
      { nom: "Lunch set menu", detail: "At lunchtime, Tuesday to Saturday" },
      { nom: "Evening menus", detail: "Bistronomy inspired by the Basque Country" },
    ],
    horaires: "Tuesday to Saturday, lunch and dinner. Sundays and Mondays on request",
    photos: [
      "Large table set with red glasses and grey armchairs in La Cantine des Commerçants' dining room",
      "Table service in front of the giant clock at La Cantine des Commerçants",
      "Seasonal sharing dishes and red wine on a wooden table at La Cantine des Commerçants",
      "The bright dining room and its big windows on Boulevard Carl-Vogt",
      "Bistronomy plate and a bunch of flowers at La Cantine des Commerçants",
      "Dinner with friends, colourful plates and red-striped Basque table linen",
    ],
  },
  "le-23": {
    type: "Cocktail bar and restaurant",
    accroche: "Cocktails and homemade food in dim light, by the Rhône.",
    description:
      "At Rue de la Coulouvrenière 23, a stone's throw from the Rhône, Le 23 is a cocktail bar and restaurant opened in 2015 by three friends. An intimate, festive mood, dim lights, carefully chosen cocktails and wines, and homemade seasonal food to share or plated. The team hosts aperitif dinners, seated meals, tastings, corporate evenings, birthdays and product launches, with a private space, and can provide a photobooth, projector, sound system and microphone.",
    espaces: ["Private space"],
    menus: [
      { nom: "Aperitif dinner", detail: "Homemade bites and cocktails, with music" },
      { nom: "Seated meal", detail: "Starter, main and dessert, for a company dinner or a celebration" },
    ],
    photos: [
      "Dinner with friends at Le 23, sharing plates, wine and candles",
      "Drinks with friends at Le 23, spritz on a high table",
      "Hanging bulbs and a large mirror in Le 23's dining room",
      "Red mint cocktail on a black background at Le 23",
      "Plating starters in the kitchen at Le 23",
    ],
  },
  bloom: {
    type: "Florist café and bar",
    accroche: "A florist café where you have drinks surrounded by flowers.",
    description:
      "At Boulevard Georges-Favon 22, between the Plainpalais plain and the banking district, Bloom brings together a florist, a café and a bar in a beautiful shopfront: marble counter, staircase and fresh flowers everywhere. Specialty coffee and pastries in the morning, a short menu at lunch, classic cocktails for flowery drinks in the evening. From the same team as Le 23, for a birthday, team drinks or a hen party in full bloom.",
    espaces: ["The shopfront (café, bar and florist)"],
    menus: [],
    photos: [
      "Bloom's marble counter, bar stools and staircase",
      "Spritz and white wine among the flowers at Bloom",
      "Bunches of fresh flowers on a table at Bloom",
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
      "At rue Dancet 17, a warm cocktail bar: a big room with high tables, a brick-walled room, a private lounge around a large wooden table and a neon-lit bar. Up to 100 guests inside, seated or standing, with a preference for a standing cocktail dinner. In summer, the terrace holds around sixty guests. House cocktails and sharing boards.",
    espaces: ["The whole inside (main room, brick room, bar)", "Private lounge", "Terrace (in summer)"],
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
  "baton-rouge": {
    type: "Cocktail bar and club",
    accroche: "Cocktails, Italian-style sushi and a basement club all to yourselves.",
    description:
      "At Boulevard Georges-Favon 14, Bâton-Rouge is a cocktail bar that turns into a dance bar as the night goes on. For your event, the basement club is yours from 6 pm to midnight, from 30 guests and with no hire fee: signature cocktails, Rollini (Italian-style sushi with mortadella and pistachio or truffled ham), artisan focaccias and sharing boards, with the music of your choice. At midnight the club opens to the public and your guests can keep partying until closing time, with 20% off drinks from the menu. Vegetarian and alcohol-free options in every package. Ideal for a company party, a birthday or a hen or stag night.",
    espaces: ["The basement club (bar, dance floor and banquettes)"],
    menus: [
      {
        nom: "Classic package",
        detail:
          "One cocktail, beer or glass of wine per guest, wine to share, Rollini, arancinetti, focaccias and Italian cheese and charcuterie boards. CHF 1,500 for 30 guests",
      },
      {
        nom: "Premium package",
        detail:
          "Welcome prosecco, two cocktails per guest, wine, a round of shots, Rollini, involtini, focaccias and Sicilian cannoli, private DJ. CHF 3,000 for 30 guests",
      },
      {
        nom: "Signature package",
        detail:
          "Welcome champagne, three cocktails per guest, wine, unlimited soft drinks, shots, cheese and charcuterie platters, Rollini, focaccias, Italian desserts, private DJ and a dedicated team. CHF 4,500 for 30 guests",
      },
    ],
    horaires:
      "Every evening from 6 pm to midnight, from 30 guests. At midnight the club opens to the public and your guests can stay until closing time",
    photos: [
      "The bar of Bâton-Rouge's basement club, lit-up bottles and a red-lined counter",
      "Bâton-Rouge's dance floor and its red neon sign",
      "Red velvet banquettes and tables under Bâton-Rouge's purple lights",
    ],
  },
  "la-maison-d-asie": {
    type: "Vietnamese restaurant",
    accroche: "Traditional, homemade Vietnamese cooking since 2001.",
    description:
      "In the heart of the Servette district, a few minutes from Cornavin station, La Maison d'Asie has been taking its guests to Vietnam since 2001: phở, bún, summer rolls, spring rolls and grilled dishes, made with fresh produce (certified Fait Maison). Green banquettes, glass pendant lights and Vietnamese portraits on the walls, with a terrace in fine weather. A small 15-seat room by the bar and a large 45-seat room: depending on the size of your group, the restaurant can be booked out or set up a separate corner. Ideal for a team meal, a birthday or a family celebration.",
    espaces: ["Small room by the bar", "Main dining room"],
    menus: [{ nom: "The menu", detail: "Phở, bún, rolls, steamed dumplings, grilled and stir-fried dishes" }],
    horaires: "Every day from 11:30 am to 10:30 pm",
    photos: [
      "La Maison d'Asie's dining room, green banquettes, glass pendant lights and Vietnamese portraits",
      "Phở, rolls, salads and Vietnamese dishes on a large table",
      "La Maison d'Asie's terrace, parasols and green planters in the sun",
      "Green chairs, an orchid and paintings of Vietnamese women at La Maison d'Asie",
      "Three plates of rice vermicelli, grilled meat, fresh herbs and nuoc mam sauce",
    ],
  },
  amarante: {
    type: "Vegetarian restaurant",
    accroche: "Seasonal vegetarian cooking in the heart of the Botanical Garden.",
    description:
      "In the heart of Geneva's Botanical Garden, a stone's throw from the international district, Amarante welcomes groups for team drinks, a company dinner, a birthday or a wedding. The cooking is entirely vegetarian, with menus that follow the seasons and the harvests of local producers, and vegan options on request. To drink: Geneva-only wines, local beers and homemade sodas. The dining room and both terraces are on one level, and the terraces are equipped to withstand showers. In the evening, the restaurant can be booked out with music and dancing until 2 am, subject to the Garden's approval.",
    espaces: ["The dining room", "The terraces"],
    menus: [
      { nom: "Aperitif", detail: "From 3 bites per guest, when booking out the venue" },
      { nom: "Standing dinner", detail: "From 6 bites per guest for a full meal, up to 14 different savoury and sweet, hot and cold bites" },
      { nom: "Seated meal", detail: "Tailor-made menu of 3 to 6 courses, sharing dishes, buffet or live cooking stations" },
    ],
    horaires: "In the evening, private hire with music and dancing until 2 am (subject to the Garden's approval)",
    photos: [
      "Amarante's terrace under parasols, among the lawns of the Botanical Garden",
      "Amarante's dining room, green sofa, bird prints and a bouquet of dried grasses",
      "Evening drinks reception on Amarante's lit-up terrace",
      "Deckchairs and parasols by the vegetable garden, overlooking the Botanical Garden",
      "Seasonal vegetarian plate, roasted cauliflower and edible flowers",
      "Chocolate and hazelnut cake, red berries and cream at Amarante",
    ],
  },
};

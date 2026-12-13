import type { Langue } from "./i18n";

/**
 * Pages d'occasion (SEO, 12 déc. 2026) : une page par type de fête, pour répondre aux recherches
 * du type « privatiser un restaurant pour un anniversaire à Genève ».
 * Règles du site : vouvoiement, ton léger, pas de prix, pas de délai de réponse promis,
 * aucune capacité ni information de lieu inventée (les lieux affichés viennent de VENUES).
 */

type Texte = {
  /** Balise title (< 60 caractères hors « | Tchintchin »). */
  titre: string;
  /** Meta description, 120 à 160 caractères. */
  description: string;
  h1: string;
  intro: string;
  /** Fil d'Ariane et liens. */
  court: string;
  sections: { titre: string; texte: string }[];
  faq: { q: string; r: string }[];
};

export type PageOccasion = {
  /** Slug de l'URL (/occasions/<slug>). */
  slug: string;
  /** Occasion présélectionnée dans le formulaire (slug de OCCASIONS). */
  occasion: string;
  image: string;
  fr: Texte;
  en: Texte;
};

export const PAGES_OCCASIONS: PageOccasion[] = [
  {
    slug: "anniversaire",
    occasion: "anniversaire",
    image: "/ambiance/amies-a-table.jpg",
    fr: {
      titre: "Privatiser un restaurant pour un anniversaire à Genève",
      description:
        "30 ans, 40 ans ou 60 ans de maman : trouvez un restaurant ou un bar à privatiser à Genève pour votre anniversaire. Demande gratuite et sans engagement.",
      h1: "Fêter son anniversaire dans un restaurant privatisé à Genève",
      intro:
        "Votre salon a déjà donné. Pour un anniversaire, rien ne vaut une table rien qu'à vous, une équipe qui s'occupe de tout et zéro vaisselle le lendemain. Décrivez la fête, les lieux de notre sélection vous répondent avec une offre.",
      court: "Anniversaire",
      sections: [
        {
          titre: "Une salle, une terrasse ou tout le restaurant",
          texte:
            "Selon le nombre d'invités, vous pouvez réserver un espace privatif, une grande tablée ou le lieu entier. Indiquez le nombre d'invités et l'ambiance voulue (dîner assis, apéro dînatoire, soirée qui finit tard) : on vous met en relation avec les lieux qui s'y prêtent.",
        },
        {
          titre: "Gâteau, DJ, décoration : dites-le tout de suite",
          texte:
            "Gâteau d'anniversaire, playlist ou DJ, micro pour les discours, décoration, photographe : dites-nous ce dont vous avez besoin dans votre message. Les lieux vous diront ce qu'ils proposent et ce que vous pouvez apporter.",
        },
        {
          titre: "Un budget par personne, pas de mauvaise surprise",
          texte:
            "Donnez une fourchette de budget par personne, même approximative. Les lieux vous répondent avec une offre adaptée (menu, boissons, horaires), et vous comparez tranquillement avant de dire oui.",
        },
      ],
      faq: [
        {
          q: "Combien coûte une demande sur Tchintchin ?",
          r: "Rien. La demande est gratuite et sans engagement : vous recevez des offres des lieux et vous choisissez, ou pas.",
        },
        {
          q: "Peut-on privatiser un restaurant pour un petit groupe ?",
          r: "Oui. Selon les lieux, un salon ou une grande table suffit pour un petit groupe, et d'autres se privatisent en entier pour les grandes fêtes. Indiquez le nombre d'invités, même approximatif.",
        },
        {
          q: "Combien de temps à l'avance faut-il réserver ?",
          r: "Le plus tôt possible, surtout pour un vendredi ou un samedi soir : quelques semaines d'avance vous laissent plus de choix.",
        },
        {
          q: "Peut-on apporter son propre gâteau ?",
          r: "Cela dépend du lieu : certains l'acceptent, d'autres préfèrent le préparer eux-mêmes. Précisez-le dans votre demande, la réponse viendra avec l'offre.",
        },
      ],
    },
    en: {
      titre: "Book a restaurant for a birthday party in Geneva",
      description:
        "A 30th, a 40th or mum's 60th: find a restaurant or bar to book in Geneva for your birthday party. Free, no-strings request.",
      h1: "Celebrate your birthday in a private restaurant in Geneva",
      intro:
        "Your living room has done its bit. For a birthday, nothing beats a table all to yourselves, a team that takes care of everything and no washing-up the next day. Tell us about the party and the venues in our selection reply with an offer.",
      court: "Birthday",
      sections: [
        {
          titre: "A room, a terrace or the whole place",
          texte:
            "Depending on your guest list, you can book a private room, a long table or the entire venue. Tell us how many guests and the vibe you want (seated dinner, drinks and nibbles, a late night) and we put you in touch with the venues that fit.",
        },
        {
          titre: "Cake, DJ, decorations: say so upfront",
          texte:
            "Birthday cake, a playlist or a DJ, a mic for speeches, decorations, a photographer: mention what you need in your message. Venues will tell you what they offer and what you can bring.",
        },
        {
          titre: "A budget per person, no nasty surprises",
          texte:
            "Give a rough budget per person. Venues reply with an offer that fits (menu, drinks, timings) and you compare at your leisure before saying yes.",
        },
      ],
      faq: [
        {
          q: "How much does a request on Tchintchin cost?",
          r: "Nothing. The request is free and without commitment: you get offers from venues and you choose, or not.",
        },
        {
          q: "Can you book a restaurant for a small group?",
          r: "Yes. Depending on the venue, a private room or a long table works for a small group, and others can be booked entirely for big parties. Give a guest count, even a rough one.",
        },
        {
          q: "How far ahead should you book?",
          r: "As early as you can, especially for a Friday or Saturday night: a few weeks' notice gives you more choice.",
        },
        {
          q: "Can you bring your own cake?",
          r: "It depends on the venue: some allow it, others prefer to make it themselves. Mention it in your request and the answer will come with the offer.",
        },
      ],
    },
  },
  {
    slug: "repas-entreprise",
    occasion: "entreprise",
    image: "/ambiance/chef.jpg",
    fr: {
      titre: "Repas d'entreprise et fête de fin d'année à Genève",
      description:
        "Repas d'équipe, soirée de fin d'année, pot de départ ou séminaire : privatisez un restaurant ou un bar à Genève. Demande gratuite et sans engagement.",
      h1: "Privatiser un restaurant pour un repas d'entreprise à Genève",
      intro:
        "Soirée de fin d'année, pot de départ, lancement de produit ou simple dîner d'équipe : trouvez le lieu qui fera dire « on refait ça l'an prochain ». Une seule demande, et les lieux de notre sélection vous répondent avec une offre.",
      court: "Repas d'entreprise",
      sections: [
        {
          titre: "Du déjeuner d'équipe à la grande soirée",
          texte:
            "Un salon privatif pour un déjeuner de direction, une grande tablée pour l'équipe, ou tout le restaurant pour la soirée de fin d'année : indiquez le format et le nombre de personnes, on s'occupe de trouver les lieux qui conviennent.",
        },
        {
          titre: "Micro, écran, DJ : tout se demande",
          texte:
            "Discours du patron, vidéo de l'année, DJ pour la suite : précisez dans votre message les animations et le matériel dont vous avez besoin. Les lieux vous diront ce qu'ils ont sur place.",
        },
        {
          titre: "Une offre claire pour la compta",
          texte:
            "Donnez un budget par personne : les lieux vous répondent avec une offre détaillée (menu, boissons, horaires) que vous pouvez comparer et faire valider sans y passer la semaine.",
        },
      ],
      faq: [
        {
          q: "La demande est-elle payante pour l'entreprise ?",
          r: "Non. La demande est gratuite et sans engagement, et vous traitez ensuite directement avec le lieu choisi.",
        },
        {
          q: "Peut-on encore réserver pour une fête de fin d'année en décembre ?",
          r: "Décembre est la période la plus chargée : faites votre demande au plus vite, avec plusieurs dates possibles si vous le pouvez. Janvier est aussi une excellente option pour un repas de début d'année.",
        },
        {
          q: "Les lieux proposent-ils des menus de groupe ?",
          r: "Oui, la plupart ont des formules groupes ou banquets. Elles vous sont envoyées avec l'offre, selon votre budget et votre nombre d'invités.",
        },
        {
          q: "Peut-on organiser un séminaire ou une réunion avant le repas ?",
          r: "Certains lieux ont un espace calme avec écran pour une réunion avant le dîner. Précisez-le dans votre demande.",
        },
      ],
    },
    en: {
      titre: "Team dinners and Christmas parties in Geneva",
      description:
        "Team dinner, end-of-year party, leaving drinks or offsite: book a restaurant or bar in Geneva for your company event. Free, no-strings request.",
      h1: "Book a restaurant for a company dinner in Geneva",
      intro:
        "End-of-year party, leaving drinks, product launch or a simple team dinner: find the venue that makes everyone say \"let's do it again next year\". One request, and the venues in our selection reply with an offer.",
      court: "Company dinner",
      sections: [
        {
          titre: "From team lunch to the big night out",
          texte:
            "A private room for a management lunch, a long table for the team, or the whole restaurant for the end-of-year party: tell us the format and headcount and we find the venues that fit.",
        },
        {
          titre: "Mic, screen, DJ: just ask",
          texte:
            "The boss's speech, the year-in-review video, a DJ for later: mention the entertainment and equipment you need in your message. Venues will tell you what they have on site.",
        },
        {
          titre: "A clear offer for accounts",
          texte:
            "Give a budget per person: venues reply with a detailed offer (menu, drinks, timings) that you can compare and get signed off without losing a week.",
        },
      ],
      faq: [
        {
          q: "Does the company pay for the request?",
          r: "No. The request is free and without commitment, and you then deal directly with the venue you choose.",
        },
        {
          q: "Can you still book an end-of-year party in December?",
          r: "December is the busiest month: send your request as soon as possible, with several possible dates if you can. January is also a great option for a new-year team dinner.",
        },
        {
          q: "Do venues offer group menus?",
          r: "Yes, most have group or banquet menus. They are sent with the offer, based on your budget and headcount.",
        },
        {
          q: "Can you hold a meeting before the dinner?",
          r: "Some venues have a quiet space with a screen for a meeting before dinner. Mention it in your request.",
        },
      ],
    },
  },
  {
    slug: "evjf-evg",
    occasion: "evjf-evg",
    image: "/ambiance/saint-jacques.jpg",
    fr: {
      titre: "EVJF et EVG à Genève : restaurants et bars à privatiser",
      description:
        "Enterrement de vie de jeune fille ou de garçon à Genève : apéro, dîner et soirée dans un restaurant ou un bar privatisé. Demande gratuite et sans engagement.",
      h1: "Un EVJF ou un EVG à Genève, dans un lieu rien qu'à vous",
      intro:
        "La future mariée ou le futur marié mérite mieux qu'une table coincée entre deux anniversaires. Apéro, dîner, soirée qui déborde : décrivez votre programme, les restaurants et bars de notre sélection vous répondent avec une offre.",
      court: "EVJF / EVG",
      sections: [
        {
          titre: "Apéro, dîner et soirée au même endroit",
          texte:
            "Pas envie de traverser la ville à quinze en tenue assortie ? Certains lieux enchaînent apéro, repas et soirée dansante. Dites-nous le programme, on trouve les lieux qui suivent le rythme.",
        },
        {
          titre: "Karaoké, DJ, photographe",
          texte:
            "Dites-nous dans votre message ce qui fera de la soirée un souvenir (ou un dossier) : karaoké, DJ, photobooth, photographe, décoration. Les lieux vous disent ce qui est possible chez eux.",
        },
        {
          titre: "Un budget par personne, pour une cagnotte sereine",
          texte:
            "Indiquez un budget par personne : vous recevez des offres claires, faciles à partager avec le groupe avant de valider.",
        },
      ],
      faq: [
        {
          q: "La demande est-elle gratuite ?",
          r: "Oui, gratuite et sans engagement. Vous recevez des offres des lieux et vous choisissez.",
        },
        {
          q: "Peut-on organiser un EVJF ou un EVG dans un bar à Genève ?",
          r: "Oui, notre sélection compte des bars à cocktails et des lieux festifs. Choisissez « Bar » ou « Festif » dans le type d'établissement du formulaire.",
        },
        {
          q: "Peut-on venir déguisés ?",
          r: "On n'a jamais vu un lieu refuser un voile ou une couronne. Pour les costumes plus ambitieux, précisez-le dans la demande.",
        },
        {
          q: "Combien de temps à l'avance réserver ?",
          r: "Quelques semaines avant si possible, surtout pour un samedi soir : les meilleures adresses partent vite.",
        },
      ],
    },
    en: {
      titre: "Hen and stag parties in Geneva: venues to book",
      description:
        "Hen or stag party in Geneva: drinks, dinner and a night out in a private restaurant or bar. Tell us your plan and get offers. Free, no-strings request.",
      h1: "A hen or stag party in Geneva, in a venue all to yourselves",
      intro:
        "The bride or groom-to-be deserves better than a table squeezed between two birthday parties. Drinks, dinner, a night that gets out of hand: tell us your plan and the restaurants and bars in our selection reply with an offer.",
      court: "Hen / stag party",
      sections: [
        {
          titre: "Drinks, dinner and party in one place",
          texte:
            "Don't fancy crossing town as a group of fifteen in matching outfits? Some venues go from drinks to dinner to dancing. Tell us the plan and we find the venues that keep up.",
        },
        {
          titre: "Karaoke, DJ, photographer",
          texte:
            "Tell us in your message what will make the night a memory (or evidence): karaoke, DJ, photo booth, photographer, decorations. Venues tell you what they can do.",
        },
        {
          titre: "A budget per person, for a stress-free kitty",
          texte:
            "Give a budget per person: you get clear offers that are easy to share with the group before you confirm.",
        },
      ],
      faq: [
        {
          q: "Is the request free?",
          r: "Yes, free and without commitment. You get offers from venues and you choose.",
        },
        {
          q: "Can you have a hen or stag party in a bar in Geneva?",
          r: "Yes, our selection includes cocktail bars and party venues. Pick \"Bar\" or \"Party vibe\" in the type of venue.",
        },
        {
          q: "Can we come in fancy dress?",
          r: "We've never seen a venue turn away a veil or a crown. For more ambitious costumes, mention it in the request.",
        },
        {
          q: "How far ahead should you book?",
          r: "A few weeks ahead if possible, especially for a Saturday night: the best spots go fast.",
        },
      ],
    },
  },
];

export function getPageOccasion(slug: string) {
  return PAGES_OCCASIONS.find((p) => p.slug === slug);
}

export function textePageOccasion(p: PageOccasion, langue: Langue): Texte {
  return langue === "en" ? p.en : p.fr;
}

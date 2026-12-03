# PRIVÉ · Genève (nom provisoire)

> Le nom de la marque est défini à un seul endroit : `src/lib/marque.ts`.

Plateforme de privatisation de restaurants et de lieux pour les événements privés à Genève
(anniversaires, bar et bat-mitzvahs, baptêmes, fiançailles, repas d'entreprise, EVJF/EVG).
Le particulier décrit sa fête et reçoit des offres des lieux sous 48 h.

Stack : Next.js 16 (App Router) + Tailwind CSS 4, prête pour Vercel.

## Pages

| Route | Contenu |
| --- | --- |
| `/` | Accueil, fidèle à la maquette Figma « Accueil – Desktop » |
| `/demande` | Formulaire de demande d'événement (pré-rempli depuis la barre de recherche, une occasion ou une fiche lieu) |
| `/lieux` | Liste des lieux |
| `/lieux/[slug]` | Fiche lieu : galerie, espaces, menus, demande d'offre |
| `/restaurants` | Espace restaurants : offre de lancement, tarif, formulaire de candidature |

## Lancer en local

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # vérification de production
```

## Où vont les demandes (leads)

Chaque envoi de formulaire passe par une Server Action (`src/app/actions.ts`) puis `src/lib/leads.ts` :

- **Supabase configuré** (`SUPABASE_URL` et `SUPABASE_SERVICE_ROLE_KEY`, voir `.env.example`) :
  la demande est insérée dans la table `demandes` (ou `partenaires`). Le schéma est dans
  `supabase/schema.sql`, avec une vue `leads_par_mois` pour compter les leads par mois et par lieu.
- **En local sans Supabase** : la demande est ajoutée à `.data/demandes.jsonl`.
- **En production sans Supabase** : la demande est seulement écrite dans les logs du serveur.
  À éviter au-delà d'un aperçu : configurer Supabase avant de mettre le site en ligne.

Chaque demande garde sa `source` (barre de recherche, tuile d'occasion, fiche d'un lieu…)
pour savoir d'où viennent les leads.

## Hypothèses à valider

- **Contenu fictif** : tous les lieux (`src/lib/venues.ts`) sont des partenaires pressentis,
  marqués `fictif: true`. Le site affiche un bandeau « Contenu d'exemple » sur leurs fiches.
  Capacités, prix, espaces et menus sont inventés (ceux de L'Odéon, MÙ, Alma et La Chaumière
  reprennent les chiffres de la maquette).
- **Photos** : L'Odéon et La Chaumière ont de vraies photos Akesso (`public/lieux/<slug>/`,
  redimensionnées à 1600 px ; Next.js sert ensuite du WebP/AVIF à la bonne taille). Les autres lieux
  et la vidéo d'ambiance de l'accueil gardent des aplats de couleur en attendant leurs shootings.
- **Offre restaurants** (`src/lib/offre.ts`) : 100 CHF/mois, inscription gratuite pendant le mois
  de lancement, 6 mois offerts aux inscrits de ce mois. Les dates du mois de lancement sont à fixer.
- **Budget** : tranches par personne (moins de 60 à plus de 180 CHF).
- **Mobile** : la maquette n'existe qu'en desktop ; la version mobile est une adaptation.
- **Pas encore faits** : mentions légales et politique de confidentialité (nécessaires avant la mise
  en ligne, le formulaire collecte des données personnelles), e-mail de notification à chaque
  demande, espace partenaire connecté.

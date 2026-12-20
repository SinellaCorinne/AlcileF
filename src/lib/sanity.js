import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const client = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || 'u7osqznw',
  dataset:   import.meta.env.VITE_SANITY_DATASET    || 'production',
  apiVersion: '2024-01-01',
  useCdn: true, // lecture rapide via CDN
});

/* Génère une URL optimisée pour une image Sanity */
const builder = imageUrlBuilder(client);
export function urlFor(source) {
  return builder.image(source);
}

/* Requêtes GROQ réutilisables */

/** Toutes les actualités publiées, triées par date décroissante */
export const QUERY_ACTUALITES = `
  *[_type == "actualite" && publie == true]
  | order(datePublication desc) {
    _id,
    titre,
    slug,
    categorie,
    datePublication,
    resume,
    imageUne { asset, alt, hotspot, crop },
    "nbPhotos": count(galerie),
    "nbVideos": count(videos)
  }
`;

/** Une actualité complète par slug */
export const QUERY_ACTUALITE_BY_SLUG = `
  *[_type == "actualite" && slug.current == $slug && publie == true][0] {
    _id,
    titre,
    categorie,
    datePublication,
    resume,
    imageUne { asset, alt },
    contenu,
    galerie[] { asset, alt },
    videos[] {
      _type,
      _key,
      titre,
      miniature { asset, alt },
      "fichierUrl": fichier.asset->url,
      url
    }
  }
`;

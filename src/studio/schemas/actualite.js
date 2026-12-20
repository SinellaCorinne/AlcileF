export default {
  name: 'actualite',
  title: 'Actualité',
  type: 'document',
  fields: [
    {
      name: 'titre',
      title: 'Titre',
      type: 'string',
      validation: Rule => Rule.required().max(100),
    },
    {
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: { source: 'titre', maxLength: 96 },
      validation: Rule => Rule.required(),
    },
    {
      name: 'categorie',
      title: 'Catégorie',
      type: 'string',
      options: {
        list: [
          { title: '📢 Annonce',      value: 'annonce' },
          { title: '🎓 Événement',    value: 'evenement' },
          { title: '📸 Photos',       value: 'photos' },
          { title: '🎬 Vidéo',        value: 'video' },
          { title: '🏆 Résultats',    value: 'resultats' },
          { title: '📋 Information',  value: 'information' },
        ],
        layout: 'radio',
      },
      validation: Rule => Rule.required(),
    },
    {
      name: 'datePublication',
      title: 'Date de publication',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    },
    {
      name: 'imageUne',
      title: 'Image principale (miniature)',
      type: 'image',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          title: "Description de l'image",
          type: 'string',
        },
      ],
    },
    {
      name: 'resume',
      title: 'Résumé (affiché sur la carte — 200 caractères max)',
      type: 'text',
      rows: 3,
      validation: Rule => Rule.max(200),
    },
    {
      name: 'contenu',
      title: 'Contenu (texte principal)',
      type: 'array',
      of: [
        { type: 'block' },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'alt',     title: 'Description', type: 'string' },
            { name: 'legende', title: 'Légende',     type: 'string' },
          ],
        },
      ],
    },

    /* ── Galerie photos — sélection multiple ── */
    {
      name: 'galerie',
      title: '📸 Galerie de photos (sélection multiple possible)',
      description: 'Cliquez "Add item" puis faites glisser plusieurs photos à la fois, ou cliquez chaque photo séparément.',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {
            hotspot: true,
            accept: 'image/*',
            storeOriginalFilename: true,
          },
          fields: [
            {
              name: 'alt',
              title: 'Description (optionnel)',
              type: 'string',
            },
          ],
        },
      ],
      options: {
        layout: 'grid', // affichage en grille dans le studio
      },
    },

    /* ── Vidéos ── */
    {
      name: 'videos',
      title: '🎬 Vidéos',
      description: 'Uploadez des vidéos MP4 directement, ou collez un lien YouTube/Facebook.',
      type: 'array',
      of: [
        /* Vidéo uploadée directement */
        {
          type: 'object',
          name: 'videoFichier',
          title: 'Vidéo (fichier)',
          fields: [
            {
              name: 'fichier',
              title: 'Fichier vidéo (MP4, MOV…)',
              type: 'file',
              options: { accept: 'video/*' },
              validation: Rule => Rule.required(),
            },
            {
              name: 'titre',
              title: 'Titre de la vidéo',
              type: 'string',
            },
            {
              name: 'miniature',
              title: 'Miniature (optionnel)',
              type: 'image',
              options: { hotspot: true },
            },
          ],
          preview: {
            select: { title: 'titre' },
            prepare: ({ title }) => ({ title: title || 'Vidéo sans titre', media: null }),
          },
        },
        /* Lien YouTube ou Facebook */
        {
          type: 'object',
          name: 'videoLien',
          title: 'Lien vidéo (YouTube / Facebook)',
          fields: [
            {
              name: 'url',
              title: 'URL de la vidéo',
              type: 'url',
              description: 'Ex : https://www.youtube.com/watch?v=... ou https://www.facebook.com/watch?v=...',
              validation: Rule => Rule.required().uri({ scheme: ['http', 'https'] }),
            },
            {
              name: 'titre',
              title: 'Titre',
              type: 'string',
            },
            {
              name: 'miniature',
              title: 'Miniature (optionnel)',
              type: 'image',
              options: { hotspot: true },
            },
          ],
          preview: {
            select: { title: 'titre', url: 'url' },
            prepare: ({ title, url }) => ({
              title: title || 'Vidéo liée',
              subtitle: url,
            }),
          },
        },
      ],
    },

    {
      name: 'publie',
      title: 'Publié',
      type: 'boolean',
      initialValue: true,
      description: 'Décochez pour masquer cet article sans le supprimer.',
    },
  ],

  preview: {
    select: {
      title: 'titre',
      subtitle: 'categorie',
      media: 'imageUne',
    },
    prepare({ title, subtitle, media }) {
      const labels = {
        annonce:     '📢',
        evenement:   '🎓',
        photos:      '📸',
        video:       '🎬',
        resultats:   '🏆',
        information: '📋',
      };
      return {
        title,
        subtitle: `${labels[subtitle] || ''} ${subtitle || ''}`,
        media,
      };
    },
  },

  orderings: [
    {
      title: 'Date (plus récent en premier)',
      name: 'dateDesc',
      by: [{ field: 'datePublication', direction: 'desc' }],
    },
  ],
};

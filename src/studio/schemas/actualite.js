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
      title: 'Image principale',
      type: 'image',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          title: 'Description de l\'image (accessibilité)',
          type: 'string',
        },
      ],
    },
    {
      name: 'resume',
      title: 'Résumé (affiché sur la carte)',
      type: 'text',
      rows: 3,
      validation: Rule => Rule.max(200),
    },
    {
      name: 'contenu',
      title: 'Contenu complet',
      type: 'array',
      of: [
        { type: 'block' },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'alt', title: 'Description', type: 'string' },
            { name: 'legende', title: 'Légende', type: 'string' },
          ],
        },
      ],
    },
    {
      name: 'galerie',
      title: 'Galerie de photos',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'alt', title: 'Description', type: 'string' },
          ],
        },
      ],
    },
    {
      name: 'publie',
      title: 'Publié',
      type: 'boolean',
      initialValue: true,
      description: 'Décocher pour masquer cet article sans le supprimer',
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
        annonce: '📢',
        evenement: '🎓',
        photos: '📸',
        resultats: '🏆',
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
      title: 'Date (plus récent)',
      name: 'dateDesc',
      by: [{ field: 'datePublication', direction: 'desc' }],
    },
  ],
};

import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schemas';

export default defineConfig({
  name:    'alcile-studio',
  title:   'ALCILE SERVICE FORMATION — Administration',
  projectId: 'u7osqznw',
  dataset:   'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Contenu')
          .items([
            S.listItem()
              .title('📢 Actualités')
              .child(
                S.documentList()
                  .title('Toutes les actualités')
                  .filter('_type == "actualite"')
                  .defaultOrdering([{ field: 'datePublication', direction: 'desc' }])
              ),
          ]),
    }),
    visionTool(),
  ],

  schema: { types: schemaTypes },
});

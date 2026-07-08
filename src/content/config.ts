import { defineCollection, z } from 'astro:content';

// Cada nota .md dentro de src/content/estudos/{materia}/*.md
// precisa desse frontmatter no topo do arquivo.
const estudos = defineCollection({
  type: 'content',
  schema: z.object({
    titulo: z.string(),
    materia: z.string(),        // ex: "Matemática"
    aula: z.string(),           // ex: "Aula 01 - Limites"
    data: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    resumo: z.string().optional(),      // gerado pela IA
    topicos: z.array(z.string()).default([]), // gerado pela IA
    questoes: z.array(z.string()).default([]), // gerado pela IA
    refinado: z.boolean().default(false), // marca se já passou pela IA
  }),
});

export const collections = { estudos };

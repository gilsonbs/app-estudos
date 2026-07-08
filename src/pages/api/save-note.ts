import type { APIRoute } from 'astro';
import fs from 'node:fs';
import path from 'node:path';

function slugify(texto: string) {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const POST: APIRoute = async ({ request }) => {
  const body = await request.json();
  const { materia, aula, titulo, conteudo } = body;
  const tags = (body.tags || '')
    .split(',')
    .map((t: string) => t.trim())
    .filter(Boolean);

  if (!materia || !aula || !titulo || !conteudo) {
    return new Response(JSON.stringify({ erro: 'Campos obrigatórios faltando' }), { status: 400 });
  }

  const materiaSlug = slugify(materia);
  const aulaSlug = slugify(aula);
  const dir = path.join(process.cwd(), 'src', 'content', 'estudos', materiaSlug);
  fs.mkdirSync(dir, { recursive: true });

  const filePath = path.join(dir, `${aulaSlug}.md`);
  const frontmatter = [
    '---',
    `titulo: "${titulo.replace(/"/g, '\\"')}"`,
    `materia: "${materia.replace(/"/g, '\\"')}"`,
    `aula: "${aula.replace(/"/g, '\\"')}"`,
    `data: ${new Date().toISOString().slice(0, 10)}`,
    `tags: [${tags.map((t: string) => `"${t}"`).join(', ')}]`,
    'refinado: false',
    '---',
    '',
    conteudo,
    '',
  ].join('\n');

  fs.writeFileSync(filePath, frontmatter, 'utf-8');

  return new Response(JSON.stringify({ slug: `${materiaSlug}/${aulaSlug}` }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

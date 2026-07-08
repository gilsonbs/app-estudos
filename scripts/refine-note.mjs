// Roda com: npm run refine
// Percorre src/content/estudos/**/*.md, acha notas com "refinado: false"
// e usa a API do Claude pra gerar resumo, tópicos e questões,
// escrevendo tudo de volta no frontmatter do próprio arquivo.

import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
const ESTUDOS_DIR = path.join(process.cwd(), 'src', 'content', 'estudos');

function listarArquivosMd(dir) {
  const resultado = [];
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, item.name);
    if (item.isDirectory()) resultado.push(...listarArquivosMd(p));
    else if (item.name.endsWith('.md')) resultado.push(p);
  }
  return resultado;
}

async function refinar(conteudo, titulo) {
  const prompt = `Você é um assistente de estudos. Abaixo está uma anotação de aula, escrita de forma crua e desorganizada.

Sua tarefa: gerar APENAS um JSON válido (sem markdown, sem texto antes ou depois) com este formato exato:
{
  "resumo": "resumo conciso de 3-5 frases sobre o conteúdo",
  "topicos": ["tópico 1", "tópico 2", "..."],
  "questoes": ["questão de revisão 1", "questão de revisão 2", "..."]
}

Gere entre 4 e 8 tópicos principais, e entre 3 e 6 questões que ajudem a testar o entendimento do assunto.

Título da aula: ${titulo}

Anotação:
"""
${conteudo}
"""`;

  const resposta = await anthropic.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1500,
    messages: [{ role: 'user', content: prompt }],
  });

  const texto = resposta.content
    .filter((b) => b.type === 'text')
    .map((b) => b.text)
    .join('\n')
    .replace(/```json|```/g, '')
    .trim();

  return JSON.parse(texto);
}

async function main() {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error('Defina ANTHROPIC_API_KEY no seu .env antes de rodar.');
    process.exit(1);
  }

  const arquivos = listarArquivosMd(ESTUDOS_DIR);
  let refinados = 0;

  for (const arquivo of arquivos) {
    const bruto = fs.readFileSync(arquivo, 'utf-8');
    const { data: frontmatter, content } = matter(bruto);

    if (frontmatter.refinado) continue;

    console.log(`Refinando: ${arquivo}`);
    try {
      const { resumo, topicos, questoes } = await refinar(content, frontmatter.titulo);

      const novoFrontmatter = { ...frontmatter, resumo, topicos, questoes, refinado: true };
      const novoArquivo = matter.stringify(content, novoFrontmatter);
      fs.writeFileSync(arquivo, novoArquivo, 'utf-8');
      refinados++;
    } catch (erro) {
      console.error(`Erro ao refinar ${arquivo}:`, erro.message);
    }
  }

  console.log(`\nConcluído. ${refinados} nota(s) refinada(s).`);
}

main();

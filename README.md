# Estudos App

Sistema pessoal pra anotar, organizar e revisar conteúdo de estudo — filtrado por
matéria e sub-organizado por aula, rodando 100% local, com tudo versionado no GitHub.

## Como funciona

1. Você cria uma nota (pelo formulário web em `/nova-nota` ou editando `.md` direto).
2. A nota fica em `src/content/estudos/{materia}/{aula}.md`.
3. Rode `npm run refine` pra gerar resumo, tópicos e questões via API do Claude.
4. Rode `npm run sync` pra commitar e dar push das notas pro GitHub.
5. O site em `/` lista as matérias, e cada matéria lista suas aulas.

## Setup inicial

```bash
npm install
cp .env.example .env
# edite .env e coloque sua ANTHROPIC_API_KEY
```

Inicialize o git e conecte ao seu repositório (crie um repo vazio no GitHub antes):

```bash
git init
git add .
git commit -m "setup inicial"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPO.git
git push -u origin main
```

## Rodando

```bash
npm run dev
```

Acesse http://localhost:4321

## Fluxo do dia a dia

1. Abrir o site local, clicar em "+ Nova nota", preencher e salvar.
   (Ou editar/criar um `.md` direto em `src/content/estudos/{materia}/`.)
2. De vez em quando: `npm run refine` (gera resumo/tópicos/questões pras notas novas).
3. `npm run sync` (commita e sobe pro GitHub).

## Estrutura das notas

```yaml
---
titulo: "Regras de derivação"
materia: "Matemática"
aula: "Aula 03 - Derivadas"
data: 2026-07-08
tags: ["cálculo", "derivadas"]
refinado: false
---
Conteúdo da anotação em markdown normal aqui...
```

Depois do `npm run refine`, o frontmatter ganha `resumo`, `topicos`, `questoes` e
`refinado: true` automaticamente.

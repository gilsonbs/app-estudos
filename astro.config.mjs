import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// Roda em modo "server" pra permitir as rotas de API (salvar nota, refinar com IA)
// funcionando 100% local, na sua máquina.
export default defineConfig({
  output: 'server',
  adapter: node({
    mode: 'standalone',
  }),
});

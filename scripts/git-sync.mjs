// Roda com: npm run sync
// Adiciona, commita e faz push de tudo que mudou em src/content/estudos.

import { execSync } from 'node:child_process';

function run(cmd) {
  console.log(`$ ${cmd}`);
  execSync(cmd, { stdio: 'inherit' });
}

const agora = new Date().toISOString().slice(0, 16).replace('T', ' ');

try {
  run('git add src/content/estudos');
  run(`git commit -m "estudos: atualização ${agora}"`);
  run('git push');
  console.log('\nSincronizado com o GitHub.');
} catch (erro) {
  console.log('\nNada novo pra commitar, ou ocorreu um erro acima.');
}

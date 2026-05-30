const fs = require('fs');
const path = require('path');

const raiz = process.cwd();
const origen = path.join(raiz, 'db.seed.json');
const destino = path.join(raiz, 'db.json');

if (!fs.existsSync(origen)) {
  console.error('No existe db.seed.json. No se puede restaurar la base.');
  process.exit(1);
}

fs.copyFileSync(origen, destino);
console.log('Base de datos restaurada desde db.seed.json hacia db.json.');

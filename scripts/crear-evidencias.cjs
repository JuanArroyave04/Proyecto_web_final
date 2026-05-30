const fs = require('fs');
const path = require('path');

const carpetas = [
  'evidencias/proyecto-funcionando',
  'evidencias/consola',
  'evidencias/json-server',
  'evidencias/responsive',
  'evidencias/incremento',
  'evidencias/informe-final',
  'evidencias/exposicion',
  'evidencias/pruebas'
];

for (const carpeta of carpetas) {
  fs.mkdirSync(path.join(process.cwd(), carpeta), { recursive: true });
  const readme = path.join(process.cwd(), carpeta, 'README.md');
  if (!fs.existsSync(readme)) {
    fs.writeFileSync(readme, `# ${carpeta}\n\nGuarda aqui las capturas correspondientes a esta categoria.\n`);
  }
}

console.log('Carpetas de evidencias listas.');

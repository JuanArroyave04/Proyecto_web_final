import fs from 'fs';
import path from 'path';

const raiz = process.cwd();

const obligatorios = [
  'README.md',
  'README_ENTREGA.md',
  'package.json',
  'db.json',
  'index.html',
  'src/css/styles.css',
  'src/js/app.js',
  'src/js/api.js',
  'src/js/validaciones.js',
  'src/js/dashboard.js',
  'src/js/entregaFinal.js',
  'src/js/informePdf.js',
  'docs/01-guion-exposicion.md',
  'docs/02-decisiones-tecnicas.md',
  'docs/03-plan-mejora-continua.md',
  'docs/04-checklist-final.md',
  'docs/05-informe-incremento.md',
  'docs/08-rubrica.md',
  'evidencias/proyecto-funcionando',
  'evidencias/consola',
  'evidencias/json-server',
  'evidencias/responsive',
  'evidencias/incremento',
  'evidencias/informe-final',
  'evidencias/exposicion'
];

let errores = 0;
console.log('Revision de entrega Semana 16\n');

for (const item of obligatorios) {
  const ruta = path.join(raiz, item);
  if (fs.existsSync(ruta)) {
    console.log(`OK  ${item}`);
  } else {
    console.log(`FALTA  ${item}`);
    errores += 1;
  }
}

console.log('\nSugerencias:');
console.log('- Ejecuta npm run start antes de tomar evidencias.');
console.log('- Completa README_ENTREGA.md y los documentos en docs/.');
console.log('- Guarda capturas en las carpetas de evidencias correspondientes.');
console.log('- Revisa las evidencias y documentos finales en docs/ y evidencias/.');

if (errores > 0) {
  console.log(`\nResultado: hay ${errores} elementos faltantes.`);
  process.exit(1);
}

console.log('\nResultado: estructura minima completa. Aun debes revisar el contenido y las evidencias.');

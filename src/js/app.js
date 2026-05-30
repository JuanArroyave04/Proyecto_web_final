import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../css/styles.css';

import { actualizarDashboard } from './dashboard.js';
import { inicializarEntregaFinal } from './entregaFinal.js';
import { cargarPreguntasDefensa } from './exposicion.js';
import { actualizarResumenInforme, inicializarGeneradorPdf } from './informePdf.js';
import { cargarMejoras, inicializarMejoras } from './mejoras.js';
import { cargarVisitantes, inicializarFormularioVisitantes } from './visitantes.js';

async function iniciarAplicacion() {
  inicializarFormularioVisitantes();
  inicializarMejoras();
  inicializarGeneradorPdf();

  await cargarVisitantes();
  await cargarMejoras();
  await inicializarEntregaFinal();
  await cargarPreguntasDefensa();
  await actualizarDashboard();
  await actualizarResumenInforme();

  console.info('Proyecto Semana 16 listo: validaciones, documentacion y evidencias completadas.');
}

iniciarAplicacion().catch((error) => {
  console.error('Error iniciando la aplicacion:', error);
});

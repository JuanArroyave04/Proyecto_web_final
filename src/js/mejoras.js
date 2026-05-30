import { ENDPOINTS } from './config.js';
import { crearDato, obtenerDatos } from './api.js';
import { escaparHtml, fechaActualISO, generarId, limpiarTexto, mostrarError, mostrarExito } from './utils.js';
import { validarTextoObligatorio } from './validaciones.js';
import { actualizarDashboard } from './dashboard.js';
import { actualizarResumenInforme } from './informePdf.js';

export async function cargarMejoras() {
  const lista = document.getElementById('listaMejoras');
  if (!lista) return [];
  try {
    const mejoras = await obtenerDatos(ENDPOINTS.mejoras);
    lista.innerHTML = mejoras
      .map((mejora) => `
        <article class="p-3 border rounded-4 bg-white">
          <div class="d-flex flex-wrap justify-content-between gap-2">
            <h4 class="h6 fw-bold mb-1">${escaparHtml(mejora.titulo)}</h4>
            <span class="badge text-bg-${mejora.prioridad === 'Alta' ? 'danger' : mejora.prioridad === 'Media' ? 'warning' : 'secondary'}">${escaparHtml(mejora.prioridad)}</span>
          </div>
          <p class="mb-1 small"><strong>Problema:</strong> ${escaparHtml(mejora.problema)}</p>
          <p class="mb-1 small"><strong>Implementacion:</strong> ${escaparHtml(mejora.implementacion)}</p>
          <p class="mb-0 small text-muted">Estado: ${escaparHtml(mejora.estado || 'Pendiente')}</p>
        </article>
      `)
      .join('');
    return mejoras;
  } catch (error) {
    console.error(error);
    lista.innerHTML = '<p class="text-danger">No se pudieron cargar las mejoras.</p>';
    return [];
  }
}

export function inicializarMejoras() {
  const form = document.getElementById('formMejora');
  if (!form) return;

  form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const data = {
      id: generarId('m'),
      titulo: limpiarTexto(document.getElementById('tituloMejora')?.value),
      problema: limpiarTexto(document.getElementById('problemaMejora')?.value),
      prioridad: limpiarTexto(document.getElementById('prioridadMejora')?.value),
      implementacion: limpiarTexto(document.getElementById('implementacionMejora')?.value),
      estado: 'Pendiente',
      creadoEn: fechaActualISO()
    };

    if (!validarTextoObligatorio(data.titulo, 5) || !validarTextoObligatorio(data.problema, 10) || !validarTextoObligatorio(data.implementacion, 10)) {
      await mostrarError('Completa la mejora con titulo, problema e implementacion clara.');
      return;
    }

    try {
      await crearDato(ENDPOINTS.mejoras, data);
      form.reset();
      await cargarMejoras();
      await actualizarDashboard();
      await actualizarResumenInforme();
      await mostrarExito('Mejora continua registrada. Usala en tu plan final.');
    } catch (error) {
      console.error(error);
      await mostrarError('No se pudo guardar la mejora. Revisa JSON Server.');
    }
  });
}

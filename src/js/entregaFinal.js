import { ENDPOINTS } from './config.js';
import { actualizarDato, crearDato, obtenerDatos } from './api.js';
import { escaparHtml, fechaActualISO, generarId, limpiarTexto, mostrarError, mostrarExito } from './utils.js';
import { validarTextoObligatorio } from './validaciones.js';
import { actualizarDashboard } from './dashboard.js';
import { actualizarResumenInforme } from './informePdf.js';

async function cargarEstadoEntrega() {
  try {
    const estados = await obtenerDatos(ENDPOINTS.entregaFinal);
    const estado = estados[0];
    if (!estado) return;
    document.getElementById('versionProyecto').value = estado.version || '';
    document.getElementById('estadoProyecto').value = estado.estado || 'En revision';
    document.getElementById('responsableProyecto').value = estado.responsable || '';
    document.getElementById('observacionesProyecto').value = estado.observaciones || '';
  } catch (error) {
    console.error('No se pudo cargar estado final', error);
  }
}

export async function cargarChecklist() {
  const lista = document.getElementById('listaChecklist');
  if (!lista) return [];

  try {
    const items = await obtenerDatos(ENDPOINTS.checklist);
    lista.innerHTML = items
      .map((item) => `
        <div class="checklist-item border rounded-4 p-3 bg-white" data-checklist-id="${item.id}">
          <div class="form-check">
            <input class="form-check-input" type="checkbox" id="check-${item.id}" ${item.cumple ? 'checked' : ''}>
            <label class="form-check-label fw-semibold" for="check-${item.id}">${escaparHtml(item.requisito)}</label>
          </div>
          <label class="form-label small mt-2" for="evidencia-${item.id}">Evidencia o ruta de captura</label>
          <input class="form-control form-control-sm" id="evidencia-${item.id}" value="${escaparHtml(item.evidencia || '')}" placeholder="Ejemplo: evidencias/consola/consola-sin-errores.png">
        </div>
      `)
      .join('');
    return items;
  } catch (error) {
    console.error(error);
    lista.innerHTML = '<p class="text-danger">No se pudo cargar el checklist. Verifica JSON Server.</p>';
    return [];
  }
}

async function guardarChecklist() {
  const items = document.querySelectorAll('[data-checklist-id]');
  const actualizaciones = Array.from(items).map((item) => {
    const id = item.getAttribute('data-checklist-id');
    const cumple = item.querySelector(`#check-${id}`)?.checked || false;
    const evidencia = item.querySelector(`#evidencia-${id}`)?.value || '';
    return actualizarDato(ENDPOINTS.checklist, id, { cumple, evidencia });
  });

  try {
    await Promise.all(actualizaciones);
    await actualizarResumenInforme();
    await mostrarExito('Checklist guardado. Recuerda tomar captura como evidencia.');
  } catch (error) {
    console.error(error);
    await mostrarError('No se pudo guardar el checklist.');
  }
}

export async function cargarDecisiones() {
  const lista = document.getElementById('listaDecisiones');
  if (!lista) return [];

  try {
    const decisiones = await obtenerDatos(ENDPOINTS.decisiones);
    lista.innerHTML = decisiones
      .map((decision) => `
        <article class="col-md-6">
          <div class="border rounded-4 p-3 h-100 bg-white">
            <h4 class="h6 fw-bold">${escaparHtml(decision.decision)}</h4>
            <p class="small mb-1"><strong>Justificacion:</strong> ${escaparHtml(decision.justificacion)}</p>
            <p class="small mb-0"><strong>Beneficio:</strong> ${escaparHtml(decision.beneficio)}</p>
          </div>
        </article>
      `)
      .join('');
    return decisiones;
  } catch (error) {
    console.error(error);
    lista.innerHTML = '<p class="text-danger">No se pudieron cargar decisiones.</p>';
    return [];
  }
}

function inicializarFormularioDecision() {
  const form = document.getElementById('formDecision');
  if (!form) return;

  form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const data = {
      id: generarId('d'),
      decision: limpiarTexto(document.getElementById('decision')?.value),
      justificacion: limpiarTexto(document.getElementById('justificacion')?.value),
      beneficio: limpiarTexto(document.getElementById('beneficio')?.value),
      creadoEn: fechaActualISO()
    };

    if (!validarTextoObligatorio(data.decision, 4) || !validarTextoObligatorio(data.justificacion, 12) || !validarTextoObligatorio(data.beneficio, 8)) {
      await mostrarError('Completa decision, justificacion y beneficio con detalle suficiente.');
      return;
    }

    try {
      await crearDato(ENDPOINTS.decisiones, data);
      form.reset();
      await cargarDecisiones();
      await actualizarDashboard();
      await actualizarResumenInforme();
      await mostrarExito('Decision tecnica registrada. Usala en tu exposicion.');
    } catch (error) {
      console.error(error);
      await mostrarError('No se pudo guardar la decision tecnica.');
    }
  });
}

function inicializarFormularioEstadoEntrega() {
  const form = document.getElementById('formEntregaFinal');
  if (!form) return;

  form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const data = {
      version: limpiarTexto(document.getElementById('versionProyecto')?.value),
      estado: limpiarTexto(document.getElementById('estadoProyecto')?.value),
      responsable: limpiarTexto(document.getElementById('responsableProyecto')?.value),
      observaciones: limpiarTexto(document.getElementById('observacionesProyecto')?.value),
      actualizadoEn: fechaActualISO()
    };

    if (!validarTextoObligatorio(data.version, 3) || !validarTextoObligatorio(data.responsable, 3)) {
      await mostrarError('Completa version y responsable antes de guardar.');
      return;
    }

    try {
      const estados = await obtenerDatos(ENDPOINTS.entregaFinal);
      if (estados[0]) {
        await actualizarDato(ENDPOINTS.entregaFinal, estados[0].id, data);
      } else {
        await crearDato(ENDPOINTS.entregaFinal, { id: generarId('e'), ...data });
      }
      await actualizarResumenInforme();
      await mostrarExito('Estado final guardado.');
    } catch (error) {
      console.error(error);
      await mostrarError('No se pudo guardar el estado final.');
    }
  });
}

export async function inicializarEntregaFinal() {
  await cargarEstadoEntrega();
  await cargarChecklist();
  await cargarDecisiones();
  inicializarFormularioEstadoEntrega();
  inicializarFormularioDecision();

  const boton = document.getElementById('btnGuardarChecklist');
  if (boton) boton.addEventListener('click', guardarChecklist);
}

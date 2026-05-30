import { ENDPOINTS } from './config.js';
import { actualizarDato, crearDato, eliminarDato, obtenerDatos } from './api.js';
import { confirmarAccion, descargarArchivo, escaparHtml, fechaActualISO, formatearFecha, generarId, limpiarTexto, mostrarError, mostrarExito } from './utils.js';
import { limpiarErrores, marcarError, normalizarTelefono, validarVisitante } from './validaciones.js';
import { actualizarDashboard } from './dashboard.js';
import { actualizarResumenInforme } from './informePdf.js';

let visitantesCache = [];
let visitanteEditandoId = null;

function obtenerFiltros() {
  return {
    busqueda: limpiarTexto(document.getElementById('buscadorVisitantes')?.value).toLowerCase(),
    interes: limpiarTexto(document.getElementById('filtroInteres')?.value)
  };
}

function filtrarVisitantes() {
  const { busqueda, interes } = obtenerFiltros();
  return visitantesCache.filter((visitante) => {
    const coincideInteres = !interes || visitante.interes === interes;
    const texto = `${visitante.nombre} ${visitante.correo} ${visitante.telefono} ${visitante.municipio || ''} ${visitante.interes}`.toLowerCase();
    return coincideInteres && (!busqueda || texto.includes(busqueda));
  });
}

function renderVisitantes() {
  const tabla = document.getElementById('tablaVisitantes');
  const resumen = document.getElementById('resumenVisitantes');
  if (!tabla) return;

  const visitantes = filtrarVisitantes();

  if (visitantes.length === 0) {
    tabla.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">No hay registros para los filtros aplicados.</td></tr>';
  } else {
    tabla.innerHTML = visitantes
      .map((visitante) => `
        <tr>
          <td>
            <strong>${escaparHtml(visitante.nombre)}</strong><br>
            <span class="text-muted small">Creado: ${escaparHtml(formatearFecha(visitante.creadoEn))}</span>
          </td>
          <td><span class="badge text-bg-success">${escaparHtml(visitante.interes)}</span></td>
          <td>
            <span class="d-block">${escaparHtml(visitante.correo)}</span>
            <span class="text-muted small">${escaparHtml(visitante.telefono)}</span>
          </td>
          <td>${escaparHtml(visitante.municipio || 'No registrado')}</td>
          <td class="text-end">
            <div class="btn-group btn-group-sm" role="group" aria-label="Acciones para ${escaparHtml(visitante.nombre)}">
              <button class="btn btn-outline-success" data-editar-visitante="${visitante.id}" aria-label="Editar visitante"><i class="bi bi-pencil-square"></i></button>
              <button class="btn btn-outline-danger" data-eliminar-visitante="${visitante.id}" aria-label="Eliminar visitante"><i class="bi bi-trash"></i></button>
            </div>
          </td>
        </tr>
      `)
      .join('');
  }

  if (resumen) {
    resumen.textContent = `Mostrando ${visitantes.length} de ${visitantesCache.length} registros. JSON Server conserva la informacion al recargar.`;
  }
}

export async function cargarVisitantes() {
  const tabla = document.getElementById('tablaVisitantes');
  if (!tabla) return [];

  try {
    visitantesCache = await obtenerDatos(ENDPOINTS.visitantes);
    renderVisitantes();
    return visitantesCache;
  } catch (error) {
    tabla.innerHTML = '<tr><td colspan="5" class="text-danger py-4">No se pudieron cargar registros. Verifica que JSON Server este activo en http://localhost:3001.</td></tr>';
    console.error(error);
    return [];
  }
}

function completarFormulario(visitante) {
  visitanteEditandoId = visitante.id;
  document.getElementById('visitanteId').value = visitante.id;
  document.getElementById('nombre').value = visitante.nombre || '';
  document.getElementById('correo').value = visitante.correo || '';
  document.getElementById('telefono').value = visitante.telefono || '';
  document.getElementById('municipio').value = visitante.municipio || '';
  document.getElementById('interes').value = visitante.interes || '';
  document.getElementById('comentario').value = visitante.comentario || '';
  document.getElementById('consentimiento').checked = true;
  document.getElementById('btnGuardarVisitante').innerHTML = '<i class="bi bi-check2-circle me-2"></i>Actualizar visitante';
  document.getElementById('btnCancelarEdicion').classList.remove('d-none');
  document.getElementById('registro').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function limpiarFormularioVisitante() {
  const form = document.getElementById('formVisitante');
  form?.reset();
  limpiarErrores();
  visitanteEditandoId = null;
  const id = document.getElementById('visitanteId');
  if (id) id.value = '';
  document.getElementById('btnGuardarVisitante').innerHTML = '<i class="bi bi-save me-2"></i>Guardar visitante';
  document.getElementById('btnCancelarEdicion').classList.add('d-none');
  actualizarContadorComentario();
}

async function eliminarVisitante(id) {
  const visitante = visitantesCache.find((item) => item.id === id);
  const confirmado = await confirmarAccion(
    `Vas a eliminar a ${visitante?.nombre || 'este visitante'}. Esta accion modifica la base local db.json y debe hacerse solo si estas seguro.`,
    'Eliminar registro'
  );
  if (!confirmado) return;

  try {
    await eliminarDato(ENDPOINTS.visitantes, id);
    await cargarVisitantes();
    await actualizarDashboard();
    await actualizarResumenInforme();
    await mostrarExito('Visitante eliminado correctamente. La tabla y el dashboard fueron actualizados.');
  } catch (error) {
    console.error(error);
    await mostrarError('No se pudo eliminar el visitante. Revisa JSON Server.');
  }
}

async function guardarVisitante(evento) {
  evento.preventDefault();

  const data = {
    id: visitanteEditandoId || generarId('v'),
    nombre: limpiarTexto(document.getElementById('nombre')?.value),
    correo: limpiarTexto(document.getElementById('correo')?.value),
    telefono: normalizarTelefono(document.getElementById('telefono')?.value),
    municipio: limpiarTexto(document.getElementById('municipio')?.value),
    interes: limpiarTexto(document.getElementById('interes')?.value),
    comentario: limpiarTexto(document.getElementById('comentario')?.value),
    consentimiento: Boolean(document.getElementById('consentimiento')?.checked),
    creadoEn: visitanteEditandoId ? undefined : fechaActualISO(),
    actualizadoEn: fechaActualISO()
  };

  const validacion = validarVisitante(data);
  if (!validacion.ok) {
    await mostrarError('Hay datos incompletos o incorrectos. Corrige los campos marcados antes de guardar.');
    return;
  }

  const existentes = await obtenerDatos(ENDPOINTS.visitantes);
  const correoDuplicado = existentes.some((item) => item.id !== visitanteEditandoId && limpiarTexto(item.correo).toLowerCase() === data.correo.toLowerCase());
  const telefonoDuplicado = existentes.some((item) => item.id !== visitanteEditandoId && normalizarTelefono(item.telefono) === data.telefono);

  if (correoDuplicado) {
    marcarError('correo', 'errorCorreo', 'Este correo ya existe en la base de datos local.');
  }
  if (telefonoDuplicado) {
    marcarError('telefono', 'errorTelefono', 'Este telefono ya existe en la base de datos local.');
  }
  if (correoDuplicado || telefonoDuplicado) {
    await mostrarError('El sistema no permite duplicados por correo o telefono.');
    return;
  }

  try {
    const payload = { ...validacion.dataNormalizada, consentimiento: true, actualizadoEn: fechaActualISO() };
    if (visitanteEditandoId) {
      await actualizarDato(ENDPOINTS.visitantes, visitanteEditandoId, payload);
      await mostrarExito('Visitante actualizado correctamente.');
    } else {
      await crearDato(ENDPOINTS.visitantes, { ...payload, creadoEn: fechaActualISO() });
      await mostrarExito('Visitante guardado en JSON Server. Toma evidencia si esta es una prueba final.');
    }
    limpiarFormularioVisitante();
    await cargarVisitantes();
    await actualizarDashboard();
    await actualizarResumenInforme();
  } catch (error) {
    console.error(error);
    await mostrarError('No se pudo guardar. Verifica que JSON Server este ejecutandose.');
  }
}

function convertirCsv(registros) {
  const columnas = ['id', 'nombre', 'correo', 'telefono', 'municipio', 'interes', 'comentario', 'creadoEn'];
  const filas = registros.map((registro) => columnas.map((col) => `"${String(registro[col] || '').replaceAll('"', '""')}"`).join(','));
  return [columnas.join(','), ...filas].join('\n');
}

function exportar(tipo) {
  const registros = filtrarVisitantes();
  if (tipo === 'json') {
    descargarArchivo('visitantes-feria-rural.json', JSON.stringify(registros, null, 2), 'application/json;charset=utf-8');
    return;
  }
  descargarArchivo('visitantes-feria-rural.csv', convertirCsv(registros), 'text/csv;charset=utf-8');
}

function actualizarContadorComentario() {
  const comentario = document.getElementById('comentario');
  const contador = document.getElementById('contadorComentario');
  if (comentario && contador) contador.textContent = String(comentario.value.length);
}

export function inicializarFormularioVisitantes() {
  const form = document.getElementById('formVisitante');
  const btnRecargar = document.getElementById('btnRecargarVisitantes');
  const busqueda = document.getElementById('buscadorVisitantes');
  const filtro = document.getElementById('filtroInteres');
  const tabla = document.getElementById('tablaVisitantes');
  const comentario = document.getElementById('comentario');

  btnRecargar?.addEventListener('click', async () => {
    await cargarVisitantes();
    await actualizarDashboard();
  });
  busqueda?.addEventListener('input', renderVisitantes);
  filtro?.addEventListener('change', renderVisitantes);
  comentario?.addEventListener('input', actualizarContadorComentario);
  document.getElementById('btnExportarCsv')?.addEventListener('click', () => exportar('csv'));
  document.getElementById('btnExportarJson')?.addEventListener('click', () => exportar('json'));
  document.getElementById('btnCancelarEdicion')?.addEventListener('click', limpiarFormularioVisitante);

  tabla?.addEventListener('click', async (evento) => {
    const botonEditar = evento.target.closest('[data-editar-visitante]');
    const botonEliminar = evento.target.closest('[data-eliminar-visitante]');
    if (botonEditar) {
      const visitante = visitantesCache.find((item) => item.id === botonEditar.getAttribute('data-editar-visitante'));
      if (visitante) completarFormulario(visitante);
    }
    if (botonEliminar) {
      await eliminarVisitante(botonEliminar.getAttribute('data-eliminar-visitante'));
    }
  });

  if (form) form.addEventListener('submit', guardarVisitante);
}

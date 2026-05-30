import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { ENDPOINTS } from './config.js';
import { obtenerDatos } from './api.js';
import { escaparHtml } from './utils.js';

export async function actualizarResumenInforme() {
  const contenedor = document.getElementById('resumenInforme');
  if (!contenedor) return;

  try {
    const [visitantes, mejoras, checklist, decisiones, entrega] = await Promise.all([
      obtenerDatos(ENDPOINTS.visitantes),
      obtenerDatos(ENDPOINTS.mejoras),
      obtenerDatos(ENDPOINTS.checklist),
      obtenerDatos(ENDPOINTS.decisiones),
      obtenerDatos(ENDPOINTS.entregaFinal)
    ]);

    const cumplidos = checklist.filter((item) => item.cumple).length;
    const estado = entrega[0] || {};

    contenedor.innerHTML = `
      <div class="col-md-4"><div class="p-3 rounded-4 metric-card"><strong>Version</strong><p class="mb-0">${escaparHtml(estado.version || 'Sin definir')}</p></div></div>
      <div class="col-md-4"><div class="p-3 rounded-4 metric-card"><strong>Estado</strong><p class="mb-0">${escaparHtml(estado.estado || 'Sin definir')}</p></div></div>
      <div class="col-md-4"><div class="p-3 rounded-4 metric-card"><strong>Responsable</strong><p class="mb-0">${escaparHtml(estado.responsable || 'Sin definir')}</p></div></div>
      <div class="col-md-3"><div class="p-3 rounded-4 bg-light"><strong>Visitantes</strong><p class="fs-4 mb-0">${visitantes.length}</p></div></div>
      <div class="col-md-3"><div class="p-3 rounded-4 bg-light"><strong>Mejoras</strong><p class="fs-4 mb-0">${mejoras.length}</p></div></div>
      <div class="col-md-3"><div class="p-3 rounded-4 bg-light"><strong>Checklist</strong><p class="fs-4 mb-0">${cumplidos}/${checklist.length}</p></div></div>
      <div class="col-md-3"><div class="p-3 rounded-4 bg-light"><strong>Decisiones</strong><p class="fs-4 mb-0">${decisiones.length}</p></div></div>
      <div class="col-12"><div class="p-3 rounded-4 border"><strong>Observaciones:</strong><p class="mb-0">${escaparHtml(estado.observaciones || 'Completa el estado de entrega final.')}</p></div></div>
    `;
  } catch (error) {
    console.error(error);
    contenedor.innerHTML = '<p class="text-danger">No se pudo cargar el resumen del informe.</p>';
  }
}

export function inicializarGeneradorPdf() {
  const boton = document.getElementById('btnGenerarPdf');
  if (!boton) return;

  boton.addEventListener('click', async () => {
    const area = document.getElementById('informeFinal');
    if (!area) return;

    const canvas = await html2canvas(area, { scale: 2 });
    const imagen = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const ancho = 190;
    const alto = (canvas.height * ancho) / canvas.width;
    pdf.text('Informe final - Proyecto web Semana 16', 10, 10);
    pdf.addImage(imagen, 'PNG', 10, 18, ancho, Math.min(alto, 260));
    pdf.save('informe-final-semana16.pdf');
  });
}

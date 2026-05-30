import Swal from 'sweetalert2';

export function generarId(prefijo = 'id') {
  return `${prefijo}${Date.now()}${Math.floor(Math.random() * 999)}`;
}

export function fechaActualISO() {
  return new Date().toISOString();
}

export function formatearFecha(valor) {
  if (!valor) return 'Sin fecha';
  return new Date(valor).toLocaleString('es-CO', {
    dateStyle: 'short',
    timeStyle: 'short'
  });
}

export function limpiarTexto(valor = '') {
  return String(valor).trim().replace(/\s+/g, ' ');
}

export function escaparHtml(valor = '') {
  return String(valor)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export function descargarArchivo(nombre, contenido, tipo = 'text/plain;charset=utf-8') {
  const blob = new Blob([contenido], { type: tipo });
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement('a');
  enlace.href = url;
  enlace.download = nombre;
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
  URL.revokeObjectURL(url);
}

export function mostrarExito(mensaje) {
  return Swal.fire({
    icon: 'success',
    title: 'Proceso correcto',
    text: mensaje,
    confirmButtonColor: '#198754'
  });
}

export function mostrarError(mensaje) {
  return Swal.fire({
    icon: 'error',
    title: 'Revisa la informacion',
    text: mensaje,
    confirmButtonColor: '#198754'
  });
}

export async function confirmarAccion(mensaje, titulo = 'Confirmar accion') {
  const respuesta = await Swal.fire({
    icon: 'warning',
    title: titulo,
    text: mensaje,
    showCancelButton: true,
    confirmButtonText: 'Si, continuar',
    cancelButtonText: 'Cancelar',
    confirmButtonColor: '#198754',
    cancelButtonColor: '#64748b',
    focusCancel: true
  });
  return respuesta.isConfirmed;
}

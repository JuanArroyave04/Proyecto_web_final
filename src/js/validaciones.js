import { limpiarTexto } from './utils.js';

const CAMPOS_VISITANTE = [
  { input: 'nombre', error: 'errorNombre' },
  { input: 'correo', error: 'errorCorreo' },
  { input: 'telefono', error: 'errorTelefono' },
  { input: 'municipio', error: 'errorMunicipio' },
  { input: 'interes', error: 'errorInteres' },
  { input: 'comentario', error: 'errorComentario' },
  { input: 'consentimiento', error: 'errorConsentimiento' }
];

export function limpiarErrores(campos = CAMPOS_VISITANTE) {
  campos.forEach((campo) => {
    const input = document.getElementById(campo.input);
    const error = document.getElementById(campo.error);
    if (input) input.classList.remove('is-invalid');
    if (error) error.textContent = '';
  });
}

export function marcarError(inputId, errorId, mensaje) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (input) input.classList.add('is-invalid');
  if (error) error.textContent = mensaje;
}

export function normalizarTelefono(valor = '') {
  return limpiarTexto(valor).replace(/\D/g, '');
}

export function validarVisitante(data) {
  limpiarErrores(CAMPOS_VISITANTE);

  const errores = [];
  const nombre = limpiarTexto(data.nombre);
  const correo = limpiarTexto(data.correo).toLowerCase();
  const telefono = normalizarTelefono(data.telefono);
  const municipio = limpiarTexto(data.municipio);
  const interes = limpiarTexto(data.interes);
  const comentario = limpiarTexto(data.comentario);

  if (nombre.length < 6 || !/^[A-Za-zÁÉÍÓÚáéíóúÑñüÜ\s.'-]+$/.test(nombre)) {
    errores.push('El nombre debe ser completo y no debe contener numeros.');
    marcarError('nombre', 'errorNombre', 'Escribe nombre y apellido, sin numeros ni simbolos extraños.');
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)) {
    errores.push('El correo no tiene un formato valido.');
    marcarError('correo', 'errorCorreo', 'Escribe un correo valido. Ejemplo: nombre@correo.com.');
  }

  if (!/^3\d{9}$/.test(telefono)) {
    errores.push('El telefono debe ser colombiano y tener exactamente 10 digitos.');
    marcarError('telefono', 'errorTelefono', 'El telefono debe tener exactamente 10 digitos y comenzar por 3.');
  }

  if (municipio.length < 3) {
    errores.push('El municipio o vereda es obligatorio.');
    marcarError('municipio', 'errorMunicipio', 'Escribe el municipio o vereda del visitante.');
  }

  if (!interes) {
    errores.push('Debes seleccionar un interes.');
    marcarError('interes', 'errorInteres', 'Selecciona una opcion de interes principal.');
  }

  if (comentario.length < 12) {
    errores.push('El comentario debe tener al menos 12 caracteres.');
    marcarError('comentario', 'errorComentario', 'Describe mejor el interes del visitante.');
  }

  if (!data.consentimiento) {
    errores.push('El consentimiento es obligatorio.');
    marcarError('consentimiento', 'errorConsentimiento', 'Debes confirmar el uso academico de los datos.');
  }

  return { ok: errores.length === 0, errores, dataNormalizada: { ...data, correo, telefono, municipio, comentario, nombre } };
}

export function validarTextoObligatorio(valor, minimo = 4) {
  return limpiarTexto(valor).length >= minimo;
}

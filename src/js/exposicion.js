import { ENDPOINTS } from './config.js';
import { obtenerDatos } from './api.js';
import { escaparHtml } from './utils.js';

export async function cargarPreguntasDefensa() {
  const contenedor = document.getElementById('preguntasDefensa');
  if (!contenedor) return;
  try {
    const preguntas = await obtenerDatos(ENDPOINTS.preguntasDefensa);
    contenedor.innerHTML = preguntas
      .map((pregunta, index) => `
        <div class="border rounded-3 p-2 small">
          <strong>${index + 1}.</strong> ${escaparHtml(pregunta.pregunta)}
        </div>
      `)
      .join('');
  } catch (error) {
    console.error(error);
    contenedor.innerHTML = '<p class="text-danger">No se pudieron cargar las preguntas de defensa.</p>';
  }
}

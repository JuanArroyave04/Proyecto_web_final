import Chart from 'chart.js/auto';
import { ENDPOINTS } from './config.js';
import { obtenerDatos } from './api.js';

let grafico = null;

function contarPorInteres(visitantes) {
  return visitantes.reduce((acumulado, visitante) => {
    const clave = visitante.interes || 'Sin clasificar';
    acumulado[clave] = (acumulado[clave] || 0) + 1;
    return acumulado;
  }, {});
}

function renderIndicadores({ visitantes, mejoras, decisiones }) {
  const contenedor = document.getElementById('indicadoresDashboard');
  if (!contenedor) return;

  const mejorasAltas = mejoras.filter((mejora) => mejora.prioridad === 'Alta').length;
  const indicadores = [
    { titulo: 'Visitantes', valor: visitantes.length, icono: 'bi-people' },
    { titulo: 'Mejoras', valor: mejoras.length, icono: 'bi-arrow-up-right-circle' },
    { titulo: 'Prioridad alta', valor: mejorasAltas, icono: 'bi-exclamation-triangle' },
    { titulo: 'Decisiones', valor: decisiones.length, icono: 'bi-diagram-3' }
  ];

  contenedor.innerHTML = indicadores
    .map((item) => `
      <div class="col-6">
        <div class="metric-card p-3 rounded-4">
          <i class="bi ${item.icono} fs-3 text-success"></i>
          <p class="mb-0 small text-muted">${item.titulo}</p>
          <strong class="fs-3">${item.valor}</strong>
        </div>
      </div>
    `)
    .join('');
}

function renderGrafico(visitantes) {
  const canvas = document.getElementById('graficoIntereses');
  if (!canvas) return;

  const conteo = contarPorInteres(visitantes);
  const labels = Object.keys(conteo);
  const data = Object.values(conteo);

  if (grafico) {
    grafico.destroy();
  }

  grafico = new Chart(canvas, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: 'Visitantes por interes',
          data,
          borderWidth: 1
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: { beginAtZero: true, ticks: { precision: 0 } }
      }
    }
  });
}

export async function actualizarDashboard() {
  try {
    const [visitantes, mejoras, decisiones] = await Promise.all([
      obtenerDatos(ENDPOINTS.visitantes),
      obtenerDatos(ENDPOINTS.mejoras),
      obtenerDatos(ENDPOINTS.decisiones)
    ]);
    renderIndicadores({ visitantes, mejoras, decisiones });
    renderGrafico(visitantes);
  } catch (error) {
    console.error('Error actualizando dashboard', error);
  }
}

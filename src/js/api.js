export async function obtenerDatos(url) {
  const respuesta = await fetch(url);
  if (!respuesta.ok) {
    throw new Error(`No fue posible consultar ${url}`);
  }
  return respuesta.json();
}

export async function crearDato(url, data) {
  const respuesta = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!respuesta.ok) {
    throw new Error(`No fue posible guardar en ${url}`);
  }
  return respuesta.json();
}

export async function actualizarDato(url, id, data) {
  const respuesta = await fetch(`${url}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!respuesta.ok) {
    throw new Error(`No fue posible actualizar el registro ${id}`);
  }
  return respuesta.json();
}

export async function eliminarDato(url, id) {
  const respuesta = await fetch(`${url}/${id}`, { method: 'DELETE' });
  if (!respuesta.ok) {
    throw new Error(`No fue posible eliminar el registro ${id}`);
  }
  return true;
}

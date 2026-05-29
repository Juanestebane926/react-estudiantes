// Unico lugar donde vive la URL de la API.
// En desarrollo apunta a Tomcat local. En produccion lee la variable de entorno.
const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8080/mavenproject3';
const URL_API = `${BASE}/api/estudiantes-bd`;

export async function getEstudiantes() {
  const res = await fetch(URL_API);
  if (!res.ok) throw new Error('Error al obtener los estudiantes');
  return res.json();
}

export async function crearEstudiante({ nombre, edad, nota }) {
  const params = new URLSearchParams({ nombre, edad, nota });
  const res = await fetch(URL_API, { method: 'POST', body: params });
  if (!res.ok) throw new Error('Error al crear el estudiante');
  return res.json();
}

export async function actualizarEstudiante({ id, nombre, edad, nota }) {
  const params = new URLSearchParams({ id, nombre, edad, nota });
  // El servlet lee el id del query string para PUT
  const res = await fetch(`${URL_API}?${params}`, { method: 'PUT', body: params });
  if (!res.ok) throw new Error('Error al actualizar el estudiante');
  return res.json();
}

export async function eliminarEstudiante(id) {
  const res = await fetch(`${URL_API}?id=${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Error al eliminar el estudiante');
  return res.json();
}

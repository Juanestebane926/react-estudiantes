// Componente presentacional puro: recibe una nota y muestra el estado.
// No tiene estado propio, no hace fetch. Solo presenta.
export function EstadoBadge({ nota }) {
  const aprobado = Number(nota) >= 3.0;

  return (
    <span className={`badge ${aprobado ? 'badge-ok' : 'badge-mal'}`}>
      {aprobado ? 'Aprobado' : 'Reprobado'}
    </span>
  );
}

import { useQuery } from '@tanstack/react-query';
import { getEstudiantes } from '../services/estudiantesApi';
import { EstudianteCard } from './EstudianteCard';

export function EstudianteList({ onEditar }) {
  // useQuery maneja por nosotros: loading, error, cache y refetch automatico.
  // queryKey es la "llave" que identifica esta consulta en el cache.
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['estudiantes'],
    queryFn: getEstudiantes,
  });

  if (isLoading) {
    return <p className="estado-mensaje">Cargando estudiantes...</p>;
  }

  if (isError) {
    return <p className="estado-mensaje estado-error">Error: {error.message}</p>;
  }

  const lista = data?.estudiantes ?? [];

  if (lista.length === 0) {
    return <p className="estado-mensaje">No hay estudiantes registrados aun.</p>;
  }

  return (
    <section>
      <h2 className="seccion-titulo">
        Estudiantes registrados <span className="total">({lista.length})</span>
      </h2>
      <div className="lista-cards">
        {lista.map(est => (
          <EstudianteCard
            key={est.id}
            estudiante={est}
            onEditar={onEditar}
          />
        ))}
      </div>
    </section>
  );
}

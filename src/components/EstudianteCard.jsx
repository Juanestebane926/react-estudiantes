import { useMutation, useQueryClient } from '@tanstack/react-query';
import { eliminarEstudiante } from '../services/estudiantesApi';
import { EstadoBadge } from './EstadoBadge';

export function EstudianteCard({ estudiante, onEditar }) {
  const queryClient = useQueryClient();

  // useMutation para eliminar. Cuando termina con exito, invalida la lista
  // para que React Query la vuelva a pedir automaticamente.
  const { mutate: eliminar, isPending } = useMutation({
    mutationFn: () => eliminarEstudiante(estudiante.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['estudiantes'] });
    },
  });

  return (
    <article className="card">
      <div className="card-header">
        <span className="card-id">#{estudiante.id}</span>
        <EstadoBadge nota={estudiante.nota} />
      </div>

      <h3 className="card-nombre">{estudiante.nombre}</h3>

      <div className="card-datos">
        <span>Edad: <strong>{estudiante.edad}</strong></span>
        <span>Nota: <strong>{estudiante.nota}</strong></span>
      </div>

      <div className="card-acciones">
        <button
          className="btn btn-editar"
          onClick={() => onEditar(estudiante)}
        >
          Editar
        </button>
        <button
          className="btn btn-borrar"
          onClick={() => eliminar()}
          disabled={isPending}
        >
          {isPending ? 'Eliminando...' : 'Eliminar'}
        </button>
      </div>
    </article>
  );
}

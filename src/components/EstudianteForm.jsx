import { useMutation, useQueryClient } from '@tanstack/react-query';
import { crearEstudiante, actualizarEstudiante } from '../services/estudiantesApi';
import { useForm } from '../hooks/useForm';

const VALORES_VACIOS = { id: undefined, nombre: '', edad: '', nota: '' };

export function EstudianteForm({ estudianteEditar, onCancelar }) {
  const queryClient = useQueryClient();

  // useForm recibe los valores iniciales.
  // Si hay un estudiante seleccionado para editar, el formulario arranca con sus datos.
  // El useEffect dentro de useForm se encarga de sincronizar cuando cambia estudianteEditar.
  const initialValues = estudianteEditar ?? VALORES_VACIOS;
  const { values, handleChange, reset } = useForm(initialValues);

  const modoEdicion = Boolean(estudianteEditar);

  const { mutate, isPending, isError, error } = useMutation({
    // Si hay id => actualizar, si no => crear. Un solo formulario para los dos casos.
    mutationFn: modoEdicion ? actualizarEstudiante : crearEstudiante,
    onSuccess: () => {
      // Invalida el cache de 'estudiantes' para que la lista se refresque sola
      queryClient.invalidateQueries({ queryKey: ['estudiantes'] });
      reset();
      if (onCancelar) onCancelar(); // cierra el modo edicion en el padre
    },
  });

  function handleSubmit(e) {
    e.preventDefault();
    mutate(values);
  }

  return (
    <section className="form-seccion">
      <h2 className="seccion-titulo">
        {modoEdicion ? `Editando estudiante #${estudianteEditar.id}` : 'Agregar estudiante'}
      </h2>

      <form className="form" onSubmit={handleSubmit}>
        <div className="form-grupo">
          <label htmlFor="nombre">Nombre</label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            placeholder="Ana García"
            value={values.nombre}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-grupo">
          <label htmlFor="edad">Edad</label>
          <input
            id="edad"
            name="edad"
            type="number"
            placeholder="18"
            value={values.edad}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-grupo">
          <label htmlFor="nota">Nota (0 - 5)</label>
          <input
            id="nota"
            name="nota"
            type="number"
            step="0.1"
            min="0"
            max="5"
            placeholder="4.5"
            value={values.nota}
            onChange={handleChange}
            required
          />
        </div>

        {isError && (
          <p className="form-error">{error.message}</p>
        )}

        <div className="form-acciones">
          <button className="btn btn-crear" type="submit" disabled={isPending}>
            {isPending
              ? (modoEdicion ? 'Guardando...' : 'Agregando...')
              : (modoEdicion ? 'Guardar cambios' : 'Agregar estudiante')}
          </button>

          {modoEdicion && (
            <button className="btn btn-cancelar" type="button" onClick={onCancelar}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

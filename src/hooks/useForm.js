import { useState, useEffect } from 'react';

// Custom hook que encapsula toda la logica del formulario.
// El componente que lo usa solo recibe values, handleChange y reset —
// no sabe nada de como se manejan internamente los campos.
export function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);

  // useEffect: se ejecuta cada vez que cambia el id del estudiante que queremos editar.
  // Cuando el usuario hace clic en "Editar" sobre otro estudiante, initialValues.id cambia
  // y el formulario se sincroniza automaticamente con esos datos.
  // Sin este efecto, el formulario mostraria siempre los datos del primer estudiante seleccionado.
  useEffect(() => {
    setValues(initialValues);
  }, [initialValues.id]); // <-- la dependencia clave: solo cuando cambia el estudiante

  function handleChange(e) {
    const { name, value } = e.target;
    // Actualizamos solo el campo que cambio, conservando el resto con spread
    setValues(prev => ({ ...prev, [name]: value }));
  }

  function reset() {
    setValues(initialValues);
  }

  return { values, handleChange, reset };
}

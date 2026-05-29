import { useState } from 'react';
import { EstudianteForm } from './components/EstudianteForm';
import { EstudianteList } from './components/EstudianteList';

// App es el orquestador: decide que se muestra y maneja el estado de "quien se esta editando".
// No hace fetch ni maneja formularios directamente — eso vive en los componentes hijos.
export default function App() {
  const [estudianteEditar, setEstudianteEditar] = useState(null);

  function handleEditar(estudiante) {
    setEstudianteEditar(estudiante);
    // Scroll suave hacia el formulario para que el usuario lo vea
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleCancelar() {
    setEstudianteEditar(null);
  }

  return (
    <div className="contenedor">
      <header className="encabezado">
        <h1>Gestión de Estudiantes</h1>
        <p>Frontend en React conectado a la API de Java con JDBC</p>
      </header>

      <main className="main">
        <EstudianteForm
          estudianteEditar={estudianteEditar}
          onCancelar={handleCancelar}
        />
        <EstudianteList onEditar={handleEditar} />
      </main>
    </div>
  );
}

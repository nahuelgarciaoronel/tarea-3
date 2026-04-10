import React, { useState, useEffect } from 'react';
import UsuarioCard from './UsuarioCard';

const Usuarios = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busqueda, setBusqueda] = useState('');

  const cargarUsuarios = async () => {
    setLoading(true);
    setError('');
    
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      
      if (!res.ok) {
        throw new Error(`Error HTTP: ${res.status}`);
      }
      
      const data = await res.json();
      setUsuarios(data);
    } catch (err) {
      setError(`Error al cargar usuarios: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const usuariosFiltrados = usuarios.filter(usuario =>
    usuario.name.toLowerCase().includes(busqueda.toLowerCase())
  );

  if (loading) {
    return <p className="mensaje-cargando">Cargando usuarios...</p>;
  }

  if (error) {
    return (
      <div className="contenedor-error">
        <p className="mensaje-error">{error}</p>
        <button className="boton-recargar" onClick={cargarUsuarios}>
          Recargar
        </button>
      </div>
    );
  }

  return (
    <div className="usuarios-container">
      <div className="usuarios-controles">
        <input
          type="text"
          className="usuarios-busqueda"
          placeholder="Buscar por nombre..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <button className="boton-recargar" onClick={cargarUsuarios}>
          Recargar
        </button>
      </div>

      {usuariosFiltrados.length === 0 ? (
        <p className="mensaje-sin-resultados">No se encontraron usuarios</p>
      ) : (
        <ul className="usuarios-lista">
          {usuariosFiltrados.map((usuario) => (
            <UsuarioCard
              key={usuario.id}
              nombre={usuario.name}
              email={usuario.email}
              telefono={usuario.phone}
              sitioWeb={usuario.website}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export default Usuarios;

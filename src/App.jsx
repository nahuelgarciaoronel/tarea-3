import React from 'react';
import Usuarios from './components/Usuarios';
import './App.css';

function App() {
  return (
    <div className="container-general">
      <h1 className="titulo">Listado de Usuarios</h1>
      <div className="contenedor-especifico">
        <Usuarios />
      </div>
    </div>
  );
}

export default App

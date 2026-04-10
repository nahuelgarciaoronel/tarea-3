const UsuarioCard = ({ nombre, email, telefono, sitioWeb }) => {
  return (
    <li className="usuario-card">
      <div className="usuario-card-info">
        <h3 className="usuario-card-nombre">{nombre}</h3>
        <p className="usuario-card-email">{email}</p>
        <p className="usuario-card-telefono">{telefono}</p>
        <p className="usuario-card-sitio">{sitioWeb}</p>
      </div>
    </li>
  );
};

export default UsuarioCard;

* Descripción del Proyecto

Aplicación React que consume la API pública de JSONPlaceholder para mostrar un listado de usuarios con funcionalidades de búsqueda y recarga.


* Estructura del Proyecto


```
src/
├── App.jsx                      # Componente principal contenedor
├── App.css                      # Estilos globales
    components/
        ├── Usuarios.jsx         # Componente con lógica de fetch y estados
        ├── UsuarioCard.jsx      # Componente hijo para cada usuario
└── main.jsx                     # Entry point de React
```



* Instalación y Ejecución

1. **Clonar el repositorio**
   
   git clone https://github.com/NahuelGarciaOronel/tarea-3.git
   cd tarea-3
   
   

2. **Instalar dependencias**
   
   npm install
   

3. **Iniciar el servidor de desarrollo**
   
   npm run dev
   

4. **Abrir en el navegador**
   Visita `http://localhost:5173` para ver el proyecto en acción.



* API Utilizada

[JSONPlaceholder - Users](https://jsonplaceholder.typicode.com/users)


* creditos
Alumno: Nahuel Garcia Oronel
Curso: React (181750)
Unidad: 2
Modulo: 2
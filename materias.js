/*
  REGISTRO DE MATERIAS
  --------------------
  Cada materia vive en su propia carpeta dentro de "Materias Finales".
  Adentro tiene sus PDFs/recursos y una subcarpeta "_estudio" con los datos de la página.

  Para agregar una materia nueva:
    1. Crear la carpeta  "Materias Finales/<Nombre de la materia>/"  con sus recursos.
    2. Generar sus archivos de datos en  "<Nombre de la materia>/_estudio/".
    3. Agregar una entrada acá abajo (se suma sola como pestaña nueva).
*/
App.registro([
  {
    id: 'payo',
    carpeta: 'Principios de Administracion',
    datos: ['meta.js', 'u1.js', 'u2.js', 'u3.js', 'u4.js', 'u5.js', 'repaso.js', 'practica.js', 'juegos.js', 'ramas.js']
  }
  // , { id: 'otra', carpeta: 'Otra Materia', datos: ['meta.js', ...] }
]);

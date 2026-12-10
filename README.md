# Materias Finales · Estudio interactivo

Página para preparar finales: teoría por unidades con citas al material original, fichas, quiz,
guía de examen con preguntas de desarrollo, práctica con calculadoras y un **modo Arcade**
(trivia contrarreloj, verdadero/falso, parejas, secuencias, clasificar y simulador de examen)
con XP, niveles, rachas y logros.

## Usarla en tu compu
Abrí `index.html` con doble clic. No necesita internet ni instalar nada.

## Estructura
```
index.html          página
materias.js         registro de materias (una línea por materia)
app/                motor genérico (app.js, juego.js, estilos)
<Materia>/          PDFs de la materia
<Materia>/_estudio/ datos: meta, u1..uN, repaso, practica, juegos, ramas
```

## Agregar una materia
1. Crear la carpeta `<Nombre de la materia>/` con sus PDFs.
2. Generar `<Nombre de la materia>/_estudio/` con los archivos de datos.
3. Sumar una línea en `materias.js`.

## Publicar en GitHub Pages
1. Crear un repositorio en GitHub y subir esta carpeta.
2. En el repositorio: **Settings → Pages → Source: Deploy from a branch → main / (root)**.
3. A los minutos queda en `https://<usuario>.github.io/<repositorio>/`.

El archivo `.nojekyll` es necesario: sin él GitHub Pages no publica las carpetas `_estudio`.
Los PDFs se publican junto con la página: cada cita abre el PDF original en la diapositiva citada.
Si alguna vez se quitan, la página funciona igual y las citas se muestran sin link.
El progreso (XP, "Lo sé", récords) se guarda en el navegador de cada persona.

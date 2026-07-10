# T3 Act5 React

Mini aplicacion creada con Vite + React para practicar los conceptos basicos del framework: componentes, props, estado, eventos, renderizado condicional y listas dinamicas.

## Proyecto

La aplicacion es un tablero de practica donde se muestra:

- Un componente funcional simple: `Header`.
- Un componente con props: `ProfileCard`.
- Un componente con estado y evento: `ProgressCounter`, que usa `useState` para mostrar u ocultar un mensaje.
- Una lista renderizada dinamicamente: `TaskList`, que usa `.map()` para mostrar tareas desde un arreglo.

## Tecnologias

- React
- Vite
- CSS
- GitHub Pages

## Comandos principales

```bash
npm install
npm run dev
npm run build
npm run deploy
```

## Respuestas

### a) Que diferencia hay entre props y state en React?

Las props son datos que un componente recibe desde otro componente, normalmente desde su componente padre. Sirven para reutilizar componentes con informacion diferente. El state es informacion interna del componente que puede cambiar con el tiempo y provocar que React actualice lo que se ve en pantalla.

### b) Por que es importante usar una key al renderizar una lista de elementos?

La `key` ayuda a React a identificar cada elemento de una lista. Esto permite actualizar, agregar o quitar elementos de forma mas eficiente y evita errores visuales cuando cambia el orden o el contenido de la lista.

### c) Explica con tus propias palabras que hace la funcion useState y da un ejemplo de donde la usaste en tu mini aplicacion.

`useState` permite guardar un valor dentro de un componente y cambiarlo cuando ocurre una accion. Cuando el valor cambia, React vuelve a renderizar el componente para mostrar la informacion actualizada. En mi aplicacion lo use en `ProgressCounter` para controlar si se muestra u oculta el mensaje al presionar el boton.

### d) Enlace del repositorio de GitHub

https://github.com/AngelGabrielAntonioMendez/t3_act5_react.git

### e) Enlace del proyecto desplegado en GitHub Pages

https://angelgabrielantoniomendez.github.io/t3_act5_react/

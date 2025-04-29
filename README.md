# tp-base

node v22.14.0

https://www.google.com/url?q=https://medium.com/@yanminthwin/understanding-github-flow-and-git-flow-957bc6e12220&sa=D&source=editors&ust=1744917414774916&usg=AOvVaw3p1SF66uM-GUMNjsaf1PCh

## Comandos importantes de desarrollo
- `npm run build` --> Compila los .ts a .js
- `npm run clean` --> Limpia el dist/
- `npm run start` --> Ejecuta la version compilada del index.ts
- `npm run dev` --> Corre el index.ts directamente; esto usamos nosotros, todos los anteriores son más para producción (automatizaciones de GitHub u otros servicios que van a ejecutar nuestro producto final)
- `npm test` --> Corre los tests con los *.test.js generados (en realidad debería correr los *.test.ts, pero por ahora dejémoslo así para ver cómo funca la compilación)

## Explicación del Git Flow:

El Git Flow cuenta con dos branches o ramas principales: la main y el develop. Aunque también estarán acompañadas de otras ramas auxiliares. A continuación explicaremos el propósito de cada rama:

- Rama main: releases productivos y estables

- Rama develop: para la integración de las features desarrolladas. Contienen código en progreso.

- Rama feature: Se originan de la rama develop, cuando se quieren agregar nuevas features o arreglar bugs.

- Rama release: para testear y arreglar bugs de un conjunto de features listos para entrar en producción. Esta rama se origina de una rama develop.

- Rama hotfix: para corregir rápidamente problemas críticos del código producción (que se encuentra en la rama main). Se originan de la rama main.

El beneficio que ofrece la forma de trabajo Git Flow es que diferentes equipos pueden trabajar simultáneamente en diferentes ramas feature. 


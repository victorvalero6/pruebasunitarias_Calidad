# Clasificador de Triángulos

Clasifica un triángulo como **Equilátero**, **Isósceles** o **Escaleno** según las longitudes de sus lados.

## Requisitos

- [Node.js](https://nodejs.org/) v14 o superior

## Instalación

```bash
npm install
```

## Ejecutar las pruebas

```bash
npm test
```

## Uso

```js
const { clasificarTriangulo } = require('./triangulo');

console.log(clasificarTriangulo(3, 3, 3)); // Equilátero
console.log(clasificarTriangulo(5, 5, 3)); // Isósceles
console.log(clasificarTriangulo(3, 4, 5)); // Escaleno
```

/**
 * @param {number} a
 * @param {number} b 
 * @param {number} c 
 * @returns {string} 'Equilátero', 'Isósceles' o 'Escaleno'
 * @throws {Error} 
 */
function clasificarTriangulo(a, b, c) {
  if (!Number.isInteger(a) || !Number.isInteger(b) || !Number.isInteger(c)) {
    throw new Error('Las longitudes deben ser números enteros');
  }

  if (a <= 0 || b <= 0 || c <= 0) {
    throw new Error('Las longitudes deben ser mayores que cero');
  }

  if (a + b <= c || a + c <= b || b + c <= a) {
    throw new Error('Los lados no forman un triángulo válido');
  }

  if (a === b && b === c) {
    return 'Equilátero';
  }

  if (a === b || b === c || a === c) {
    return 'Isósceles';
  }

  return 'Escaleno';
}

module.exports = { clasificarTriangulo };

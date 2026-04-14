const { clasificarTriangulo } = require('./triangulo');


// CLASES DE EQUIVALENCIA VÁLIDAS


describe('Clases de equivalencia válidas', () => {
  test('Triángulo equilátero (todos los lados iguales)', () => {
    // Arrange
    const a = 3, b = 3, c = 3;
    const expected = 'Equilátero';

    // Act
    const result = clasificarTriangulo(a, b, c);

    // Assert
    expect(result).toBe(expected);
  });

  test('Triángulo isósceles (a === b)', () => {
    // Arrange
    const a = 5, b = 5, c = 3;
    const expected = 'Isósceles';

    // Act
    const result = clasificarTriangulo(a, b, c);

    // Assert
    expect(result).toBe(expected);
  });

  test('Triángulo isósceles (b === c)', () => {
    // Arrange
    const a = 3, b = 5, c = 5;
    const expected = 'Isósceles';

    // Act
    const result = clasificarTriangulo(a, b, c);

    // Assert
    expect(result).toBe(expected);
  });

  test('Triángulo isósceles (a === c)', () => {
    // Arrange
    const a = 5, b = 3, c = 5;
    const expected = 'Isósceles';

    // Act
    const result = clasificarTriangulo(a, b, c);

    // Assert
    expect(result).toBe(expected);
  });

  test('Triángulo escaleno (todos los lados diferentes)', () => {
    // Arrange
    const a = 3, b = 4, c = 5;
    const expected = 'Escaleno';

    // Act
    const result = clasificarTriangulo(a, b, c);

    // Assert
    expect(result).toBe(expected);
  });
});

// CLASES DE EQUIVALENCIA INVÁLIDAS

describe('Clases de equivalencia inválidas', () => {
  test('Lado negativo lanza error', () => {
    // Arrange
    const a = -1, b = 2, c = 3;

    // Act & Assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('Las longitudes deben ser mayores que cero');
  });

  test('Lado igual a cero lanza error', () => {
    // Arrange
    const a = 0, b = 4, c = 5;

    // Act & Assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('Las longitudes deben ser mayores que cero');
  });

  test('Lados que no forman triángulo (a + b < c) lanza error', () => {
    // Arrange
    const a = 1, b = 2, c = 10;

    // Act & Assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('Los lados no forman un triángulo válido');
  });

  test('Lados que no forman triángulo (b + c < a) lanza error', () => {
    // Arrange
    const a = 10, b = 1, c = 2;

    // Act & Assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('Los lados no forman un triángulo válido');
  });

  test('Lados que no forman triángulo (a + c < b) lanza error', () => {
    // Arrange
    const a = 1, b = 10, c = 2;

    // Act & Assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('Los lados no forman un triángulo válido');
  });

  test('Entrada no entera (decimal) lanza error', () => {
    // Arrange
    const a = 3.5, b = 4, c = 5;

    // Act & Assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('Las longitudes deben ser números enteros');
  });
});

// CONDICIONES DE BORDE


describe('Condiciones de borde', () => {
  test('Triángulo equilátero mínimo (1, 1, 1)', () => {
    // Arrange
    const a = 1, b = 1, c = 1;
    const expected = 'Equilátero';

    // Act
    const result = clasificarTriangulo(a, b, c);

    // Assert
    expect(result).toBe(expected);
  });

  test('Suma de dos lados exactamente igual al tercero no es triángulo (a + b = c)', () => {
    // Arrange
    const a = 1, b = 2, c = 3;

    // Act & Assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('Los lados no forman un triángulo válido');
  });

  test('Suma de dos lados exactamente igual al tercero no es triángulo (a + c = b)', () => {
    // Arrange
    const a = 2, b = 6, c = 4;

    // Act & Assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('Los lados no forman un triángulo válido');
  });

  test('Suma de dos lados exactamente igual al tercero no es triángulo (b + c = a)', () => {
    // Arrange
    const a = 7, b = 3, c = 4;

    // Act & Assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('Los lados no forman un triángulo válido');
  });

  test('Isósceles con diferencia mínima entre lados (2, 2, 3)', () => {
    // Arrange
    const a = 2, b = 2, c = 3;
    const expected = 'Isósceles';

    // Act
    const result = clasificarTriangulo(a, b, c);

    // Assert
    expect(result).toBe(expected);
  });

  test('Escaleno con lados grandes', () => {
    // Arrange
    const a = 1000000, b = 999999, c = 999998;
    const expected = 'Escaleno';

    // Act
    const result = clasificarTriangulo(a, b, c);

    // Assert
    expect(result).toBe(expected);
  });

  test('Equilátero con lados grandes', () => {
    // Arrange
    const a = 1000000, b = 1000000, c = 1000000;
    const expected = 'Equilátero';

    // Act
    const result = clasificarTriangulo(a, b, c);

    // Assert
    expect(result).toBe(expected);
  });

  test('Todos los lados negativos lanzan error', () => {
    // Arrange
    const a = -3, b = -4, c = -5;

    // Act & Assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('Las longitudes deben ser mayores que cero');
  });

  test('Todos los lados cero lanzan error', () => {
    // Arrange
    const a = 0, b = 0, c = 0;

    // Act & Assert
    expect(() => clasificarTriangulo(a, b, c)).toThrow('Las longitudes deben ser mayores que cero');
  });
});

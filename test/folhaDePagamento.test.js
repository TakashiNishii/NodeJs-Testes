module.imports = require;

const { somaHorasExtras, calculaDescontos } = require('../index');
const { test, expect, describe, it } = require('@jest/globals');

describe('Testes dos cálculos de folha', () => {
  it('Deve retornar a soma das horas extras', () => {
    const esperado = 2500;
    const retornado = somaHorasExtras(2000, 500);

    expect(retornado).toBe(esperado);
  })

  test('Deve descontar o valor do salario', () => {
    const esperado = 2300;
    const retornado = calculaDescontos(2500, 200);

    expect(retornado).toBe(esperado);
  })
  // it() === test(), mas o it() é mais utilizado para descrever o comportamento esperado
})

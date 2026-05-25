const Calculadora = require("../src/calculadora");

/**
 * TESTE COM FALHA PROPOSITAL
 * ==========================
 * Este arquivo serve para demonstrar o bloqueio da pipeline CI.
 * Basta substituir o arquivo original por este para gerar erro.
 */

describe("Calculadora – Teste com FALHA PROPOSITAL", () => {
  let calc;

  beforeEach(() => {
    calc = new Calculadora();
  });

  test("FALHA PROPOSITAL: somar(2, 3) deveria retornar 99", () => {
    expect(calc.somar(2, 3)).toBe(99);
  });
});

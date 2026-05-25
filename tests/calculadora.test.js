const Calculadora = require("../src/calculadora");

describe("Calculadora", () => {
  let calc;

  beforeEach(() => {
    calc = new Calculadora();
  });

  test("deve somar dois números", () => {
    expect(calc.somar(2, 3)).toBe(5);
  });

  test("deve subtrair dois números", () => {
    expect(calc.subtrair(10, 4)).toBe(6);
  });

  test("deve multiplicar dois números", () => {
    expect(calc.multiplicar(3, 4)).toBe(12);
  });
});

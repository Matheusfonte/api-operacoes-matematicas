import Service from "../src/services/exercicios.js";

describe("Operações Matemáticas", () => {

    beforeAll(() => {
        console.log("Iniciando testes");
    });

    afterAll(() => {
        console.log("Finalizando testes");
    });

    it("Deve somar corretamente", () => {
        expect(Service.Somar(10, 5)).toBe(15);
    });

    it("Deve subtrair corretamente", () => {
        expect(Service.Subtrair(10, 5)).toBe(5);
    });

    it("Deve multiplicar corretamente", () => {
        expect(Service.Multiplicar(10, 5)).toBe(50);
    });

    it("Deve dividir corretamente", () => {
        expect(Service.Dividir(10, 5)).toBe(2);
    });

    it("Deve somar negativos", () => {
        expect(Service.Somar(-10, 5)).toBe(-5);
    });

    it("Deve multiplicar por zero", () => {
        expect(Service.Multiplicar(10, 0)).toBe(0);
    });

    it("Deve gerar erro ao dividir por zero", () => {
        expect(() => {
            Service.Dividir(10, 0);
        }).toThrow("Divisão por zero não permitida");
    });

    it("Deve calcular potência corretamente", () => {
        expect(Service.Potencia(2, 3)).toBe(8);
    });

    it("Deve calcular potência com expoente zero", () => {
        expect(Service.Potencia(5, 0)).toBe(1);
    });

    it("Deve calcular raiz corretamente", () => {
        expect(Service.Raiz(25)).toBe(5);
    });

    it("Deve calcular raiz de zero", () => {
        expect(Service.Raiz(0)).toBe(0);
    });

    it("Deve gerar erro para raiz negativa", () => {
        expect(() => {
            Service.Raiz(-25);
        }).toThrow(
            "Não existe raiz quadrada real de número negativo"
        );
    });

});
class Service {
    Somar(num1, num2) {
        return num1 + num2;
    }

    Subtrair(num1, num2) {
        return num1 - num2;
    }

    Multiplicar(num1, num2) {
        return num1 * num2;
    }

    Dividir(num1, num2) {
        if (num2 === 0) {
            throw new Error("Divisão por zero não permitida");
        }

        return num1 / num2;
    }

    Potencia(base, expoente) {
        return Math.pow(base, expoente);
    }

    Raiz(num) {
        if (num < 0) {
            throw new Error(
                "Não existe raiz quadrada real de número negativo"
            );
        }

        return Math.sqrt(num);
    }
}

export default new Service();
import Service from "../services/exercicios.js";

class Controller {

    validar(num1, num2) {
        if (
            num1 === undefined ||
            num2 === undefined ||
            isNaN(num1) ||
            isNaN(num2)
        ) {
            throw new Error("Valores inválidos");
        }
    }

    validarRaiz(num1) {
        if (
            num1 === undefined ||
            isNaN(num1)
        ) {
            throw new Error("Valor inválido");
        }
    }

    Somar(req, res) {
        try {
            const { num1, num2 } = req.body;

            this.validar(num1, num2);

            const resultado = Service.Somar(
                Number(num1),
                Number(num2)
            );

            res.status(200).send({ resultado });

        } catch (error) {
            res.status(400).send({ erro: error.message });
        }
    }

    Subtrair(req, res) {
        try {
            const { num1, num2 } = req.body;

            this.validar(num1, num2);

            const resultado = Service.Subtrair(
                Number(num1),
                Number(num2)
            );

            res.status(200).send({ resultado });

        } catch (error) {
            res.status(400).send({ erro: error.message });
        }
    }

    Multiplicar(req, res) {
        try {
            const { num1, num2 } = req.body;

            this.validar(num1, num2);

            const resultado = Service.Multiplicar(
                Number(num1),
                Number(num2)
            );

            res.status(200).send({ resultado });

        } catch (error) {
            res.status(400).send({ erro: error.message });
        }
    }

    Dividir(req, res) {
        try {
            const { num1, num2 } = req.body;

            this.validar(num1, num2);

            const resultado = Service.Dividir(
                Number(num1),
                Number(num2)
            );

            res.status(200).send({ resultado });

        } catch (error) {
            res.status(400).send({ erro: error.message });
        }
    }

    Potencia(req, res) {
        try {
            const { num1, num2 } = req.body;

            this.validar(num1, num2);

            const resultado = Service.Potencia(
                Number(num1),
                Number(num2)
            );

            res.status(200).send({ resultado });

        } catch (error) {
            res.status(400).send({ erro: error.message });
        }
    }

    Raiz(req, res) {
        try {
            const { num1 } = req.body;

            this.validarRaiz(num1);

            const resultado = Service.Raiz(
                Number(num1)
            );

            res.status(200).send({ resultado });

        } catch (error) {
            res.status(400).send({ erro: error.message });
        }
    }
}

export default new Controller();
const { calcularDesconto } = require("../nivel1(feito)/calcularDesconto");

// TODO: implementar 3 testes usando toBe.

test.todo("aplica 10% de desconto em compra de R$ 100 (esperado 90)");
test.todo("aplica 50% de desconto em compra de R$ 80 (esperado 40)");
test.todo("aplica 0% de desconto em compra de R$ 200 (esperado 200)");

    describe('Calcula desconto', () => {
        test('Aplica desconto de 10% em compra de R$ 100', () => {
            expect(calcularDesconto(100, 0.10)).toBe(90);
        });

        test('Aplica desconto de 50% em compra de R$ 80', () => {
            expect(calcularDesconto(80, 0.50)).toBe(40);
        });

        test('Aplica desconto de 0% em compra de R$ 200', () => {
            expect(calcularDesconto(200, 0)).toBe(200);
        });
    });
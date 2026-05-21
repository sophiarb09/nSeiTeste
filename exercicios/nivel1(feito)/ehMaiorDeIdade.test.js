const { ehMaiorDeIdade } = require("../nivel1(feito)/ehMaiorDeIdade");

// TODO: implementar 3 testes usando toBe (incluir um de borda).

test.todo("idade 17 retorna false");
test.todo("idade 18 (caso de borda) retorna true");

describe('Função ehMaiorDeIdade', () => {

    test('idade 25 retorna true', () => {
        expect(ehMaiorDeIdade(25)).toBeTruthy();
    });
    
    test('idade 17 retorna false', () => {
        expect(ehMaiorDeIdade(17)).toBeFalsy();
    });

    test('idade 18 (caso de borda) retorna true', () => {
        expect(ehMaiorDeIdade(18)).toBeTruthy();
    });
});

function calc() {
    const n1 = prompt("digite o primeiro numero")
    const n2 = prompt("digite o segundo numero")
    const sinal = prompt("digite o sinal")


    if (nome !== '' && altura !== '' && peso !== '') {
        soma = n1 + n2;
        sub = n1 - n2;
        div = n1 / n2;
        multi = n1 * n2;

        let resulv = '';

        if (sinal == "+") {
            resulv = soma;
            console.log(resulv);
        } else if (sinal == "-") {
            resulv = sub;
            console.log(resulv);
        } else if (sinal == "x") {
            resulv = multi;
            console.log(resulv);
        } else if (sinal == "/") {
            resulv = div;
            console.log(resulv);
        } else {
            resulv = 'operador nao existente'
            console.log(resulv)
        }
    } else {
        console.log('Preencha todos os campos!!!');
    }
}
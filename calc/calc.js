function calc() {
    const n1 = document.getElementById('n1').value;
    const n2 = document.getElementById('n2').value;
    const sinal = document.getElementById('operador').value;
    const result = document.getElementById('resultad');

    if (nome !== '' && altura !== '' && peso !== '') {
        const soma = (n1 + n2);
        const sub = (n1 - n2);
        const div = (n1 / n2);
        const multi = (n1 * n2);

        let resulv = '';

        if (sinal == "+") {
            resulv = soma;
        } else if (sinal == "-") {
            resulv = sub;
        } else if (sinal == "x") {
            resulv = multi;
        } else if (sinal == "/") {
            resulv = div;
        } else {
            resulv = 'operador nao existente';
        }
        result.textContent = `${resulv}`;
    } else {
        result.textContent = 'Preencha todos os campos!!!';
    }
}
calcular.addEventListener('click', calc);
let user = "123"
let senhasalva = "123";
let ntentativas = 3;
let senhadigitada;
while (ntentativas > 0) {
    let diguser = prompt("Digite a o usuario ");
    senhadigitada = prompt("Digite a senha:");
    //if (senhadigitada === senhasalva && diguser === user) {
    if (senhadigitada === senhasalva) {
        if (diguser === user) {
            alert("Acesso feito com sucesso!");
            break;
        }
    } else {
        alert("Senha ou usuário incorreto. Tente novamente.");
        ntentativas--;
    }
}

const calcular = document.getElementById('calcular');
const operacao = document.getElementById('calculadora')

function imc() {
    const nome = document.getElementById('nome').value;
    const altura = document.getElementById('altura').value;
    const peso = document.getElementById('peso').value;
    const resultado = document.getElementById('resultado');

    if (nome !== '' && altura !== '' && peso !== '') {

        const valorIMC = (peso / (altura * altura)).toFixed(1);

        let classificacao = '';

        if (valorIMC < 18.5) {
            classificacao = 'abaixo do peso.';
        } else if (valorIMC < 25) {
            classificacao = 'com peso ideal. Parabéns!!!';
        } else if (valorIMC < 30) {
            classificacao = 'levemente acima do peso.';
        } else if (valorIMC < 35) {
            classificacao = 'com obesidade grau I.';
        } else if (valorIMC < 40) {
            classificacao = 'com obesidade grau II';
        } else {
            classificacao = 'com obesidade grau III. Cuidado!!';
        }

        resultado.textContent = `${nome} seu IMC é ${valorIMC} e você está ${classificacao}`;

    } else {
        resultado.textContent = 'Preencha todos os campos!!!';
    }
}
calcular.addEventListener('click', imc);
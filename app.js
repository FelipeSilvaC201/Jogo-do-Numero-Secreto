let listaDeNumeros = [];
let numlimite = 10;
let numeroSecreto = geradorDeNumero();
let tentativas = 1;

function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}
function mensagensIniciais() {
    exibirTextoNaTela('h1', 'Jogo do número secreto' );
    exibirTextoNaTela('p','Escolha um número entre 1 e 10' );
}
mensagensIniciais();

function verificarChute() {
    let chute = document.querySelector('input').value;
    
    if (chute == numeroSecreto){
        exibirTextoNaTela('h1', 'Parabéns');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `você acertou o número secreto com ${tentativas} ${palavraTentativa}`;
        exibirTextoNaTela('p', mensagemTentativas );
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else{
        if (chute > numeroSecreto){
            exibirTextoNaTela('p', 'O número secreto é menor');
        }else{
            exibirTextoNaTela('p', 'O número secreto e maior');
        }
        tentativas++
        limparCampo()
    }
}

function geradorDeNumero() {
    let numeroEscolhido = parseInt(Math.random() * numlimite + 1);
    let quantidadeDeElementosEscolhidos = listaDeNumeros.length;
    if (quantidadeDeElementosEscolhidos == numlimite ){
        listaDeNumeros = [];
    }
    if (listaDeNumeros.includes(numeroEscolhido)){
        return geradorDeNumero();
    } else{
        listaDeNumeros.push(numeroEscolhido);
        console.log(listaDeNumeros);
        return numeroEscolhido;
    }
}

function limparCampo(params) {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo(){
    numeroSecreto= geradorDeNumero();
    limparCampo();
    tentativas=1;
    mensagensIniciais();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}
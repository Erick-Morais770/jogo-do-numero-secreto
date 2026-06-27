//document.querySelector seleciona dentro do HTML a tag desejada
//innerHTML - dentro do HTML

//let titulo = document.querySelector('h1');
//titulo.innerHTML = 'Jogo do número secreto';
let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;
//função - um trecho de código que é responsável por uma ação
function exibirTextoNaTela(tag,texto) {
 let campo = document.querySelector(tag);
 campo.innerHTML = texto;
 responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});

}

function exibirMensagemInicial() {
exibirTextoNaTela('h1','Jogo do número secreto');
exibirTextoNaTela('p','Escolha um número entre 1 e 10');
}

exibirMensagemInicial();

//booleano - valor que pode ser verdadeiro (true) ou falso (false)
function verificarChute() {
    // .value serve para obter ou definir o conteúdo de texto 
    //de elementos de formulário HTML (como input, textarea e select). 
    // Ela é essencial para ler o que o usuário digitou, alterar dinamicamente 
    // o texto exibido ou capturar seleções
    let chute = document.querySelector('input').value;

    if (chute == numeroSecreto) {
        exibirTextoNaTela('h1','Acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o número secreto com
        ${tentativas} ${palavraTentativa}`;
        exibirTextoNaTela('p',mensagemTentativas);
        document.getElementById ('reiniciar').removeAttribute
        ('disabled');
    } else
            if (chute > numeroSecreto) {
            exibirTextoNaTela('p', 'O número secreto é menor!');
            }
            else {
                exibirTextoNaTela ('p', 'O numéro secreto é maior!');
        }
        tentativas++;
        limparCampo();
    // = é usado para atribuir valor , == para comparar valor
    //console.log (chute==numeroSecreto);
}
//return = usado para retornar 'guardar' a informação gerada
function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() *numeroLimite + 1);
    let quatidadeDeElementosNaLista = listaDeNumerosSorteados.length

    if (quatidadeDeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = [];
    }

    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
       listaDeNumerosSorteados.push(numeroEscolhido);
       return numeroEscolhido;
    }
    //includes - forma de verificar se um item está na array
    //push - inclui um elemento ao final da array
    // pop - remove o último elemento da array
}
function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}
function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled',
    true);
}
//array = lista ----- ex:  
// var frutas = ["Maçã","Banana"];
//console.log(frutas.length);
//length = tamanho da lista

//a maioria das linguanges utiliza colchetes para se tratar de listas
//em uma lista o primeiro elemento sempre terá o indíce 0
//para acessar o primeiro item de uma lista
// var primeiro = frutas [0];
//para acessar o último item de uma lista
//var ultimo = frutas(frutas.length -1);
// como o primeiro item sempre tem valor de 0 ao diminuirmos 1 da lista toda sempre teremos o último item

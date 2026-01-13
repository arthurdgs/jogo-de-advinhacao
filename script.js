let max = 100;
let min = 1;
let tentativasTotais = 5; 
let chuteJogador;
const numeroSecreto = Math.floor(Math.random() * (max - min + 1)) + min;

// Executa uma vez ao carregar para desenhar os 5 corações iniciais
atualizarVidasNaTela(); 

function verificarChute() {
    chuteJogador = parseInt(document.getElementById("chutejogador").value);
    let elementoDica = document.getElementById("dica");
    let botao = document.getElementById("botaochute");

    if (chuteJogador === numeroSecreto) {
        elementoDica.innerText = "Parabéns! Você acertou!";
        elementoDica.style.color = "green";
        botao.disabled = true;
    } else {
        tentativasTotais--; // Diminui a vida
        atualizarVidasNaTela(); // Chama o loop para redesenhar os corações

        if (tentativasTotais === 0) {
            elementoDica.innerText = "Fim de jogo! Era o " + numeroSecreto;
            botao.disabled = true;
        } else {
            if (chuteJogador > numeroSecreto) {
                elementoDica.innerText = "Tente um número MENOR.";
            } else {
                elementoDica.innerText = "Tente um número MAIOR.";
            }
        }
    }
    document.getElementById("chutejogador").value = "";
}

// --- Atualizar corações de acordo com o número de vidas 
function atualizarVidasNaTela() {
    let elementoTentativas = document.getElementById("tentativas");
    let coracoes = "";

    for (let i = 0; i < tentativasTotais; i++) {
        coracoes = coracoes + "❤️ ";
    }

    elementoTentativas.innerText = "Vidas: " + coracoes;
} 
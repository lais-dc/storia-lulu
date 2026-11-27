const caixaPrincipal = document.querySelector(".caixa-pricipal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Quando os Estados Unidos conquistaram sua independência, adotaram uma nova forma de governo, em que o presidente do país é escolhido por meio de votação. A disputa de 1800 ficou entre os senadores Thomas Jefferson e Aaron Burr, e quando eles ficaram empatados, coube ao deputado Alexander Hamilton o voto da decisão final. Jefferson e Hamilton se odeiam intensamente, sempre discutindo no tribunal. Burr e Hamilton ja foram bons amigos, mas recentemente tiveram brigas e divergências de valores e crenças. Em quem Halminton deve votar?",
        alternativas: [
            {
                texto: " Thomas Jefferson",
                afirmação: "afirmação"
            },
            {
                texto: "Aaron Burr",
                afirmação: "afirmação"
            }
            
        ]
    },
    {
        enunciado: "Thomas Jefferson ganha a eleição e se torna o presidente dos EUA, também correm rumores de que o voto de decisão foi dado por Hamilton, o que irrita profundamente Burr. Hamilton também não fica contente quando a cadeira de seu sogro no parlamento é passada para Aaron Burr e não para ele. Nesse ano, a votação é para governador do estado de Nova York. Aaron Burr concorre com Morgan Lewis, do mesmo partido de Hamilton, para o cargo. Ambos esperam contar com o apoio de Hamilton para sua campanha. Alexander Hamilton vai:",
        alternativas: [
            {
                texto: "apoiar a campanha de Lewis",
                afirmação: "afirmação"
            },
            {
                texto: "apoiar vigorosamente campanha contra Burr",
                afirmação: "afirmação"
            }
            
            
        ]
    },
    {
        enunciado: "Após muitas desavenças e intrigas entre Burr e Hamilton, as eleições foram a gota da água para que Aaron Burr perdesse todo o respeito e paciência com Alexander Hamilton. Num ponto em que a bagagem de brigas entre os dois já não é mais suportável, Burr desafia Hamilton para um duelo ao amanhecer. Por mais que o odeie, Hamilton não tem a intenção de matar seu rival, mas sabe que Burr está com muita raiva e pode muito bem aproveitar a oportunidade. A contagem regressiva chega no 10, Hamilton então escolhe: ",
        alternativas: [
            {
                texto: "atirar parar cima",
                afirmação: "afirmação"
            },
            {
                texto: "atirar em Burr",
                afirmação: "afirmação"
            }
            
            
        ]
    },
    {
        enunciado: "Aaron Burr, não pretendia matar Hamilton, mas não estava disposto a morrer naquela hora. Seus amigos sempre comentam como ele é ruim de mira, então quando ele aponta para atirar no braço de Hmilton, acaba acertando um golpe fatal no peito do mesmo. Burr observa descrente o corpo de Alexander. Mesmo sendo inimigos, ainda existe uma sensibilidade pela antiga amizade já a tempo perdida. Aaron Burr deve: ",
        alternativas: [
            {
                texto: "levar hamilton até um hospital",
                afirmação: "afirmação"
            },
            {
                texto: "deixa-lo por si só no local",
                afirmação: "afirmação"
            }
            
        ]
    },
    {
        enunciado: "Alexander Hamilton foi um grande homem. Lutou na guerra, ajudou na conquista da liberdade de seu país, sempre lutando pelo que acredita ser o certo. Mesmo assim, o tiro de Aaron Burr é fatal, e ele não resiste ao ferimento. Ele deixa para trás sua esposa, seus amigos, seu país em ascençaõ e Aaron Burr com um peso na consciência para sempre",
        alternativas: [
            {
                texto: "Esse é o fim de sua históra",
                afirmação: "afirmação"
            },
            
        ]
    },
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativa = document.createElement("button");
        botaoAlternativa.textContent = alternativa.texto;
        botaoAlternativa.addEventListener("click",() => respostaSelecionada(alternativa));
        
        caixaAlternativas.appendChild(botaoAlternativa);
    }
}
function respostaSelecionada(opçãoSelecionada){
    function respostaSelecionada(opcaoSelecionada){
    const afirmacoes = opcaoSelecionada.afirmacoes;
    historiaFinal = afirmacoes;
    atual++;
    mostraPergunta();
    }
}
mostraPergunta();
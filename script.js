// ==========================================
// EXPERIMENTO DE ÓPTICA GEOMÉTRICA
// ==========================================


// Pegando os elementos do HTML

const controleGrau = document.getElementById("grau");
const grauValor = document.getElementById("grauValor");

const botaoLente = document.getElementById("botaoLente");
const botaoCirurgia = document.getElementById("botaoCirurgia");

const lente = document.getElementById("lente");
const foco = document.getElementById("foco");

const estado = document.getElementById("estado");
const mensagem = document.getElementById("mensagem");


// Estado inicial

let lenteAtiva = false;
let cirurgiaAtiva = false;


// ==========================================
// ALTERAR O GRAU
// ==========================================

controleGrau.addEventListener("input", function () {

    const grau = Number(controleGrau.value);

    // Mostra o valor selecionado

    if (grau === 0) {
        grauValor.textContent = "0,00";
    } else {
        grauValor.textContent = "-" + grau.toFixed(2).replace(".", ",");
    }


    // Se a cirurgia estiver ativa,
    // o foco continua na retina.

    if (cirurgiaAtiva) {
        atualizarCirurgia();
        return;
    }


    // Se a lente estiver ativa,
    // o foco também fica corrigido.

    if (lenteAtiva) {
        atualizarLente();
        return;
    }


    // Sem correção

    atualizarMiopia(grau);

});


// ==========================================
// SIMULAÇÃO DA MIOPIA
// ==========================================

function atualizarMiopia(grau) {

    estado.textContent = "COM MIOPIA";

    foco.style.background = "#e95d5d";

    foco.style.boxShadow =
        "0 0 0 7px rgba(233,93,93,.15)";


    // Quanto maior o grau,
    // mais próximo da córnea fica o foco.

    const posicao = 170 + (grau * 18);

    foco.style.right = posicao + "px";


    if (grau === 0) {

        estado.textContent = "VISÃO NORMAL";

        foco.style.background = "#43a66a";

        mensagem.innerHTML = `
            <strong>Os raios chegam ao foco correto.</strong>
            <p>
                Neste exemplo, não há grau de miopia.
                A imagem é formada sobre a retina.
            </p>
        `;

    } else {

        mensagem.innerHTML = `
            <strong>A imagem está sendo formada antes da retina.</strong>
            <p>
                Isso representa a miopia. Os raios de luz
                convergem antes de chegar à retina.
            </p>
        `;

    }

}


// ==========================================
// BOTÃO DA LENTE
// ==========================================

botaoLente.addEventListener("click", function () {

    cirurgiaAtiva = false;

    lenteAtiva = !lenteAtiva;

    lente.classList.toggle("ativa");


    if (lenteAtiva) {

        botaoLente.textContent =
            "👓 Retirar lente";

        atualizarLente();

    } else {

        botaoLente.textContent =
            "👓 Colocar lente";

        atualizarMiopia(Number(controleGrau.value));

    }

});


// ==========================================
// SIMULAÇÃO COM LENTE
// ==========================================

function atualizarLente() {

    estado.textContent = "COM LENTE CORRETIVA";

    foco.style.right = "70px";

    foco.style.background = "#43a66a";

    foco.style.boxShadow =
        "0 0 0 7px rgba(67,166,106,.15)";


    mensagem.innerHTML = `
        <strong>A lente ajudou a corrigir o caminho da luz.</strong>
        <p>
            A lente divergente modifica a direção dos raios
            para que o foco se aproxime da retina.
        </p>
    `;

}


// ==========================================
// BOTÃO DA CIRURGIA
// ==========================================

botaoCirurgia.addEventListener("click", function () {

    cirurgiaAtiva = !cirurgiaAtiva;

    lenteAtiva = false;

    lente.classList.remove("ativa");

    botaoLente.textContent =
        "👓 Colocar lente";


    if (cirurgiaAtiva) {

        atualizarCirurgia();

        botaoCirurgia.textContent =
            "↩ Voltar para antes";

    } else {

        atualizarMiopia(Number(controleGrau.value));

        botaoCirurgia.textContent =
            "✨ Ver depois da cirurgia";

    }

});


// ==========================================
// DEPOIS DA CIRURGIA
// ==========================================

function atualizarCirurgia() {

    estado.textContent =
        "REPRESENTAÇÃO APÓS A CIRURGIA";

    foco.style.right = "70px";

    foco.style.background = "#43a66a";

    foco.style.boxShadow =
        "0 0 0 7px rgba(67,166,106,.15)";


    mensagem.innerHTML = `
        <strong>Agora o foco está representado sobre a retina.</strong>
        <p>
            Algumas cirurgias refrativas alteram a forma da córnea,
            modificando a maneira como a luz é refratada.
            Aqui estamos fazendo uma representação simplificada
            para estudar a óptica geométrica.
        </p>
    `;

}


// ==========================================
// REINICIAR
// ==========================================

function reiniciarExperimento() {

    controleGrau.value = 2;

    grauValor.textContent = "-2,00";

    lenteAtiva = false;

    cirurgiaAtiva = false;

    lente.classList.remove("ativa");

    botaoLente.textContent =
        "👓 Colocar lente";

    botaoCirurgia.textContent =
        "✨ Ver depois da cirurgia";

    atualizarMiopia(2);

}
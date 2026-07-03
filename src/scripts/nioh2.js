// NIOH 2 — Especial de Aniversário (30/10)
// Contador regressivo até a expiração do cupom de desconto.
AOS.init({ once: true, duration: 700 });

// >>> Data-tema: aniversário / expiração do cupom.
// Para reutilizar a landing, basta trocar a data abaixo (mês em inglês).
const expiracaoDoCupom = new Date("Oct 30, 2026 23:59:59");
const timestampDaExpiracao = expiracaoDoCupom.getTime();

const MS_SEGUNDO = 1000;
const MS_MINUTO = MS_SEGUNDO * 60;
const MS_HORA = MS_MINUTO * 60;
const MS_DIA = MS_HORA * 24;

const elDias = document.getElementById("dias");
const elHoras = document.getElementById("horas");
const elMinutos = document.getElementById("minutos");
const elSegundos = document.getElementById("segundos");
const contador = document.getElementById("contador");

// Sempre exibe dois dígitos (ex.: 07 em vez de 7).
function doisDigitos(valor) {
    return String(valor).padStart(2, "0");
}

const contaOTempo = setInterval(function () {
    const timestampAtual = new Date().getTime();
    const tempoRestante = timestampDaExpiracao - timestampAtual;

    if (tempoRestante <= 0) {
        clearInterval(contaOTempo);
        contador.classList.add("is-expired");
        contador.innerHTML = "Oferta encerrada &mdash; até a próxima temporada, guerreiro.";
        return;
    }

    const dias = Math.floor(tempoRestante / MS_DIA);
    const horas = Math.floor((tempoRestante % MS_DIA) / MS_HORA);
    const minutos = Math.floor((tempoRestante % MS_HORA) / MS_MINUTO);
    const segundos = Math.floor((tempoRestante % MS_MINUTO) / MS_SEGUNDO);

    elDias.textContent = doisDigitos(dias);
    elHoras.textContent = doisDigitos(horas);
    elMinutos.textContent = doisDigitos(minutos);
    elSegundos.textContent = doisDigitos(segundos);
}, 1000);

// Copiar o cupom com um clique.
const cupom = document.getElementById("copiar-cupom");
if (cupom) {
    cupom.addEventListener("click", function () {
        const codigo = cupom.querySelector("code").textContent.trim();
        navigator.clipboard?.writeText(codigo).then(function () {
            const original = cupom.dataset.label;
            cupom.querySelector(".hero__coupon-action").textContent = "Copiado!";
            setTimeout(function () {
                cupom.querySelector(".hero__coupon-action").textContent = original;
            }, 1800);
        });
    });
}

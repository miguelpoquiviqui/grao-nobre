const cabecalho = document.querySelector(".cabecalho");

function atualizarFundoCabecalho() {
  cabecalho.classList.toggle("com-fundo", window.scrollY > 30);
}

window.addEventListener("scroll", atualizarFundoCabecalho);
atualizarFundoCabecalho();

document.addEventListener("DOMContentLoaded", () => {

  // ========================================
  // BOTÃO VER MAIS / VER MENOS
  // ========================================

  const botaoMais = document.querySelector(".botao-mais");
  const perguntasExtras = document.querySelectorAll(".pergunta-extra");

  if (botaoMais && perguntasExtras.length > 0) {

    botaoMais.addEventListener("click", () => {

      const mostrar = botaoMais.getAttribute("aria-expanded") !== "true";

      perguntasExtras.forEach((pergunta) => {

        pergunta.hidden = !mostrar;

        if (!mostrar) {
          pergunta.open = false;
        }

      });

      botaoMais.setAttribute("aria-expanded", String(mostrar));

      botaoMais.innerHTML = mostrar
        ? 'Ver menos <span aria-hidden="true">−</span>'
        : 'Veja mais <span aria-hidden="true">→</span>';

    });

  }

  // ========================================
  // ANO AUTOMÁTICO NO FOOTER
  // ========================================

  const anoAtual = document.querySelector("#ano-atual");

  if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
  }

  // ========================================
  // APENAS UMA PERGUNTA ABERTA POR VEZ
  // ========================================

  const perguntas = document.querySelectorAll(".lista-perguntas details");

  perguntas.forEach((pergunta) => {

    pergunta.addEventListener("toggle", () => {

      if (pergunta.open) {

        perguntas.forEach((outraPergunta) => {

          if (outraPergunta !== pergunta) {
            outraPergunta.open = false;
          }

        });

      }

    });

  });

});

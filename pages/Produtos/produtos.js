
/* =====================================================
   GRÃO NOBRE — PÁGINA DE PRODUTOS
===================================================== */


/* =====================================================
   CABEÇALHO — ROLAGEM
===================================================== */

const cabecalho = document.querySelector(".cabecalho");

function atualizarCabecalho() {
  if (!cabecalho) return;

  cabecalho.classList.toggle(
    "com-fundo",
    window.scrollY > 40
  );
}

window.addEventListener("scroll", atualizarCabecalho, {
  passive: true
});

atualizarCabecalho();


/* =====================================================
   MENU MOBILE
===================================================== */

const botaoMenu = document.querySelector(".alternar-menu");
const menuCelular = document.querySelector(".navegacao-celular");

function fecharMenu() {
  if (!cabecalho || !botaoMenu || !menuCelular) return;

  cabecalho.classList.remove("menu-aberto");

  botaoMenu.setAttribute("aria-expanded", "false");
  botaoMenu.setAttribute("aria-label", "Abrir menu");

  menuCelular.hidden = true;
}

function abrirMenu() {
  if (!cabecalho || !botaoMenu || !menuCelular) return;

  cabecalho.classList.add("menu-aberto");

  botaoMenu.setAttribute("aria-expanded", "true");
  botaoMenu.setAttribute("aria-label", "Fechar menu");

  menuCelular.hidden = false;
}

if (botaoMenu && menuCelular) {

  botaoMenu.addEventListener("click", () => {

    const aberto =
      botaoMenu.getAttribute("aria-expanded") === "true";

    if (aberto) {
      fecharMenu();
    } else {
      abrirMenu();
    }

  });


  // Fecha ao selecionar uma página

  menuCelular.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", fecharMenu);

  });


  // Fecha com ESC

  document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {
      fecharMenu();
    }

  });


  // Fecha ao clicar fora

  document.addEventListener("click", (evento) => {

    if (
      !cabecalho.contains(evento.target) &&
      botaoMenu.getAttribute("aria-expanded") === "true"
    ) {
      fecharMenu();
    }

  });


  // Fecha ao voltar para desktop

  window.addEventListener("resize", () => {

    if (window.innerWidth > 680) {
      fecharMenu();
    }

  });

}


/* =====================================================
   CATÁLOGO — FILTROS
===================================================== */

const filtros = document.querySelectorAll(".filtro-produto");

const cardsProdutos = document.querySelectorAll(".card-produto");

filtros.forEach((filtro) => {

  filtro.addEventListener("click", () => {

    const categoriaSelecionada = filtro.dataset.filtro;

    // Atualiza o filtro ativo

    filtros.forEach((botao) => {

      const selecionado = botao === filtro;

      botao.classList.toggle("ativo", selecionado);

      botao.setAttribute(
        "aria-pressed",
        String(selecionado)
      );

    });


    // Exibe somente os produtos selecionados

    cardsProdutos.forEach((card) => {

      const categoria = card.dataset.categoria;

      const corresponde =
        categoriaSelecionada === "todos" ||
        categoria === categoriaSelecionada;

      card.hidden = !corresponde;

    });

  });

});

(() => {
  const cabecalho = document.querySelector(".cabecalho");
  const botao = document.querySelector(".alternar-menu");
  const menu = document.getElementById("menu-celular");
  if (!cabecalho || !botao || !menu) return;

  function definirMenu(aberto) {
    menu.hidden = !aberto;
    cabecalho.classList.toggle("menu-aberto", aberto);
    botao.setAttribute("aria-expanded", String(aberto));
    botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  }

  botao.addEventListener("click", () => definirMenu(menu.hidden));

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && !menu.hidden) {
      definirMenu(false);
      botao.focus();
    }
  });

  menu.addEventListener("click", (evento) => {
    if (evento.target.closest("a")) definirMenu(false);
  });

  window.matchMedia("(min-width: 681px)").addEventListener("change", (evento) => {
    if (evento.matches) definirMenu(false);
  });
})();
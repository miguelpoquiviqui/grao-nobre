
/* ========================================
   HEADER — FUNDO AO ROLAR
======================================== */

const cabecalho = document.querySelector(".cabecalho");

function atualizarFundoCabecalho() {
  if (!cabecalho) return;

  cabecalho.classList.toggle("com-fundo", window.scrollY > 30);
}

window.addEventListener("scroll", atualizarFundoCabecalho);
atualizarFundoCabecalho();


/* ========================================
   MENU MOBILE
======================================== */

const botaoMenu = document.querySelector(".alternar-menu");
const menuCelular = document.querySelector(".navegacao-celular");

if (botaoMenu && menuCelular) {

  function alternarMenu() {
    const menuAberto = botaoMenu.getAttribute("aria-expanded") === "true";

    botaoMenu.setAttribute("aria-expanded", String(!menuAberto));
    botaoMenu.setAttribute(
      "aria-label",
      menuAberto ? "Abrir menu" : "Fechar menu"
    );

    menuCelular.hidden = menuAberto;

    cabecalho?.classList.toggle("menu-aberto", !menuAberto);
  }

  botaoMenu.addEventListener("click", alternarMenu);

  menuCelular.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuCelular.hidden = true;

      botaoMenu.setAttribute("aria-expanded", "false");
      botaoMenu.setAttribute("aria-label", "Abrir menu");

      cabecalho?.classList.remove("menu-aberto");
    });
  });

}


/* ========================================
   MÁSCARA DE TELEFONE
======================================== */

const campoTelefone = document.querySelector("#telefone");

if (campoTelefone) {

  campoTelefone.addEventListener("input", (evento) => {

    let numero = evento.target.value.replace(/\D/g, "");

    numero = numero.substring(0, 11);

    if (numero.length > 10) {
      numero = numero.replace(
        /^(\d{2})(\d{5})(\d{4})$/,
        "($1) $2-$3"
      );
    } else if (numero.length > 6) {
      numero = numero.replace(
        /^(\d{2})(\d{4})(\d{0,4})$/,
        "($1) $2-$3"
      );
    } else if (numero.length > 2) {
      numero = numero.replace(
        /^(\d{2})(\d{0,5})$/,
        "($1) $2"
      );
    } else if (numero.length > 0) {
      numero = numero.replace(/^(\d*)$/, "($1");
    }

    evento.target.value = numero;

  });

}


/* ========================================
   FORMULÁRIO — VALIDAÇÃO
======================================== */

const formulario = document.querySelector("#form-contato");
const mensagemFormulario = document.querySelector("#mensagem-formulario");

if (formulario && mensagemFormulario) {

  const campoNome = document.querySelector("#nome");
  const campoEmail = document.querySelector("#email");
  const campoAssunto = document.querySelector("#assunto");
  const campoMensagem = document.querySelector("#mensagem");
  const campoConsentimento = document.querySelector("#consentimento");

  function mostrarErro(campo, mensagem) {

    const grupo = campo.closest(".campo-grupo");

    if (!grupo) return;

    grupo.classList.add("invalido");

    const erro = grupo.querySelector(".erro-campo");

    if (erro) {
      erro.textContent = mensagem;
    }

    campo.setAttribute("aria-invalid", "true");
  }


  function limparErro(campo) {

    const grupo = campo.closest(".campo-grupo");

    if (!grupo) return;

    grupo.classList.remove("invalido");

    const erro = grupo.querySelector(".erro-campo");

    if (erro) {
      erro.textContent = "";
    }

    campo.removeAttribute("aria-invalid");
  }


  function validarFormulario() {

    let formularioValido = true;

    const campos = [
      campoNome,
      campoEmail,
      campoTelefone,
      campoAssunto,
      campoMensagem
    ];

    campos.forEach((campo) => {

      limparErro(campo);

      if (!campo.value.trim()) {
        mostrarErro(campo, "Este campo é obrigatório.");
        formularioValido = false;
      }

    });


    // Nome
    if (
      campoNome.value.trim() &&
      campoNome.value.trim().length < 3
    ) {
      mostrarErro(campoNome, "Informe um nome válido.");
      formularioValido = false;
    }


    // E-mail
    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      campoEmail.value.trim() &&
      !formatoEmail.test(campoEmail.value.trim())
    ) {
      mostrarErro(campoEmail, "Digite um e-mail válido.");
      formularioValido = false;
    }


    // Telefone
    const numeroTelefone = campoTelefone.value.replace(/\D/g, "");

    if (
      campoTelefone.value.trim() &&
      numeroTelefone.length < 10
    ) {
      mostrarErro(campoTelefone, "Digite um telefone válido.");
      formularioValido = false;
    }


    // Mensagem
    if (
      campoMensagem.value.trim() &&
      campoMensagem.value.trim().length < 10
    ) {
      mostrarErro(
        campoMensagem,
        "A mensagem precisa ter pelo menos 10 caracteres."
      );

      formularioValido = false;
    }


    // Consentimento
    if (!campoConsentimento.checked) {
      campoConsentimento.focus();
      formularioValido = false;
    }

    return formularioValido;

  }


  // Limpa os erros durante o preenchimento
  formulario.querySelectorAll("input, select, textarea").forEach((campo) => {

    campo.addEventListener("input", () => {
      limparErro(campo);
      mensagemFormulario.hidden = true;
    });

    campo.addEventListener("change", () => {
      limparErro(campo);
      mensagemFormulario.hidden = true;
    });

  });


  // Envio demonstrativo
  formulario.addEventListener("submit", (evento) => {

    evento.preventDefault();

    mensagemFormulario.hidden = true;

    if (!validarFormulario()) {

      const primeiroErro = formulario.querySelector(
        '[aria-invalid="true"]'
      );

      primeiroErro?.focus();

      return;
    }

    mensagemFormulario.textContent =
      "Formulário validado com sucesso! Esta é apenas uma demonstração: seus dados não foram enviados nem armazenados.";

    mensagemFormulario.hidden = false;

    mensagemFormulario.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });

  });

}

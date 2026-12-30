

const cafes = {
  intenso: {
    nome: "Intenso",
    descricao: "Torra escura. Um café de perfil intenso e marcante, com a presença que combina com as primeiras horas do dia.",
  },
  equilibrado: {
    nome: "Equilibrado",
    descricao: "Torra média. Uma combinação equilibrada e suave para apreciar o aroma e o sabor em cada xícara.",
  },
  doce: {
    nome: "Doce",
    descricao: "Torra média-clara. Um perfil doce e equilibrado para quem gosta de um café delicado e aromático.",
  },
  amendoado: {
    nome: "Amendoado",
    descricao: "Perfil amendoado. Um café para descobrir novas notas e experiências a cada preparo.",
  },
};

const artigos = {
  perfil: {
    titulo: "Que tal descobrir qual café combina com você?",
    texto: "Comece pelo sabor que você prefere. Torras mais escuras costumam trazer uma sensação mais intensa, enquanto torras mais claras podem destacar notas delicadas. Experimente diferentes preparos e compare os aromas.",
    imagem: "./assets/artigo-perfil.png",
  },
  preparo: {
    titulo: "Você sabe como preparar um café perfeito?",
    texto: "Use água fresca e filtre o café logo após moer os grãos. Para começar, experimente 10 g de café para cada 100 ml de água e ajuste a proporção ao seu gosto.",
    imagem: "./assets/artigo-preparo.png",
  },
  metodos: {
    titulo: "Já experimentou diferentes formas de apreciar o café?",
    texto: "O coado, a prensa francesa e o espresso revelam características diferentes dos grãos. Escolha um método, observe a textura e descubra qual preparo acompanha melhor o seu momento.",
    imagem: "./assets/artigo-metodos.png",
  },
};

const cabecalho = document.querySelector(".cabecalho");
const botaoMenu = document.querySelector(".alternar-menu");
const menuCelular = document.querySelector(".navegacao-celular");
const linksDeNavegacao = [...document.querySelectorAll(".navegacao-desktop a, .navegacao-celular a")];
const secoes = ["inicio", "historia", "produtos", "contato"].map((id) => document.getElementById(id));
const janelaDetalhes = document.querySelector("#janela-detalhes");
let ultimoBotao = null;

function alternarMenu(aberto) {
  menuCelular.hidden = !aberto;
  cabecalho.classList.toggle("menu-aberto", aberto);
  botaoMenu.setAttribute("aria-expanded", String(aberto));
  botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
}

function atualizarCabecalho() {
  cabecalho.classList.toggle("com-fundo", window.scrollY > 24);
  const pontoDeLeitura = window.innerHeight * 0.3;
  let secaoAtual = secoes[0];
  for (const secao of secoes) {
    if (secao.getBoundingClientRect().top <= pontoDeLeitura) secaoAtual = secao;
  }
  for (const link of linksDeNavegacao) {
    const atual = link.hash === "#" + secaoAtual.id;
    link.classList.toggle("atual", atual);
    if (atual) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

let quadroPendente = false;
function agendarAtualizacao() {
  if (quadroPendente) return;
  quadroPendente = true;
  requestAnimationFrame(() => {
    atualizarCabecalho();
    quadroPendente = false;
  });
}

botaoMenu.addEventListener("click", () => alternarMenu(menuCelular.hidden));
for (const link of linksDeNavegacao) link.addEventListener("click", () => alternarMenu(false));
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && !menuCelular.hidden) {
    alternarMenu(false);
    botaoMenu.focus();
  }
});
window.addEventListener("scroll", agendarAtualizacao, { passive: true });
window.addEventListener("resize", () => {
  if (window.innerWidth > 680 && !menuCelular.hidden) alternarMenu(false);
  agendarAtualizacao();
});
atualizarCabecalho();

function abrirJanela(janela, botao) {
  ultimoBotao = botao;
  janela.showModal();
  document.body.classList.add("janela-aberta");
}

function abrirDetalhes(dados, botao, cafe = null) {
  const imagem = janelaDetalhes.querySelector(".imagem-janela");
  const consultar = janelaDetalhes.querySelector(".consultar-cafe");
  janelaDetalhes.querySelector("h2").textContent = dados.titulo;
  janelaDetalhes.querySelector("p").textContent = dados.texto;
  imagem.hidden = !dados.imagem;
  imagem.classList.toggle("imagem-historia", botao.hasAttribute("data-historia"));
  if (dados.imagem) imagem.src = dados.imagem;
  else imagem.removeAttribute("src");
  consultar.hidden = !cafe;
  consultar.dataset.cafe = cafe || "";
  abrirJanela(janelaDetalhes, botao);
}

document.querySelector("[data-historia]").addEventListener("click", (evento) => {
  abrirDetalhes({
    titulo: "Nossa história",
    texto: "Na Grão Nobre, cada xícara é uma oportunidade de transformar a rotina em um momento especial. Nossa seleção reúne grãos com aromas e intensidades diferentes para acompanhar os seus melhores momentos.",
    imagem: "./assets/graos-historia.png",
  }, evento.currentTarget);
});

for (const botao of document.querySelectorAll(".cartao-artigo")) {
  botao.addEventListener("click", () => abrirDetalhes(artigos[botao.dataset.artigo], botao));
}

(() => {

  const janelaVideo = document.getElementById("janelaVideo");
  const reprodutor = document.getElementById("reprodutor");
  const avisoVideo = document.getElementById("avisoVideo");

  const descricao = document.getElementById("reelsDescricao");

  if (!janelaVideo || !reprodutor) return;

  // CAMINHOS DOS VIDEOS
  const caminhosDosVideos = {
    publicacoes: [
      "./assets/video/1.mp4",
      "./assets/video/2.mp4",
      "./assets/video/3.mp4",
      "./assets/video/4.mp4",
      "./assets/video/5.mp4",
      "./assets/video/6.mp4"
    ]
  };

  // DESCRICOES
  const descricoes = [
    "Conheça o aroma e a qualidade dos nossos grãos.",
    "Um café preparado na hora transforma qualquer momento.",
    "Intensidade, aroma e sabor em cada espresso.",
    "Sua pausa merece um café especial.",
    "Descubra novos sabores em cada xícara.",
    "Sempre existe um bom motivo para tomar mais um café."
  ];

  let ultimoBotao = null;

  const botaoCurtir = janelaVideo.querySelector(".curtir-reels");
  const botaoSalvar = janelaVideo.querySelector(".salvar-reels");
  const botaoCompartilhar = janelaVideo.querySelector(".compartilhar-reels");

  // LIMPAR VIDEO
  function limparReprodutor() {
    reprodutor.pause();
    reprodutor.removeAttribute("src");
    reprodutor.load();
  }

  // ABRIR REELS
  document.querySelectorAll(".miniatura-video").forEach(botao => {

    botao.addEventListener("click", () => {

      const indice = Number(botao.dataset.video);
      const caminho = caminhosDosVideos.publicacoes[indice];

      const foto = botao.querySelector(".foto-video");

      ultimoBotao = botao;

      limparReprodutor();

      // RESETAR INTERACOES
      botaoCurtir.classList.remove("ativo");
      botaoCurtir.setAttribute("aria-pressed", "false");

      botaoSalvar.classList.remove("ativo");
      botaoSalvar.setAttribute("aria-pressed", "false");

      // INFORMACOES
      descricao.textContent = descricoes[indice] || "Conheça o universo Grão Nobre.";

      if (foto) {
        reprodutor.poster = foto.src;
      }

      // VIDEO
      avisoVideo.hidden = true;

      if (caminho) {
        reprodutor.src = caminho;
      } else {
        avisoVideo.textContent = "Vídeo ainda não adicionado.";
        avisoVideo.hidden = false;
      }

      // ABRIR MODAL
      janelaVideo.showModal();

      document.body.classList.add("janela-aberta");

      // REPRODUCAO
      if (caminho) {
        reprodutor.play().catch(() => {});
      }

    });

  });

  // CURTIR
  botaoCurtir.addEventListener("click", () => {

    const ativo = botaoCurtir.classList.toggle("ativo");

    botaoCurtir.setAttribute("aria-pressed", String(ativo));

  });

  // SALVAR
  botaoSalvar.addEventListener("click", () => {

    const ativo = botaoSalvar.classList.toggle("ativo");

    botaoSalvar.setAttribute("aria-pressed", String(ativo));

  });

  // COMPARTILHAR
  botaoCompartilhar.addEventListener("click", async () => {

    const dados = {
      title: "Grão Nobre",
      text: descricao.textContent,
      url: window.location.href
    };

    try {

      if (navigator.share) {
        await navigator.share(dados);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(dados.url);
        botaoCompartilhar.setAttribute("aria-label", "Link copiado");
      }

    } catch (erro) {
      if (erro.name !== "AbortError") {
        console.error("Não foi possível compartilhar:", erro);
      }
    }

  });

  // ERRO DE CARREGAMENTO
  reprodutor.addEventListener("error", () => {

    if (!reprodutor.getAttribute("src")) return;

    avisoVideo.textContent = "Não foi possível carregar o vídeo.";
    avisoVideo.hidden = false;

  });

  // FECHAR
  janelaVideo.querySelector(".fechar-video").addEventListener("click", () => {
    janelaVideo.close();
  });

  // CLICAR FORA
  janelaVideo.addEventListener("click", evento => {

    if (evento.target === janelaVideo) {
      janelaVideo.close();
    }

  });

  // LIMPAR AO FECHAR
  janelaVideo.addEventListener("close", () => {

    limparReprodutor();

    avisoVideo.hidden = true;

    document.body.classList.remove("janela-aberta");

    ultimoBotao?.focus({ preventScroll: true });

    ultimoBotao = null;

  });

})();


const formulario = document.querySelector("#formulario-contato");
const avisoFormulario = document.querySelector("#status-formulario");

if (formulario && avisoFormulario) {

  formulario.addEventListener("submit", (evento) => {

    evento.preventDefault();

    // VALIDAR CAMPOS
    if (!formulario.checkValidity()) {

      avisoFormulario.textContent =
        "Verifique os campos obrigatórios e preencha as informações corretamente.";

      avisoFormulario.className =
        "aviso-formulario largura-total erro";

      avisoFormulario.hidden = false;

      formulario.reportValidity();

      return;
    }

    const dados = new FormData(formulario);

    // VALIDAR MENSAGEM
    if (!dados.get("mensagem")?.trim()) {

      avisoFormulario.textContent =
        "Escreva uma mensagem antes de continuar.";

      avisoFormulario.className =
        "aviso-formulario largura-total erro";

      avisoFormulario.hidden = false;

      formulario.elements.mensagem.focus();

      return;
    }

    // MONTAR EMAIL
    const mensagem = [
      "Nome: " + dados.get("nome"),
      "E-mail: " + dados.get("email"),
      "Telefone/WhatsApp: " + dados.get("telefone"),
      "Tipo de estabelecimento: " + dados.get("tipo"),
      "",
      dados.get("mensagem")
    ].join("\n");

    const endereco =
      "mailto:contato@graonobre.com.br?subject=" +
      encodeURIComponent("Contato pelo site Grão Nobre") +
      "&body=" +
      encodeURIComponent(mensagem);

    // PREPARAR LINK
    const linkEmail = formulario.querySelector(".abrir-email");

    if (linkEmail) {
      linkEmail.href = endereco;
    }

    // MENSAGEM DE SUCESSO
    avisoFormulario.textContent =
      "Solicitação preparada com sucesso! Finalize o envio no seu aplicativo de e-mail.";

    avisoFormulario.className =
      "aviso-formulario largura-total sucesso";

    avisoFormulario.hidden = false;

    // ABRIR APLICATIVO DE EMAIL
    window.location.href = endereco;

  });

}

const botaoMais = document.querySelector(".botao-mais");
const perguntasExtras = document.querySelectorAll(".pergunta-extra");
botaoMais.addEventListener("click", () => {
  const mostrar = botaoMais.getAttribute("aria-expanded") !== "true";
  for (const pergunta of perguntasExtras) {
    pergunta.hidden = !mostrar;
    if (!mostrar) pergunta.open = false;
  }
  botaoMais.setAttribute("aria-expanded", String(mostrar));
  botaoMais.innerHTML = mostrar
    ? 'Ver menos <span aria-hidden="true">−</span>'
    : 'Veja mais <span aria-hidden="true">→</span>';
});

function iniciarAbertura() {
  const abertura = document.querySelector(".abertura");
  if (!abertura) return;

  const movimento = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (movimento.matches || (location.hash && !["#inicio", "#home"].includes(location.hash))) return;

  const barra = abertura.querySelector(".barra-progresso");
  const porcentagem = abertura.querySelector(".porcentagem-abertura");

  const elementos = [...document.querySelectorAll("body > header, body > main, body > footer")]
    .filter(elemento => !elemento.inert);

  const duracao = 3000;
  const inicio = performance.now();

  let quadro;
  let fimSaida;
  let encerrada = false;

  function encerrar() {
    if (encerrada) return;

    encerrada = true;

    cancelAnimationFrame(quadro);
    clearTimeout(fimSaida);

    abertura.hidden = true;
    abertura.classList.remove("saindo-abertura");

    document.body.classList.remove("abertura-ativa");

    elementos.forEach(elemento => {
      elemento.inert = false;
    });

    movimento.removeEventListener("change", aoMudarMovimento);
  }

  function sair() {
    if (encerrada) return;

    abertura.classList.add("saindo-abertura");

    fimSaida = setTimeout(encerrar, 750);
  }

  function aoMudarMovimento() {
    if (movimento.matches) encerrar();
  }

  function animar(agora) {
    const decorrido = agora - inicio;
    const andamento = Math.min(decorrido / duracao, 1);

    const numero = Math.floor(andamento * 100);

    abertura.style.setProperty("--carga", andamento);

    barra.setAttribute("aria-valuenow", String(numero));
    porcentagem.textContent = numero + "%";

    if (andamento >= 1) {
      abertura.style.setProperty("--carga", 1);
      barra.setAttribute("aria-valuenow", "100");
      porcentagem.textContent = "100%";

      sair();
      return;
    }

    quadro = requestAnimationFrame(animar);
  }

  abertura.hidden = false;

  document.body.classList.add("abertura-ativa");

  elementos.forEach(elemento => {
    elemento.inert = true;
  });

  movimento.addEventListener("change", aoMudarMovimento);

  quadro = requestAnimationFrame(animar);
}

/*Vídeo da Hero*/
const videoDestaque = document.querySelector("#video-destaque");
const destaque = videoDestaque.closest(".destaque");
const movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)");

function atualizarVideoDestaque() {
  const disponivel = videoDestaque.readyState >= 2 && !movimentoReduzido.matches;
  destaque.classList.toggle("video-pronto", disponivel);
  document.body.classList.toggle("com-video-destaque", disponivel);

  if (movimentoReduzido.matches) videoDestaque.pause();
  else if (disponivel) videoDestaque.play().catch(() => {});
}

videoDestaque.addEventListener("loadeddata", atualizarVideoDestaque);
videoDestaque.addEventListener("error", atualizarVideoDestaque);
movimentoReduzido.addEventListener("change", atualizarVideoDestaque);
atualizarVideoDestaque();

iniciarAbertura();

const gradiente = document.querySelector('.gradiente-interativo');

gradiente.addEventListener('mousemove', (e) => {
  const rect = gradiente.getBoundingClientRect();

  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;

  gradiente.style.setProperty('--mouse-x', `${x}%`);
  gradiente.style.setProperty('--mouse-y', `${y}%`);
});

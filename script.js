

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
const janelaVideo = document.querySelector("#janela-video");
const reprodutor = janelaVideo.querySelector("video");
const formulario = document.querySelector(".formulario-contato");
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

const caminhosDosVideos = {
  publicacoes: ["", "", "", "", "", ""], // cole os .mp4 na ordem de data-video (0 a 5)
};

(() => {
  const janelaVideo = document.getElementById("janelaVideo");
  const reprodutor = document.getElementById("reprodutor");
  const avisoVideo = document.getElementById("avisoVideo");
  if (!janelaVideo || !reprodutor || !avisoVideo) return;

  // usa a sua abrirJanela, se já existir
  const abrir = typeof abrirJanela === "function"
    ? abrirJanela
    : (janela) => { if (!janela.open) janela.showModal(); };

  function limparReprodutor() {
    reprodutor.pause();
    reprodutor.removeAttribute("src");
    reprodutor.load();
  }

  for (const botao of document.querySelectorAll(".miniatura-video")) {
    botao.addEventListener("click", () => {
      const caminho = caminhosDosVideos.publicacoes[Number(botao.dataset.video)] || "";
      const foto = botao.querySelector(".foto-video");

      limparReprodutor();
      if (foto) reprodutor.poster = foto.src;
      janelaVideo.setAttribute("aria-label", botao.getAttribute("aria-label"));
      janelaVideo.classList.add("modal-reels");
      avisoVideo.textContent = "Vídeo ainda não adicionado";
      avisoVideo.hidden = Boolean(caminho);
      if (caminho) reprodutor.src = caminho;

      abrir(janelaVideo, botao);
      if (caminho) reprodutor.play().catch(() => {});
    });
  }

  reprodutor.addEventListener("error", () => {
    if (!reprodutor.getAttribute("src")) return;
    avisoVideo.textContent = "Não foi possível carregar o vídeo";
    avisoVideo.hidden = false;
  });

  janelaVideo.addEventListener("close", () => {
    limparReprodutor();
    janelaVideo.classList.remove("modal-reels");
    avisoVideo.hidden = true;
  });
})();

for (const janela of [janelaDetalhes, janelaVideo]) {
  janela.querySelector(".fechar-janela").addEventListener("click", () => janela.close());
  janela.addEventListener("click", (evento) => {
    if (evento.target === janela) janela.close();
  });
  janela.addEventListener("close", () => {
    document.body.classList.remove("janela-aberta");
    if (janela === janelaVideo && reprodutor.hasAttribute("src")) {
      reprodutor.pause();
      reprodutor.removeAttribute("src");
      reprodutor.load();
    }
    ultimoBotao?.focus({ preventScroll: true });
    ultimoBotao = null;
  });
}

janelaDetalhes.querySelector(".consultar-cafe").addEventListener("click", (evento) => {
  formulario.elements.mensagem.value = "Tenho interesse no café " + evento.currentTarget.dataset.cafe + ".";
  janelaDetalhes.close();
  window.location.hash = "contato";
  document.getElementById("contato").scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  });
});

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const dados = new FormData(formulario);
  const mensagem = [
    "Nome: " + dados.get("nome"),
    "E-mail: " + dados.get("email"),
    "Telefone/WhatsApp: " + dados.get("telefone"),
    "Tipo de estabelecimento: " + dados.get("tipo"),
    "",
    dados.get("mensagem"),
  ].join("\n");
  const endereco = "mailto:contato@graonobre.com.br?subject=" + encodeURIComponent("Contato pelo site Grão Nobre")
    + "&body=" + encodeURIComponent(mensagem);
  formulario.querySelector(".abrir-email").href = endereco;
  formulario.querySelector(".aviso-formulario").hidden = false;
  window.location.href = endereco;
});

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

/* =====================================================
   GRÃO NOBRE — BLOG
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


  menuCelular.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", fecharMenu);

  });


  document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {
      fecharMenu();
    }

  });


  document.addEventListener("click", (evento) => {

    if (
      !cabecalho.contains(evento.target) &&
      botaoMenu.getAttribute("aria-expanded") === "true"
    ) {
      fecharMenu();
    }

  });


  window.addEventListener("resize", () => {

    if (window.innerWidth > 680) {
      fecharMenu();
    }

  });

}


/* =====================================================
   FILTROS DAS REPORTAGENS
===================================================== */

const filtrosBlog = document.querySelectorAll(".filtro-blog");

const cardsReportagens = document.querySelectorAll(".card-reportagem");

filtrosBlog.forEach((filtro) => {

  filtro.addEventListener("click", () => {

    const categoriaSelecionada = filtro.dataset.filtro;


    // Atualiza o botão ativo

    filtrosBlog.forEach((botao) => {

      const selecionado = botao === filtro;

      botao.classList.toggle("ativo", selecionado);

      botao.setAttribute(
        "aria-pressed",
        String(selecionado)
      );

    });


    // Filtra as reportagens

    cardsReportagens.forEach((card) => {

      const categoria = card.dataset.categoria;

      const corresponde =
        categoriaSelecionada === "todos" ||
        categoria === categoriaSelecionada;

      card.hidden = !corresponde;

    });

  });

});


/* =====================================================
   CONTEÚDO DAS REPORTAGENS
===================================================== */

const reportagens = [

  /* REPORTAGEM 01 */

  {
    categoria: "CURIOSIDADES",

    identificacao: "01 · DESCUBRA",

    titulo: "Qual café combina com você?",

    paragrafos: [

      {
        tipo: "p",
        texto: "Cada pessoa possui uma maneira especial de apreciar o café. Algumas preferem sabores suaves e delicados, enquanto outras procuram bebidas mais intensas e marcantes. Descobrir qual café combina com você é uma maneira de tornar cada pausa ainda mais especial."
      },

      {
        tipo: "h3",
        texto: "Conheça os diferentes perfis"
      },

      {
        tipo: "p",
        texto: "Os cafés de torra clara costumam preservar características mais delicadas, com acidez perceptível e notas que podem lembrar frutas e flores."
      },

      {
        tipo: "p",
        texto: "Já os cafés de torra média apresentam equilíbrio entre aroma, acidez e corpo. São uma ótima escolha para quem procura uma experiência harmoniosa no dia a dia."
      },

      {
        tipo: "p",
        texto: "Para quem prefere sabores mais intensos, os cafés de torra escura podem oferecer notas mais marcantes, lembrando chocolate amargo, cacau e caramelo tostado."
      },

      {
        tipo: "h3",
        texto: "Encontre seu favorito"
      },

      {
        tipo: "p",
        texto: "Experimente diferentes perfis, observe os aromas e descubra quais características mais agradam ao seu paladar. O melhor café é aquele que transforma seu momento em uma experiência prazerosa."
      }

    ]

  },


  /* REPORTAGEM 02 */

  {
    categoria: "PREPARO",

    identificacao: "02 · APRENDA",

    titulo: "Você sabe como preparar um café perfeito?",

    paragrafos: [

      {
        tipo: "p",
        texto: "Preparar um bom café vai muito além de adicionar água ao pó. A qualidade dos ingredientes, a moagem, a temperatura da água e o método utilizado influenciam diretamente no resultado final."
      },

      {
        tipo: "h3",
        texto: "Escolha um bom café"
      },

      {
        tipo: "p",
        texto: "Comece escolhendo um café de qualidade e observe suas características. Um produto bem conservado ajuda a preservar os aromas e sabores que tornam a bebida especial."
      },

      {
        tipo: "h3",
        texto: "Atenção à água"
      },

      {
        tipo: "p",
        texto: "Utilize água filtrada e evite despejá-la completamente fervente sobre o café. Uma temperatura próxima de 90 °C a 96 °C costuma ser adequada para métodos de filtragem."
      },

      {
        tipo: "h3",
        texto: "Respeite as proporções"
      },

      {
        tipo: "p",
        texto: "Uma referência inicial é utilizar aproximadamente 10 gramas de café para cada 100 a 150 ml de água, ajustando conforme sua preferência."
      },

      {
        tipo: "p",
        texto: "Por fim, aproveite o processo. Pequenos ajustes na preparação ajudam você a encontrar o equilíbrio ideal para sua xícara."
      }

    ]

  },


  /* REPORTAGEM 03 */

  {
    categoria: "UNIVERSO DO CAFÉ",

    identificacao: "03 · EXPLORE",

    titulo: "Já experimentou diferentes formas de apreciar o café?",

    paragrafos: [

      {
        tipo: "p",
        texto: "O universo do café oferece inúmeras possibilidades. Dependendo do método de preparo, a bebida pode apresentar diferentes características, aromas, texturas e intensidades."
      },

      {
        tipo: "h3",
        texto: "Café coado"
      },

      {
        tipo: "p",
        texto: "Um dos métodos mais tradicionais, o café coado é conhecido pela praticidade e por proporcionar uma bebida limpa e agradável. É uma excelente escolha para acompanhar a rotina."
      },

      {
        tipo: "h3",
        texto: "Prensa francesa"
      },

      {
        tipo: "p",
        texto: "A prensa francesa utiliza infusão e um filtro metálico. O resultado costuma apresentar mais corpo e uma textura diferente dos métodos de papel."
      },

      {
        tipo: "h3",
        texto: "Cafeteira italiana"
      },

      {
        tipo: "p",
        texto: "Conhecida também como moka, utiliza a pressão do vapor para preparar um café concentrado, com sabor marcante e personalidade."
      },

      {
        tipo: "h3",
        texto: "Explore novas experiências"
      },

      {
        tipo: "p",
        texto: "Não existe apenas uma maneira de apreciar café. Experimente diferentes métodos e descubra como cada preparação pode revelar novas características da bebida."
      }

    ]

  },


  /* REPORTAGEM 04 */

  {
    categoria: "CURIOSIDADES",

    identificacao: "04 · CONHEÇA",

    titulo: "Da origem à xícara: a jornada do café",

    paragrafos: [

      {
        tipo: "p",
        texto: "Antes de chegar à sua mesa, o café percorre uma longa jornada. Cada etapa exige cuidado e atenção para preservar as características naturais dos grãos."
      },

      {
        tipo: "h3",
        texto: "O cultivo"
      },

      {
        tipo: "p",
        texto: "Tudo começa nas plantações de cafeeiros. O desenvolvimento dos frutos depende de fatores como clima, altitude, solo e cuidados durante o cultivo."
      },

      {
        tipo: "h3",
        texto: "Colheita e processamento"
      },

      {
        tipo: "p",
        texto: "Depois de amadurecerem, os frutos são colhidos e passam por processos que separam os grãos e preparam o café para as próximas etapas."
      },

      {
        tipo: "h3",
        texto: "Torra e transformação"
      },

      {
        tipo: "p",
        texto: "A torra é uma das etapas mais importantes. É nela que o calor transforma os grãos verdes, desenvolvendo aromas, sabores e cores que caracterizam o café."
      },

      {
        tipo: "p",
        texto: "Finalmente, após seleção, moagem e preparação, o café chega à xícara, pronto para fazer parte de novos momentos."
      }

    ]

  },


  /* REPORTAGEM 05 */

  {
    categoria: "RECEITAS",

    identificacao: "05 · EXPERIMENTE",

    titulo: "Receitas para transformar sua pausa",

    paragrafos: [

      {
        tipo: "p",
        texto: "O café também pode ser protagonista de receitas deliciosas. Com poucos ingredientes, é possível criar bebidas diferentes e transformar uma pausa comum em um momento especial."
      },

      {
        tipo: "h3",
        texto: "Café gelado cremoso"
      },

      {
        tipo: "p",
        texto: "Prepare seu café normalmente e deixe esfriar. Depois, coloque em um copo com gelo, adicione leite e misture delicadamente. Se desejar, finalize com um pouco de canela."
      },

      {
        tipo: "h3",
        texto: "Café com canela"
      },

      {
        tipo: "p",
        texto: "Prepare uma xícara de café e acrescente uma pequena quantidade de canela em pó. A combinação proporciona um aroma especial e uma experiência diferente."
      },

      {
        tipo: "h3",
        texto: "Café com leite"
      },

      {
        tipo: "p",
        texto: "Uma combinação clássica e versátil. Misture café preparado com leite aquecido na proporção de sua preferência. Você também pode utilizar leite vaporizado para obter uma textura mais cremosa."
      },

      {
        tipo: "p",
        texto: "O segredo é experimentar, ajustar as proporções e encontrar a combinação que mais combina com você."
      }

    ]

  },


  /* REPORTAGEM 06 */

  {
    categoria: "PREPARO",

    identificacao: "06 · DICAS",

    titulo: "Como conservar seu café por mais tempo?",

    paragrafos: [

      {
        tipo: "p",
        texto: "O armazenamento correto é essencial para preservar as características do café. Depois de aberto, o produto pode perder parte de seus aromas quando fica exposto ao ar, à umidade, à luz e ao calor."
      },

      {
        tipo: "h3",
        texto: "Escolha um recipiente adequado"
      },

      {
        tipo: "p",
        texto: "Prefira recipientes limpos, secos e bem fechados. Embalagens com boa vedação ajudam a reduzir o contato do café com o ambiente."
      },

      {
        tipo: "h3",
        texto: "Evite luz e calor"
      },

      {
        tipo: "p",
        texto: "Guarde o café em um local fresco, seco e protegido da luz solar. Evite deixá-lo próximo ao fogão ou a outras fontes de calor."
      },

      {
        tipo: "h3",
        texto: "Mantenha a embalagem fechada"
      },

      {
        tipo: "p",
        texto: "Sempre feche bem a embalagem depois de utilizar o produto. Isso ajuda a preservar seus aromas e evita a exposição desnecessária ao ar."
      },

      {
        tipo: "p",
        texto: "Com esses cuidados simples, você aproveita melhor cada embalagem e mantém seu café pronto para os próximos momentos."
      }

    ]

  }

];


/* =====================================================
   MODAL — ELEMENTOS
===================================================== */

const modalBlog = document.querySelector("#modal-blog");

const modalImagem = document.querySelector("#modal-imagem");

const modalCategoria = document.querySelector("#modal-categoria");

const modalIdentificacao = document.querySelector("#modal-identificacao");

const modalTitulo = document.querySelector("#modal-titulo");

const modalTexto = document.querySelector("#modal-texto");

const modalConteudo = document.querySelector(".modal-conteudo");

const botoesAbrir = document.querySelectorAll(".reportagem-abrir");

const botoesFechar = document.querySelectorAll("[data-fechar-modal]");

let ultimoBotaoAcionado = null;


/* =====================================================
   MODAL — MONTAR CONTEÚDO
===================================================== */

function carregarReportagem(indice) {

  const reportagem = reportagens[indice];

  if (!reportagem) return;


  // Recupera a imagem do card correspondente

  const card = document.querySelectorAll(".card-reportagem")[indice];

  const imagemCard = card?.querySelector(".reportagem-imagem img");


  // Preenche as informações

  modalCategoria.textContent = reportagem.categoria;

  modalIdentificacao.textContent = reportagem.identificacao;

  modalTitulo.textContent = reportagem.titulo;

  if (imagemCard) {

    modalImagem.src = imagemCard.src;

    modalImagem.alt = imagemCard.alt;

  }


  // Limpa o conteúdo anterior

  modalTexto.replaceChildren();


  // Cria os parágrafos e subtítulos

  reportagem.paragrafos.forEach((item) => {

    const elemento = document.createElement(
      item.tipo === "h3" ? "h3" : "p"
    );

    elemento.textContent = item.texto;

    modalTexto.appendChild(elemento);

  });

}


/* =====================================================
   MODAL — ABRIR
===================================================== */

function abrirModal(indice, botao) {

  if (!modalBlog) return;

  carregarReportagem(indice);

  ultimoBotaoAcionado = botao;

  modalBlog.hidden = false;

  modalBlog.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

  requestAnimationFrame(() => {

    modalConteudo.focus();

  });

}


/* =====================================================
   MODAL — FECHAR
===================================================== */

function fecharModal() {

  if (!modalBlog || modalBlog.hidden) return;

  modalBlog.hidden = true;

  modalBlog.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

  if (ultimoBotaoAcionado) {

    ultimoBotaoAcionado.focus();

  }

}


/* =====================================================
   MODAL — EVENTOS DE ABERTURA
===================================================== */

botoesAbrir.forEach((botao) => {

  botao.addEventListener("click", () => {

    const indice = Number(botao.dataset.artigo);

    abrirModal(indice, botao);

  });

});


/* =====================================================
   MODAL — EVENTOS DE FECHAMENTO
===================================================== */

botoesFechar.forEach((botao) => {

  botao.addEventListener("click", fecharModal);

});


/* =====================================================
   MODAL — TECLADO
===================================================== */

document.addEventListener("keydown", (evento) => {

  if (!modalBlog || modalBlog.hidden) return;


  // Fecha com ESC

  if (evento.key === "Escape") {

    fecharModal();

    return;

  }


  // Mantém o foco dentro do modal

  if (evento.key === "Tab") {

    const elementosFocaveis = modalConteudo.querySelectorAll(
      'button:not([disabled]), a[href], [tabindex="0"]'
    );

    const primeiro = elementosFocaveis[0];

    const ultimo = elementosFocaveis[elementosFocaveis.length - 1];

    if (evento.shiftKey && document.activeElement === primeiro) {

      evento.preventDefault();

      ultimo.focus();

    } else if (
      !evento.shiftKey &&
      document.activeElement === ultimo
    ) {

      evento.preventDefault();

      primeiro.focus();

    }

  }

});


/* =====================================================
   MODAL — PROTEÇÃO CONTRA SCROLL
===================================================== */

window.addEventListener("pageshow", () => {

  if (!modalBlog || modalBlog.hidden) {

    document.body.style.overflow = "";

  }

});

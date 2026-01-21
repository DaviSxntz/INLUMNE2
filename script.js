// Animação de rolagem simples
const observer = new IntersectionObserver(entries => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.classList.add('visible');
}
});
});


document.querySelectorAll('.section, .card, #sobre .image').forEach(el => observer.observe(el));


// Formulário para WhatsApp
const form = document.getElementById('contactForm');
const telefoneInput = document.getElementById('telefone');

function formatPhoneBR(value) {
  // mantém só números
  const digits = value.replace(/\D/g, '').slice(0, 11); // limita a 11

  const ddd = digits.slice(0, 2);
  const rest = digits.slice(2);

  // 11 dígitos: (DD) 9XXXX-XXXX
  if (digits.length > 10) {
    return `(${ddd}) ${rest.slice(0, 5)}-${rest.slice(5, 9)}`;
  }

  // 10 dígitos: (DD) XXXX-XXXX
  if (digits.length > 6) {
    return `(${ddd}) ${rest.slice(0, 4)}-${rest.slice(4, 8)}`;
  }

  if (digits.length > 2) return `(${ddd}) ${rest}`;
  if (digits.length > 0) return `(${digits}`;
  return '';
}

if (telefoneInput) {
  telefoneInput.addEventListener('input', (e) => {
    const start = e.target.selectionStart;
    e.target.value = formatPhoneBR(e.target.value);
    // deixa o cursor “ok” (simples)
    e.target.setSelectionRange(e.target.value.length, e.target.value.length);
  });
}

form.addEventListener('submit', async function(e) {
  e.preventDefault();

  const formData = new FormData(form);

  try {
    const res = await fetch('lead_submit.php', {
      method: 'POST',
      body: formData
    });

    const data = await res.json();

    if (!data.ok) {
      alert(data.message || 'Erro ao enviar.');
      return;
    }

    alert('Enviado com sucesso! Em breve entraremos em contato.');
    form.reset();
  } catch (err) {
    console.error(err);
    alert('Falha de rede/servidor. Tente novamente.');
  }
});


const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.nav');
const links = nav.querySelectorAll('a');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
  menuToggle.classList.toggle('active');
  document.body.classList.toggle('menu-open');
});

links.forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
    menuToggle.classList.remove('active');
    document.body.classList.remove('menu-open');
  });
});

document.querySelectorAll('.manifesto-image').forEach(el => observer.observe(el));

// ===============================
// SERVIÇOS V2 (tabs + painel + autoplay)
// ===============================
const servicosV2 = [
  {
    track: "inovacao",
    kicker: "Imersão",
    titulo: "Eventos Imersivos",
    descricao: "Experiências práticas que aceleram a criatividade e a inovação, como ideathons, hackathons e oficinas colaborativas.",
    praQuem: ["Times que precisam destravar ideias", "Ecossistemas e comunidades", "Empresas que querem inovação na prática"],
    entregaveis: ["Dinâmica e roteiro do evento", "Facilitação + metodologia", "Síntese e próximos passos (plano curto)"]
  },
  {
    track: "inovacao",
    kicker: "Programa",
    titulo: "Incubação",
    descricao: "Acompanhamento estruturado para transformar ideias em startups, com método, mentorias e evolução contínua.",
    praQuem: ["Quem tem ideia e quer virar negócio", "Projetos em fase inicial", "Organizações com programas de inovação"],
    entregaveis: ["Trilha de evolução + mentorias", "Modelagem e validações", "Direção para MVP e roadmap"]
  },
  {
    track: "inovacao",
    kicker: "Rede",
    titulo: "Ecossistemas de Inovação",
    descricao: "Formação e mobilização de grupos para projetos transformadores, integrando governo, academia, empresas e sociedade.",
    praQuem: ["Territórios e instituições", "Hubs e comunidades", "Programas de empreendedorismo"],
    entregaveis: ["Mapeamento de atores", "Governança e rituais", "Agenda de ações e conexões"]
  },
  {
    track: "estrategia",
    kicker: "Clareza",
    titulo: "Diagnósticos",
    descricao: "Mapeamento completo de oportunidades, desafios e potenciais de negócios para orientar decisões estratégicas.",
    praQuem: ["Negócio travado sem direção", "Falta de priorização", "Mudança de fase (crescimento)"],
    entregaveis: ["Levantamento + entrevistas", "Diagnóstico com achados", "Plano de ação priorizado"]
  },
  {
    track: "estrategia",
    kicker: "Rota",
    titulo: "Planejamento Estratégico",
    descricao: "Construção de planos e rotas claras para crescimento, posicionamento e desenvolvimento de novos projetos.",
    praQuem: ["Quem quer parar de 'apagar incêndio'", "Times sem alinhamento", "Empresas buscando escala"],
    entregaveis: ["Objetivos e metas claras", "Iniciativas priorizadas", "Ritmo de execução (governança)"]
  },
  {
    track: "marca",
    kicker: "Marca",
    titulo: "Branding",
    descricao: "Gestão completa de marca para impulsionar o surgimento e o crescimento de negócios inovadores.",
    praQuem: ["Marca sem diferenciação", "Negócio bom e invisível", "Reposicionamento"],
    entregaveis: ["Posicionamento e narrativa", "Arquitetura de marca (se necessário)", "Guia prático de aplicação"]
  },
  {
    track: "marca",
    kicker: "Tração",
    titulo: "Marketing",
    descricao: "Estratégias inteligentes para atrair, engajar e converter, fortalecendo presença e resultados.",
    praQuem: ["Vendas instáveis", "Marketing sem consistência", "Crescer com previsibilidade"],
    entregaveis: ["Estratégia + canais", "Plano de conteúdo e campanha", "Métricas e rotina de melhoria"]
  },
  {
    track: "marca",
    kicker: "Identidade",
    titulo: "Identidade Visual",
    descricao: "Construção de marcas fortes, autênticas e alinhadas ao posicionamento do negócio.",
    praQuem: ["Marca com cara amadora", "Identidade desalinhada", "Padronização de comunicação"],
    entregaveis: ["Sistema visual completo", "Versões de logo (se aplicável)", "Aplicações essenciais"]
  },
  {
    track: "marca",
    kicker: "Design",
    titulo: "Design Gráfico",
    descricao: "Criação visual profissional para comunicar ideias com clareza, estética e propósito.",
    praQuem: ["Materiais comerciais", "Redes sociais e apresentações", "Campanhas e comunicação institucional"],
    entregaveis: ["Peças e templates", "Direção de arte", "Padronização visual"]
  }
];

const cards = Array.from(document.querySelectorAll(".servico-card"));
const tabs = Array.from(document.querySelectorAll(".servicos-tab"));

const elKicker = document.getElementById("servicoKicker");
const elTitulo = document.getElementById("servicoTitulo");
const elDescricao = document.getElementById("servicoDescricao");
const elPraQuem = document.getElementById("servicoPraQuem");
const elEntregaveis = document.getElementById("servicoEntregaveis");
const elProgress = document.getElementById("servicoProgress");

const btnPrev = document.getElementById("prevServico2");
const btnNext = document.getElementById("nextServico2");

let activeTrack = "inovacao";
let activeIndex = 0;

// Stagger na entrada usando seu observer (aproveita o que você já tem)
cards.forEach((c, i) => {
  observer.observe(c);
  c.style.transitionDelay = `${Math.min(i, 10) * 60}ms`;
});

function renderListByTrack(track) {
  activeTrack = track;

  // Tabs state
  tabs.forEach(t => {
    const isActive = t.dataset.track === track;
    t.classList.toggle("active", isActive);
    t.setAttribute("aria-selected", isActive ? "true" : "false");
  });

  // Filtra cards
  cards.forEach(card => {
    const show = card.dataset.track === track;
    card.style.display = show ? "block" : "none";
  });

  // Define activeIndex como o primeiro card visível
  const firstVisible = cards.find(c => c.dataset.track === track);
  if (firstVisible) {
    activeIndex = Number(firstVisible.dataset.index);
    setActiveCardByIndex(activeIndex, true);
  }
}

function fillList(ul, items) {
  ul.innerHTML = "";
  items.forEach(txt => {
    const li = document.createElement("li");
    li.textContent = txt;
    ul.appendChild(li);
  });
}

function setActiveCardByIndex(idx, instant = false) {
  const s = servicosV2[idx];
  if (!s) return;

  cards.forEach(c => c.classList.toggle("active", Number(c.dataset.index) === idx));

  // animação suave do painel (fade/slide)
  const panel = document.querySelector(".servicos-panel");
  if (!instant) {
    panel.style.opacity = "0";
    panel.style.transform = "translateY(6px)";
  }

  setTimeout(() => {
    elKicker.textContent = s.kicker;
    elTitulo.textContent = s.titulo;
    elDescricao.textContent = s.descricao;
    fillList(elPraQuem, s.praQuem);
    fillList(elEntregaveis, s.entregaveis);

    // progresso dentro da trilha (0..100)
    const trackItems = servicosV2.filter(x => x.track === activeTrack);
    const pos = trackItems.findIndex(x => x.titulo === s.titulo);
    const pct = trackItems.length > 1 ? (pos / (trackItems.length - 1)) * 100 : 100;
    elProgress.style.width = `${pct}%`;

    panel.style.opacity = "1";
    panel.style.transform = "translateY(0)";
  }, instant ? 0 : 140);

  activeIndex = idx;
}

function nextInTrack(step) {
  const trackIndexes = servicosV2
    .map((s, idx) => ({ s, idx }))
    .filter(x => x.s.track === activeTrack)
    .map(x => x.idx);

  const currentPos = trackIndexes.indexOf(activeIndex);
  const nextPos = (currentPos + step + trackIndexes.length) % trackIndexes.length;
  setActiveCardByIndex(trackIndexes[nextPos]);
}

// clique nos cards
cards.forEach(card => {
  card.addEventListener("click", () => {
    const idx = Number(card.dataset.index);
    setActiveCardByIndex(idx);
  });
});

// tabs
tabs.forEach(tab => {
  tab.addEventListener("click", () => renderListByTrack(tab.dataset.track));
});

// prev/next
btnNext.addEventListener("click", () => nextInTrack(1));
btnPrev.addEventListener("click", () => nextInTrack(-1));

// autoplay com pausa no hover
let autoTimer = null;
const sectionServicos = document.getElementById("servicos-roleta");
function startAuto() {
  stopAuto();
  autoTimer = setInterval(() => nextInTrack(1), 6500);
}
function stopAuto() {
  if (autoTimer) clearInterval(autoTimer);
  autoTimer = null;
}
sectionServicos.addEventListener("mouseenter", stopAuto);
sectionServicos.addEventListener("mouseleave", startAuto);

// teclado (acessível)
sectionServicos.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") nextInTrack(1);
  if (e.key === "ArrowLeft") nextInTrack(-1);
});

// init
renderListByTrack("inovacao");
startAuto();

/* ==========================================================================
   RESPEITO+ - INTERACTIVE JAVASCRIPT ENGINE
   Conscientização e Combate ao Bullying
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize modules
  initThemeToggle();
  initMobileNav();
  initMitoVerdadeGame();
  initJornadaRespeito();
  initQuizFinal();
  initHelpModal();
  initRespectCounter();
  initFaqAccordion();
  initScrollReveal();
  initActiveNavHighlight();
  initVoiceAiChat();
  initMoralEquipe();
});

/* --------------------------------------------------------------------------
   1. MODO ESCURO (THEME TOGGLE WITH LOCALSTORAGE)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (!themeBtn) return;

  const savedTheme = localStorage.getItem('respeito_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('respeito_theme', newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (!themeBtn) return;
  themeBtn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
  themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Alternar para Modo Claro' : 'Alternar para Modo Escuro');
}

/* --------------------------------------------------------------------------
   2. MOBILE NAVIGATION MENU
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const mobileBtn = document.getElementById('mobile-toggle-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!mobileBtn || !navMenu) return;

  mobileBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('active');
    mobileBtn.innerHTML = isOpen ? '✕' : '☰';
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      mobileBtn.innerHTML = '☰';
    });
  });
}

/* --------------------------------------------------------------------------
   3. MITO OU VERDADE? (INTERACTIVE GAME)
   -------------------------------------------------------------------------- */
const mitoVerdadeData = [
  {
    statement: '"Bullying é apenas uma brincadeira e passa com o tempo."',
    isVerdade: false,
    explanation: 'MITO! Brincadeira de verdade é quando todos se divertem. Se causa dor, humilhação ou medo repetido, é bullying e precisa ser parado.'
  },
  {
    statement: '"Se ninguém contar para um adulto, o problema desaparece sozinho."',
    isVerdade: false,
    explanation: 'MITO! O silêncio faz com que o bullying continue ou piore. Pedir ajuda a um adulto de confiança é a melhor decisão.'
  },
  {
    statement: '"Cyberbullying também é bullying e pode causar danos graves."',
    isVerdade: true,
    explanation: 'VERDADE! Ofensas, vazamentos e humilhações digitais machucam tanto quanto agressões presenciais e deixam marcas emocionais reais.'
  },
  {
    statement: '"Procurar ajuda para conter o bullying é demonstração de coragem."',
    isVerdade: true,
    explanation: 'VERDADE! Quebrar o silêncio e proteger a si mesmo ou a um colega exige muita coragem e ajuda a criar uma escola segura.'
  },
  {
    statement: '"Sofrer bullying é culpa da pessoa agredida."',
    isVerdade: false,
    explanation: 'MITO! A responsabilidade do bullying é 100% de quem agride. Ninguém merece ser desrespeitado por quem é ou pelo que faz.'
  }
];

let mvCurrentIndex = 0;
let mvScore = 0;

function initMitoVerdadeGame() {
  const statementEl = document.getElementById('mv-statement');
  const btnMito = document.getElementById('btn-mito');
  const btnVerdade = document.getElementById('btn-verdade');
  const feedbackEl = document.getElementById('mv-feedback');
  const scoreBadge = document.getElementById('mv-score');
  const nextBtn = document.getElementById('mv-next-btn');

  if (!statementEl || !btnMito || !btnVerdade) return;

  function loadQuestion() {
    const current = mitoVerdadeData[mvCurrentIndex];
    statementEl.textContent = current.statement;
    feedbackEl.className = 'game-feedback';
    feedbackEl.innerHTML = '';
    btnMito.disabled = false;
    btnVerdade.disabled = false;
    if (nextBtn) nextBtn.style.display = 'none';
  }

  function handleAnswer(userSaysVerdade) {
    const current = mitoVerdadeData[mvCurrentIndex];
    const isCorrect = userSaysVerdade === current.isVerdade;

    btnMito.disabled = true;
    btnVerdade.disabled = true;

    if (isCorrect) {
      mvScore++;
      scoreBadge.textContent = `Pontuação: ${mvScore}/${mitoVerdadeData.length}`;
      feedbackEl.className = 'game-feedback show correct';
      feedbackEl.innerHTML = `<div class="game-feedback-title">✨ Resposta Correta!</div><p>${current.explanation}</p>`;
    } else {
      feedbackEl.className = 'game-feedback show wrong';
      feedbackEl.innerHTML = `<div class="game-feedback-title">⚠️ Atenção!</div><p>${current.explanation}</p>`;
    }

    if (nextBtn) {
      nextBtn.style.display = 'inline-flex';
      nextBtn.textContent = mvCurrentIndex < mitoVerdadeData.length - 1 ? 'Próxima Afirmação ➔' : 'Recomeçar Desafio 🔄';
    }
  }

  btnMito.addEventListener('click', () => handleAnswer(false));
  btnVerdade.addEventListener('click', () => handleAnswer(true));

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      mvCurrentIndex++;
      if (mvCurrentIndex >= mitoVerdadeData.length) {
        mvCurrentIndex = 0;
        mvScore = 0;
        scoreBadge.textContent = `Pontuação: 0/${mitoVerdadeData.length}`;
      }
      loadQuestion();
    });
  }

  loadQuestion();
}

/* --------------------------------------------------------------------------
   4. JORNADA DO RESPEITO (BRANCHING SCENARIOS)
   -------------------------------------------------------------------------- */
const jornadaScenarios = [
  {
    title: 'Situação 1: O Colega Isolado no Intervalo',
    text: 'Você nota que um aluno novo na sala está sempre sozinho durante o recreio e alguns colegas ficam rindo e apontando para ele de longe.',
    options: [
      {
        letter: 'A',
        text: 'Ignorar a situação e continuar conversando só com seus amigos.',
        feedback: '⚠️ Consequência: O colega continua se sentindo sozinho, triste e rejeitado. O bullying cresce quando ficamos indiferentes.',
        score: 0
      },
      {
        letter: 'B',
        text: 'Rir junto para não ficar de fora do grupo que está debochando.',
        feedback: '❌ Consequência: Ao rir, você fortalece o comportamento agressivo e causa ainda mais sofrimento ao colega.',
        score: 0
      },
      {
        letter: 'C',
        text: 'Ir até ele, dar um oi e convidá-lo para lanchar ou jogar com você.',
        feedback: '🌟 Consequência incrível! Você demonstrou empatia real. Um simples gesto acolhedor pode salvar o dia de alguém e evitar o isolamento!',
        score: 1
      }
    ]
  },
  {
    title: 'Situação 2: O Grupo de WhatsApp da Turma',
    text: 'Alguém cria uma figurinha ofensiva de uma colega da sala e compartilha no grupo pedindo para todo mundo repassar.',
    options: [
      {
        letter: 'A',
        text: 'Encaminhar a figurinha para outros amigos fora da escola.',
        feedback: '❌ Consequência: Isso é cyberbullying. Repassar ofensas virtuais multiplica a dor da vítima e é algo inaceitável.',
        score: 0
      },
      {
        letter: 'B',
        text: 'Não repassar a mensagem, enviar um aviso no grupo de que isso não é legal e avisar um adulto.',
        feedback: '🌟 Consequência exemplar! Você interrompeu a corrente de cyberbullying e posicionou-se a favor do respeito!',
        score: 1
      },
      {
        letter: 'C',
        text: 'Apenas apagar a mensagem e fingir que não viu.',
        feedback: '⚠️ Consequência: Não repassar já ajuda, mas avisar quem mandou ou relatar o caso impede que continue ocorrendo com outras pessoas.',
        score: 0
      }
    ]
  },
  {
    title: 'Situação 3: Apelidos Ofensivos na Educação Física',
    text: 'Um aluno erra uma jogada no esporte e um grupo começa a vaiar e gritar apelidos que visivelmente o deixam envergonhado.',
    options: [
      {
        letter: 'A',
        text: 'Entrar na quadra, apoiar o colega com incentivos positivos e alertar o professor.',
        feedback: '🌟 Consequência maravilhosa! O esporte serve para unir as pessoas. Sua atitude protegeu o colega e encorajou a turma ao fair play!',
        score: 1
      },
      {
        letter: 'B',
        text: 'Gritar mais forte para colocar a culpa da derrota nele.',
        feedback: '❌ Consequência: Isso destrói a autoestima do estudante e transforma o ambiente escolar num lugar hostil.',
        score: 0
      },
      {
        letter: 'C',
        text: 'Ficar quieto e torcer para o professor perceber sozinho.',
        feedback: '⚠️ Consequência: Muitas vezes o professor não consegue ouvir tudo. Dar o aviso ajuda a resolver o problema com rapidez.',
        score: 0
      }
    ]
  }
];

let jornadaIndex = 0;
let jornadaTotalEmpatia = 0;

function initJornadaRespeito() {
  const scenarioTitle = document.getElementById('jornada-title');
  const scenarioText = document.getElementById('jornada-text');
  const optionsWrapper = document.getElementById('jornada-options');
  const resultBox = document.getElementById('jornada-result');
  const completionBox = document.getElementById('jornada-completion');
  const nextScenarioBtn = document.getElementById('jornada-next-btn');
  const restartJornadaBtn = document.getElementById('jornada-restart-btn');
  const stepDots = document.querySelectorAll('.step-dot');

  if (!scenarioTitle || !optionsWrapper) return;

  function renderScenario() {
    if (jornadaIndex >= jornadaScenarios.length) {
      // Show Completion view
      scenarioTitle.style.display = 'none';
      if (scenarioText) scenarioText.style.display = 'none';
      optionsWrapper.style.display = 'none';
      if (resultBox) resultBox.classList.remove('show');

      completionBox.classList.add('show');
      return;
    }

    completionBox.classList.remove('show');
    scenarioTitle.style.display = 'block';
    if (scenarioText) scenarioText.style.display = 'block';
    optionsWrapper.style.display = 'flex';

    const current = jornadaScenarios[jornadaIndex];
    scenarioTitle.textContent = current.title;
    if (scenarioText) scenarioText.textContent = current.text;

    // Update dots
    stepDots.forEach((dot, idx) => {
      dot.classList.remove('active', 'completed');
      if (idx === jornadaIndex) dot.classList.add('active');
      else if (idx < jornadaIndex) dot.classList.add('completed');
    });

    optionsWrapper.innerHTML = '';
    resultBox.classList.remove('show');

    current.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'jornada-opt-btn';
      btn.innerHTML = `<span class="opt-badge">${opt.letter}</span> <span>${opt.text}</span>`;

      btn.addEventListener('click', () => {
        // Disable all buttons
        const allBtns = optionsWrapper.querySelectorAll('.jornada-opt-btn');
        allBtns.forEach(b => b.disabled = true);

        jornadaTotalEmpatia += opt.score;

        resultBox.innerHTML = `<p style="font-size:1.05rem; line-height:1.6;">${opt.feedback}</p>`;
        resultBox.classList.add('show');

        if (nextScenarioBtn) {
          nextScenarioBtn.style.display = 'inline-flex';
        }
      });

      optionsWrapper.appendChild(btn);
    });

    if (nextScenarioBtn) nextScenarioBtn.style.display = 'none';
  }

  if (nextScenarioBtn) {
    nextScenarioBtn.addEventListener('click', () => {
      jornadaIndex++;
      renderScenario();
    });
  }

  if (restartJornadaBtn) {
    restartJornadaBtn.addEventListener('click', () => {
      jornadaIndex = 0;
      jornadaTotalEmpatia = 0;
      renderScenario();
    });
  }

  renderScenario();
}

/* --------------------------------------------------------------------------
   5. QUIZ FINAL (5 QUESTIONS)
   -------------------------------------------------------------------------- */
const quizQuestions = [
  {
    q: '1. O que caracteriza o bullying de forma principal?',
    options: [
      'Uma brincadeira de mau gosto que acontece só uma vez.',
      'Um comportamento agressivo, intencional e REPETITIVO com desequilíbrio de poder.',
      'Uma discussão comum entre dois amigos sobre um jogo.',
      'Qualquer divergência de opiniões em sala de aula.'
    ],
    answer: 1
  },
  {
    q: '2. Cyberbullying é menos grave porque acontece apenas na internet?',
    options: [
      'Sim, porque não causa agressão física.',
      'Não! O cyberbullying invade o espaço pessoal, viraliza rápido e causa sérios danos emocionais.',
      'Sim, basta desligar o celular para resolver o problema.',
      'Não tem importância se for feito de forma anônima.'
    ],
    answer: 1
  },
  {
    q: '3. O que você deve fazer se presenciar um colega sofrendo bullying?',
    options: [
      'Participar das vaias para não virar alvo também.',
      'Filmar para mandar nas redes sociais.',
      'Não apoiar a agressão, acolher a vítima e avisar um adulto de confiança.',
      'Ignorar totalmente e ir embora.'
    ],
    answer: 2
  },
  {
    q: '4. Responder ao bullying com violência física ou ofensas resolve a situação?',
    options: [
      'Não! Violência gera mais violência e coloca todos em risco.',
      'Sim, é a única forma de ser respeitado.',
      'Sim, porque demonstra força para o agressor.',
      'Nenhuma das opções anteriores.'
    ],
    answer: 0
  },
  {
    q: '5. Quem pode ajudar você em uma situação de bullying na escola?',
    options: [
      'Apenas a polícia.',
      'Ninguém, a pessoa precisa resolver sozinha.',
      'Professores, orientadores educacionais, pais e adultos de confiança.',
      'Apenas os seus próprios agressores.'
    ],
    answer: 2
  }
];

let quizCurrentIndex = 0;
let quizScore = 0;

function initQuizFinal() {
  const progressFill = document.getElementById('quiz-progress-fill');
  const questionTitle = document.getElementById('quiz-question-title');
  const optionsWrapper = document.getElementById('quiz-options');
  const quizBody = document.getElementById('quiz-body');
  const resultView = document.getElementById('quiz-result-view');
  const scoreBadge = document.getElementById('quiz-score-badge');
  const scoreMsg = document.getElementById('quiz-score-msg');
  const restartBtn = document.getElementById('quiz-restart-btn');

  if (!questionTitle || !optionsWrapper) return;

  function loadQuizQuestion() {
    if (quizCurrentIndex >= quizQuestions.length) {
      showQuizResult();
      return;
    }

    if (quizBody) quizBody.style.display = 'block';
    if (resultView) resultView.classList.remove('show');

    const current = quizQuestions[quizCurrentIndex];
    questionTitle.textContent = current.q;

    // Progress bar fill
    const percent = ((quizCurrentIndex + 1) / quizQuestions.length) * 100;
    if (progressFill) progressFill.style.width = `${percent}%`;

    optionsWrapper.innerHTML = '';
    current.options.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt-btn';
      btn.innerHTML = `<span>${optText}</span>`;

      btn.addEventListener('click', () => {
        if (idx === current.answer) {
          quizScore++;
        }
        quizCurrentIndex++;
        loadQuizQuestion();
      });

      optionsWrapper.appendChild(btn);
    });
  }

  function showQuizResult() {
    if (quizBody) quizBody.style.display = 'none';
    if (resultView) resultView.classList.add('show');

    if (scoreBadge) scoreBadge.textContent = `${quizScore} / ${quizQuestions.length}`;

    let msg = '';
    if (quizScore === 5) {
      msg = '🏆 Sensacional! Você é um verdadeiro Campeão do Respeito! Sabe exatamente como identificar, combater e prevenir o bullying.';
    } else if (quizScore >= 3) {
      msg = '👏 Muito bom! Você tem um ótimo conhecimento sobre empatia e prevenção ao bullying. Continue sendo uma força positiva na escola!';
    } else {
      msg = '💡 Bom esforço! Aproveite as informações do nosso site para aprender ainda mais sobre como identificar o bullying e ajudar seus colegas.';
    }

    if (scoreMsg) scoreMsg.textContent = msg;
  }

  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      quizCurrentIndex = 0;
      quizScore = 0;
      loadQuizQuestion();
    });
  }

  loadQuizQuestion();
}

/* --------------------------------------------------------------------------
   6. PRECISO DE AJUDA (MODAL HANDLER)
   -------------------------------------------------------------------------- */
function initHelpModal() {
  const helpBtns = document.querySelectorAll('.btn-open-help');
  const modalOverlay = document.getElementById('help-modal');
  const closeBtn = document.getElementById('modal-close');

  if (!modalOverlay) return;

  function openModal() {
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  helpBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   7. MENSAGEM POSITIVA & CONTADOR DE ATITUDES DE RESPEITO
   -------------------------------------------------------------------------- */
function initRespectCounter() {
  const btnRespect = document.getElementById('btn-respect');
  const counterEl = document.getElementById('respect-counter');
  const wrapper = document.querySelector('.respect-btn-wrapper');

  if (!btnRespect || !counterEl) return;

  const defaultStart = 1428;
  let count = parseInt(localStorage.getItem('respeito_count')) || defaultStart;
  counterEl.textContent = count.toLocaleString('pt-BR');

  btnRespect.addEventListener('click', () => {
    count++;
    localStorage.setItem('respeito_count', count);
    counterEl.textContent = count.toLocaleString('pt-BR');

    // Create floating heart effect
    createFloatingHeart(wrapper);
  });
}

function createFloatingHeart(container) {
  if (!container) return;
  const heart = document.createElement('span');
  heart.className = 'floating-heart';

  const emojis = ['💙', '✨', '💜', '⭐', '🤝'];
  const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
  heart.textContent = randomEmoji;

  const randomLeft = Math.random() * 80 - 40; // -40px to +40px
  heart.style.left = `calc(50% + ${randomLeft}px)`;
  heart.style.top = '10px';

  container.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 1200);
}

/* --------------------------------------------------------------------------
   8. FAQ ACCORDION HANDLER
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other FAQs
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
      });

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   9. SCROLL REVEAL ANIMATIONS
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.scroll-reveal');
  if (!('IntersectionObserver' in window)) {
    revealElements.forEach(el => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   10. ACTIVE NAV LINK HIGHLIGHT ON SCROLL
   -------------------------------------------------------------------------- */
function initActiveNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   11. VOICE AI CHAT ENGINE (CHAT DE VOZ COM IA ACOLHEDORA E ANÔNIMA)
   -------------------------------------------------------------------------- */
let isTtsEnabled = true;

window.speakText = function (text) {
  if (!isTtsEnabled || !('speechSynthesis' in window)) return;

  window.speechSynthesis.cancel(); // Interrupt current speech
  const cleanText = text.replace(/<[^>]*>?/gm, ''); // Strip HTML
  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = 'pt-BR';
  utterance.rate = 1.0;
  utterance.pitch = 1.0;

  const waveBox = document.getElementById('sound-wave-box');
  if (waveBox) waveBox.classList.add('active');

  utterance.onend = () => {
    if (waveBox) waveBox.classList.remove('active');
  };
  utterance.onerror = () => {
    if (waveBox) waveBox.classList.remove('active');
  };

  window.speechSynthesis.speak(utterance);
};

function initVoiceAiChat() {
  const chatMessagesBox = document.getElementById('chat-messages-box');
  const chatInput = document.getElementById('chat-text-input');
  const btnSend = document.getElementById('btn-chat-send');
  const btnMic = document.getElementById('btn-mic');
  const btnTtsToggle = document.getElementById('btn-tts-toggle');
  const ttsIcon = document.getElementById('tts-icon');
  const ttsLabel = document.getElementById('tts-label');
  const waveBox = document.getElementById('sound-wave-box');
  const quickChips = document.querySelectorAll('.chip-btn');

  if (!chatMessagesBox || !chatInput || !btnSend) return;

  // Audio output toggle
  if (btnTtsToggle) {
    btnTtsToggle.addEventListener('click', () => {
      isTtsEnabled = !isTtsEnabled;
      if (!isTtsEnabled && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        if (waveBox) waveBox.classList.remove('active');
      }
      if (ttsIcon) ttsIcon.textContent = isTtsEnabled ? '🔊' : '🔇';
      if (ttsLabel) ttsLabel.textContent = isTtsEnabled ? 'Voz Ativada' : 'Voz Mutada';
    });
  }

  // Web Speech Recognition setup — TEMPO REAL CONTÍNUO
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;
  let isRecording = false;
  let finalTranscript = '';
  let restartOnEnd = false;

  // createRecognition declared as let so it's accessible everywhere in this function
  let createRecognition = null;

  if (SpeechRecognition) {
    createRecognition = function () {
      const rec = new SpeechRecognition();
      rec.lang = 'pt-BR';
      rec.continuous = true;
      rec.interimResults = true;

      rec.onstart = () => {
        isRecording = true;
        if (btnMic) {
          btnMic.classList.add('recording');
          btnMic.setAttribute('aria-label', 'Parar gravação');
          btnMic.title = 'Parar gravação (clique para parar e enviar)';
        }
        if (waveBox) waveBox.classList.add('active');
        chatInput.placeholder = '🎙️ Ouvindo em tempo real...';
      };

      rec.onresult = (event) => {
        let interimText = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          if (result.isFinal) {
            finalTranscript += result[0].transcript + ' ';
          } else {
            interimText += result[0].transcript;
          }
        }
        chatInput.value = finalTranscript + interimText;
        chatInput.scrollLeft = chatInput.scrollWidth;
      };

      rec.onend = () => {
        if (restartOnEnd && isRecording) {
          try {
            recognition = createRecognition();
            recognition.start();
          } catch (e) { /* ignore race condition */ }
          return;
        }

        // User manually stopped
        isRecording = false;
        restartOnEnd = false;
        if (btnMic) {
          btnMic.classList.remove('recording');
          btnMic.setAttribute('aria-label', 'Falar por Voz');
          btnMic.title = 'Falar por Voz (Clique para ativar o microfone)';
        }
        if (waveBox) waveBox.classList.remove('active');
        chatInput.placeholder = 'Fale ou digite sua mensagem aqui...';

        const finalMsg = chatInput.value.trim();
        if (finalMsg.length > 0) {
          handleUserMessage(finalMsg);
          chatInput.value = '';
          finalTranscript = '';
        }
      };

      rec.onerror = (e) => {
        if (e.error === 'no-speech' && restartOnEnd) return; // not fatal

        console.warn('[Mic] Erro:', e.error);
        isRecording = false;
        restartOnEnd = false;
        if (btnMic) {
          btnMic.classList.remove('recording');
          btnMic.setAttribute('aria-label', 'Falar por Voz');
          btnMic.title = 'Falar por Voz (Clique para ativar o microfone)';
        }
        if (waveBox) waveBox.classList.remove('active');
        chatInput.placeholder = 'Fale ou digite sua mensagem aqui...';
        finalTranscript = '';

        if (e.error === 'not-allowed' || e.error === 'permission-denied') {
          showMicError('🔒 Permissão de microfone negada. Clique no 🔒 na barra de endereço e permita o microfone.');
        } else if (e.error === 'audio-capture') {
          showMicError('🎙️ Nenhum microfone encontrado. Verifique se há um microfone conectado ao PC.');
        } else if (e.error === 'network') {
          showMicError('🌐 Erro de rede. O reconhecimento de voz precisa de conexão com a internet.');
        }
      };

      return rec;
    };

    recognition = createRecognition();
  }

  // Helper: shows a temporary error message below the mic button
  function showMicError(msg) {
    let errEl = document.getElementById('mic-error-msg');
    if (!errEl) {
      errEl = document.createElement('div');
      errEl.id = 'mic-error-msg';
      errEl.style.cssText = `
        position: absolute; bottom: 110%; left: 50%; transform: translateX(-50%);
        background: #ef4444; color: white; font-size: 0.82rem; font-weight: 600;
        padding: 0.5rem 1rem; border-radius: 0.5rem; white-space: nowrap;
        box-shadow: 0 4px 12px rgba(239,68,68,0.4); z-index: 999;
        animation: fadeSlideIn 0.3s ease;
      `;
      const inputBar = document.querySelector('.chat-input-bar');
      if (inputBar) {
        inputBar.style.position = 'relative';
        inputBar.appendChild(errEl);
      }
    }
    errEl.textContent = msg;
    errEl.style.display = 'block';
    clearTimeout(errEl._timer);
    errEl._timer = setTimeout(() => { errEl.style.display = 'none'; }, 5000);
  }

  if (btnMic) {
    btnMic.addEventListener('click', () => {
      if (!SpeechRecognition) {
        showMicError('⚠️ Use Google Chrome ou Edge para usar o microfone. Firefox não suporta.');
        return;
      }

      if (isRecording) {
        // Para a gravação — onend vai enviar a mensagem
        restartOnEnd = false;
        recognition.stop();
      } else {
        // Inicia gravação contínua em tempo real
        finalTranscript = '';
        chatInput.value = '';
        restartOnEnd = true;
        recognition = createRecognition();
        try {
          recognition.start();
        } catch (e) {
          console.warn('[Mic] Erro ao iniciar:', e);
          showMicError('❌ Não foi possível iniciar o microfone. Verifique as permissões do navegador.');
          restartOnEnd = false;
          isRecording = false;
        }
      }
    });
  }

  // Send button & enter key
  btnSend.addEventListener('click', () => {
    const text = chatInput.value.trim();
    if (text) {
      handleUserMessage(text);
      chatInput.value = '';
    }
  });

  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const text = chatInput.value.trim();
      if (text) {
        handleUserMessage(text);
        chatInput.value = '';
      }
    }
  });

  // Quick chips
  quickChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const promptText = chip.getAttribute('data-prompt');
      if (promptText) {
        handleUserMessage(promptText);
      }
    });
  });

  function handleUserMessage(text) {
    appendMessage('user', text);

    // Show typing placeholder
    const typingId = appendTypingIndicator();

    setTimeout(() => {
      removeTypingIndicator(typingId);
      const aiResponse = generateAiResponse(text);
      appendMessage('ai', aiResponse);
      speakText(aiResponse);
    }, 800);
  }

  function appendMessage(sender, text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${sender}`;

    const avatar = sender === 'user' ? '👤' : '🤖';

    let speakBtnHtml = '';
    if (sender === 'ai') {
      const sanitizedForOnClick = text.replace(/'/g, "\\'").replace(/"/g, '&quot;');
      speakBtnHtml = `<div class="chat-bubble-actions"><button class="btn-speak-bubble" onclick="speakText('${sanitizedForOnClick}')">🔊 Ouvir novamente</button></div>`;
    }

    msgDiv.innerHTML = `
      <div class="chat-msg-avatar">${avatar}</div>
      <div class="chat-bubble">
        <p>${text}</p>
        ${speakBtnHtml}
      </div>
    `;

    chatMessagesBox.appendChild(msgDiv);
    chatMessagesBox.scrollTop = chatMessagesBox.scrollHeight;
  }

  function appendTypingIndicator() {
    const id = 'typing-' + Date.now();
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-msg ai';
    msgDiv.id = id;
    msgDiv.innerHTML = `
      <div class="chat-msg-avatar">🤖</div>
      <div class="chat-bubble" style="font-style:italic; color:var(--text-muted);">
        <p>Digitando e preparando resposta...</p>
      </div>
    `;
    chatMessagesBox.appendChild(msgDiv);
    chatMessagesBox.scrollTop = chatMessagesBox.scrollHeight;
    return id;
  }

  function removeTypingIndicator(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
  }

  function generateAiResponse(userMessage) {
    const lower = userMessage.toLowerCase();

    if (lower.includes('sofrendo') || lower.includes('sofro') || lower.includes('vitima') || lower.includes('apanhando')) {
      return 'Sinto muito que esteja passando por isso. Lembre-se de que você NUNCA tem culpa. O primeiro passo e mais corajoso é procurar a equipe da escola (professores, orientadores) ou um adulto de confiança. Você não precisa enfrentar isso sozinho!';
    }
    if (lower.includes('medo') || lower.includes('escola') || lower.includes('amanha') || lower.includes('receio')) {
      return 'Ter medo em situações de ameaça é normal, mas você não está sozinho. Converse com seus pais ou com a coordenação da escola antes de ir para a aula. A escola tem o dever de garantir um ambiente seguro para você!';
    }
    if (lower.includes('amigo') || lower.includes('colega') || lower.includes('isolado') || lower.includes('ajudar')) {
      return 'Sua atitude de querer ajudar é admirável! Para apoiar um amigo: chame-o para lanchar ou conversar, mostre que se importa e incentive-o a conversar com um professor de confiança.';
    }
    if (lower.includes('cyber') || lower.includes('internet') || lower.includes('mensagem') || lower.includes('foto') || lower.includes('rede social')) {
      return 'No cyberbullying, a regra de ouro é: não responda aos agressores, tire PRINT de tudo como prova e bloqueie os perfis. Em seguida, mostre as provas para seus pais ou responsáveis.';
    }
    if (lower.includes('apoio') || lower.includes('conselho') || lower.includes('incentivo') || lower.includes('triste')) {
      return 'Você é uma pessoa valiosa e com um futuro brilhante pela frente. Não deixe que palavras ofensivas definam quem você é. Cercar-se de pessoas que te respeitam é o melhor caminho!';
    }

    return 'Entendi perfeitamente seu relato. Lembre-se sempre de que a empatia e o respeito transformam vidas. Se precisar de apoio presencial, procure a equipe pedagógica da sua escola ou um adulto de confiança!';
  }
}

/* --------------------------------------------------------------------------
   12. MORAL DA EQUIPE ESCOLAR
   -------------------------------------------------------------------------- */
function initMoralEquipe() {
  const cards = document.querySelectorAll('.moral-member-card');
  if (!cards.length) return;

  cards.forEach(card => {
    const memberKey = card.getAttribute('data-member');
    const starBtns = card.querySelectorAll('.star-btn');
    const textarea = card.querySelector('.moral-textarea');
    const anonCheck = card.querySelector('.moral-anon-check');
    const nameInputWrapper = card.querySelector('.moral-name-input-wrapper');
    const nameInput = card.querySelector('.moral-name-input');
    const sendBtn = card.querySelector('.btn-moral-send');
    const sentFeedback = card.querySelector('.moral-sent-feedback');

    let selectedRating = 0;

    // --- Star hover & click ---
    starBtns.forEach(btn => {
      const val = parseInt(btn.getAttribute('data-value'));

      btn.addEventListener('mouseover', () => highlightStars(starBtns, val));
      btn.addEventListener('mouseleave', () => highlightStars(starBtns, selectedRating));

      btn.addEventListener('click', () => {
        selectedRating = val;
        highlightStars(starBtns, selectedRating);
        starBtns.forEach(b => b.classList.remove('selected'));
        for (let i = 0; i < selectedRating; i++) {
          starBtns[i].classList.add('selected');
        }
      });
    });

    // --- Anonymous toggle ---
    if (anonCheck && nameInputWrapper) {
      // Start hidden (anon checked by default)
      nameInputWrapper.style.display = 'none';

      anonCheck.addEventListener('change', () => {
        if (anonCheck.checked) {
          nameInputWrapper.style.maxHeight = '0';
          nameInputWrapper.style.opacity = '0';
          setTimeout(() => { nameInputWrapper.style.display = 'none'; }, 300);
        } else {
          nameInputWrapper.style.display = 'block';
          // Force reflow
          nameInputWrapper.getBoundingClientRect();
          nameInputWrapper.style.maxHeight = '60px';
          nameInputWrapper.style.opacity = '1';
        }
      });

      // Style transition
      nameInputWrapper.style.transition = 'max-height 0.3s ease, opacity 0.3s ease';
      nameInputWrapper.style.overflow = 'hidden';
      nameInputWrapper.style.maxHeight = '0';
      nameInputWrapper.style.opacity = '0';
    }

    // --- Send button ---
    if (sendBtn) {
      sendBtn.addEventListener('click', () => {
        const msg = textarea ? textarea.value.trim() : '';

        if (!selectedRating) {
          sentFeedback.innerHTML = `<span class="moral-feedback-warn">⚠️ Selecione pelo menos uma estrela antes de enviar!</span>`;
          sentFeedback.classList.add('show');
          return;
        }

        const isAnon = anonCheck ? anonCheck.checked : true;
        const nome = (!isAnon && nameInput && nameInput.value.trim()) ? nameInput.value.trim() : null;
        const memberNames = {
          professor: 'Professor(a)',
          coordenador: 'Coordenador(a)',
          orientador: 'Orientador(a)',
          diretor: 'Diretor(a)'
        };

        const starText = '★'.repeat(selectedRating) + '☆'.repeat(5 - selectedRating);
        const fromText = nome ? `de <strong>${nome}</strong>` : '<strong>Anônimo</strong>';
        const msgText = msg ? `<br><em>"${msg}"</em>` : '';

        sentFeedback.innerHTML = `
          <div class="moral-success-box">
            <div class="moral-success-icon">💙</div>
            <div>
              <strong>Moral enviada com sucesso!</strong><br>
              ${fromText} para ${memberNames[memberKey] || memberKey}: <span class="moral-stars-display">${starText}</span>${msgText}
            </div>
          </div>`;
        sentFeedback.classList.add('show');

        // Animate send button
        sendBtn.textContent = 'Enviado! ✅';
        sendBtn.disabled = true;
        sendBtn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';

        // Reset stars display
        highlightStars(starBtns, selectedRating);

        // Scroll feedback into view
        setTimeout(() => sentFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
      });
    }
  });
}

function highlightStars(starBtns, count) {
  starBtns.forEach((btn, idx) => {
    if (idx < count) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}


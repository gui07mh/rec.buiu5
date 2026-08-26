// =========================================================
// SOCIOLOGIA EM FOCO - JavaScript
// =========================================================

// -------------------------
// FlashCards
// -------------------------
const flashcards = document.querySelectorAll(".flashcard");

flashcards.forEach((card) => {
  const answer = card.dataset.answer;
  const answerText = card.querySelector(".flash-back p");

  if (answerText) {
    answerText.textContent = answer;
  }

  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
  });
});

document.getElementById("resetCards")?.addEventListener("click", () => {
  flashcards.forEach((card) => card.classList.remove("flipped"));
});

// -------------------------
// Quiz
// -------------------------
const quizQuestions = [
  {
    question: 'Qual pensador é mais associado ao conceito de “fato social”?',
    answers: ["Marx", "Durkheim", "Weber"],
    correct: "Durkheim"
  },
  {
    question: "Quem destacou a importância da luta de classes e das relações de produção?",
    answers: ["Marx", "Durkheim", "Weber"],
    correct: "Marx"
  },
  {
    question: "Quem desenvolveu o conceito de ação social como elemento central de sua Sociologia?",
    answers: ["Marx", "Durkheim", "Weber"],
    correct: "Weber"
  }
];

let currentQuestion = 0;
let score = 0;

const questionText = document.getElementById("questionText");
const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("quizFeedback");
const progressBar = document.getElementById("progressBar");
const counter = document.getElementById("questionCounter");
const quizContent = document.getElementById("quizContent");
const quizResult = document.getElementById("quizResult");
const resultText = document.getElementById("resultText");

function renderQuestion() {
  const item = quizQuestions[currentQuestion];

  questionText.textContent = item.question;
  counter.textContent = `Pergunta ${currentQuestion + 1} de ${quizQuestions.length}`;
  progressBar.style.width = `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;
  feedback.textContent = "";

  answersContainer.innerHTML = item.answers.map((answer) => `
    <div class="col-md-4">
      <button class="answer-btn" data-answer="${answer}">${answer === "Marx" ? "Karl Marx" : answer === "Durkheim" ? "Émile Durkheim" : "Max Weber"}</button>
    </div>
  `).join("");

  document.querySelectorAll(".answer-btn").forEach((button) => {
    button.addEventListener("click", () => handleAnswer(button));
  });
}

function handleAnswer(button) {
  const selected = button.dataset.answer;
  const correct = quizQuestions[currentQuestion].correct;

  document.querySelectorAll(".answer-btn").forEach((btn) => {
    btn.disabled = true;
    if (btn.dataset.answer === correct) {
      btn.classList.add("correct");
    }
  });

  if (selected === correct) {
    score++;
    feedback.textContent = "✓ Resposta correta!";
    feedback.className = "quiz-feedback mt-4 text-success";
  } else {
    button.classList.add("wrong");
    feedback.textContent = `✗ A resposta correta é ${correct}.`;
    feedback.className = "quiz-feedback mt-4 text-danger";
  }

  setTimeout(() => {
    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
      renderQuestion();
    } else {
      showResult();
    }
  }, 1100);
}

function showResult() {
  quizContent.classList.add("d-none");
  quizResult.classList.remove("d-none");

  let message = "";
  if (score === 3) {
    message = "Você acertou 3 de 3! Mandou muito bem. 🧠";
  } else if (score === 2) {
    message = "Você acertou 2 de 3! Muito bom — falta pouco para dominar o assunto.";
  } else {
    message = `Você acertou ${score} de 3. Revise os FlashCards e tente novamente!`;
  }

  resultText.textContent = message;
}

document.getElementById("restartQuiz")?.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  quizContent.classList.remove("d-none");
  quizResult.classList.add("d-none");
  renderQuestion();
});

renderQuestion();

// -------------------------
// Botão voltar ao topo
// -------------------------
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    backTop.classList.add("show");
  } else {
    backTop.classList.remove("show");
  }
});

backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


// Filtros dos pensadores
const filterButtons=document.querySelectorAll(".filter-btn");
const thinkerColumns=document.querySelectorAll(".thinker-column");
filterButtons.forEach(btn=>btn.addEventListener("click",()=>{filterButtons.forEach(b=>b.classList.remove("active"));btn.classList.add("active");const f=btn.dataset.filter;thinkerColumns.forEach(c=>c.classList.toggle("hidden",f!=="all"&&c.dataset.thinker!==f));}));

// Curiosidades aleatórias
const insights=[
"Marx analisou como o trabalho e a propriedade dos meios de produção influenciam as relações entre classes.",
"Durkheim ajudou a consolidar a Sociologia como disciplina acadêmica e estudou os fatos sociais de forma sistemática.",
"Weber mostrou que compreender uma ação social envolve considerar o sentido que o próprio indivíduo atribui a ela.",
"A anomia, em Durkheim, aparece quando referências e regras sociais ficam enfraquecidas ou pouco claras.",
"A burocracia, em Weber, envolve regras formais, funções definidas e uma organização racional das atividades.",
"Para Marx, a mais-valia está ligada à diferença entre o valor produzido pelo trabalhador e o valor recebido por seu trabalho."
];
const insightText=document.getElementById("insightText");
document.getElementById("randomInsight")?.addEventListener("click",()=>{let n;do{n=insights[Math.floor(Math.random()*insights.length)]}while(n===insightText.textContent);insightText.style.opacity="0";setTimeout(()=>{insightText.textContent=n;insightText.style.opacity="1"},180)});if(insightText)insightText.style.transition="opacity .18s ease";

// Modal dos pensadores
const thinkerInfo={
marx:{title:"Karl Marx",text:"Marx investigou as relações entre trabalho, capital e classes sociais. Sua análise destaca o conflito e as transformações históricas produzidas pelas relações econômicas.",concepts:["Classes sociais","Capital","Mais-valia","Alienação"]},
durkheim:{title:"Émile Durkheim",text:"Durkheim buscou explicar como normas, valores e instituições ajudam a formar e manter a sociedade. O conceito de fato social é central em sua abordagem.",concepts:["Fato social","Anomia","Solidariedade","Coesão"]},
weber:{title:"Max Weber",text:"Weber desenvolveu uma sociologia interpretativa, preocupada com os sentidos das ações. Também estudou dominação, burocracia e racionalização da vida moderna.",concepts:["Ação social","Dominação","Burocracia","Racionalização"]}
};
const modalEl=document.getElementById("thinkerModal");
if(modalEl){const modal=new bootstrap.Modal(modalEl);document.querySelectorAll(".details-btn").forEach(btn=>btn.addEventListener("click",()=>{const i=thinkerInfo[btn.dataset.person];document.getElementById("modalTitle").textContent=i.title;document.getElementById("modalText").textContent=i.text;document.getElementById("modalConcepts").innerHTML=i.concepts.map(c=>`<span>${c}</span>`).join("");modal.show();}));}

// Animações de entrada
const revealTargets=document.querySelectorAll(".section-heading,.info-card,.thinker-card,.comparison-table,.timeline-item,.unit-card,.gallery-card,.quiz-box,.reference-box,.insight-card");
revealTargets.forEach(e=>e.classList.add("reveal"));
const revealObserver=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");revealObserver.unobserve(e.target);}})},{threshold:.12});revealTargets.forEach(e=>revealObserver.observe(e));

// Barra de leitura e tema
const scrollProgress=document.getElementById("scrollProgress");
window.addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-window.innerHeight;scrollProgress.style.width=`${max>0?(window.scrollY/max)*100:0}%`;});
const themeToggle=document.getElementById("themeToggle");themeToggle?.addEventListener("click",()=>{document.body.classList.toggle("light-mode");themeToggle.textContent=document.body.classList.contains("light-mode")?"🌙":"☀️";});

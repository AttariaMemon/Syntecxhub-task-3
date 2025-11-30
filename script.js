// 10+ sample questions — ap inko edit kar sakte ho
const questions = [
  { question: "HTML ka full form kya hai?", answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "Home Tool Markup Language", correct: false },
      { text: "Hyperlinks and Text Markup", correct: false },
      { text: "Hyper Tool Making Language", correct: false }
    ]
  },
  { question: "CSS kis ke liye use hota hai?", answers: [
      
      { text: "Database management", correct: false },
      { text: "Server configuration", correct: false },
      { text: "Styling webpages", correct: true },
      { text: "Data analysis", correct: false }
    ]
  },
  { question: "JavaScript ko browser me run karne wali tag kaunsa hai?", answers: [
      { text: "<script>", correct: true },
      { text: "<js>", correct: false },
      { text: "<javascript>", correct: false },
      { text: "<code>", correct: false }
    ]
  },
  { question: "React library kis cheez ke liye hai?", answers: [
      
      { text: "Database", correct: false },
      { text: "UI components", correct: true },
      { text: "Styling", correct: false },
      { text: "Hosting", correct: false }
    ]
  },
  { question: "HTTP ka full form kya hai?", answers: [
      
      { text: "Hyperlink Transfer Protocol", correct: false },
      { text: "Hyper Tool Transfer Procedure", correct: false },
      { text: "Home Transfer Protocol", correct: false },
      { text: "Hypertext Transfer Protocol", correct: true }
    ]
  },
  { question: "Which is not a JavaScript data type?", answers: [
      
      { text: "Number", correct: false },
      { text: "String", correct: false },
      { text: "Float (explicit)", correct: true },
      { text: "Boolean", correct: false }
    ]
  },
  { question: "CSS me layout banane ke liye commonly konsa model use hota hai?", answers: [
      { text: "Flexbox / Grid", correct: true },
      { text: "SQL", correct: false },
      { text: "DOM", correct: false },
      { text: "JSON", correct: false }
    ]
  },
  { question: "Local development ke liye popular server kaunsa hai?", answers: [
      
      { text: "MySQL", correct: false },
      { text: "Postman", correct: false },
      { text: "Node.js", correct: true },
      { text: "Photoshop", correct: false }
    ]
  },
  { question: "Version control ke liye famous tool?", answers: [
      
      { text: "Excel", correct: false },
      { text: "Word", correct: false },
      { text: "Notepad", correct: false },
      { text: "Git", correct: true }
    ]
  },
  { question: "Responsive design kya ensure karta hai?", answers: [
    { text: "Data encryption", correct: false },
      { text: "Different screen sizes pe achha layout", correct: true },
      { text: "Faster server", correct: false },
       { text: "SEO ranking only", correct: false }
    ]
  },
  // extra questions agar chahiye to yahan add karo
];

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const scoreCard = document.getElementById("score-card");
const scoreTitle = document.getElementById("score-title");
const scoreDetails = document.getElementById("score-details");
const restartBtn = document.getElementById("restart-btn");

let currentIndex = 0;
let correctCount = 0;
let wrongCount = 0;

function startQuiz(){
  currentIndex = 0;
  correctCount = 0;
  wrongCount = 0;
  scoreCard.classList.add("hidden");
  document.querySelector(".card").classList.remove("hidden");
  nextBtn.disabled = true;
  showQuestion();
}

function showQuestion(){
  nextBtn.disabled = true;
  const q = questions[currentIndex];
  questionEl.innerText = `${currentIndex + 1}. ${q.question}`;

  // clear previous answers
  answersEl.innerHTML = "";

  // create buttons dynamically
  q.answers.forEach(ans => {
    const btn = document.createElement("button");
    btn.className = "btn answer-btn";
    btn.type = "button";
    btn.innerText = ans.text;
    btn.dataset.correct = ans.correct; // "true"/"false"
    btn.addEventListener("click", selectAnswer);
    answersEl.appendChild(btn);
  });
}

function selectAnswer(e){
  const selected = e.currentTarget;
  const isCorrect = selected.dataset.correct === "true";

  // mark buttons & disable all
  const allBtns = answersEl.querySelectorAll("button");
  allBtns.forEach(btn => {
    btn.disabled = true;
    if (btn.dataset.correct === "true") {
      btn.classList.add("correct");
    }
  });

  // highlight selection
  if (isCorrect) {
    selected.classList.add("correct");
    correctCount++;
  } else {
    selected.classList.add("wrong");
    wrongCount++;
    // also reveal correct one (already handled by loop above)
  }

  // Next should be available even if wrong
  nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

function showScore(){
  document.querySelector(".card").classList.add("hidden");
  scoreCard.classList.remove("hidden");

  const total = questions.length;
  const percent = Math.round((correctCount / total) * 100);

  scoreTitle.innerText = `Quiz Complete — ${percent}%`;
  scoreDetails.innerHTML = `
    <strong>Total Questions:</strong> ${total} <br/>
    <strong>Correct:</strong> ${correctCount} <br/>
    <strong>Wrong:</strong> ${wrongCount} <br/>
  `;
}

restartBtn.addEventListener("click", startQuiz);

// start on load
startQuiz();


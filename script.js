/* ===========================
   Quiz Master - Script
   =========================== */

/**
 * Array of 10 beginner-friendly multiple-choice questions
 * across General Knowledge, Science, Technology, and Programming.
 */
const quizQuestions = [
  {
    category: "General Knowledge",
    question: "Which planet in our solar system is known as the 'Red Planet'?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctIndex: 1
  },
  {
    category: "Science",
    question: "What is the chemical symbol for water?",
    options: ["H2O", "O2", "CO2", "NaCl"],
    correctIndex: 0
  },
  {
    category: "Technology",
    question: "What does 'CPU' stand for in computing?",
    options: [
      "Computer Personal Unit",
      "Core Program Utility",
      "Central Processing Unit",
      "Central Power Unit"
    ],
    correctIndex: 2
  },
  {
    category: "Programming",
    question: "Which HTML tag is used to create a clickable hyperlink?",
    options: ["<link>", "<href>", "<url>", "<a>"],
    correctIndex: 3
  },
  {
    category: "Science",
    question: "Which gas do plants primarily absorb from the atmosphere for photosynthesis?",
    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
    correctIndex: 1
  },
  {
    category: "Programming",
    question: "Which language is primarily used to add interactivity to web pages?",
    options: ["HTML", "CSS", "JavaScript", "SQL"],
    correctIndex: 2
  },
  {
    category: "General Knowledge",
    question: "How many continents are there on Earth?",
    options: ["7", "5", "6", "8"],
    correctIndex: 0
  },
  {
    category: "Technology",
    question: "Which protocol is used to load web pages securely with encryption?",
    options: ["FTP", "SMTP", "HTTP", "HTTPS"],
    correctIndex: 3
  },
  {
    category: "Programming",
    question: "In CSS, which property is used to change the text color of an element?",
    options: ["font-color", "color", "text-style", "background-color"],
    correctIndex: 1
  },
  {
    category: "Science",
    question: "What is the boiling point of water at standard sea-level atmospheric pressure?",
    options: ["100°C", "50°C", "90°C", "120°C"],
    correctIndex: 0
  }
];

const OPTION_LETTERS = ["A", "B", "C", "D"];

// Application state
let currentQuestionIndex = 0;
let score = 0;
let hasAnsweredCurrent = false;

// DOM Elements
const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const liveScorePill = document.getElementById("live-score-pill");
const liveScoreEl = document.getElementById("live-score");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const nextBtnText = document.getElementById("next-btn-text");
const restartBtn = document.getElementById("restart-btn");

const questionCounterEl = document.getElementById("question-counter");
const categoryBadgeEl = document.getElementById("category-badge");
const progressFillEl = document.getElementById("progress-fill");
const progressPercentEl = document.getElementById("progress-percent");
const questionTextEl = document.getElementById("question-text");
const optionsListEl = document.getElementById("options-list");
const feedbackBannerEl = document.getElementById("feedback-banner");
const selectionHintEl = document.getElementById("selection-hint");

const finalScoreEl = document.getElementById("final-score");
const correctCountEl = document.getElementById("correct-count");
const incorrectCountEl = document.getElementById("incorrect-count");
const percentageScoreEl = document.getElementById("percentage-score");
const performanceMessageEl = document.getElementById("performance-message");
const scoreRingProgressEl = document.getElementById("score-ring-progress");

/**
 * Switches the visible screen between welcome, quiz, and results.
 * @param {HTMLElement} screenToShow - The section element to display.
 */
function showScreen(screenToShow) {
  const screens = [welcomeScreen, quizScreen, resultScreen];
  screens.forEach((screen) => {
    const isTarget = screen === screenToShow;
    screen.hidden = !isTarget;
    screen.classList.toggle("active", isTarget);
  });
}

/**
 * Starts or restarts the quiz from the first question and resets state.
 */
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  hasAnsweredCurrent = false;

  liveScoreEl.textContent = "0";
  liveScorePill.hidden = false;

  showScreen(quizScreen);
  renderQuestion();
}

/**
 * Renders the current question, its four options (A-D), and updates progress.
 */
function renderQuestion() {
  const currentQuestion = quizQuestions[currentQuestionIndex];
  const totalQuestions = quizQuestions.length;

  hasAnsweredCurrent = false;

  // Update header metadata and progress bar
  questionCounterEl.textContent = `Question ${currentQuestionIndex + 1} of ${totalQuestions}`;
  categoryBadgeEl.textContent = currentQuestion.category;
  updateProgressBar(currentQuestionIndex, totalQuestions);

  // Display question text
  questionTextEl.textContent = currentQuestion.question;

  // Reset feedback and disable Next button until an answer is selected
  feedbackBannerEl.hidden = true;
  feedbackBannerEl.className = "feedback-banner";
  feedbackBannerEl.textContent = "";

  selectionHintEl.textContent = "Select an option to continue.";
  nextBtn.disabled = true;
  nextBtnText.textContent =
    currentQuestionIndex === totalQuestions - 1 ? "View Results" : "Next Question";

  // Build option buttons A, B, C, D
  optionsListEl.innerHTML = "";
  currentQuestion.options.forEach((optionText, index) => {
    const optionBtn = document.createElement("button");
    optionBtn.type = "button";
    optionBtn.className = "option-btn";
    optionBtn.setAttribute("role", "radio");
    optionBtn.setAttribute("aria-checked", "false");
    optionBtn.dataset.index = String(index);

    const letterSpan = document.createElement("span");
    letterSpan.className = "option-letter";
    letterSpan.textContent = OPTION_LETTERS[index];

    const labelSpan = document.createElement("span");
    labelSpan.className = "option-label";
    labelSpan.textContent = optionText;

    const statusSpan = document.createElement("span");
    statusSpan.className = "option-status";
    statusSpan.setAttribute("aria-hidden", "true");

    optionBtn.append(letterSpan, labelSpan, statusSpan);
    optionBtn.addEventListener("click", () => handleOptionSelect(index, optionBtn));

    optionsListEl.appendChild(optionBtn);
  });
}

/**
 * Updates the progress bar width and completion percentage label.
 * @param {number} completedCount - Number of questions answered so far.
 * @param {number} totalCount - Total number of questions in the quiz.
 */
function updateProgressBar(completedCount, totalCount) {
  const percent = Math.round((completedCount / totalCount) * 100);
  progressFillEl.style.width = `${percent}%`;
  progressPercentEl.textContent = `${percent}%`;
}

/**
 * Validates the user's selected answer, updates the score, and locks the question
 * so it cannot be answered multiple times.
 * @param {number} selectedIndex - Index (0-3) of the clicked option.
 * @param {HTMLButtonElement} selectedButton - The clicked option button element.
 */
function handleOptionSelect(selectedIndex, selectedButton) {
  // Prevent answering the same question more than once
  if (hasAnsweredCurrent) {
    return;
  }

  hasAnsweredCurrent = true;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  const isCorrect = selectedIndex === currentQuestion.correctIndex;
  const allOptionButtons = optionsListEl.querySelectorAll(".option-btn");

  // Lock all option buttons and highlight selected/correct answers
  allOptionButtons.forEach((btn, idx) => {
    btn.disabled = true;
    const statusEl = btn.querySelector(".option-status");

    if (idx === selectedIndex) {
      btn.classList.add("selected");
      btn.setAttribute("aria-checked", "true");
    }

    if (idx === currentQuestion.correctIndex) {
      btn.classList.add("correct");
      statusEl.textContent = "Correct";
    } else if (idx === selectedIndex && !isCorrect) {
      btn.classList.add("incorrect");
      statusEl.textContent = "Incorrect";
    }
  });

  // Update score (1 point for correct, 0 for incorrect)
  if (isCorrect) {
    score += 1;
    liveScoreEl.textContent = String(score);
    showFeedback("Correct! You earned 1 point.", "is-correct");
  } else {
    const correctLetter = OPTION_LETTERS[currentQuestion.correctIndex];
    const correctText = currentQuestion.options[currentQuestion.correctIndex];
    showFeedback(
      `Incorrect. The correct answer is ${correctLetter}: ${correctText}.`,
      "is-incorrect"
    );
  }

  // Update progress bar to reflect completion of the current question
  updateProgressBar(currentQuestionIndex + 1, quizQuestions.length);

  // Enable Next Question button
  selectionHintEl.textContent = "Answer recorded. Ready to continue.";
  nextBtn.disabled = false;
}

/**
 * Displays a status banner below the answer options.
 * @param {string} message - Message to display to the user.
 * @param {string} styleClass - CSS modifier class ('is-correct', 'is-incorrect', or 'is-warning').
 */
function showFeedback(message, styleClass) {
  feedbackBannerEl.className = `feedback-banner ${styleClass}`;
  feedbackBannerEl.textContent = message;
  feedbackBannerEl.hidden = false;
}

/**
 * Advances to the next question or displays the final results if finished.
 * Blocks navigation if no answer has been selected for the current question.
 */
function handleNextQuestion() {
  if (!hasAnsweredCurrent) {
    showFeedback("Please select an answer before proceeding.", "is-warning");
    return;
  }

  currentQuestionIndex += 1;

  if (currentQuestionIndex < quizQuestions.length) {
    renderQuestion();
  } else {
    showResults();
  }
}

/**
 * Returns a tailored performance message based on the percentage score.
 * @param {number} percentage - Score percentage from 0 to 100.
 * @returns {string} Performance message for the results screen.
 */
function getPerformanceMessage(percentage) {
  if (percentage >= 90) {
    return "Outstanding! You're a true Quiz Master!";
  }
  if (percentage >= 70) {
    return "Great job! You have a solid grasp of these topics.";
  }
  if (percentage >= 50) {
    return "Good effort! A little more practice will take you to the top.";
  }
  return "Keep practicing! Every attempt helps you learn something new.";
}

/**
 * Calculates and renders the final quiz results and animated score ring.
 */
function showResults() {
  const totalQuestions = quizQuestions.length;
  const incorrectAnswers = totalQuestions - score;
  const percentage = Math.round((score / totalQuestions) * 100);

  liveScorePill.hidden = true;
  showScreen(resultScreen);

  finalScoreEl.textContent = `${score} / ${totalQuestions}`;
  correctCountEl.textContent = String(score);
  incorrectCountEl.textContent = String(incorrectAnswers);
  percentageScoreEl.textContent = `${percentage}%`;
  performanceMessageEl.textContent = getPerformanceMessage(percentage);

  // Animate circular SVG score ring (radius = 52 -> circumference ≈ 326.73)
  const circumference = 2 * Math.PI * 52;
  const offset = circumference * (1 - percentage / 100);
  scoreRingProgressEl.style.strokeDashoffset = String(circumference);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      scoreRingProgressEl.style.strokeDashoffset = String(offset);
    });
  });
}

// Event Listeners
startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", handleNextQuestion);
restartBtn.addEventListener("click", startQuiz);

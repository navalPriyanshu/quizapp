/**
 * QuizMaster Pro - Quiz Logic
 * Handles quiz functionality, timer, and navigation
 */

// Quiz State
let quizState = {
    category: '',
    difficulty: '',
    questions: [],
    currentQuestionIndex: 0,
    userAnswers: [],
    timePerQuestion: [],
    questionStartTime: null,
    timerInterval: null,
    timeRemaining: 30,
    totalTimeLimit: 30,
    quizStartTime: null
};

// DOM Elements
const elements = {
    categoryBadge: document.getElementById('category-badge'),
    difficultyBadge: document.getElementById('difficulty-badge'),
    timerText: document.getElementById('timer-text'),
    timerProgress: document.getElementById('timer-progress'),
    questionCounter: document.getElementById('question-counter'),
    progressPercent: document.getElementById('progress-percent'),
    progressFill: document.getElementById('progress-fill'),
    questionNumber: document.getElementById('question-number'),
    questionText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    prevBtn: document.getElementById('prev-btn'),
    nextBtn: document.getElementById('next-btn'),
    submitBtn: document.getElementById('submit-btn'),
    questionDots: document.getElementById('question-dots'),
    modal: document.getElementById('submit-modal'),
    modalMessage: document.getElementById('modal-message'),
    unansweredWarning: document.getElementById('unanswered-warning'),
    unansweredCount: document.getElementById('unanswered-count'),
    cancelSubmit: document.getElementById('cancel-submit'),
    confirmSubmit: document.getElementById('confirm-submit'),
    backBtn: document.getElementById('back-btn')
};

// Initialize Quiz
document.addEventListener('DOMContentLoaded', function () {
    initializeQuiz();
});

function initializeQuiz() {
    // Get quiz settings from sessionStorage
    quizState.category = sessionStorage.getItem('quizCategory') || 'general';
    quizState.difficulty = sessionStorage.getItem('quizDifficulty') || 'easy';

    // Validate settings
    if (!quizState.category || !quizState.difficulty) {
        window.location.href = 'index.html';
        return;
    }

    // Load questions
    quizState.questions = getQuestions(quizState.category, quizState.difficulty);

    if (quizState.questions.length === 0) {
        alert('No questions found for this category and difficulty.');
        window.location.href = 'index.html';
        return;
    }

    // Initialize user answers array
    quizState.userAnswers = new Array(quizState.questions.length).fill(null);
    quizState.timePerQuestion = new Array(quizState.questions.length).fill(0);

    // Set time limit based on difficulty
    quizState.totalTimeLimit = getTimeLimit(quizState.difficulty);
    quizState.timeRemaining = quizState.totalTimeLimit;

    // Record quiz start time
    quizState.quizStartTime = Date.now();

    // Update UI with category and difficulty
    updateBadges();

    // Create question navigation dots
    createQuestionDots();

    // Load first question
    loadQuestion(0);

    // Setup event listeners
    setupEventListeners();
}

function updateBadges() {
    elements.categoryBadge.textContent = getCategoryDisplayName(quizState.category);
    elements.difficultyBadge.textContent = getDifficultyDisplayName(quizState.difficulty);

    // Update difficulty badge color
    const difficultyColors = {
        easy: { bg: 'rgba(16, 185, 129, 0.2)', border: 'rgba(16, 185, 129, 0.4)', color: '#34d399' },
        medium: { bg: 'rgba(245, 158, 11, 0.2)', border: 'rgba(245, 158, 11, 0.4)', color: '#f59e0b' },
        hard: { bg: 'rgba(239, 68, 68, 0.2)', border: 'rgba(239, 68, 68, 0.4)', color: '#f87171' }
    };

    const colors = difficultyColors[quizState.difficulty];
    if (colors) {
        elements.difficultyBadge.style.background = colors.bg;
        elements.difficultyBadge.style.borderColor = colors.border;
        elements.difficultyBadge.style.color = colors.color;
    }
}

function createQuestionDots() {
    elements.questionDots.innerHTML = '';
    quizState.questions.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = 'question-dot';
        dot.textContent = index + 1;
        dot.setAttribute('data-index', index);
        dot.addEventListener('click', () => navigateToQuestion(index));
        elements.questionDots.appendChild(dot);
    });
}

function updateQuestionDots() {
    const dots = elements.questionDots.querySelectorAll('.question-dot');
    dots.forEach((dot, index) => {
        dot.classList.remove('active', 'current', 'answered');

        if (index === quizState.currentQuestionIndex) {
            dot.classList.add('current');
        }

        if (quizState.userAnswers[index] !== null) {
            dot.classList.add('answered');
        }
    });
}

function loadQuestion(index) {
    // Save time spent on previous question
    if (quizState.questionStartTime !== null) {
        const timeSpent = quizState.totalTimeLimit - quizState.timeRemaining;
        quizState.timePerQuestion[quizState.currentQuestionIndex] = timeSpent;
    }

    quizState.currentQuestionIndex = index;
    const question = quizState.questions[index];

    // Update question display
    elements.questionNumber.textContent = `Q${index + 1}`;
    elements.questionText.textContent = question.question;

    // Update progress
    const progress = ((index + 1) / quizState.questions.length) * 100;
    elements.questionCounter.textContent = `Question ${index + 1} of ${quizState.questions.length}`;
    elements.progressPercent.textContent = `${Math.round(progress)}%`;
    elements.progressFill.style.width = `${progress}%`;

    // Render options
    renderOptions(question, index);

    // Update navigation buttons
    updateNavigationButtons();

    // Update question dots
    updateQuestionDots();

    // Reset and start timer
    resetTimer();
    startTimer();

    // Record question start time
    quizState.questionStartTime = Date.now();
}

function renderOptions(question, questionIndex) {
    elements.optionsContainer.innerHTML = '';
    const optionLabels = ['A', 'B', 'C', 'D'];

    question.options.forEach((option, optionIndex) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option-item';
        optionDiv.id = `option-${optionIndex}`;

        if (quizState.userAnswers[questionIndex] === optionIndex) {
            optionDiv.classList.add('selected');
        }

        optionDiv.innerHTML = `
            <input type="radio" 
                   name="question-${questionIndex}" 
                   id="q${questionIndex}-option${optionIndex}" 
                   value="${optionIndex}"
                   ${quizState.userAnswers[questionIndex] === optionIndex ? 'checked' : ''}>
            <label class="option-label" for="q${questionIndex}-option${optionIndex}">
                <span class="option-marker">${optionLabels[optionIndex]}</span>
                <span class="option-text">${option}</span>
            </label>
        `;

        optionDiv.addEventListener('click', () => selectOption(questionIndex, optionIndex));
        elements.optionsContainer.appendChild(optionDiv);
    });
}

function selectOption(questionIndex, optionIndex) {
    // Update user answers
    quizState.userAnswers[questionIndex] = optionIndex;

    // Update UI
    const options = elements.optionsContainer.querySelectorAll('.option-item');
    options.forEach((opt, idx) => {
        opt.classList.toggle('selected', idx === optionIndex);
    });

    // Update question dots
    updateQuestionDots();
}

function updateNavigationButtons() {
    const isFirst = quizState.currentQuestionIndex === 0;
    const isLast = quizState.currentQuestionIndex === quizState.questions.length - 1;

    elements.prevBtn.disabled = isFirst;

    if (isLast) {
        elements.nextBtn.style.display = 'none';
        elements.submitBtn.style.display = 'inline-flex';
    } else {
        elements.nextBtn.style.display = 'inline-flex';
        elements.submitBtn.style.display = 'none';
    }
}

function navigateToQuestion(index) {
    if (index >= 0 && index < quizState.questions.length) {
        loadQuestion(index);
    }
}

function goToNextQuestion() {
    if (quizState.currentQuestionIndex < quizState.questions.length - 1) {
        loadQuestion(quizState.currentQuestionIndex + 1);
    }
}

function goToPreviousQuestion() {
    if (quizState.currentQuestionIndex > 0) {
        loadQuestion(quizState.currentQuestionIndex - 1);
    }
}

// Timer Functions
function startTimer() {
    if (quizState.timerInterval) {
        clearInterval(quizState.timerInterval);
    }

    quizState.timerInterval = setInterval(() => {
        quizState.timeRemaining--;
        updateTimerDisplay();

        if (quizState.timeRemaining <= 0) {
            clearInterval(quizState.timerInterval);
            handleTimeUp();
        }
    }, 1000);
}

function resetTimer() {
    if (quizState.timerInterval) {
        clearInterval(quizState.timerInterval);
    }
    quizState.timeRemaining = quizState.totalTimeLimit;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    elements.timerText.textContent = quizState.timeRemaining;

    // Calculate progress for SVG circle
    const circumference = 2 * Math.PI * 45; // radius is 45
    const progress = (quizState.timeRemaining / quizState.totalTimeLimit) * circumference;
    const offset = circumference - progress;
    elements.timerProgress.style.strokeDashoffset = offset;

    // Update timer color based on remaining time
    elements.timerProgress.classList.remove('warning', 'danger');

    if (quizState.timeRemaining <= 5) {
        elements.timerProgress.classList.add('danger');
    } else if (quizState.timeRemaining <= quizState.totalTimeLimit * 0.3) {
        elements.timerProgress.classList.add('warning');
    }
}

function handleTimeUp() {
    // Save time spent on this question
    quizState.timePerQuestion[quizState.currentQuestionIndex] = quizState.totalTimeLimit;

    // Move to next question or submit
    if (quizState.currentQuestionIndex < quizState.questions.length - 1) {
        goToNextQuestion();
    } else {
        // Last question - auto submit
        submitQuiz();
    }
}

// Modal Functions
function showSubmitModal() {
    const unansweredCount = quizState.userAnswers.filter(a => a === null).length;

    if (unansweredCount > 0) {
        elements.unansweredWarning.style.display = 'flex';
        elements.unansweredCount.textContent = `You have ${unansweredCount} unanswered question${unansweredCount > 1 ? 's' : ''}.`;
    } else {
        elements.unansweredWarning.style.display = 'none';
    }

    elements.modal.classList.add('active');
}

function hideSubmitModal() {
    elements.modal.classList.remove('active');
}

function submitQuiz() {
    // Stop timer
    if (quizState.timerInterval) {
        clearInterval(quizState.timerInterval);
    }

    // Save time for current question
    const timeSpent = quizState.totalTimeLimit - quizState.timeRemaining;
    quizState.timePerQuestion[quizState.currentQuestionIndex] = timeSpent;

    // Calculate results
    const results = calculateResults();

    // Store results in sessionStorage
    sessionStorage.setItem('quizResults', JSON.stringify(results));

    // Navigate to results page
    window.location.href = 'results.html';
}

function calculateResults() {
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;

    const questionResults = quizState.questions.map((question, index) => {
        const userAnswer = quizState.userAnswers[index];
        const isCorrect = userAnswer === question.correctAnswer;

        if (userAnswer === null) {
            unanswered++;
        } else if (isCorrect) {
            correct++;
        } else {
            incorrect++;
        }

        return {
            question: question.question,
            options: question.options,
            correctAnswer: question.correctAnswer,
            userAnswer: userAnswer,
            isCorrect: userAnswer !== null && isCorrect,
            timeSpent: quizState.timePerQuestion[index] || 0
        };
    });

    const totalTime = quizState.timePerQuestion.reduce((sum, time) => sum + time, 0);
    const score = Math.round((correct / quizState.questions.length) * 100);

    return {
        category: quizState.category,
        difficulty: quizState.difficulty,
        totalQuestions: quizState.questions.length,
        correct: correct,
        incorrect: incorrect,
        unanswered: unanswered,
        score: score,
        totalTime: totalTime,
        timePerQuestion: quizState.timePerQuestion,
        questionResults: questionResults,
        timeLimit: quizState.totalTimeLimit
    };
}

// Event Listeners
function setupEventListeners() {
    elements.prevBtn.addEventListener('click', goToPreviousQuestion);
    elements.nextBtn.addEventListener('click', goToNextQuestion);
    elements.submitBtn.addEventListener('click', showSubmitModal);
    elements.cancelSubmit.addEventListener('click', hideSubmitModal);
    elements.confirmSubmit.addEventListener('click', submitQuiz);

    // Close modal when clicking overlay
    elements.modal.querySelector('.modal-overlay').addEventListener('click', hideSubmitModal);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (elements.modal.classList.contains('active')) {
            if (e.key === 'Escape') {
                hideSubmitModal();
            } else if (e.key === 'Enter') {
                submitQuiz();
            }
            return;
        }

        switch (e.key) {
            case 'ArrowRight':
            case 'n':
                if (quizState.currentQuestionIndex < quizState.questions.length - 1) {
                    goToNextQuestion();
                }
                break;
            case 'ArrowLeft':
            case 'p':
                goToPreviousQuestion();
                break;
            case '1':
            case '2':
            case '3':
            case '4':
                const optionIndex = parseInt(e.key) - 1;
                if (optionIndex >= 0 && optionIndex < 4) {
                    selectOption(quizState.currentQuestionIndex, optionIndex);
                }
                break;
        }
    });

    // Warn before leaving
    window.addEventListener('beforeunload', (e) => {
        if (quizState.userAnswers.some(a => a !== null)) {
            e.preventDefault();
            e.returnValue = '';
        }
    });

    // Back button confirmation
    elements.backBtn.addEventListener('click', (e) => {
        if (quizState.userAnswers.some(a => a !== null)) {
            if (!confirm('Are you sure you want to exit? Your progress will be lost.')) {
                e.preventDefault();
            }
        }
    });
}

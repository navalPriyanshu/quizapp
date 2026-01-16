/**
 * QuizMaster Pro - Results Logic
 * Handles result display and chart visualization
 */

// DOM Elements
const resultElements = {
    scoreValue: document.getElementById('score-value'),
    scoreProgress: document.getElementById('score-progress'),
    performanceMessage: document.getElementById('performance-message'),
    correctCount: document.getElementById('correct-count'),
    incorrectCount: document.getElementById('incorrect-count'),
    unansweredCount: document.getElementById('unanswered-count'),
    categoryResult: document.getElementById('category-result'),
    difficultyResult: document.getElementById('difficulty-result'),
    timeResult: document.getElementById('time-result'),
    reviewContainer: document.getElementById('review-container'),
    retakeBtn: document.getElementById('retake-btn')
};

let results = null;

// Initialize Results
document.addEventListener('DOMContentLoaded', function () {
    loadResults();
});

function loadResults() {
    const resultsData = sessionStorage.getItem('quizResults');

    if (!resultsData) {
        window.location.href = 'index.html';
        return;
    }

    results = JSON.parse(resultsData);

    // Update UI
    displayScoreSummary();
    displayCharts();
    displayQuestionReview();
    setupEventListeners();
}

function displayScoreSummary() {
    // Animate score
    animateScore(0, results.score);

    // Update score circle SVG
    const circumference = 2 * Math.PI * 90;
    const targetOffset = circumference - (results.score / 100) * circumference;

    setTimeout(() => {
        resultElements.scoreProgress.style.strokeDashoffset = targetOffset;

        // Update circle color based on score
        if (results.score >= 80) {
            resultElements.scoreProgress.style.stroke = '#10b981';
        } else if (results.score >= 60) {
            resultElements.scoreProgress.style.stroke = '#6366f1';
        } else if (results.score >= 40) {
            resultElements.scoreProgress.style.stroke = '#f59e0b';
        } else {
            resultElements.scoreProgress.style.stroke = '#ef4444';
        }
    }, 100);

    // Performance message
    resultElements.performanceMessage.textContent = getPerformanceMessage(results.score);

    // Stats
    resultElements.correctCount.textContent = results.correct;
    resultElements.incorrectCount.textContent = results.incorrect;
    resultElements.unansweredCount.textContent = results.unanswered;

    // Meta badges
    resultElements.categoryResult.textContent = getCategoryDisplayName(results.category);
    resultElements.difficultyResult.textContent = getDifficultyDisplayName(results.difficulty);
    resultElements.timeResult.textContent = `Total Time: ${formatTime(results.totalTime)}`;
}

function animateScore(current, target) {
    const duration = 1500;
    const startTime = Date.now();

    function update() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3); // Ease out cubic

        const currentValue = Math.round(current + (target - current) * easeProgress);
        resultElements.scoreValue.textContent = currentValue + '%';

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    update();
}

function getPerformanceMessage(score) {
    if (score >= 90) return "🏆 Outstanding! You're a quiz master!";
    if (score >= 80) return "🌟 Excellent work! Very impressive!";
    if (score >= 70) return "👏 Great job! Keep it up!";
    if (score >= 60) return "👍 Good effort! Room for improvement.";
    if (score >= 50) return "📚 Not bad, but practice makes perfect!";
    if (score >= 40) return "💪 Keep learning, you'll get there!";
    return "📖 Time to hit the books! Try again!";
}

function formatTime(seconds) {
    if (seconds < 60) {
        return `${seconds}s`;
    }
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
}

function displayCharts() {
    // Time per question chart
    createTimeChart();

    // Answer distribution chart
    createAnswersChart();

    // Performance chart
    createPerformanceChart();
}

function createTimeChart() {
    const ctx = document.getElementById('time-chart').getContext('2d');
    const labels = results.timePerQuestion.map((_, i) => `Q${i + 1}`);
    const data = results.timePerQuestion;

    // Generate colors based on time spent
    const colors = data.map(time => {
        const ratio = time / results.timeLimit;
        if (ratio >= 0.8) return 'rgba(239, 68, 68, 0.8)';
        if (ratio >= 0.5) return 'rgba(245, 158, 11, 0.8)';
        return 'rgba(16, 185, 129, 0.8)';
    });

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Time Spent (seconds)',
                data: data,
                backgroundColor: colors,
                borderColor: colors.map(c => c.replace('0.8', '1')),
                borderWidth: 2,
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            return `${context.parsed.y} seconds`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: results.timeLimit,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#a1a1aa'
                    },
                    title: {
                        display: true,
                        text: 'Seconds',
                        color: '#a1a1aa'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#a1a1aa'
                    }
                }
            }
        }
    });
}

function createAnswersChart() {
    const ctx = document.getElementById('answers-chart').getContext('2d');

    const data = {
        labels: ['Correct', 'Incorrect', 'Unanswered'],
        datasets: [{
            data: [results.correct, results.incorrect, results.unanswered],
            backgroundColor: [
                'rgba(16, 185, 129, 0.8)',
                'rgba(239, 68, 68, 0.8)',
                'rgba(113, 113, 122, 0.8)'
            ],
            borderColor: [
                'rgba(16, 185, 129, 1)',
                'rgba(239, 68, 68, 1)',
                'rgba(113, 113, 122, 1)'
            ],
            borderWidth: 2,
            hoverOffset: 10
        }]
    };

    new Chart(ctx, {
        type: 'doughnut',
        data: data,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '60%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: '#ffffff',
                        padding: 20,
                        usePointStyle: true,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            const total = results.totalQuestions;
                            const value = context.parsed;
                            const percentage = Math.round((value / total) * 100);
                            return `${context.label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

function createPerformanceChart() {
    const ctx = document.getElementById('performance-chart').getContext('2d');
    const labels = results.questionResults.map((_, i) => `Q${i + 1}`);

    // Create data for performance visualization
    const correctnessData = results.questionResults.map(q => {
        if (q.userAnswer === null) return 0;
        return q.isCorrect ? 100 : 0;
    });

    const timeData = results.questionResults.map(q => {
        return Math.round((1 - q.timeSpent / results.timeLimit) * 100);
    });

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Answer Correctness',
                    data: correctnessData,
                    borderColor: 'rgba(99, 102, 241, 1)',
                    backgroundColor: 'rgba(99, 102, 241, 0.2)',
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: results.questionResults.map(q => {
                        if (q.userAnswer === null) return '#71717a';
                        return q.isCorrect ? '#10b981' : '#ef4444';
                    }),
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 6
                },
                {
                    label: 'Time Efficiency',
                    data: timeData,
                    borderColor: 'rgba(34, 211, 238, 1)',
                    backgroundColor: 'rgba(34, 211, 238, 0.1)',
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: 'rgba(34, 211, 238, 1)',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        color: '#ffffff',
                        padding: 20,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            if (context.datasetIndex === 0) {
                                const q = results.questionResults[context.dataIndex];
                                if (q.userAnswer === null) return 'Not answered';
                                return q.isCorrect ? 'Correct ✓' : 'Incorrect ✗';
                            }
                            return `Time Efficiency: ${context.parsed.y}%`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#a1a1aa',
                        callback: function (value) {
                            return value + '%';
                        }
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        color: '#a1a1aa'
                    }
                }
            }
        }
    });
}

function displayQuestionReview() {
    resultElements.reviewContainer.innerHTML = '';
    const optionLabels = ['A', 'B', 'C', 'D'];

    results.questionResults.forEach((q, index) => {
        const reviewItem = document.createElement('div');
        reviewItem.className = 'review-item';

        if (q.userAnswer === null) {
            reviewItem.classList.add('unanswered');
        } else if (q.isCorrect) {
            reviewItem.classList.add('correct');
        } else {
            reviewItem.classList.add('incorrect');
        }

        let answerHtml = '';

        if (q.userAnswer !== null) {
            if (q.isCorrect) {
                answerHtml = `
                    <span class="review-answer correct-answer">
                        ✓ Your Answer: ${optionLabels[q.userAnswer]}. ${q.options[q.userAnswer]}
                    </span>
                `;
            } else {
                answerHtml = `
                    <span class="review-answer your-answer">
                        ✗ Your Answer: ${optionLabels[q.userAnswer]}. ${q.options[q.userAnswer]}
                    </span>
                    <span class="review-answer correct-answer">
                        ✓ Correct: ${optionLabels[q.correctAnswer]}. ${q.options[q.correctAnswer]}
                    </span>
                `;
            }
        } else {
            answerHtml = `
                <span class="review-answer your-answer">
                    ○ Not answered
                </span>
                <span class="review-answer correct-answer">
                    ✓ Correct: ${optionLabels[q.correctAnswer]}. ${q.options[q.correctAnswer]}
                </span>
            `;
        }

        reviewItem.innerHTML = `
            <div class="review-question">
                <span class="review-q-num">Q${index + 1}</span>
                <span>${q.question}</span>
            </div>
            <div class="review-answers">
                ${answerHtml}
            </div>
            <div class="review-time">
                ⏱️ Time spent: ${q.timeSpent} seconds
            </div>
        `;

        resultElements.reviewContainer.appendChild(reviewItem);
    });
}

function setupEventListeners() {
    // Retake quiz with same settings
    resultElements.retakeBtn.addEventListener('click', () => {
        // Clear results but keep category and difficulty
        sessionStorage.removeItem('quizResults');
        window.location.href = 'quiz.html';
    });
}

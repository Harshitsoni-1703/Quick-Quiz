const questions = [
    
    {
        question: "JavaScript mein '1' + 1 ka output kya hoga?",
        options: ["2", "11", "undefined", "NaN"],
        answer: 1
    },
    {
        question: "React mein 'Props' kya hote hain?",
        options: ["Internal state", "Function arguments", "External libraries", "CSS styles"],
        answer: 1
    },
    {
        question: "HTML mein 'self-closing' tag kaunsa hai?",
        options: ["<div>", "<span>", "<img>", "<p>"],
        answer: 2
    },
    {
        question: "CSS mein 'flex-direction' ki default value kya hoti hai?",
        options: ["column", "row", "row-reverse", "stack"],
        answer: 1
    },
    {
        question: "Konsa Array method original array ko modify nahi karta?",
        options: ["push()", "pop()", "map()", "splice()"],
        answer: 2
    },
    {
        question: "JavaScript mein 'null' ka type kya hai?",
        options: ["null", "undefined", "object", "number"],
        answer: 2
    },
    {
        question: "CSS 'Z-index' property kis par kaam karti hai?",
        options: ["Block elements", "Inline elements", "Positioned elements", "All elements"],
        answer: 2
    },
    {
        question: "React mein hooks use karne ke liye kya zaroori hai?",
        options: ["Class Component", "Functional Component", "Redux", "Node.js"],
        answer: 1
    },
    {
        question: "Event delegation mein hum event listener kahan lagate hain?",
        options: ["Child element", "Parent element", "Both", "Window only"],
        answer: 1
    },
    {
        question: "GitHub par code 'push' karne ki command kya hai?",
        options: ["git commit", "git push", "git pull", "git add"],
        answer: 1
    },
    {
        question: "Semantic HTML tag ka example kaunsa hai?",
        options: ["<div>", "<span>", "<article>", "<b>"],
        answer: 2
    },
    {
        question: "JavaScript mein 'NaN' ka full form?",
        options: ["Not a Number", "New and Null", "Number and Null", "None at Now"],
        answer: 0
    }
];
    


let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const timerDisplay = document.getElementById('timer');
const scoreDisplay = document.getElementById('score');
const qCount = document.getElementById('q-count');

function initQuiz() {
    showQuestion();
}

function showQuestion() {
    resetState();
    let q = questions[currentQuestionIndex];
    
    // Update Text
    questionText.innerText = q.question;
    qCount.innerText = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    
    // Update Progress Bar
    progressBar.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;

    // Render Options
    q.options.forEach((option, index) => {
        const button = document.createElement('div');
        button.innerText = option;
        button.classList.add('option');
        button.addEventListener('click', () => selectAnswer(button, index));
        optionsContainer.appendChild(button);
    });

    startTimer();
}

function resetState() {
    clearInterval(timer);
    timeLeft = 15;
    timerDisplay.innerText = timeLeft;
    nextBtn.disabled = true;
    optionsContainer.innerHTML = '';
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerDisplay.innerText = timeLeft;
        if(timeLeft <= 0) {
            clearInterval(timer);
            autoHandleTimeout();
        }
    }, 1000);
}

function selectAnswer(selectedBtn, index) {
    clearInterval(timer);
    const correctIdx = questions[currentQuestionIndex].answer;
    
    // Disable all options after selection
    const allOptions = optionsContainer.querySelectorAll('.option');
    allOptions.forEach(opt => opt.style.pointerEvents = 'none');

    if(index === correctIdx) {
        selectedBtn.classList.add('correct');
        score++;
        scoreDisplay.innerText = score;
    } else {
        selectedBtn.classList.add('wrong');
        allOptions[correctIdx].classList.add('correct'); // Show correct answer
    }
    
    nextBtn.disabled = false;
}

function autoHandleTimeout() {
    const correctIdx = questions[currentQuestionIndex].answer;
    const allOptions = optionsContainer.querySelectorAll('.option');
    allOptions[correctIdx].classList.add('correct');
    allOptions.forEach(opt => opt.style.pointerEvents = 'none');
    nextBtn.disabled = false;
}

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    document.getElementById('quiz-box').classList.add('hidden');
    const resultBox = document.getElementById('result-box');
    resultBox.classList.remove('hidden');
    document.getElementById('final-score').innerText = `You scored ${score} out of ${questions.length}`;
}

// Start the app
initQuiz();
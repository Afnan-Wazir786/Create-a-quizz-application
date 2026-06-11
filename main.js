// ================= QUESTION DATABASE =================
const quizDatabase = {
    html: [
        { q: "Which HTML5 element is used to display video clips?", options: ["<video>", "<media>", "<movie>", "<clip>"], answer: 0 },
        { q: "What does HTML stand for?", options: ["Home Tool Markup Language", "Hyperlink and Text Markup Language", "Hyper Text Markup Language", "Hyper Tech Main Log"], answer: 2 },
        { q: "Choose the correct HTML element for the largest heading:", options: ["<heading>", "<h6>", "<head>", "<h1>"], answer: 3 },
        { q: "What is the correct HTML element for inserting a line break?", options: ["<lb>", "<br>", "<break>", "<hr>"], answer: 1 },
        { q: "Which attribute is used to provide an alternative text for an image?", options: ["title", "src", "alt", "longdesc"], answer: 2 },
        { q: "An <iframe> is used to display a web page within a web page.", options: ["True", "False", "Both", "None"], answer: 0 },
        { q: "Which HTML element is used to define semantic footer?", options: ["<bottom>", "<section>", "<footer-line>", "<footer>"], answer: 3 },
        { q: "In HTML, which attribute specifies an input field must be filled out before submitting?", options: ["validate", "required", "placeholder", "must"], answer: 1 },
        { q: "Which character is used to indicate an end tag?", options: ["*", "<", "/", "^"], answer: 2 },
        { q: "Which HTML5 element defines navigation links?", options: ["<navigate>", "<nav>", "<bar>", "<links>"], answer: 1 }
    ],
    css: [
        { q: "What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], answer: 1 },
        { q: "Which CSS property controls the text size?", options: ["text-style", "font-weight", "font-size", "text-size"], answer: 2 },
        { q: "What is the default value of the position property?", options: ["relative", "fixed", "absolute", "static"], answer: 3 },
        { q: "How do you select an element with id 'demo'?", options: [".demo", "#demo", "*demo", "demo"], answer: 1 },
        { q: "Which CSS property is used to change the background color?", options: ["color", "bgcolor", "background-color", "surface-color"], answer: 2 },
        { q: "How do you make a list that lists the items with squares?", options: ["list-type: square", "list-style-type: square", "type: square", "item: square"], answer: 1 },
        { q: "Which property is used to change the left margin of an element?", options: ["margin-left", "padding-left", "indent", "left-pos"], answer: 0 },
        { q: "To use Flexbox, we set the display property of parent element to:", options: ["box", "flex-grid", "flex", "block-flex"], answer: 2 },
        { q: "Which CSS3 property adds drop shadows to elements?", options: ["text-shadow", "box-shadow", "element-shadow", "cast-shadow"], answer: 1 },
        { q: "How do you select all p elements inside a div element?", options: ["div p", "div+p", "div.p", "div=p"], answer: 0 }
    ],
    js: [
        { q: "Inside which HTML element do we put the JavaScript?", options: ["<js>", "<scripting>", "<script>", "<javascript>"], answer: 2 },
        { q: "How do you write 'Hello World' in an alert box?", options: ["msg('Hello World');", "alertBox('Hello World');", "msgBox('Hello World');", "alert('Hello World');"], answer: 3 },
        { q: "How do you create a function in JavaScript?", options: ["function myFunction()", "function:myFunction()", "function = myFunction()", "new function()"], answer: 0 },
        { q: "How to write an IF statement in JavaScript?", options: ["if i = 5 then", "if (i == 5)", "if i == 5 then", "if i = 5"], answer: 1 },
        { q: "Which array method removes the last element?", options: ["shift()", "pop()", "push()", "splice()"], answer: 1 },
        { q: "How do you write a single-line comment in JS?", options: ["' Comment", "// Comment", "", "/* Comment */"], answer: 1 },
        { q: "Which operator is used to assign a value to a variable?", options: ["*", "x", "=", "=="], answer: 2 },
        { q: "What will `typeof []` return in JavaScript?", options: ["'array'", "'object'", "'list'", "'undefined'"], answer: 1 },
        { q: "Which event occurs when the user clicks on an HTML element?", options: ["onmouseclick", "onchange", "onclick", "onmouseover"], answer: 2 },
        { q: "Is JavaScript case-sensitive?", options: ["Yes", "No", "Depends", "None of above"], answer: 0 }
    ]
};

// ================= APP STATE MANAGEMENT =================
let currentCategory = "";
let currentQuestionIndex = 0;
let score = 0;
let correctAnswersCount = 0;
let wrongAnswersCount = 0;
let timerInterval = null;
let timeRemaining = 15; // 15 seconds per question

// DOM Elements
const landingPage = document.getElementById('landing-page');
const categoryPage = document.getElementById('category-page');
const quizPage = document.getElementById('quiz-page');
const resultPage = document.getElementById('result-page');

// Navigation Hooks
document.getElementById('explore-btn').addEventListener('click', () => switchPanel(landingPage, categoryPage));
document.querySelectorAll('.back-btn').forEach(btn => btn.addEventListener('click', () => switchPanel(categoryPage, landingPage)));

// Theme Handler (Bonus Feature)
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.body.setAttribute('data-theme', newTheme);
    themeToggle.innerHTML = newTheme === 'light' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
});

// Category Cards Event Hook
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        currentCategory = card.getAttribute('data-category');
        startQuizSession();
    });
});

function switchPanel(from, to) {
    from.classList.remove('active');
    from.classList.add('hidden');
    setTimeout(() => {
        to.classList.remove('hidden');
        to.classList.add('active');
    }, 150);
}

// ================= QUIZ ENGINE ENGINE =================
function startQuizSession() {
    currentQuestionIndex = 0;
    score = 0;
    correctAnswersCount = 0;
    wrongAnswersCount = 0;
    
    document.getElementById('current-topic').textContent = currentCategory.toUpperCase();
    switchPanel(categoryPage, quizPage);
    renderQuestion();
}

function renderQuestion() {
    clearInterval(timerInterval);
    timeRemaining = 15;
    document.getElementById('timer').textContent = timeRemaining;
    startTimer();

    const currentQuestionsArray = quizDatabase[currentCategory];
    const qData = currentQuestionsArray[currentQuestionIndex];

    // Update Progress Indicators
    document.getElementById('q-current').textContent = currentQuestionIndex + 1;
    document.getElementById('q-total').textContent = currentQuestionsArray.length;
    const progressPercentage = ((currentQuestionIndex) / currentQuestionsArray.length) * 100;
    document.getElementById('progress').style.width = `${progressPercentage}%`;

    // Render Question text
    document.getElementById('question-text').textContent = qData.q;
    
    // Render Options Custom Element Block
    const optionsParent = document.getElementById('options-parent');
    optionsParent.innerHTML = "";
    document.getElementById('next-btn').classList.add('hidden');

    qData.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = "option-btn";
        button.innerHTML = `<span>${option}</span> <i class="fa-regular fa-circle"></i>`;
        button.addEventListener('click', () => checkUserAnswer(index, button));
        optionsParent.appendChild(button);
    });
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeRemaining--;
        document.getElementById('timer').textContent = timeRemaining;
        if(timeRemaining <= 0) {
            clearInterval(timerInterval);
            autoTimeOutSubmission();
        }
    }, 1000);
}

function checkUserAnswer(selectedIndex, clickedButton) {
    clearInterval(timerInterval);
    const qData = quizDatabase[currentCategory][currentQuestionIndex];
    const allOptionButtons = document.querySelectorAll('.option-btn');

    // Lock option buttons interaction
    allOptionButtons.forEach(btn => btn.disabled = true);

    if(selectedIndex === qData.answer) {
        clickedButton.classList.add('correct');
        clickedButton.querySelector('i').className = "fa-solid fa-circle-check";
        correctAnswersCount++;
        score += 10;
    } else {
        clickedButton.classList.add('wrong');
        clickedButton.querySelector('i').className = "fa-solid fa-circle-xmark";
        wrongAnswersCount++;
        // Showcase correct answer layout contextually
        allOptionButtons[qData.answer].classList.add('correct');
        allOptionButtons[qData.answer].querySelector('i').className = "fa-solid fa-circle-check";
    }

    document.getElementById('next-btn').classList.remove('hidden');
}

function autoTimeOutSubmission() {
    const qData = quizDatabase[currentCategory][currentQuestionIndex];
    const allOptionButtons = document.querySelectorAll('.option-btn');
    allOptionButtons.forEach(btn => btn.disabled = true);
    
    wrongAnswersCount++;
    allOptionButtons[qData.answer].classList.add('correct');
    allOptionButtons[qData.answer].querySelector('i').className = "fa-solid fa-circle-check";
    
    document.getElementById('next-btn').classList.remove('hidden');
}

document.getElementById('next-btn').addEventListener('click', () => {
    currentQuestionIndex++;
    const totalQuestions = quizDatabase[currentCategory].length;
    if(currentQuestionIndex < totalQuestions) {
        renderQuestion();
    } else {
        evaluateFinalPerformance();
    }
});

// ================= METRICS & SCORE EVALUATION =================
function evaluateFinalPerformance() {
    clearInterval(timerInterval);
    const totalQs = quizDatabase[currentCategory].length;
    const percentage = Math.round((correctAnswersCount / totalQs) * 100);
    
    let grade = "F";
    let feedback = "Need more practice! Keep learning.";

    if (percentage >= 90) { grade = "A+"; feedback = "Phenomenal! You are an expert frontend developer."; }
    else if (percentage >= 80) { grade = "A"; feedback = "Outstanding performance! Extremely clean execution."; }
    else if (percentage >= 70) { grade = "B"; feedback = "Great job! Keep pushing towards perfection."; }
    else if (percentage >= 60) { grade = "C"; feedback = "Good effort! Review weak concept nodes."; }
    else if (percentage >= 50) { grade = "D"; feedback = "Passed, but scope of rapid improvement exists."; }

    // Map UI Nodes
    document.getElementById('res-grade').textContent = grade;
    document.getElementById('res-feedback').textContent = feedback;
    document.getElementById('res-total-q').textContent = totalQs;
    document.getElementById('res-correct').textContent = correctAnswersCount;
    document.getElementById('res-wrong').textContent = wrongAnswersCount;
    document.getElementById('res-percent').textContent = `${percentage}%`;

    // Trigger premium micro animation celebration framework
    if(percentage >= 70) {
        confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
    }

    switchPanel(quizPage, resultPage);
}

// Reset System Hooks
document.getElementById('retry-btn').addEventListener('click', () => startQuizSession());
document.getElementById('home-btn').addEventListener('click', () => switchPanel(resultPage, landingPage));
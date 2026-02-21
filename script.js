let questions = [
    {
        q: "(1) What is JavaScript?",
        options: ["(A) Markup language", "(B) Programming language", "(C) Database", "(D) Browser"],
        answer: 1
    },
    {
        q: "(2) What is function?",
        options: ["(A) loop", "(B) reusable block of code", "(C) CSS", "(D) HTML attribute"],
        answer: 1
    },
    {
        q: "(3) What is an event?",
        options: ["(A) CSS property", "(B) User action", "(C) HTML tag", "(D) Variable"],
        answer: 1
    },
    {
        q: "(4) Which loop runs at least once?",
        options: ["(A) for", "(B) while", "(C) do...while", "(D) foreach"],
        answer: 2
    },
    {
        q: "(5) Remove element method?",
        options: ["(A) delete()", "(B) remove()", "(C) cut()", "(D) pop()"],
        answer: 1
    },
    {
        q: "(6) DOM stands for?",
        options: ["(A) Document Object Model", "(B) Data Object Method", "(C) Document Option Model", "(D) Digital Object Mode"],
        answer: 0
    },
    {
        q: "(7) Which object represents the HTML page?",
        options: ["(A) window", "(B) document", "(C) console", "(D) screen"],
        answer: 1
    },
    {
        q: "(8) Which is NOT a DOM node type?",
        options: ["(A) Element Node", "(B) Text Node", "(C) Comment Node", "(D) Variable Node"],
        answer: 3
    },
    {
        q: "(9) document.querySelectorAll() returns?",
        options: ["(A) HTMLCollection", "(B) NodeList", "(C) String", "(D) Number"],
        answer: 1
    },
    {
        q: "(10) getElementsByClassName() returns?",
        options: ["(A) NodeList", "(B) HTMLCollection", "(C) Array", "(D) Object"],
        answer: 1
    },
    {
        q: "(11) Which is true about NodeList?",
        options: ["(A) Always live", "(B) Always static", "(C) Can be static (querySelectorAll)", "(D) Cannot loop"],
        answer: 2
    },
    {
        q: "(12) HTMLCollection is generally?",
        options: ["(A) Static", "(B) Live", "(C) String", "(D) Number"],
        answer: 1
    },
    {
        q: "(13) Which loop is best for NodeList?",
        options: ["(A) while only", "(B) forEach", "(C) switch", "(D) goto"],
        answer: 1
    },
    {
        q: "(14) event.target refers to?",
        options: ["(A) Window", "(B) Element that triggered event", "(C) Document only", "(D) Console"],
        answer: 1
    },
    {
        q: "(15) event.currentTarget refers to?",
        options: ["(A) Actual clicked element always", "(B) Element on which listener is attached", "(C) Document only", "(D) CSS selector"],
        answer: 1
    },
    {
        q: "(16) Event bubbling means?",
        options: ["(A) Event goes parent → child", "(B) Event goes child → parent", "(C) Event stops always", "(D) Event repeats infinite"],
        answer: 1
    },
    {
        q: "(17) How to stop bubbling?",
        options: ["(A) stopEvent()", "(B) event.stopPropagation()", "(C) event.pause()", "(D) event.block()"],
        answer: 1
    },
    {
        q: "(18) Event capturing is?",
        options: ["(A) child → parent", "(B) parent → child", "(C) no direction", "(D) none"],
        answer: 1
    },
    {
        q: "(19) addEventListener third parameter true means?",
        options: ["(A) bubbling mode", "(B) capturing mode", "(C) remove event", "(D) add class"],
        answer: 1
    },
    {
        q: "(20) Which is correct?",
        options: ["(A) el.addEventListener(\"click\", fn, true)", "(B) el.addEventListener(\"click\", fn, \"true\")", "(C) el.addEventListener(click, fn)", "(D) el.addEventListener(fn, \"click\")"],
        answer: 0
    },
    {
        q: "(21) Prevent default behavior?",
        options: ["(A) event.preventDefault()", "(B) event.stop()", "(C) event.cancel()", "(D) event.defaultStop()"],
        answer: 0
    },
    {
        q: "(22) Which event is best for form submit?",
        options: ["(A) click", "(B) submit", "(C) keydown", "(D) hover"],
        answer: 1
    },
    {
        q: "(23) Which method changes attribute?",
        options: ["(A) setAttribute()", "(B) changeAttribute()", "(C) addAttribute()", "(D) attrSet()"],
        answer: 0
    },
    {
        q: "(24) Get attribute method?",
        options: ["(A) getAttribute()", "(B) fetchAttribute()", "(C) takeAttribute()", "(D) attrGet()"],
        answer: 0
    },
    {
        q: "(25) Remove attribute method?",
        options: ["(A) deleteAttribute()", "(B) removeAttribute()", "(C) cutAttribute()", "(D) removeAttrOnly()"],
        answer: 1
    },
    {
        q: "(26) dataset is used for?",
        options: ["(A) CSS style", "(B) data-* attributes access", "(C) audio", "(D) animation only"],
        answer: 1
    },
    {
        q: "(27) classList is used for?",
        options: ["(A) Add/remove/toggle classes", "(B) Create elements", "(C) Delete DOM tree", "(D) Console printing"],
        answer: 0
    },
    {
        q: "(28) Which method finds closest ancestor?",
        options: ["(A) closest()", "(B) parent()", "(C) near()", "(D) ancestor()"],
        answer: 0
    },
    {
        q: "(29) DOMContentLoaded event fires when?",
        options: ["(A) after all images loaded", "(B) when HTML parsed", "(C) after CSS only", "(D) after server response"],
        answer: 1
    },
    {
        q: "(30) window.onload fires when?",
        options: ["(A) only HTML parsed", "(B) after all resources loaded", "(C) before HTML", "(D) never"],
        answer: 1
    }
];



/**********************
 GLOBAL VARIABLES
***********************/
let index = 0;
let score = 0;
let time = 20;
let timer;
let locked = false;


/**********************
 SHUFFLE QUESTIONS
***********************/
function shuffleQuestions() {
    for (let i = questions.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [questions[i], questions[j]] = [questions[j], questions[i]];
    }
}


/**********************
 START QUIZ
***********************/
function startQuiz() {
    localStorage.setItem("index", 0);
    localStorage.setItem("score", 0);
    localStorage.setItem("review", JSON.stringify([]));
    window.location.href = "quiz.html";
}


/**********************
 LOAD QUESTION
***********************/
if (document.getElementById("question")) {
    loadQuestion();
}

function loadQuestion() {

    locked = false;
    time = 20;

    const timerElement = document.getElementById("timer");
    timerElement.innerText = time;
    timerElement.classList.remove("timer-warning"); // ✅ reset warning

    index = Number(localStorage.getItem("index"));
    score = Number(localStorage.getItem("score"));

    let q = questions[index];

    document.getElementById("progress").innerText =
        `Question ${index + 1} of ${questions.length}`;

    document.getElementById("question").innerText = q.q;

    if (document.getElementById("progressBar")) {
        let percent = (index / questions.length) * 100;
        document.getElementById("progressBar").style.width = percent + "%";
    }

    let html = "";
    q.options.forEach((opt, i) => {
        html += `<button onclick="checkAnswer(${i}, this); uiFeedback();">${opt}</button>`;
    });

    document.getElementById("options").innerHTML = html;

    if (document.getElementById("nextBtn")) {
        document.getElementById("nextBtn").disabled = true;
    }

    startTimer();
}


/**********************
 TIMER
***********************/
function startTimer() {

    clearInterval(timer);

    const timerElement = document.getElementById("timer");

    timer = setInterval(() => {

        time--;
        timerElement.innerText = time;

        // 🔴 Last 5 seconds warning
        if (time <= 5) {
            timerElement.classList.add("timer-warning");
        }

        if (time === 0) {
            clearInterval(timer);
            nextQuestion();
        }

    }, 1000);
}


/**********************
 CHECK ANSWER
***********************/
function checkAnswer(selected, btn) {

    if (locked) return;
    locked = true;
    clearInterval(timer);

    let correctAnswer = questions[index].answer;

    // Review Save
    let review = JSON.parse(localStorage.getItem("review")) || [];
    review.push({
        question: questions[index].q,
        selected: selected,
        correct: correctAnswer
    });
    localStorage.setItem("review", JSON.stringify(review));

    if (selected === correctAnswer) {
        score++;
        btn.classList.add("correct");
    } else {
        btn.classList.add("wrong");
    }

    localStorage.setItem("score", score);

    if (document.getElementById("nextBtn")) {
        document.getElementById("nextBtn").disabled = false;
    }
}


/**********************
 NEXT QUESTION
***********************/
function nextQuestion() {

    // If timer expired without an answer, record it as skipped
    if (!locked) {
        locked = true;
        clearInterval(timer);
        let review = JSON.parse(localStorage.getItem("review")) || [];
        review.push({
            question: questions[index].q,
            selected: -1,
            correct: questions[index].answer
        });
        localStorage.setItem("review", JSON.stringify(review));
    }

    index++;
    localStorage.setItem("index", index);

    if (index < questions.length) {
        loadQuestion();
    } else {
        window.location.href = "result.html";
    }
}


/**********************
 RESULT PAGE
***********************/
if (document.getElementById("scoreText")) {

    score = Number(localStorage.getItem("score"));
    let percent = Math.round((score / questions.length) * 100);

    document.getElementById("scoreText").innerText =
        `Score: ${score}/${questions.length} (${percent}%)`;

    document.getElementById("status").innerText =
        percent >= 50 ? "✅ PASS" : "❌ FAIL";

    // High Score
    let highScore = localStorage.getItem("highScore") || 0;

    if (score > highScore) {
        localStorage.setItem("highScore", score);
        highScore = score;
    }

    if (document.getElementById("highScoreDisplay")) {
        document.getElementById("highScoreDisplay").innerText =
            "🏆 High Score: " + highScore;
    }
}


/**********************
 TOGGLE REVIEW BUTTON
***********************/
function toggleReview() {

    const reviewBox = document.getElementById("reviewBox");
    if (!reviewBox) return;

    if (reviewBox.style.display === "none") {
        reviewBox.style.display = "block";
        generateReview();   // review show karo
    } else {
        reviewBox.style.display = "none";
    }
}


/**********************
 GENERATE REVIEW
***********************/
function generateReview() {

    let reviewData = JSON.parse(localStorage.getItem("review")) || [];
    let reviewHTML = "";

    reviewData.forEach((item, i) => {

        let currentQuestion = questions.find(q => q.q === item.question);
        const skipped = item.selected === -1;
        const yourAnswer = skipped
            ? "⏰ Skipped (Time Out)"
            : (currentQuestion?.options[item.selected] || "Not Answered");
        const answerColor = skipped ? 'orange' : (item.selected === item.correct ? 'green' : 'red');

        reviewHTML += `
        <div style="text-align:left; margin-bottom:15px;">
            <strong>Q${i + 1}:</strong> ${item.question}<br>

            Your Answer:
            <span style="color:${answerColor}">
                ${yourAnswer}
            </span><br>

            Correct Answer:
            <span style="color:green">
                ${currentQuestion?.options[item.correct] || "N/A"}
            </span>
            <hr>
        </div>`;
    });

    document.getElementById("reviewBox").innerHTML = reviewHTML;
}

/**********************
 RESTART
***********************/
function restartQuiz() {
    window.location.href = "index.html";
}


/**********************
 SOUND + VIBRATION
***********************/
function playHoverSound() {
    const sound = document.getElementById("hoverSound");
    if (sound) {
        sound.currentTime = 0;
        sound.play();
    }
}

function vibrateDevice(duration = 40) {
    if (navigator.vibrate) {
        navigator.vibrate(duration);
    }
}

function uiFeedback() {
    playHoverSound();
    vibrateDevice();
}


/**********************
 DARK MODE
***********************/
function toggleTheme() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

window.onload = function () {
    // Restore saved theme
    let savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark");
    }

    // Show high score on index page
    const highScoreEl = document.getElementById("highScoreText");
    if (highScoreEl) {
        const hs = localStorage.getItem("highScore") || 0;
        highScoreEl.innerText = "🏆 High Score: " + hs;
    }
};

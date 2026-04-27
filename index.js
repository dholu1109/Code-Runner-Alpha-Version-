const allQuestions = [

  /* ── HTML (25) ── */
  { q: "HTML stands for?", options: ["HyperText Markup Language", "HighText Machine Language", "Hyperlink Text Language", "HyperTransfer Markup Language"], answer: "HyperText Markup Language" },
  { q: "Which tag is used for the largest heading?", options: ["<h6>", "<heading>", "<h1>", "<head>"], answer: "<h1>" },
  { q: "Which HTML tag creates a hyperlink?", options: ["<link>", "<a>", "<href>", "<nav>"], answer: "<a>" },
  { q: "What does the <br> tag do?", options: ["Bold text", "Line break", "Border", "Background"], answer: "Line break" },
  { q: "Which tag is used to insert an image?", options: ["<image>", "<src>", "<img>", "<pic>"], answer: "<img>" },
  { q: "Which attribute specifies the URL of a hyperlink?", options: ["src", "link", "href", "url"], answer: "href" },
  { q: "Which HTML tag is used for an unordered list?", options: ["<ol>", "<list>", "<ul>", "<li>"], answer: "<ul>" },
  { q: "Which HTML tag defines a table row?", options: ["<td>", "<th>", "<tr>", "<table>"], answer: "<tr>" },
  { q: "What is the correct HTML for a comment?", options: ["// comment", "/* comment */", "<!-- comment -->", "** comment **"], answer: "<!-- comment -->" },
  { q: "Which tag makes text bold in HTML5?", options: ["<bold>", "<b>", "<strong>", "Both <b> and <strong>"], answer: "Both <b> and <strong>" },
  { q: "Which attribute is used to give a unique id to an HTML element?", options: ["class", "id", "name", "key"], answer: "id" },
  { q: "What does the <title> tag define?", options: ["Page heading", "Browser tab title", "Main content", "Meta info"], answer: "Browser tab title" },
  { q: "Which HTML element is the root of an HTML page?", options: ["<head>", "<body>", "<html>", "<root>"], answer: "<html>" },
  { q: "Which tag is used for an ordered list?", options: ["<ul>", "<li>", "<list>", "<ol>"], answer: "<ol>" },
  { q: "Which input type creates a checkbox?", options: ["type='check'", "type='checkbox'", "type='tick'", "type='box'"], answer: "type='checkbox'" },
  { q: "Which HTML tag is used to define internal CSS?", options: ["<css>", "<script>", "<style>", "<link>"], answer: "<style>" },
  { q: "What does the alt attribute in <img> do?", options: ["Sets image size", "Provides alternate text", "Links image", "Animates image"], answer: "Provides alternate text" },
  { q: "Which tag creates a dropdown list?", options: ["<input>", "<list>", "<select>", "<dropdown>"], answer: "<select>" },
  { q: "Which HTML tag is used for a paragraph?", options: ["<para>", "<pg>", "<p>", "<txt>"], answer: "<p>" },
  { q: "Which attribute makes an input field required?", options: ["validate", "mandatory", "required", "must"], answer: "required" },
  { q: "What does <thead> represent in a table?", options: ["Table header group", "Table heading cell", "Top row data", "Table title"], answer: "Table header group" },
  { q: "Which HTML tag embeds a video?", options: ["<media>", "<movie>", "<src>", "<video>"], answer: "<video>" },
  { q: "Which tag defines the body of an HTML document?", options: ["<main>", "<section>", "<body>", "<content>"], answer: "<body>" },
  { q: "What is the use of the <meta> tag?", options: ["Adds styling", "Links JS", "Provides metadata", "Creates forms"], answer: "Provides metadata" },
  { q: "Which HTML element defines navigation links?", options: ["<menu>", "<nav>", "<link>", "<ul>"], answer: "<nav>" },

  /* ── CSS (25) ── */
  { q: "CSS stands for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Syntax"], answer: "Cascading Style Sheets" },
  { q: "Which property changes text color in CSS?", options: ["font-color", "text-color", "color", "foreground"], answer: "color" },
  { q: "Which property sets the background color?", options: ["bgcolor", "color", "background-color", "bg"], answer: "background-color" },
  { q: "Which CSS property controls the text size?", options: ["text-size", "font-size", "size", "text-style"], answer: "font-size" },
  { q: "How do you select an element with id 'box' in CSS?", options: [".box", "#box", "*box", "box"], answer: "#box" },
  { q: "How do you select elements with class 'card'?", options: ["#card", "*card", ".card", "card"], answer: ".card" },
  { q: "Which property adds space inside an element's border?", options: ["margin", "spacing", "padding", "border-spacing"], answer: "padding" },
  { q: "Which property adds space outside an element's border?", options: ["padding", "margin", "gap", "outline"], answer: "margin" },
  { q: "Which value of display makes an element a flex container?", options: ["block", "inline", "flex", "grid"], answer: "flex" },
  { q: "Which property makes text bold in CSS?", options: ["text-weight", "font-style", "font-weight", "bold"], answer: "font-weight" },
  { q: "Which CSS property rounds the corners of an element?", options: ["corner-radius", "border-round", "border-radius", "radius"], answer: "border-radius" },
  { q: "Which property controls the transparency of an element?", options: ["visibility", "opacity", "transparency", "alpha"], answer: "opacity" },
  { q: "What does z-index control?", options: ["Zoom level", "Stacking order", "Size", "Position type"], answer: "Stacking order" },
  { q: "Which position value removes an element from normal flow?", options: ["relative", "static", "absolute", "inherit"], answer: "absolute" },
  { q: "Which property sets the width of a border?", options: ["border-size", "border-width", "outline-width", "border"], answer: "border-width" },
  { q: "How do you apply a CSS style to all <p> tags?", options: [".p { }", "#p { }", "p { }", "*p { }"], answer: "p { }" },
  { q: "Which property controls the space between flex items?", options: ["spacing", "padding", "gap", "margin-between"], answer: "gap" },
  { q: "What does 'position: fixed' do?", options: ["Fixes element in document flow", "Hides element", "Fixes element relative to viewport", "Locks element size"], answer: "Fixes element relative to viewport" },
  { q: "Which pseudo-class targets an element on hover?", options: [":active", ":focus", ":hover", ":visited"], answer: ":hover" },
  { q: "Which CSS property hides an element but keeps its space?", options: ["display:none", "opacity:0", "visibility:hidden", "hidden:true"], answer: "visibility:hidden" },
  { q: "Which property changes font style to italic?", options: ["font-weight:italic", "text-style:italic", "font-style:italic", "font:italic"], answer: "font-style:italic" },
  { q: "What does 'box-sizing: border-box' do?", options: ["Adds border outside", "Includes padding/border in width", "Sets min-width", "Removes margin"], answer: "Includes padding/border in width" },
  { q: "Which property aligns flex items on the main axis?", options: ["align-items", "align-content", "justify-items", "justify-content"], answer: "justify-content" },
  { q: "Which CSS unit is relative to the root font size?", options: ["em", "px", "rem", "%"], answer: "rem" },
  { q: "Which property sets the font typeface?", options: ["font-name", "font-family", "typeface", "text-font"], answer: "font-family" },

  /* ── JavaScript (25) ── */
  { q: "Which symbol is used for single-line comments in JS?", options: ["#", "/* */", "//", "--"], answer: "//" },
  { q: "Symbol for strict equality in JavaScript?", options: ["==", "=", "===", "!=="], answer: "===" },
  { q: "Which keyword declares a block-scoped variable?", options: ["var", "let", "both", "def"], answer: "let" },
  { q: "Which keyword declares a constant?", options: ["final", "const", "fixed", "var"], answer: "const" },
  { q: "What does typeof null return in JS?", options: ["null", "undefined", "object", "boolean"], answer: "object" },
  { q: "Which method adds an element to the end of an array?", options: ["push()", "append()", "add()", "insert()"], answer: "push()" },
  { q: "Which method removes the last element of an array?", options: ["pop()", "remove()", "delete()", "splice()"], answer: "pop()" },
  { q: "How do you write a function in JS?", options: ["def myFunc()", "function myFunc()", "func myFunc()", "define myFunc()"], answer: "function myFunc()" },
  { q: "Which built-in method converts a string to a number?", options: ["toNumber()", "Number()", "parseInt() only", "Both Number() and parseInt()"], answer: "Both Number() and parseInt()" },
  { q: "What does NaN stand for?", options: ["Not a Node", "Null and None", "Not a Number", "Negative and Null"], answer: "Not a Number" },
  { q: "Which event fires when a button is clicked?", options: ["onhover", "onpress", "onclick", "onsubmit"], answer: "onclick" },
  { q: "Which method selects an element by its ID?", options: ["querySelector()", "getElement()", "getElementById()", "selectById()"], answer: "getElementById()" },
  { q: "What is the output of 2 + '3' in JS?", options: ["5", "23", "NaN", "Error"], answer: "23" },
  { q: "Which loop runs at least once regardless of condition?", options: ["for", "while", "do...while", "forEach"], answer: "do...while" },
  { q: "What does JSON.parse() do?", options: ["Converts object to JSON string", "Parses JSON string to JS object", "Sends JSON to server", "Validates JSON"], answer: "Parses JSON string to JS object" },
  { q: "Which method joins all array elements into a string?", options: ["concat()", "merge()", "join()", "toString()"], answer: "join()" },
  { q: "What is a closure in JavaScript?", options: ["A function with no return", "A function accessing its outer scope", "A private class", "An async function"], answer: "A function accessing its outer scope" },
  { q: "Which keyword is used to handle errors in JS?", options: ["catch", "error", "try...catch", "handle"], answer: "try...catch" },
  { q: "What does the spread operator (...) do?", options: ["Creates a loop", "Spreads array/object elements", "Declares rest params only", "Copies functions"], answer: "Spreads array/object elements" },
  { q: "Which method returns a new array with filtered elements?", options: ["map()", "find()", "filter()", "reduce()"], answer: "filter()" },
  { q: "What is the correct way to write an arrow function?", options: ["function => {}", "=> function()", "const f = () => {}", "arrow f() {}"], answer: "const f = () => {}" },
  { q: "What does localStorage.setItem() do?", options: ["Fetches data from server", "Stores data in browser", "Sets a cookie", "Updates DOM"], answer: "Stores data in browser" },
  { q: "Which array method transforms each element and returns new array?", options: ["filter()", "reduce()", "forEach()", "map()"], answer: "map()" },
  { q: "What is the purpose of the 'this' keyword?", options: ["Refers to previous variable", "Refers to current object context", "Creates new object", "Imports module"], answer: "Refers to current object context" },
  { q: "Which method converts an object to a JSON string?", options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.encode()"], answer: "JSON.stringify()" }

];

/* ════════════════════════════════════════
   RANDOMISE — 15 questions per match
════════════════════════════════════════ */
const QUESTIONS_PER_MATCH = 15;
const TOTAL_TIME          = QUESTIONS_PER_MATCH * 5;
const TIME_BONUS_CORRECT  = 2 ;

function pickRandomQuestions(pool, count) {
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

/* questions for this match */
const questions = pickRandomQuestions(allQuestions, QUESTIONS_PER_MATCH);

/* ── STATE ── */
let currentIdx    = 0;
let carPosPercent = 2;
let timeLeft      = TOTAL_TIME;
let timerActive   = false;
let gameInterval;
let score         = 0;

/* ── DOM REFS ── */
const car          = document.getElementById("car");
const timerEl      = document.getElementById("timerEl");
const timerChip    = document.getElementById("timerChip");
const scoreDisplay = document.getElementById("scoreDisplay");
const progressFill = document.getElementById("progressFill");
const speedLines   = document.getElementById("speedLines");
const qBadge       = document.getElementById("qBadge");
const qCountDisp   = document.getElementById("qCountDisplay");
const startScreen  = document.getElementById("startScreen");
const startBtn     = document.getElementById("startBtn");

/* ════════════════════════════════════════
   STARS (decorative)
════════════════════════════════════════ */
function buildStars() {
    const layer = document.getElementById("starsLayer");
    if (!layer) return;
    for (let i = 0; i < 55; i++) {
        const s = document.createElement("div");
        s.className = "star-dot";
        const size = 1 + Math.random() * 2;
        s.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;top:${Math.random()*55}%;--d:${2+Math.random()*4}s;opacity:${0.1+Math.random()*0.6}`;
        layer.appendChild(s);
    }
}

/* ════════════════════════════════════════
   START SCREEN
════════════════════════════════════════ */
startBtn.addEventListener("click", () => {
    startScreen.classList.add("hidden");
    updateTimerDisplay();
    loadQuestion();
    startTimer();
});

/* ════════════════════════════════════════
   TIMER — single interval for entire game
════════════════════════════════════════ */
function startTimer() {
    if (timerActive) return;
    timerActive = true;

    gameInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft <= 0) endGame(false);
    }, 1000);
}

function updateTimerDisplay() {
    if (timerEl) timerEl.textContent = `⏳ ${timeLeft}s`;
    if (timeLeft <= 5) timerChip.classList.add("urgent");
    else               timerChip.classList.remove("urgent");
}

/* ════════════════════════════════════════
   LOAD QUESTION  (timer keeps running)
════════════════════════════════════════ */
function loadQuestion() {
    if (currentIdx >= questions.length) return;

    const qNum  = currentIdx + 1;
    const total = questions.length;
    if (qBadge)     qBadge.textContent     = `QUESTION ${qNum} / ${total}`;
    if (qCountDisp) qCountDisp.textContent = `${qNum} / ${total}`;

    const questionEl = document.getElementById("question");
    const optionsDiv = document.getElementById("options");

    /* question fade-in */
    questionEl.style.opacity   = "0";
    questionEl.style.transform = "translateY(8px)";
    setTimeout(() => {
        questionEl.innerText        = questions[currentIdx].q;
        questionEl.style.transition = "all 0.3s ease";
        questionEl.style.opacity    = "1";
        questionEl.style.transform  = "translateY(0)";
    }, 80);

    /* shuffle options order each time */
    const shuffledOptions = [...questions[currentIdx].options].sort(() => Math.random() - 0.5);

    optionsDiv.innerHTML = "";
    const labels = ["A", "B", "C", "D"];

    shuffledOptions.forEach((opt, i) => {
        const btn = document.createElement("button");

        /* ✅ FIX 1: store actual value in dataset — no innerHTML parsing issues */
        btn.dataset.value = opt;

        /* label span */
        const label = document.createElement("span");
        label.style.cssText = "color:rgba(255,255,255,0.28);margin-right:10px;font-family:'Orbitron',monospace;font-size:11px;";
        label.textContent = labels[i] || "";

        /* option text span — textContent so HTML chars like <h1> show safely */
        const text = document.createElement("span");
        text.textContent = opt;

        btn.appendChild(label);
        btn.appendChild(text);
        btn.onclick = () => handleAnswer(opt, btn);
        optionsDiv.appendChild(btn);
    });
}

/* ════════════════════════════════════════
   HANDLE ANSWER
════════════════════════════════════════ */
function handleAnswer(selected, clickedBtn) {
    const correctAnswer = questions[currentIdx].answer;

    /* lock all buttons */
    document.querySelectorAll("#options button").forEach(b => b.onclick = null);

    if (selected === correctAnswer) {
        /* ── CORRECT ── */
        document.getElementById("correctSound").play();
        if (clickedBtn) clickedBtn.classList.add("correct-ans");

        /* score earned */
        const earned = Math.max(10, timeLeft * 10);
        score += earned;
        if (scoreDisplay) scoreDisplay.textContent = score;

        /* +3s bonus, capped at TOTAL_TIME */
        timeLeft = Math.min(TOTAL_TIME, timeLeft + TIME_BONUS_CORRECT);
        updateTimerDisplay();

        currentIdx++;

        /* 🏎️ car forward */
        const trackWidth = 80;
        carPosPercent = 2 + (currentIdx * (trackWidth / questions.length));
        car.style.left = carPosPercent + "%";

        if (progressFill)
            progressFill.style.width = (currentIdx / questions.length * 100) + "%";

        showSpeedLines();

        if (currentIdx === questions.length) {
            setTimeout(() => endGame(true), 800);
        } else {
            setTimeout(loadQuestion, 600);
        }

    } else {
        /* ── WRONG ── */
        document.getElementById("wrongSound").play();
        if (clickedBtn) clickedBtn.classList.add("wrong-ans");

        /* ✅ FIX 2: dataset.value se exact match — innerText wala bug gone */
        document.querySelectorAll("#options button").forEach(b => {
            if (b.dataset.value === correctAnswer) b.classList.add("correct-ans");
        });

        /* penalty = half of potential score */
        const penalty = Math.floor(Math.max(10, timeLeft * 10) / 2);
        score = Math.max(0, score - penalty);
        if (scoreDisplay) scoreDisplay.textContent = score;

        /* 🏎️ car backward */
        carPosPercent = Math.max(2, carPosPercent - 5);
        car.style.left = carPosPercent + "%";

        car.classList.add("shake");
        setTimeout(() => car.classList.remove("shake"), 400);

        setTimeout(loadQuestion, 800);
    }
}

/* ════════════════════════════════════════
   END GAME
════════════════════════════════════════ */
function endGame(isWin) {
    clearInterval(gameInterval);
    timerActive = false;

    if (isWin) {
        car.style.left = "92%";
        document.getElementById("winSound").play();
        setTimeout(() => { showOverlay(true); spawnConfetti(); }, 900);
    } else {
        document.getElementById("loseSound").play();
        setTimeout(() => showOverlay(false), 400);
    }
}

/* ════════════════════════════════════════
   UI HELPERS
════════════════════════════════════════ */
function showOverlay(isWin) {
    const overlay = document.getElementById("overlay");
    const card    = document.getElementById("overlayCard");

    document.getElementById("overlayIcon").textContent  = isWin ? "🏆" : "💥";
    document.getElementById("overlayTitle").textContent = isWin ? "RACE COMPLETE!" : "ENGINE Compromised!";
    document.getElementById("overlayTitle").className   = "overlay-title " + (isWin ? "win" : "lose");
    document.getElementById("overlaySub").textContent   = isWin
        ? "Congo Budddd! 🚀"
        : "Better luck next time!";
    document.getElementById("overlayScore").textContent = `${score} pts`;
    document.getElementById("overlayScore").className   = "overlay-score " + (isWin ? "win" : "lose");
    card.className = "overlay-card " + (isWin ? "win" : "lose");

    overlay.classList.add("show");
}

function showSpeedLines() {
    if (!speedLines) return;
    const carLeft = parseFloat(car.style.left) || 2;
    speedLines.style.left = ((carLeft / 100) * window.innerWidth - 135) + "px";
    speedLines.classList.add("visible");
    setTimeout(() => speedLines.classList.remove("visible"), 700);
}

function spawnConfetti() {
    const colors = ["#f59e0b","#ef4444","#3b82f6","#8b5cf6","#10b981","#fbbf24","#60a5fa","#f472b6"];
    for (let i = 0; i < 70; i++) {
        const p = document.createElement("div");
        p.className = "confetti-piece";
        const size = 6 + Math.random() * 9;
        p.style.cssText = `left:${Math.random()*100}%;background:${colors[Math.floor(Math.random()*colors.length)]};width:${size}px;height:${size}px;border-radius:${Math.random()>0.5?"50%":"2px"};animation-duration:${1.4+Math.random()*2.2}s;animation-delay:${Math.random()*0.9}s;--dx:${(Math.random()-0.5)*220}px`;
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 4000);
    }
}

/* ── INIT ── */
buildStars();
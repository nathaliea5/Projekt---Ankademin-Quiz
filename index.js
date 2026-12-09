// ---------- Hjälpfunktioner ----------
const $ = (id) => document.getElementById(id);
const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
const sameSet = (a, b) => a.length === b.length && a.every((v) => b.includes(v));
const listText = (q, indexes) => indexes.map((i) => q.options[i]).join(", ") || "inget svar";

function show(sectionId) {
    ["start", "quiz", "result"].forEach((id) => ($(id).hidden = id !== sectionId));
}

// ---------- Tema (dark/light) ----------
function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
    $("theme-toggle").textContent = theme === "dark" ? "☀ Light mode" : "☾ Dark mode";
}
$("theme-toggle").addEventListener("click", () =>
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark")
);
setTheme(
    localStorage.getItem("theme") ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
);

// ---------- High score ----------
const getHighscore = () => Number(localStorage.getItem("highscore"));
function showHighscore() {
    const hs = getHighscore();
    $("highscore").textContent = hs ? `Ditt rekord: ${hs} av ${QUESTIONS.length} rätt` : "";
}

// ---------- Quiz-logik ----------
let order, current, results, answered;

function startQuiz() {
    order = shuffle(QUESTIONS);
    current = 0;
    results = [];
    show("quiz");
    renderQuestion();
}

function renderQuestion() {
    const q = order[current];
    const multi = q.correct.length > 1;
    answered = false;

    $("progress").textContent = `Fråga ${current + 1} av ${order.length}`;
    $("question-text").textContent = q.text;
    $("hint").textContent = multi ? `Välj ${q.correct.length} svar.` : "Välj ett svar.";
    $("options").innerHTML = "";
    q.options.forEach((opt, i) => {
        const label = document.createElement("label");
        label.className = "option";
        label.innerHTML = `<input type="${multi ? "checkbox" : "radio"}" name="answer" value="${i}"><span></span>`;
        label.querySelector("span").textContent = opt;
        $("options").appendChild(label);
    });

    $("feedback").textContent = "";
    $("feedback").className = "";
    $("action-btn").textContent = "Svara";
    $("action-btn").disabled = true;
}

const selectedIndexes = () =>
    [...document.querySelectorAll("#options input:checked")].map((i) => Number(i.value));

$("options").addEventListener("change", () => {
    if (!answered) $("action-btn").disabled = selectedIndexes().length === 0;
});

function checkAnswer() {
    const q = order[current];
    const chosen = selectedIndexes();
    const isCorrect = sameSet(chosen, q.correct);
    results.push({ q, chosen, isCorrect });
    answered = true;

    document.querySelectorAll("#options .option").forEach((label, i) => {
        label.classList.add("locked");
        label.querySelector("input").disabled = true;
        if (q.correct.includes(i)) label.classList.add("right");
        else if (chosen.includes(i)) label.classList.add("wrong");
    });

    $("feedback").textContent = isCorrect ? "Rätt!" : "Fel svar.";
    $("feedback").className = isCorrect ? "right" : "wrong";
    $("action-btn").textContent = current === order.length - 1 ? "Se resultat" : "Nästa fråga";
}

$("question-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!answered) return checkAnswer();
    if (current < order.length - 1) {
        current++;
        renderQuestion();
    } else {
        showResult();
    }
});

// ---------- Resultat ----------
function gradeFor(percent) {
    if (percent < 50) return { cls: "grade-bad", text: "Underkänt" };
    if (percent <= 75) return { cls: "grade-ok", text: "Bra" };
    return { cls: "grade-good", text: "Riktigt bra jobbat!" };
}

function showResult() {
    const score = results.filter((r) => r.isCorrect).length;
    const grade = gradeFor((score / results.length) * 100);

    $("result-score").textContent = `Du fick ${score} av ${results.length} rätt`;
    $("result-message").textContent = grade.text;
    $("result-message").className = grade.cls;

    const isRecord = score > getHighscore();
    if (isRecord) localStorage.setItem("highscore", score);
    $("result-highscore").textContent = isRecord
        ? "Nytt rekord!"
        : `Ditt rekord: ${getHighscore()} av ${results.length}`;

    $("review").innerHTML = "";
    results.forEach(({ q, chosen, isCorrect }) => {
        const li = document.createElement("li");
        li.innerHTML = `<span class="mark ${isCorrect ? "right" : "wrong"}">${isCorrect ? "✓ Rätt" : "✗ Fel"}</span> <span class="q"></span><small class="yours"></small>${isCorrect ? "" : '<small class="correct"></small>'}`;
        li.querySelector(".q").textContent = q.text;
        li.querySelector(".yours").textContent = `Ditt svar: ${listText(q, chosen)}`;
        if (!isCorrect) li.querySelector(".correct").textContent = `Rätt svar: ${listText(q, q.correct)}`;
        $("review").appendChild(li);
    });
    show("result");
}

// ---------- Start ----------
$("start-btn").addEventListener("click", startQuiz);
$("restart-btn").addEventListener("click", () => { showHighscore(); startQuiz(); });
showHighscore();
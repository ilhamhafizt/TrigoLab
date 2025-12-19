let points = 0;
const totalQuestions = 3;

function updateProgress() {
    const progress = (points / totalQuestions) * 100;
    document.getElementById("progress").style.width = progress + "%";
    document.getElementById("points").textContent = points;
}

function calcOpposite() {
    const angle = parseFloat(document.getElementById("angle1").value);
    const hyp = parseFloat(document.getElementById("hyp1").value);
    const rad = angle * Math.PI / 180;
    const opp = hyp * Math.sin(rad);
    document.getElementById("resultOpp").textContent = `Sisi miring = ${opp.toFixed(2)}`;
}

function solveSin() {
    const val = parseFloat(document.getElementById("sinVal").value);
    const angles = [];
    for (let i = 0; i < 360; i++) {
        if (Math.abs(Math.sin(i * Math.PI / 180) - val) < 0.01) {
            angles.push(i);
        }
    }
    document.getElementById("resultSin").textContent = "Sudut (°): " + angles.join(", ");
}

function calculateTrig() {
    const angle = parseFloat(document.getElementById("angleCalc").value);
    const func = document.getElementById("funcCalc").value;
    const rad = angle * Math.PI / 180;
    let result = 0;
    if (func === "sin") result = Math.sin(rad);
    else if (func === "cos") result = Math.cos(rad);
    else result = Math.tan(rad);
    document.getElementById("calcResult").textContent = `${func}(${angle}) = ${result.toFixed(4)}`
}

function drawUnitCircle() {
    const canvas = document.getElementById("unitCircle");
    const ctx = canvas.getContext("2d");
    const angle = parseFloat(document.getElementById("angleCircle").value);
    const rad = angle * Math.PI / 180;

    const x = 150 + 100 * Math.cos(rad);
    const y = 150 - 100 * Math.sin(rad);

    ctx.clearRect(0, 0, 300, 300);

    ctx.beginPath();
    ctx.arc(150, 150, 100, 0, 2 * Math.PI);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x, y, 5, 0, 2 * Math.PI);
    ctx.fill();

    document.getElementById("circleInfo").textContent = `sin=${Math.sin(rad).toFixed(2)}, cos=${Math.cos(rad).toFixed(2)}`;
}

function checkAnswer(name, correct) {
    const selected = document.querySelector(`input[name="${name}"]:checked`);
    const result = document.getElementById("result" + name.slice(1));

    if (selected && selected.value === correct) {
        points++;
        result.textContent = "Correct!";
        result.style.color = "green";
        updateProgress();
    } else {
        resultContent = "Incorrect.";
        result.style.color = "red";
    }
}

function checkCalc(id, correct) {
    const userInput = document.getElementById(id).value.trim();
    const result = document.getElementById("result" + id.slice(1));
    if (userInput === "") {
        result.textContent = "Please enter an Answer.";
        result.style.color = "red";
        return;
    }

    const userValue = parseFloat(userInput);
    if (Math.abs(userValue - correct) < 0.01) {
        points++;
        result.textContent = "Correct!";
        result.style.color = "green";
        updateProgress();
    } else {
        result.textContent = `Incorrect.`;
        result.style.color = "red";
    }
}
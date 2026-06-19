const analyzeBtn = document.getElementById("analyzeBtn");
const resetBtn = document.getElementById("resetBtn");

analyzeBtn.addEventListener("click", () => {

    const name = document.getElementById("name").value;
    const branch = document.getElementById("branch").value;
    const projects = Number(document.getElementById("projects").value);
    const communication = Number(document.getElementById("communication").value);

    const skills = document.querySelectorAll(
        '.skills input[type="checkbox"]:checked'
    );

    if(name === "" || branch === "" || communication === 0){
        alert("Please fill all required fields");
        return;
    }

    const skillCount = skills.length;

    let score = 0;

    score += skillCount * 10;
    score += projects * 5;
    score += communication;

    if(score > 100){
        score = 100;
    }

    let status = "";
    let statusClass = "";

    if(score <= 30){
        status = "Beginner";
        statusClass = "beginner";
    }
    else if(score <= 60){
        status = "Improving";
        statusClass = "improving";
    }
    else{
        status = "Placement Ready";
        statusClass = "ready";
    }

    document.getElementById("result").innerHTML = `
        <h3>${name}</h3>
        <p>Branch: ${branch}</p>
        <div class="score">${score}/100</div>
        <p class="${statusClass}">${status}</p>
        <p>Skills Selected: ${skillCount}</p>
        <p>Projects: ${projects}</p>
    `;

    localStorage.setItem("lastScore", score);
});

resetBtn.addEventListener("click", () => {

    document.getElementById("name").value = "";
    document.getElementById("branch").value = "";
    document.getElementById("projects").value = "";
    document.getElementById("communication").value = "";

    document
    .querySelectorAll('.skills input[type="checkbox"]')
    .forEach(skill => skill.checked = false);

    document.getElementById("result").innerHTML =
    "Fill the form and click Analyze";
});

const lastScore = localStorage.getItem("lastScore");

if(lastScore){
    document.getElementById("result").innerHTML += `
        <div class="saved-score">
            Last Saved Score: ${lastScore}/100
        </div>
    `;
}
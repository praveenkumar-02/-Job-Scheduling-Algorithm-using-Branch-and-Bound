let jobs = [];

// Add Job
function addJob() {
    let time = document.getElementById("time").value;
    let cost = document.getElementById("cost").value;

    if (!time || !cost) {
        alert("Please enter both values!");
        return;
    }

    jobs.push({ time: +time, cost: +cost });
    updateTable();

    document.getElementById("time").value = "";
    document.getElementById("cost").value = "";
}

// Update Table
function updateTable() {
    let table = document.getElementById("jobTable");
    table.innerHTML = "";

    jobs.forEach((job, index) => {
        table.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${job.time}</td>
                <td>${job.cost}</td>
            </tr>
        `;
    });
}

// Clear Jobs
function clearJobs() {
    jobs = [];
    updateTable();
    document.getElementById("bb").innerHTML = "";
    document.getElementById("gr").innerHTML = "";
    document.getElementById("dp").innerHTML = "";
}

// Helper
function calculate(schedule) {
    let totalTime = 0, totalCost = 0;

    schedule.forEach(job => {
        totalTime += job.time;
        totalCost += job.cost;
    });

    return { totalTime, totalCost };
}

// Greedy
function greedy(jobs) {
    let sorted = [...jobs].sort((a, b) => a.cost - b.cost);
    return calculate(sorted);
}

// Dynamic Programming
function dynamicProgramming(jobs) {
    let n = jobs.length;
    let maxTime = 50;

    let dp = Array(n + 1).fill().map(() => Array(maxTime + 1).fill(0));

    for (let i = 1; i <= n; i++) {
        for (let t = 0; t <= maxTime; t++) {
            if (jobs[i - 1].time <= t) {
                dp[i][t] = Math.max(
                    dp[i - 1][t],
                    jobs[i - 1].cost + dp[i - 1][t - jobs[i - 1].time]
                );
            } else {
                dp[i][t] = dp[i - 1][t];
            }
        }
    }

    return { totalCost: dp[n][maxTime], totalTime: maxTime };
}

// Branch & Bound
function branchAndBound(jobs) {
    let best = { cost: Infinity, schedule: [] };

    function backtrack(index, current, cost) {
        if (index === jobs.length) {
            if (cost < best.cost) {
                best = { cost, schedule: [...current] };
            }
            return;
        }

        if (cost >= best.cost) return;

        // Include
        current.push(jobs[index]);
        backtrack(index + 1, current, cost + jobs[index].cost);
        current.pop();

        // Exclude
        backtrack(index + 1, current, cost);
    }

    backtrack(0, [], 0);
    return calculate(best.schedule);
}

// Run Algorithms
function runAlgorithms() {
    if (jobs.length === 0) {
        alert("Add jobs first!");
        return;
    }

    let bb = branchAndBound(jobs);
    let gr = greedy(jobs);
    let dp = dynamicProgramming(jobs);

    document.getElementById("bb").innerHTML =
        `🔵 <b>Branch & Bound</b><br>Cost: ${bb.totalCost}, Time: ${bb.totalTime}`;

    document.getElementById("gr").innerHTML =
        `🟢 <b>Greedy</b><br>Cost: ${gr.totalCost}, Time: ${gr.totalTime}`;

    document.getElementById("dp").innerHTML =
        `🟣 <b>Dynamic Programming</b><br>Cost: ${dp.totalCost}, Time: ${dp.totalTime}`;
}
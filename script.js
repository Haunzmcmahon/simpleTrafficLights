const lights = [
    document.getElementById('light1'),
    document.getElementById('light2'),
    document.getElementById('light3'),
    document.getElementById('light4'),
    document.getElementById('light5')
];

const statusEl = document.getElementById('status');
const resultEl = document.getElementById('result');
const startBtn = document.getElementById('startBtn');
const goBtn = document.getElementById('goBtn');
const leaderboardList = document.getElementById('leaderboardList');

let isRunning = false;
let goTime = null;
let leaderboard = [];

function resetLights() {
    lights.forEach(light => {
        light.classList.remove('on', 'go');
    });
}

function formatTime(ms) {
    const seconds = (ms / 1000).toFixed(3);
    return seconds;
}

function addToLeaderboard(time) {
    leaderboard.unshift(time);
    // Keep only last 10 runs
    if (leaderboard.length > 10) {
        leaderboard = leaderboard.slice(0, 10);
    }
    updateLeaderboard();
}

function updateLeaderboard() {
    if (leaderboard.length === 0) {
        leaderboardList.textContent = 'No runs yet';
        return;
    }
    
    leaderboardList.innerHTML = leaderboard
        .map((time, index) => {
            return `<div class="leaderboard-item">
                <span>Run ${leaderboard.length - index}</span>
                <span class="leaderboard-time">${formatTime(time)}s</span>
            </div>`;
        })
        .join('');
}

function handleGoClick() {
    if (isRunning && goTime !== null) {
        const reactionTime = Date.now() - goTime;
        const timeInSeconds = formatTime(reactionTime);
        resultEl.textContent = `Reaction time: ${timeInSeconds}s`;
        statusEl.textContent = 'Click Start to try again';
        
        // Add to leaderboard
        addToLeaderboard(reactionTime);
        
        // Reset state
        isRunning = false;
        goTime = null;
        goBtn.style.display = 'none';
        startBtn.style.display = 'block';
    }
}

function startSequence() {
    isRunning = true;
    resetLights();
    resultEl.textContent = '';
    statusEl.textContent = 'Get ready...';
    goTime = null;
    
    // Hide start button, hide go button
    startBtn.style.display = 'none';
    goBtn.style.display = 'none';
    
    // Turn on lights one by one
    lights.forEach((light, index) => {
        setTimeout(() => {
            light.classList.add('on');
            if (index === lights.length - 1) {
                // After the last light turns on, wait random delay then go
                const randomDelay = 500 + Math.random() * 2000; // 500-2500ms
                setTimeout(() => {
                    // Turn all lights green
                    lights.forEach(l => {
                        l.classList.remove('on');
                        l.classList.add('go');
                    });
                    goTime = Date.now();
                    statusEl.textContent = 'GO!';
                    goBtn.style.display = 'block';
                }, randomDelay);
            }
        }, (index + 1) * 800); // 800ms between each light
    });
}

// Event listeners
startBtn.addEventListener('click', startSequence);
goBtn.addEventListener('click', handleGoClick);

// Initial state
resetLights();
updateLeaderboard();


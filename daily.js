const enemyDatabase = {
    "infantry": { name: "Infantry", type: "Fodder", health: 100, waves: 34, encounter: "Wave 1 siege" },
    "cloaker": { name: "Cloaker", type: "Fodder", health: 100, waves: 29, encounter: "Wave 1 siege" },
    "shielder": { name: "Shielder", type: "Fodder", health: 110, waves: 30, encounter: "Wave 2 siege" },
    "saboteur": { name: "Saboteur", type: "Fodder", health: 100, waves: 32, encounter: "Wave 2 siege" },
    "landmine": { name: "Landmine", type: "Fodder", health: 20, waves: 32, encounter: "Wave 2 siege" },
    "administrator": { name: "Administrator", type: "Fodder", health: 100, waves: 1, encounter: "Wave 2 epilogue" },
    "grenadier": { name: "Grenadier", type: "Advanced", health: 180, waves: 16, encounter: "Wave 4 siege" },
    "jetpacker": { name: "Jetpacker", type: "Advanced", health: 100, waves: 14, encounter: "Wave 5 siege" },
    "gunner": { name: "Gunner", type: "Advanced", health: 350, waves: 22, encounter: "Wave 5 siege" },
    "sniper": { name: "Sniper", type: "Advanced", health: 100, waves: 23, encounter: "Wave 5 siege" },
    "tranquilizer": { name: "Tranquilizer", type: "Advanced", health: 100, waves: 8, encounter: "Wave 2 epilogue" },
    "medic": { name: "Medic", type: "Advanced", health: 200, waves: 10, encounter: "Wave 2 epilogue" },
    "engineer": { name: "Engineer", type: "Advanced", health: 150, waves: 14, encounter: "Wave 4 siege" },
    "level 1 building": { name: "Level 1 Building", type: "Mech", health: 300, waves: 14, encounter: "Wave 4 siege" },
    "level 2 building": { name: "Level 2 Building", type: "Mech", health: 450, waves: 14, encounter: "Wave 4 siege" },
    "level 3 building": { name: "Level 3 Building", type: "Mech", health: 600, waves: 14, encounter: "Wave 4 siege" },
    "ranger": { name: "Ranger", type: "Mech", health: 150, waves: 16, encounter: "Wave 3 siege" },
    "apu": { name: "APU", type: "Mech", health: 900, waves: 22, encounter: "Wave 4 siege" },
    "apu operator": { name: "APU Operator", type: "Advanced", health: 375, waves: 22, encounter: "Wave 4 siege" },
    "apu-r": { name: "APU-R", type: "Elite Mech", health: 900, waves: 8, encounter: "Wave 4 hell" },
    "apu-r operator": { name: "APU-R Operator", type: "Advanced", health: 450, waves: 13, encounter: "Wave 5 siege" },
    "tank": { name: "Tank", type: "Mech", health: 3500, waves: 14, encounter: "Wave 7 siege" },
    "fuel tank (tank)": { name: "Fuel Tank (Tank)", type: "Mech", health: 350, waves: 14, encounter: "Wave 7 siege" },
    "platform": { name: "Platform", type: "Mech", health: 7000, waves: 14, encounter: "Wave 7 siege" },
    "platform-a": { name: "Platform-A", type: "Elite Mech", health: 7500, waves: 2, encounter: "Wave 6 hell" },
    "emplacement": { name: "Emplacement", type: "Mech", health: 300, waves: 14, encounter: "Wave 7 siege" },
    "helicopter sentry": { name: "Helicopter Sentry", type: "Elite Mech", health: 1500, waves: 9, encounter: "Wave 8 siege" },
    "administrant helicopter": { name: "Administrant Helicopter", type: "Elite Mech", health: 5000, waves: 9, encounter: "Wave 8 siege" },
    "combatant": { name: "Combatant", type: "Elite Fodder", health: 100, waves: 10, encounter: "Wave 1 hell" },
    "informant": { name: "Informant", type: "Elite Fodder", health: 150, waves: 8, encounter: "Wave 4 hell" },
    "confidant": { name: "Confidant", type: "Elite Fodder", health: 200, waves: 6, encounter: "Wave 6 hell" },
    "agitator": { name: "Agitator", type: "Elite Fodder", health: 300, waves: 10, encounter: "Wave 2 hell" },
    "fuel tank (agitator)": { name: "Fuel Tank (Agitator)", type: "Elite Fodder", health: 200, waves: 10, encounter: "Wave 2 hell" },
    "agreement": { name: "Agreement", type: "Elite Fodder", health: 150, waves: 11, encounter: "Wave 1 hell" },
    "jagant": { name: "Jagant", type: "Elite Fodder", health: 150, waves: 4, encounter: "Wave 7 hell" },
    "jagant bomb": { name: "Jagant Bomb", type: "Elite Fodder", health: 2000, waves: 4, encounter: "Wave 7 hell" },
    "bombardier": { name: "Bombardier", type: "Elite Fodder", health: 350, waves: 8, encounter: "Wave 4 hell" },
    "operant": { name: "Operant", type: "Elite Fodder", health: 300, waves: 5, encounter: "Wave 7 hell" },
    "sergeant": { name: "Sergeant", type: "Elite Advanced", health: 500, waves: 6, encounter: "Wave 6 hell" },
    "adjutant": { name: "Adjutant", type: "Elite Advanced", health: 350, waves: 5, encounter: "Wave 7 hell" },
    "observant": { name: "Observant", type: "Elite Fodder", health: 100, waves: 2, encounter: "Wave 5 hell" },
    "administrant": { name: "Administrant", type: "Elite Fodder", health: 250, waves: 2, encounter: "Wave 6 hell" },
    "robberant": { name: "Robberant", type: "Elite Fodder", health: 200, waves: 0, encounter: "Sandbox" },
    "instigant": { name: "Instigant", type: "Elite Advanced", health: 900, waves: 4, encounter: "Wave 8 hell" },
    "fake lifeline": { name: "Fake Lifeline", type: "Elite Fodder", health: 200, waves: 4, encounter: "Wave 8 hell" },
    "fusilier": { name: "Fusilier", type: "Boss", health: 400, waves: 14, encounter: "Wave 3 siege" },
    "daedalus": { name: "Daedalus", type: "Boss", health: 500, waves: 14, encounter: "Wave 3 siege" },
    "tempest": { name: "Tempest", type: "Boss", health: 600, waves: 14, encounter: "Wave 3 siege" },
    "lelantos": { name: "Lelantos", type: "Boss", health: 380, waves: 5, encounter: "Wave 3 siege" },
    "gaia": { name: "Gaia", type: "Boss", health: 775, waves: 12, encounter: "Wave 6 siege" },
    "escort shielder": { name: "Escort Shielder", type: "Elite Fodder", health: 250, waves: 12, encounter: "Wave 6 siege" },
    "escort gunner": { name: "Escort Gunner", type: "Elite Advanced", health: 500, waves: 12, encounter: "Wave 6 siege" },
    "prometheus": { name: "Prometheus", type: "Boss", health: 750, waves: 12, encounter: "Wave 6 siege" },
    "fuel tank (prometheus)": { name: "Fuel Tank (Prometheus)", type: "Boss", health: 200, waves: 12, encounter: "Wave 6 siege" },
    "hermes": { name: "Hermes", type: "Boss", health: 525, waves: 12, encounter: "Wave 6 siege" },
    "hermes pods": { name: "Hermes Pods", type: "Boss", health: 60, waves: 12, encounter: "Wave 6 siege" },
    "sparta": { name: "Sparta", type: "Boss", health: 475, waves: 9, encounter: "Wave 9 siege" },
    "trident": { name: "Trident", type: "Boss", health: 675, waves: 9, encounter: "Wave 9 siege" },
    "achilles": { name: "Achilles", type: "Boss", health: 280, waves: 9, encounter: "Wave 9 siege" },
    "drone": { name: "Drone", type: "Boss", health: 75, waves: 9, encounter: "Wave 9 siege" },
    "zeus": { name: "Zeus", type: "Boss", health: 545, waves: 2, encounter: "Wave 9 hell" },
    "achilles (ht)": { name: "Achilles (Ht)", type: "Boss", health: 280, waves: 1, encounter: "Wave 8 hell" },
    "achilles (1.9)": { name: "Achilles (1.9)", type: "Boss", health: 280, waves: 1, encounter: "Wave 8 hell" },
    "constructant": { name: "Constructant", type: "Elite Fodder", health: 250, waves: 11, encounter: "Wave 1 hell" },
    "mads": { name: "MADS", type: "Elite Fodder", health: 400, waves: 11, encounter: "Wave 1 hell" },
    "liquidator": { name: "Liquidator", type: "Elite Advanced", health: 4000, waves: 3, encounter: "Wave 9 hell" },
    "fuel tank (liquidator)": { name: "Fuel Tank (Liquidator)", type: "Elite Advanced", health: 2000, waves: 3, encounter: "Wave 9 hell" },
    "icarus helicopter": { name: "Icarus Helicopter", type: "Mech", health: 10000, waves: 0, encounter: "Sandbox" },
    "deimos": { name: "Deimos", type: "Boss", health: 375, waves: 0, encounter: "Sandbox" },
    "radiant": { name: "Radiant", type: "Elite Fodder", health: 500, waves: 0, encounter: "Sandbox" },
    "conflagrator": { name: "Conflagrator", type: "Elite Fodder", health: 200, waves: 0, encounter: "Sandbox" },
    "fuel tank (conflagrator)": { name: "Fuel Tank (Conflagrator)", type: "Elite Fodder", health: 200, waves: 0, encounter: "Sandbox" },
    "cremator": { name: "Cremator", type: "Elite Fodder", health: 600, waves: 0, encounter: "Sandbox" },
    "fuel tank (cremator)": { name: "Fuel Tank (Cremator)", type: "Elite Fodder", health: 200, waves: 0, encounter: "Sandbox" },
    "dreadnought": { name: "Dreadnought", type: "Boss", health: 5500, waves: 2, encounter: "Wave 6 hell" },
    "dreadnought armor (head)": { name: "Dreadnought Armor (Head)", type: "Boss", health: 1500, waves: 2, encounter: "Wave 6 hell" },
    "dreadnought armor (limb)": { name: "Dreadnought Armor (Limb)", type: "Boss", health: 2000, waves: 2, encounter: "Wave 6 hell" },
    "chassis": { name: "Chassis", type: "Boss", health: 1300, waves: 1, encounter: "Wave 10 mastermind" },
    "mastermind": { name: "Mastermind", type: "Boss", health: 125, waves: 1, encounter: "Wave 10 mastermind" },
    "ares": { name: "Ares", type: "Boss", health: 1000, waves: 2, encounter: "Wave 3 epilogue" },
    "london prime": { name: "London Prime", type: "Boss", health: 3000, waves: 0, encounter: "Sandbox" },
    "manglenether345": { name: "MangleNether345", type: "Boss", health: 250, waves: 0, encounter: "Sandbox" },
    "a-10": { name: "A-10", type: "Boss", health: 800, waves: 0, encounter: "Sandbox" },
    "the wicked": { name: "The Wicked", type: "Boss", health: 1550, waves: 0, encounter: "Sandbox" },
    "sparchilles": { name: "Sparchilles", type: "Boss", health: 440, waves: 0, encounter: "Sandbox" },
    "mega joe": { name: "Mega Joe", type: "Boss", health: 2000, waves: 0, encounter: "Sandbox" },
    "baby": { name: "Baby", type: "Elite Fodder", health: 200, waves: 0, encounter: "Sandbox" },
    "jetnuker": { name: "JetNuker", type: "Boss", health: 250, waves: 0, encounter: "Sandbox" },
    "squad infantry": { name: "Squad Infantry", type: "Elite Fodder", health: 200, waves: 0, encounter: "Sandbox" },
    "old apu": { name: "Old APU", type: "Mech", health: 2000, waves: 0, encounter: "Sandbox" },
    "operator": { name: "Operator", type: "Advanced", health: 200, waves: 0, encounter: "Sandbox" },
    "apc": { name: "APC", type: "Mech", health: 2500, waves: 0, encounter: "Sandbox" },
    "icarus": { name: "Icarus", type: "Boss", health: 500, waves: 0, encounter: "Sandbox" },
};

const encounterOrder = [
    "Wave 1 siege", "Wave 2 siege", "Wave 3 siege", "Wave 4 siege", "Wave 5 siege",
    "Wave 6 siege", "Wave 7 siege", "Wave 8 siege", "Wave 9 siege", "Wave 10 siege",
    "Wave 10 mastermind", "Wave 1 epilogue", "Wave 2 epilogue", "Wave 3 epilogue",
    "Wave 1 hell", "Wave 2 hell", "Wave 3 hell", "Wave 4 hell", "Wave 5 hell", "Wave 6 hell", "Wave 7 hell", "Wave 8 hell", "Wave 9 hell",
    "Sandbox"
];

window.encounterOrder = encounterOrder;


const DAILY_STORAGE_KEY = "dvnkiddleDaily";
const DAILY_MAX_GUESSES = 6;
const DAILY_UTC_OFFSET_MS = 4 * 60 * 60 * 1000;   // UTC+4
const DAY_MS = 24 * 60 * 60 * 1000;

const enemyKeys = Object.keys(enemyDatabase);
let inputElement, dropdownMenu, waveIndicator, submitButton, cooldownPanel, countdownElement;
let state = null;      // { day, target, guesses: [keys], status: "playing" | "won" | "lost" }
let secretEnemy = null;

function currentDay() {
    return Math.floor((Date.now() + DAILY_UTC_OFFSET_MS) / DAY_MS);
}

function nextResetTime(day) {
    return (day + 1) * DAY_MS - DAILY_UTC_OFFSET_MS;
}

// ---- deterministic daily pick: a seeded shuffle per cycle, so no repeats until
// every unit has been used once ----
function mulberry32(seed) {
    let a = seed >>> 0;
    return function() {
        a = (a + 0x6D2B79F5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function pickTargetForDay(day) {
    const n = enemyKeys.length;
    const cycle = Math.floor(day / n);
    const position = day % n;
    const rand = mulberry32(cycle * 2654435761 + 12345);
    const order = [...enemyKeys];
    for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
    }
    return order[position];
}

function loadState() {
    try {
        const raw = localStorage.getItem(DAILY_STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
}

function saveState() {
    try {
        localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
}

document.addEventListener("DOMContentLoaded", () => {
    inputElement = document.getElementById("enemyInput");
    dropdownMenu = document.getElementById("dropdownMenu");
    waveIndicator = document.getElementById("waveIndicator");
    submitButton = document.querySelector(".submit-btn");
    cooldownPanel = document.getElementById("dailyCooldown");
    countdownElement = document.getElementById("dailyCountdown");

    if (submitButton) {
        submitButton.innerText = "Random Guess";
        submitButton.addEventListener("click", makeRandomGuess);
    }

    if (inputElement) {
        inputElement.addEventListener("focus", showFilteredOptions);
        inputElement.addEventListener("input", showFilteredOptions);
        inputElement.addEventListener("keypress", (e) => {
            if (e.key === "Enter") submitGuess();
        });
    }

    document.addEventListener("click", (e) => {
        if (!e.target.closest(".search-container") && dropdownMenu) {
            dropdownMenu.style.display = "none";
        }
    });

    startToday();
    setInterval(tick, 1000);
});

function startToday() {
    const today = currentDay();
    const saved = loadState();

    if (saved && saved.day === today && enemyDatabase[saved.target] && Array.isArray(saved.guesses)) {
        state = saved;
        state.guesses = state.guesses.filter(key => enemyDatabase[key]);
    } else {
        state = { day: today, target: pickTargetForDay(today), guesses: [], status: "playing" };
        saveState();
    }

    secretEnemy = enemyDatabase[state.target];

    const tbody = document.getElementById("guessRows");
    if (tbody) tbody.innerHTML = "";
    state.guesses.forEach(key => addRow(key));

    refreshUi();
}

function tick() {
    if (!state) return;
    if (currentDay() !== state.day) {
        startToday();
        return;
    }
    if (state.status !== "playing") updateCountdown();
}

function updateCountdown() {
    if (!countdownElement) return;
    const ms = Math.max(0, nextResetTime(state.day) - Date.now());
    const total = Math.floor(ms / 1000);
    const hh = String(Math.floor(total / 3600)).padStart(2, "0");
    const mm = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
    const ss = String(total % 60).padStart(2, "0");
    countdownElement.innerText = `${hh}:${mm}:${ss}`;
}

function refreshUi() {
    const messageElement = document.getElementById("gameMessage");
    const finished = state.status !== "playing";

    if (waveIndicator) waveIndicator.innerText = `Guesses: ${state.guesses.length}/${DAILY_MAX_GUESSES}`;
    if (inputElement) {
        inputElement.disabled = finished;
        if (!finished) inputElement.value = "";
    }
    if (submitButton) submitButton.disabled = finished;
    if (dropdownMenu) dropdownMenu.style.display = "none";

    if (messageElement) {
        if (state.status === "won") {
            const n = state.guesses.length;
            messageElement.innerText = `SUCCESS! The target was ${secretEnemy.name}! Solved in ${n} ${n === 1 ? "guess" : "guesses"}.`;
            messageElement.style.color = "#00ffcc";
        } else if (state.status === "lost") {
            messageElement.innerText = `Out of guesses. Target was: ${secretEnemy.name}.`;
            messageElement.style.color = "#ff3333";
        } else {
            messageElement.innerText = "";
        }
    }

    if (cooldownPanel) {
        cooldownPanel.style.display = finished ? "block" : "none";
        const title = document.getElementById("dailyCooldownTitle");
        if (title) title.innerText = state.status === "won" ? "Daily complete!" : "Daily failed!";
    }
    if (finished) updateCountdown();
}

function makeRandomGuess() {
    if (!state || state.status !== "playing") return;
    const options = enemyKeys.filter(key => !state.guesses.includes(key));
    if (options.length === 0) return;
    const key = options[Math.floor(Math.random() * options.length)];
    if (inputElement) inputElement.value = enemyDatabase[key].name;
    submitGuess();
}

function showFilteredOptions() {
    if (!state || state.status !== "playing" || !dropdownMenu || !inputElement) return;

    const value = inputElement.value.toLowerCase();
    dropdownMenu.innerHTML = "";

    const filtered = enemyKeys.filter(key => key.includes(value));
    if (filtered.length === 0) {
        dropdownMenu.style.display = "none";
        return;
    }

    filtered.forEach(key => {
        const item = document.createElement("div");
        item.className = "dropdown-item";

        const img = document.createElement("img");
        img.src = `images/enemies/${key.replace(/\s+/g, '-')}.png`;
        img.alt = enemyDatabase[key].name;
        img.className = "dropdown-enemy-icon";
        img.onerror = function() { this.style.display = "none"; };

        const textSpan = document.createElement("span");
        textSpan.innerText = enemyDatabase[key].name;

        item.appendChild(img);
        item.appendChild(textSpan);
        item.addEventListener("click", () => {
            inputElement.value = enemyDatabase[key].name;
            dropdownMenu.style.display = "none";
            submitGuess();
        });
        dropdownMenu.appendChild(item);
    });

    dropdownMenu.style.display = "block";
}

function submitGuess() {
    if (!state || state.status !== "playing" || !inputElement) return;

    const guessName = inputElement.value.trim().toLowerCase();
    const messageElement = document.getElementById("gameMessage");

    if (!enemyDatabase[guessName]) {
        if (messageElement) {
            messageElement.innerText = "Unknown unit! Choose an option from the menu list.";
            messageElement.style.color = "#ff3333";
        }
        return;
    }

    state.guesses.push(guessName);
    addRow(guessName);

    if (enemyDatabase[guessName].name === secretEnemy.name) {
        state.status = "won";
    } else if (state.guesses.length >= DAILY_MAX_GUESSES) {
        state.status = "lost";
    }

    saveState();
    refreshUi();
}

function addRow(guessKey) {
    const guessedEnemy = enemyDatabase[guessKey];
    const tbody = document.getElementById("guessRows");
    if (!tbody) return;
    const row = document.createElement("tr");

    function createNameCell(guessed, target) {
        const td = document.createElement("td");
        td.className = "name-cell cell-name";

        const wrapper = document.createElement("div");
        wrapper.className = "name-cell-wrapper";

        const img = document.createElement("img");
        const key = guessed.name.toLowerCase();
        img.src = `images/enemies/${key.replace(/\s+/g, '-')}.png`;
        img.alt = guessed.name;
        img.className = "table-enemy-icon";
        img.onerror = function() { this.style.display = "none"; };

        const textSpan = document.createElement("span");
        textSpan.innerText = guessed.name;

        wrapper.appendChild(img);
        wrapper.appendChild(textSpan);
        td.appendChild(wrapper);
        td.classList.add(guessed.name === target.name ? "cell-correct" : "cell-incorrect");
        return td;
    }

    function createCell(guessedValue, targetValue, displayString, extraClass = "") {
        const td = document.createElement("td");
        if (extraClass) td.classList.add(extraClass);
        td.innerText = displayString;
        td.classList.add(guessedValue === targetValue ? "cell-correct" : "cell-incorrect");
        return td;
    }

    function createNumericCell(guessedValue, targetValue, threshold, extraClass = "") {
        const td = document.createElement("td");
        if (extraClass) td.classList.add(extraClass);

        if (guessedValue === targetValue) {
            td.innerText = guessedValue;
            td.classList.add("cell-correct");
        } else {
            td.innerText = guessedValue + (guessedValue < targetValue ? " ↑" : " ↓");
            td.classList.add(Math.abs(guessedValue - targetValue) <= threshold ? "cell-partial" : "cell-incorrect");
        }
        return td;
    }

    function createEncounterCell(guessedEncounter, targetEncounter, threshold, extraClass = "") {
        const td = document.createElement("td");
        if (extraClass) td.classList.add(extraClass);

        const lowerCaseOrder = encounterOrder.map(item => item.toLowerCase());
        const guessedIndex = lowerCaseOrder.indexOf(guessedEncounter.toLowerCase());
        const targetIndex = lowerCaseOrder.indexOf(targetEncounter.toLowerCase());

        if (guessedIndex === targetIndex) {
            td.innerText = guessedEncounter;
            td.classList.add("cell-correct");
        } else {
            td.innerText = guessedEncounter + (guessedIndex < targetIndex ? " →" : " ←");
            const difference = Math.abs(guessedIndex - targetIndex);
            td.classList.add(guessedIndex !== -1 && targetIndex !== -1 && difference <= threshold ? "cell-partial" : "cell-incorrect");
        }
        return td;
    }

    row.appendChild(createNameCell(guessedEnemy, secretEnemy));
    row.appendChild(createCell(guessedEnemy.type, secretEnemy.type, guessedEnemy.type, "cell-type"));
    row.appendChild(createNumericCell(guessedEnemy.health, secretEnemy.health, 50, "cell-health"));
    row.appendChild(createNumericCell(guessedEnemy.waves, secretEnemy.waves, 6, "cell-waves"));
    row.appendChild(createEncounterCell(guessedEnemy.encounter, secretEnemy.encounter, 2, "cell-encounter"));

    tbody.insertBefore(row, tbody.firstChild);
}

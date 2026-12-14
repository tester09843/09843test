// =====================================================================
// DAILY MODE
// One item per day (same unit for everyone), 6 guesses, no modifiers.
// Finishing (win or loss) locks the mode until the next reset.
// Progress is saved, so leaving mid-match resumes exactly where you stopped.
// The day resets at 00:00 UTC+4.
//
// NOTE: the item list below is a copy of the Siege item roster (item.js).
// If you edit the Siege roster, mirror the change here.
// =====================================================================

const itemDatabase = {
    "rifle": { name: "Rifle", type: "Weapon", damage: 20, firerate: 500, hasSpecialAbility: false },
    "harpoon gun": { name: "Harpoon Gun", type: "Weapon", damage: 25, firerate: 550, hasSpecialAbility: true },
    "bolter": { name: "Bolter", type: "Weapon", damage: 20, firerate: 550, hasSpecialAbility: true },
    "mastermind's rifle": { name: "Mastermind's Rifle", type: "Weapon", damage: 22, firerate: 600, hasSpecialAbility: false },
    "shotgun": { name: "Shotgun", type: "Weapon", damage: 150, firerate: 65, hasSpecialAbility: false },
    "sprinters streak": { name: "Sprinters Streak", type: "Weapon", damage: 140, firerate: 100, hasSpecialAbility: false },
    "hallsweeper": { name: "Hallsweeper", type: "Weapon", damage: 135, firerate: 100, hasSpecialAbility: false },
    "dmr": { name: "DMR", type: "Weapon", damage: 55, firerate: 95, hasSpecialAbility: false },
    "gift of fire": { name: "Gift Of Fire", type: "Weapon", damage: 55, firerate: 70, hasSpecialAbility: false },
    "armor peeler": { name: "Armor Peeler", type: "Weapon", damage: 200, firerate: 120, hasSpecialAbility: false },
    "akimbo": { name: "Akimbo", type: "Weapon", damage: 26, firerate: 400, hasSpecialAbility: false },
    "voltaic impact": { name: "Voltaic Impact", type: "Weapon", damage: 27, firerate: 585, hasSpecialAbility: false },
    "gunslingers": { name: "Gunslingers", type: "Weapon", damage: 20, firerate: 300, hasSpecialAbility: false },
    "smg": { name: "SMG", type: "Weapon", damage: 22, firerate: 700, hasSpecialAbility: false },
    "twinface (light)": { name: "Twinface (Light)", type: "Weapon", damage: 22, firerate: 900, hasSpecialAbility: true },
    "twinface (heavy)": { name: "Twinface (Heavy)", type: "Weapon", damage: 28, firerate: 225, hasSpecialAbility: true },
    "loose trigger": { name: "Loose Trigger", type: "Weapon", damage: 26, firerate: 700, hasSpecialAbility: false },
    "burst rifle": { name: "Burst Rifle", type: "Weapon", damage: 18, firerate: 750, hasSpecialAbility: false },
    "frag grenade": { name: "Frag Grenade", type: "Weapon", damage: 100, firerate: 2, hasSpecialAbility: true },
    "flash and smoke grenade": { name: "Flash and Smoke Grenade", type: "Weapon", damage: 0, firerate: 2, hasSpecialAbility: true },
    "stonewall": { name: "Stonewall", type: "Weapon", damage: 30, firerate: 750, hasSpecialAbility: false },
    "incendiary grenade": { name: "Incendiary Grenade", type: "Weapon", damage: 208, firerate: 2, hasSpecialAbility: true },
    "cluster grenade": { name: "Cluster Grenade", type: "Weapon", damage: 200, firerate: 2, hasSpecialAbility: true },
    "steelforge": { name: "Steelforge", type: "Weapon", damage: 18, firerate: 900, hasSpecialAbility: false },
    "rpg": { name: "RPG", type: "Weapon", damage: 1200, firerate: 20, hasSpecialAbility: false },
    "rocket stormer": { name: "Rocket Stormer", type: "Weapon", damage: 980, firerate: 150, hasSpecialAbility: true },
    "shockwave device": { name: "Shockwave Device", type: "Weapon", damage: 2250, firerate: 30, hasSpecialAbility: false },
    "grenade launcher": { name: "Grenade Launcher", type: "Weapon", damage: 200, firerate: 20, hasSpecialAbility: false },
    "intraplanar device": { name: "Intraplanar Device", type: "Weapon", damage: 80, firerate: 500, hasSpecialAbility: false },
    "parabolic hydra": { name: "Parabolic Hydra", type: "Weapon", damage: 100, firerate: 60, hasSpecialAbility: true },
    "medical bow": { name: "Medical Bow", type: "Weapon", damage: 80, firerate: 150, hasSpecialAbility: false },
    "recurve": { name: "Recurve", type: "Weapon", damage: 120, firerate: 150, hasSpecialAbility: false },
    "vitabow": { name: "Vitabow", type: "Weapon", damage: 80, firerate: 150, hasSpecialAbility: false },
    "pdc kit": { name: "PDC kit", type: "Weapon", damage: 5, firerate: 375, hasSpecialAbility: false },
    "governor kit": { name: "Governor kit", type: "Weapon", damage: 10, firerate: 750, hasSpecialAbility: false },
    "mads kit": { name: "MADS kit", type: "Weapon", damage: 4, firerate: 500, hasSpecialAbility: false },
    "striker": { name: "Striker", type: "Weapon", damage: 100, firerate: 4.5, hasSpecialAbility: false },
    "shovel": { name: "Shovel", type: "Melee", damage: 101, firerate: 0.7, hasSpecialAbility: false },
    "overcharger": { name: "Overcharger", type: "Melee", damage: 101, firerate: 0.7, hasSpecialAbility: true },
    "rallying cry": { name: "Rallying Cry", type: "Melee", damage: 101, firerate: 0.7, hasSpecialAbility: true },
    "machete": { name: "Machete", type: "Melee", damage: 58, firerate: 0.5, hasSpecialAbility: true },
    "handaxes": { name: "Handaxes", type: "Melee", damage: 101, firerate: 0.5, hasSpecialAbility: true },
    "torqueblade": { name: "Torqueblade", type: "Melee", damage: 58, firerate: 0.5, hasSpecialAbility: true },
    "ammo box": { name: "Ammo box", type: "Utility", damage: 0, firerate: 6, hasSpecialAbility: false },
    "combat toolkit": { name: "Combat Toolkit", type: "Utility", damage: 0, firerate: 3, hasSpecialAbility: false },
    "proxy": { name: "PROXY", type: "Utility", damage: 0, firerate: 4.2, hasSpecialAbility: false },
    "defibrillator": { name: "Defibrillator", type: "Utility", damage: 0, firerate: 5, hasSpecialAbility: false },
    "pacemaker": { name: "Pacemaker", type: "Utility", damage: 0, firerate: 2, hasSpecialAbility: false },
    "resuscitator": { name: "Resuscitator", type: "Utility", damage: 0, firerate: 90, hasSpecialAbility: false },
    "jetpack": { name: "Jetpack", type: "Utility", damage: 0, firerate: 5.5, hasSpecialAbility: false },
    "terminal velocity": { name: "Terminal Velocity", type: "Utility", damage: 85, firerate: 2.25, hasSpecialAbility: true },
    "aerorig": { name: "Aerorig", type: "Utility", damage: 150, firerate: 10, hasSpecialAbility: false },
    "barrier": { name: "Barrier", type: "Utility", damage: 1000, firerate: 90, hasSpecialAbility: false },
    "brace": { name: "BRACE", type: "Utility", damage: 500, firerate: 90, hasSpecialAbility: false },
    "hallucinator kit": { name: "Hallucinator Kit", type: "Utility", damage: 400, firerate: 1, hasSpecialAbility: false },
    "aidkit": { name: "Aidkit", type: "Utility", damage: 0, firerate: 65, hasSpecialAbility: false },
    "lifeline": { name: "Lifeline", type: "Utility", damage: 1000, firerate: 1, hasSpecialAbility: false },
    "mercy kill": { name: "Mercy Kill", type: "Utility", damage: 0, firerate: 12, hasSpecialAbility: false },
    "fast": { name: "FAST", type: "Utility", damage: 200, firerate: 0, hasSpecialAbility: false },
    "tablet": { name: "Tablet", type: "Utility", damage: 0, firerate: 60, hasSpecialAbility: false },
    "stealth knife": { name: "Stealth Knife", type: "Melee", damage: 37, firerate: 0.5, hasSpecialAbility: false },
    "tripwire kit": { name: "Tripwire Kit", type: "Utility", damage: 0, firerate: 0, hasSpecialAbility: false },
    "grenade shell": { name: "Grenade Shell", type: "Utility", damage: 300, firerate: 0.5, hasSpecialAbility: false },
    "epilogue items": { name: "Epilogue Items", type: "Utility", damage: 0, firerate: 1, hasSpecialAbility: false },
    "striker": { name: "Striker", type: "Weapon", damage: 100, firerate: 4.5, hasSpecialAbility: false },
};

const DAILY_STORAGE_KEY = "dvnkiddleDailyItem";
const DAILY_MAX_GUESSES = 6;
const DAILY_UTC_OFFSET_MS = 4 * 60 * 60 * 1000;   // UTC+4
const DAY_MS = 24 * 60 * 60 * 1000;

const itemKeys = Object.keys(itemDatabase);
let inputElement, dropdownMenu, waveIndicator, submitButton, cooldownPanel, countdownElement;
let state = null;      // { day, target, guesses: [keys], status: "playing" | "won" | "lost" }
let secretItem = null;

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
    const n = itemKeys.length;
    const cycle = Math.floor(day / n);
    const position = day % n;
    const rand = mulberry32(cycle * 2654435761 + 12345);
    const order = [...itemKeys];
    for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
    }
    return order[position];
}

// ---- saving ----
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
    } catch (e) { /* storage unavailable: the match just won't persist */ }
}

// ---- setup ----
document.addEventListener("DOMContentLoaded", () => {
    inputElement = document.getElementById("itemInput");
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

    if (saved && saved.day === today && itemDatabase[saved.target] && Array.isArray(saved.guesses)) {
        state = saved;
        state.guesses = state.guesses.filter(key => itemDatabase[key]);
    } else {
        state = { day: today, target: pickTargetForDay(today), guesses: [], status: "playing" };
        saveState();
    }

    secretItem = itemDatabase[state.target];

    const tbody = document.getElementById("guessRows");
    if (tbody) tbody.innerHTML = "";
    state.guesses.forEach(key => addRow(key));   // oldest first; newest ends up on top

    refreshUi();
}

// Runs every second: updates the countdown and starts a fresh day at the reset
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
            messageElement.innerText = `SUCCESS! The item was ${secretItem.name}! Solved in ${n} ${n === 1 ? "guess" : "guesses"}.`;
            messageElement.style.color = "#00ffcc";
        } else if (state.status === "lost") {
            messageElement.innerText = `Out of guesses. The item was: ${secretItem.name}.`;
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

// ---- guessing ----
function makeRandomGuess() {
    if (!state || state.status !== "playing") return;
    const options = itemKeys.filter(key => !state.guesses.includes(key));
    if (options.length === 0) return;
    const key = options[Math.floor(Math.random() * options.length)];
    if (inputElement) inputElement.value = itemDatabase[key].name;
    submitGuess();
}

function showFilteredOptions() {
    if (!state || state.status !== "playing" || !dropdownMenu || !inputElement) return;

    const value = inputElement.value.toLowerCase();
    dropdownMenu.innerHTML = "";

    const filtered = itemKeys.filter(key => key.includes(value));
    if (filtered.length === 0) {
        dropdownMenu.style.display = "none";
        return;
    }

    filtered.forEach(key => {
        const item = document.createElement("div");
        item.className = "dropdown-item";

        const img = document.createElement("img");
        img.src = `images/items/${key.replace(/\s+/g, '-')}.png`;
        img.alt = itemDatabase[key].name;
        img.className = "dropdown-item-icon";
        img.onerror = function() { this.style.display = "none"; };

        const textSpan = document.createElement("span");
        textSpan.innerText = itemDatabase[key].name;

        item.appendChild(img);
        item.appendChild(textSpan);
        item.addEventListener("click", () => {
            inputElement.value = itemDatabase[key].name;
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

    if (!itemDatabase[guessName]) {
        if (messageElement) {
            messageElement.innerText = "Unknown item! Choose an option from the menu list.";
            messageElement.style.color = "#ff3333";
        }
        return;
    }

    state.guesses.push(guessName);
    addRow(guessName);

    if (itemDatabase[guessName].name === secretItem.name) {
        state.status = "won";
    } else if (state.guesses.length >= DAILY_MAX_GUESSES) {
        state.status = "lost";
    }

    saveState();
    refreshUi();
}

// ---- table rows (same comparison rules as Guess the Item siege) ----
function isWeaponItem(item) {
    return item.type !== "Utility";
}

function addRow(guessKey) {
    const guessedItem = itemDatabase[guessKey];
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
        img.src = `images/items/${key.replace(/\s+/g, '-')}.png`;
        img.alt = guessed.name;
        img.className = "table-item-icon";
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
            td.innerText = `${guessedValue}`;
            td.classList.add("cell-correct");
        } else {
            td.innerText = `${guessedValue}${guessedValue < targetValue ? " ↑" : " ↓"}`;
            td.classList.add(Math.abs(guessedValue - targetValue) <= threshold ? "cell-partial" : "cell-incorrect");
        }
        return td;
    }

    function createBooleanCell(guessedValue, targetValue, extraClass = "") {
        const td = document.createElement("td");
        if (extraClass) td.classList.add(extraClass);
        td.innerText = guessedValue ? "Yes" : "No";
        td.classList.add(guessedValue === targetValue ? "cell-correct" : "cell-incorrect");
        return td;
    }

    row.appendChild(createNameCell(guessedItem, secretItem));
    row.appendChild(createCell(guessedItem.type, secretItem.type, guessedItem.type, "cell-type"));
    row.appendChild(createNumericCell(guessedItem.damage, secretItem.damage, 15, "cell-damage"));
    row.appendChild(createNumericCell(guessedItem.firerate, secretItem.firerate, 50, "cell-firerate"));
    row.appendChild(createBooleanCell(guessedItem.hasSpecialAbility, secretItem.hasSpecialAbility, "cell-special"));

    tbody.insertBefore(row, tbody.firstChild);
}

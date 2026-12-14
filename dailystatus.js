// Greys out the Daily buttons in the mode menus once today's daily is finished
// (won or lost) and shows the time left until the next one on the right.
// Uses the same save data and the same 00:00 UTC+4 reset as the Daily modes.
(function () {
    const OFFSET_MS = 4 * 60 * 60 * 1000;   // UTC+4
    const DAY_MS = 24 * 60 * 60 * 1000;

    function currentDay() {
        return Math.floor((Date.now() + OFFSET_MS) / DAY_MS);
    }

    function readState(key) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            return null;
        }
    }

    function format(ms) {
        const total = Math.max(0, Math.floor(ms / 1000));
        const hh = String(Math.floor(total / 3600)).padStart(2, "0");
        const mm = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
        const ss = String(total % 60).padStart(2, "0");
        return `${hh}:${mm}:${ss}`;
    }

    function refresh() {
        const today = currentDay();
        document.querySelectorAll(".daily-menu-btn").forEach(button => {
            const timer = button.parentElement.querySelector(".daily-menu-timer");
            const state = readState(button.dataset.dailyKey);
            const finished = !!state && state.day === today && state.status && state.status !== "playing";

            button.disabled = finished;
            button.classList.toggle("daily-locked", finished);

            if (timer) {
                if (finished) {
                    timer.style.display = "block";
                    timer.innerText = format((today + 1) * DAY_MS - OFFSET_MS - Date.now());
                } else {
                    timer.style.display = "none";
                }
            }
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        refresh();
        setInterval(refresh, 1000);
    });
})();

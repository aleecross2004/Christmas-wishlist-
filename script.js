
// Countdown to Christmas
function updateCountdown() {
    const christmas = new Date("Dec 25, 2026 00:00:00").getTime();
    const now = new Date().getTime();
    const diff = christmas - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    document.getElementById("countdown").innerHTML =
        `⏳ ${days} days ${hours} hours until Christmas`;
}

setInterval(updateCountdown, 1000);
updateCountdown();

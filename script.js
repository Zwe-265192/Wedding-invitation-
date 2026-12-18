// ===== 1. Floating Petals =====
const petalsBg = document.getElementById("petalsBg");
const petalEmojis = ["🌸", "💖", "🌹", "✨", "💍", "🕊️"];

function createPetal() {
    const petal = document.createElement("div");
    petal.classList.add("petal");
    petal.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration = (Math.random() * 8 + 8) + "s";
    petal.style.fontSize = (Math.random() * 14 + 14) + "px";
    petalsBg.appendChild(petal);
    setTimeout(() => petal.remove(), 16000);
}
setInterval(createPetal, 1200);

// ===== 2. Countdown =====
// ပွဲကျင်းပမည့် ရက်စွဲကို ဒီနေရာမှာ ပြင်ပါ (YYYY-MM-DDTHH:mm:ss)
const eventDate = new Date("2026-12-31T18:00:00").getTime();
const countdownEl = document.getElementById("countdown");

function updateCountdown() {
    const now = new Date().getTime();
    const diff = eventDate - now;

    if (diff <= 0) {
        countdownEl.textContent = "🎉 ပွဲကျင်းပချိန် ရောက်ရှိပါပြီ!";
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    countdownEl.textContent = `${days} ရက် ${hours} နာရီ ${minutes} မိနစ် ${seconds} စက္ကန့်`;
}
setInterval(updateCountdown, 1000);
updateCountdown();

// ===== 3. Save Edited Text to LocalStorage =====
const editableElements = document.querySelectorAll("[contenteditable='true']");

editableElements.forEach((el, index) => {
    const savedKey = `invite_text_${index}`;
    const savedValue = localStorage.getItem(savedKey);
    if (savedValue) el.textContent = savedValue;

    el.addEventListener("blur", () => {
        localStorage.setItem(savedKey, el.textContent);
    });
});

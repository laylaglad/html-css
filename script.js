document.addEventListener("DOMContentLoaded", () => {
  const intro = document.getElementById("intro");
  const portfolio = document.getElementById("portfolio");
  const video = document.getElementById("introVideo");
  const startBtn = document.getElementById("startBtn");
  const skipBtn = document.getElementById("skipBtn");

  if (!intro || !portfolio || !video || !startBtn) return;

  document.body.style.overflow = "hidden";

  function showPortfolio() {
    intro.classList.add("intro-hidden");

    video.pause();
    video.currentTime = 0;

    setTimeout(() => {
      intro.style.display = "none";
      portfolio.hidden = false;
      document.body.style.overflow = "auto";
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, 600);
  }

  async function playIntro() {
    startBtn.disabled = true;
    startBtn.style.display = "none";

    video.currentTime = 0;

    try {
      await video.play();
    } catch (e) {
      startBtn.style.display = "inline-flex";
      startBtn.disabled = false;
    }
  }

  startBtn.addEventListener("click", playIntro);
  if (skipBtn) skipBtn.addEventListener("click", showPortfolio);
  video.addEventListener("ended", showPortfolio);

  const typingEl = document.getElementById("typingText");
  if (!typingEl) return;

  const phrases = [
    "I'm Layla Augusta",
    "a Front-End Developer✨"
  ];

  let phraseIndex = 0;

  function runTyping() {
    const text = phrases[phraseIndex];
    typingEl.textContent = text;

    typingEl.style.setProperty("--type-width", `${text.length}ch`);
    typingEl.style.setProperty("--type-steps", `${Math.max(10, text.length)}`);
    typingEl.style.setProperty("--type-speed", "1.9s");

    typingEl.classList.remove("typing-run");
    void typingEl.offsetWidth;
    typingEl.classList.add("typing-run");

    phraseIndex = (phraseIndex + 1) % phrases.length;
  }

  runTyping();
  setInterval(runTyping, 3200);
});


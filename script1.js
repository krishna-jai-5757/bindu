/* =====================================================
   MUSIC CONTROL (PLAY / PAUSE BUTTON – NO AUTOPLAY)
===================================================== */

let isPlaying = false;

function toggleMusic() {
  const music = document.getElementById("bgMusic");
  const btn = document.getElementById("musicBtn");

  if (!music || !btn) return;

  if (!isPlaying) {
    music.volume = 0.35;
    music.play().catch(() => {});
    btn.textContent = "⏸️ Pause";
    isPlaying = true;
  } else {
    music.pause();
    btn.textContent = "▶️ Play Song";
    isPlaying = false;
  }
}

/* =====================================================
   FLOATING EMOJIS (GLOBAL)
===================================================== */

const emojis = ["❤️", "❤️‍🩹", "🫂", "💕", "💌"];

function createEmoji() {
  const e = document.createElement("div");
  e.className = "emoji";
  e.innerText = emojis[Math.floor(Math.random() * emojis.length)];
  e.style.left = Math.random() * 100 + "vw";
  e.style.animationDuration = (Math.random() * 3 + 4) + "s";
  document.body.appendChild(e);

  setTimeout(() => e.remove(), 7000);
}

setInterval(createEmoji, 500);

/* =====================================================
   IMAGE SLIDESHOW (APOLOGY PAGE)
===================================================== */

const images = [
  "images/pic1.jpeg",
  "images/pic2.jpeg",
  "images/pic3.jpeg",
  "images/pic4.jpeg",
  "images/pic5.jpeg",
  "images/pic6.jpeg"
];

let index = 0;

function nextSlide() {
  index++;

  if (index >= images.length) {
    document.getElementById("slideshow").style.display = "none";
    document.getElementById("apologyContent").classList.remove("hidden");
    return;
  }

  updateSlide("next");
}

function prevSlide() {
  if (index === 0) return;
  index--;
  updateSlide("prev");
}

function updateSlide(direction) {
  const slide = document.getElementById("slideImage");
  if (!slide) return;

  slide.classList.remove("slide-next", "slide-prev");
  void slide.offsetWidth;

  slide.src = images[index];
  slide.classList.add(direction === "next" ? "slide-next" : "slide-prev");
}

/* =====================================================
   END → FADE APOLOGY → SHOW OUTRO
===================================================== */

function showOutro() {
  const apologyText = document.getElementById("apologyText");
  const outro = document.getElementById("outro");

  if (!apologyText || !outro) return;

  // Fade out apology text
  apologyText.classList.add("fade-out");

  setTimeout(() => {
    apologyText.style.display = "none";

    // Show outro smoothly
    outro.classList.remove("hidden");
    outro.classList.add("fade-in-soft");
  }, 800); // must match CSS fade-out duration
}

const emojis = ["❤️","🖤","🫂","🤍","💕","🥰"];

function createEmoji() {
  const e = document.createElement("div");
  e.className = "emoji";
  e.innerText = emojis[Math.floor(Math.random() * emojis.length)];
  e.style.left = Math.random() * 100 + "vw";
  document.body.appendChild(e);
  setTimeout(() => e.remove(), 6000);
}

setInterval(createEmoji, 300);

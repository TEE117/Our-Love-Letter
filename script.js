
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

// Letter animation and modal
const openLetter = document.getElementById("openLetter");
const letterModal = document.getElementById("letterModal");
const closeLetter = document.getElementById("closeLetter");
const closeLetterBottom = document.getElementById("closeLetterBottom");
const letterBackdrop = document.getElementById("letterBackdrop");

let previousFocus = null;
let letterTimer = null;

function showLetter() {
  previousFocus = openLetter;

  letterModal.classList.add("show");
  letterModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  closeLetter.focus();
}

function hideLetter() {
  if (letterTimer) {
    clearTimeout(letterTimer);
    letterTimer = null;
  }

  letterModal.classList.remove("show");
  letterModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  openLetter.classList.remove("open");
  openLetter.disabled = false;

  if (previousFocus) {
    previousFocus.focus();
  }
}

openLetter.addEventListener("click", () => {
  if (openLetter.disabled) return;

  openLetter.disabled = true;
  openLetter.classList.add("open");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  letterTimer = setTimeout(() => {
    showLetter();
    letterTimer = null;
  }, reducedMotion ? 0 : 700);
});

closeLetter.addEventListener("click", hideLetter);
closeLetterBottom.addEventListener("click", hideLetter);
letterBackdrop.addEventListener("click", hideLetter);

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && letterModal.classList.contains("show")) {
    hideLetter();
  }
});

// Days together counter
function updateDaysTogether() {
  const startDate = new Date(2026, 10, 13);
  const today = new Date();

  startDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  const difference = today.getTime() - startDate.getTime();
  const days = Math.floor(difference / (1000 * 60 * 60 * 24));

  const counter = document.getElementById("daysTogether");

  if (days < 0) {
    counter.textContent = "เร็ว ๆ นี้";
  } else {
    counter.textContent = days;
  }
}

updateDaysTogether();

// Surprise messages
const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");

const messages = [
  "ขอบคุณที่เข้ามาเป็นความสุขของพี่นะ 💛",
  "ไม่ว่าจะวันไหนก็ยังอยากมีอิงอยู่ข้าง ๆ 🌻",
  "ขอให้เราเติบโตไปด้วยกันนะ ❤️",
  "อิงคือหนึ่งในเรื่องราวที่พิเศษที่สุดของพี่ 💕",
  "รักอิงมาก ๆ เลยน้าาา 💛"
];

let lastMessageIndex = -1;

surpriseButton.addEventListener("click", () => {
  let randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * messages.length);
  } while (
    randomIndex === lastMessageIndex &&
    messages.length > 1
  );

  lastMessageIndex = randomIndex;
  surpriseMessage.textContent = messages[randomIndex];

  // เอฟเฟกต์หัวใจและดอกไม้กระจาย
  createBurst(
    window.innerWidth / 2,
    window.innerHeight * 0.7,
    24
  );
});

// Floating petals and hearts
const effectsLayer = document.getElementById("effectsLayer");
const floatingSymbols = ["🌼", "🌻", "💛", "💕", "✨"];

function createFloatingParticle() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  // จำกัดจำนวนอนุภาคเพื่อไม่ให้หน้าเว็บหนัก
  if (effectsLayer.childElementCount > 18) return;

  const particle = document.createElement("span");
  particle.className = "floating-particle";
  particle.textContent =
    floatingSymbols[Math.floor(Math.random() * floatingSymbols.length)];

  particle.style.setProperty("--left", Math.random() * 100 + "%");
  particle.style.setProperty("--size", (14 + Math.random() * 13) + "px");
  particle.style.setProperty("--duration", (8 + Math.random() * 7) + "s");
  particle.style.setProperty("--drift", (Math.random() * 140 - 70) + "px");

  effectsLayer.appendChild(particle);

  particle.addEventListener("animationend", () => {
    particle.remove();
  });
}

// สร้างอนุภาคเป็นระยะ
createFloatingParticle();
const particleInterval = setInterval(createFloatingParticle, 1100);

// Stop creating particles if the page is hidden
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    clearInterval(particleInterval);
  }
});

// Surprise burst effect
function createBurst(x, y, amount) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const burstSymbols = ["💛", "💕", "🌻", "✨", "🌼"];

  for (let i = 0; i < amount; i++) {
    const particle = document.createElement("span");
    particle.className = "burst-particle";
    particle.textContent =
      burstSymbols[Math.floor(Math.random() * burstSymbols.length)];

    const angle = (Math.PI * 2 * i) / amount;
    const distance = 75 + Math.random() * 110;

    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;

    particle.style.setProperty("--x", x + "px");
    particle.style.setProperty("--y", y + "px");
    particle.style.setProperty("--dx", dx + "px");
    particle.style.setProperty("--dy", dy + "px");
    particle.style.setProperty("--size", (16 + Math.random() * 13) + "px");

    document.body.appendChild(particle);

    particle.addEventListener("animationend", () => {
      particle.remove();
    });
  }
}

// Scroll reveal
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}

// BURGER MENU
const burger = document.getElementById("burger");
const megaMenu = document.getElementById("mega-menu");

burger.addEventListener("click", () => {
  burger.classList.toggle("active");  
  megaMenu.classList.toggle("active");
});

const sections = document.querySelectorAll("section");
const navbar = document.querySelector(".navbar");

function updateNavColor() {
  let isOnLight = false;

  sections.forEach(sec => {
    const rect = sec.getBoundingClientRect();

    if (rect.top <= window.innerHeight * 0.4 &&
        rect.bottom >= window.innerHeight * 0.4) {

      // cek via class atau warna background langsung
      const bg = window.getComputedStyle(sec).backgroundColor;

      // deteksi apakah terang (putih)
      const isLight = isLightColor(bg);

      if (isLight) isOnLight = true;
    }
  });

  if (isOnLight) {
    navbar.classList.add("nav-light");
  } else {
    navbar.classList.remove("nav-light");
  }
}

function isLightColor(rgb) {
  let c = rgb.match(/\d+/g).map(Number);
  let luminance = (0.299*c[0] + 0.587*c[1] + 0.114*c[2]);
  return luminance > 160/* ======= BURGER TOGGLE ======= */
const burger = document.getElementById("burger");
const megaMenu = document.querySelector(".mega-menu");

burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  megaMenu.classList.toggle("active");
});

/* ===============================
   SECTION-BASED NAV COLOR SYSTEM
   =============================== */
const sections = document.querySelectorAll("section, .hero, .overview, .core-ops");
const navbar = document.querySelector(".navbar");

function updateNavColor() {
  let isOnLight = false;

  sections.forEach(sec => {
    const rect = sec.getBoundingClientRect();

    if (rect.top <= window.innerHeight * 0.4 &&
        rect.bottom >= window.innerHeight * 0.4) {

      const bg = window.getComputedStyle(sec).backgroundColor;
      if (isLightColor(bg)) {
        isOnLight = true;
      }
    }
  });

  if (isOnLight) {
    navbar.classList.add("nav-light");
  } else {
    navbar.classList.remove("nav-light");
  }
}

function isLightColor(rgb) {
  let c = rgb.match(/\d+/g).map(Number);
  let lum = (0.299*c[0] + 0.587*c[1] + 0.114*c[2]);
  return lum > 160;
}

window.addEventListener("scroll", updateNavColor);
window.addEventListener("load", updateNavColor);
;  // threshold terang
}

window.addEventListener("scroll", updateNavColor);
window.addEventListener("load", updateNavColor);


// REVEAL ON SCROLL
const revealElements = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
  revealElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 120) {
      el.classList.add("visible");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

document.addEventListener("scroll", () => {
    const cards = document.querySelectorAll(".news-card");

    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            card.classList.add("reveal");
        }
    });
});

var html = document.documentElement;
var navLinks = document.querySelectorAll(".nav-links a");
var header = document.getElementById("header");
var navBox = document.querySelector(".nav-links");
var activeLink = null;
navBox.style.position = "relative";
var movingLine = document.createElement("span");
movingLine.style.position = "absolute";
movingLine.style.height = "3px";
movingLine.style.borderRadius = "9999px";
movingLine.style.background = "linear-gradient(to left, var(--color-primary), var(--color-secondary))";
movingLine.style.transition = "left 0.3s ease, width 0.3s ease";
movingLine.style.pointerEvents = "none";
navBox.appendChild(movingLine);
function moveLine() {
  if (activeLink === null) {
    return;
  }
  movingLine.style.left = activeLink.offsetLeft + "px";
  movingLine.style.width = activeLink.offsetWidth + "px";
  movingLine.style.top = activeLink.offsetTop + activeLink.offsetHeight + 4 + "px";
}

function updateActiveLink() {
  var scrollPosition = window.scrollY + header.offsetHeight + 40;
  var currentId = "";
  for (var i = 0; i < navLinks.length; i++) {
    var id = navLinks[i].getAttribute("href").replace("#", "");
    var section = document.getElementById(id);
    if (section && section.offsetTop <= scrollPosition) {
      currentId = id;
    }
  }
  var bottomReached = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  if (bottomReached) {
    currentId = navLinks[navLinks.length - 1].getAttribute("href").replace("#", "");
  }
  for (var j = 0; j < navLinks.length; j++) {
    var linkId = navLinks[j].getAttribute("href").replace("#", "");
    if (linkId === currentId) {
      navLinks[j].style.color = "var(--color-primary)";
      activeLink = navLinks[j];
    } else {
      navLinks[j].style.color = "";
    }
  }

  moveLine();
}

window.addEventListener("scroll", updateActiveLink);
window.addEventListener("resize", moveLine);
updateActiveLink();

var themeButton = document.getElementById("theme-toggle-button");
var savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  html.classList.remove("dark");
} else if (savedTheme === "dark") {
  html.classList.add("dark");
}

themeButton.addEventListener("click", function () {
  if (html.classList.contains("dark")) {
    html.classList.remove("dark");
    localStorage.setItem("theme", "light");
  } else {
    html.classList.add("dark");
    localStorage.setItem("theme", "dark");
  }
});

var filterButtons = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");
var activeClasses =
  "portfolio-filter active px-8 py-3 rounded-xl bg-linear-to-r from-primary to-secondary text-white font-bold transition-all duration-300 hover:shadow-lg hover:shadow-primary/50";
var normalClasses =
  "portfolio-filter px-8 py-3 rounded-xl bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold transition-all duration-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700";

function filterProjects(category) {
  for (var i = 0; i < portfolioItems.length; i++) {
    var itemCategory = portfolioItems[i].getAttribute("data-category");

    if (category === "all" || itemCategory === category) {
      portfolioItems[i].classList.remove("hidden");
    } else {
      portfolioItems[i].classList.add("hidden");
    }
  }
}

function handleFilterClick() {
  for (var i = 0; i < filterButtons.length; i++) {
    filterButtons[i].className = normalClasses;
    filterButtons[i].setAttribute("aria-pressed", "false");
  }

  this.className = activeClasses;
  this.setAttribute("aria-pressed", "true");

  filterProjects(this.getAttribute("data-filter"));
}

for (var f = 0; f < filterButtons.length; f++) {
  filterButtons[f].addEventListener("click", handleFilterClick);
}

var track = document.getElementById("testimonials-carousel");
var cards = document.querySelectorAll(".testimonial-card");
var nextButton = document.getElementById("next-testimonial");
var prevButton = document.getElementById("prev-testimonial");
var dotsContainer = document.querySelector(".carousel-indicator").parentElement;

var currentIndex = 0;
var autoPlayTimer;

function cardsPerView() {
  if (window.innerWidth >= 1024) {
    return 3;
  } else if (window.innerWidth >= 640) {
    return 2;
  } else {
    return 1;
  }
}

function lastIndex() {
  return cards.length - cardsPerView();
}

function createDots() {
  dotsContainer.innerHTML = "";

  for (var i = 0; i <= lastIndex(); i++) {
    var dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-indicator w-3 h-3 rounded-full bg-slate-400 dark:bg-slate-600 transition-all duration-300 hover:scale-125 cursor-pointer";
    dot.setAttribute("aria-label", "التوصية " + (i + 1));
    dot.setAttribute("data-index", i);

    dot.addEventListener("click", function () {
      currentIndex = Number(this.getAttribute("data-index"));
      showSlide();
    });

    dotsContainer.appendChild(dot);
  }
}

function showSlide() {
  var move = currentIndex * (100 / cardsPerView());
  track.style.transform = "translateX(" + move + "%)";
  var dots = document.querySelectorAll(".carousel-indicator");
  for (var i = 0; i < dots.length; i++) {
    if (i === currentIndex) {
      dots[i].style.backgroundColor = "var(--color-accent)";
    } else {
      dots[i].style.backgroundColor = "";
    }
  }
}

function nextSlide() {
  if (currentIndex >= lastIndex()) {
    currentIndex = 0;
  } else {
    currentIndex = currentIndex + 1;
  }
  showSlide();
}

function prevSlide() {
  if (currentIndex <= 0) {
    currentIndex = lastIndex();
  } else {
    currentIndex = currentIndex - 1;
  }
  showSlide();
}

nextButton.addEventListener("click", nextSlide);
prevButton.addEventListener("click", prevSlide);
function startAutoPlay() {
  autoPlayTimer = setInterval(nextSlide, 5000);
}
function stopAutoPlay() {
  clearInterval(autoPlayTimer);
}

track.addEventListener("mouseenter", stopAutoPlay);
track.addEventListener("mouseleave", startAutoPlay);
window.addEventListener("resize", function () {
  if (currentIndex > lastIndex()) {
    currentIndex = lastIndex();
  }
  createDots();
  showSlide();
});

createDots();
showSlide();
startAutoPlay();

var settingsButton = document.getElementById("settings-toggle");
var sidebar = document.getElementById("settings-sidebar");
var closeButton = document.getElementById("close-settings");
var resetButton = document.getElementById("reset-settings");
var colorsGrid = document.getElementById("theme-colors-grid");
var fontButtons = document.querySelectorAll(".font-option");

function openSidebar() {
  sidebar.classList.remove("translate-x-full");
  sidebar.setAttribute("aria-hidden", "false");
  settingsButton.setAttribute("aria-expanded", "true");
  settingsButton.style.transform = "translate(-20rem, -50%)";
}

function closeSidebar() {
  sidebar.classList.add("translate-x-full");
  sidebar.setAttribute("aria-hidden", "true");
  settingsButton.setAttribute("aria-expanded", "false");
  settingsButton.style.transform = "translateY(-50%)";
}

settingsButton.addEventListener("click", function () {
  if (sidebar.classList.contains("translate-x-full")) {
    openSidebar();
  } else {
    closeSidebar();
  }
});
closeButton.addEventListener("click", closeSidebar);

var colors = [
  { name: "Indigo", primary: "#4dc0cb", secondary: "#9c32c3", accent: "#ec4899" },
  { name: "Emerald", primary: "#b91064", secondary: "#b81492", accent: "#d40688" },
  { name: "Rose", primary: "#f43f5e", secondary: "#ec4899", accent: "#f97316" },
  { name: "Orange", primary: "#f97316", secondary: "#f59e0b", accent: "#ef4444" },
  { name: "Blue", primary: "#3b82f6", secondary: "#06b6d4", accent: "#6366f1" },
  { name: "Teal", primary: "#14b8a6", secondary: "#10b981", accent: "#3b82f6" },
  { name: "Violet", primary: "#8b5cf6", secondary: "#d946ef", accent: "#ec4899" },
  { name: "Amber", primary: "#e9f50b", secondary: "#f9d716", accent: "#efe644" }
];

function applyColor(index) {
  var c = colors[index];

  html.style.setProperty("--color-primary", c.primary);
  html.style.setProperty("--color-secondary", c.secondary);
  html.style.setProperty("--color-accent", c.accent);

  var swatches = colorsGrid.querySelectorAll("button");
  for (var i = 0; i < swatches.length; i++) {
    if (i === index) {
      swatches[i].style.outline = "3px solid " + c.primary;
      swatches[i].style.outlineOffset = "2px";
    } else {
      swatches[i].style.outline = "none";
    }
  }

  localStorage.setItem("colorIndex", index);
}

function createColorButtons() {
  for (var i = 0; i < colors.length; i++) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("aria-label", "لون " + colors[i].name);
    btn.setAttribute("data-index", i);
    btn.style.height = "48px";
    btn.style.borderRadius = "12px";
    btn.style.background =
      "linear-gradient(135deg, " + colors[i].primary + ", " + colors[i].secondary + ", " + colors[i].accent + ")";

    btn.addEventListener("click", function () {
      applyColor(Number(this.getAttribute("data-index")));
    });

    colorsGrid.appendChild(btn);
  }
}

function applyFont(fontName) {
  document.body.classList.remove("font-alexandria");
  document.body.classList.remove("font-tajawal");
  document.body.classList.remove("font-cairo");
  document.body.classList.add("font-" + fontName);

  for (var i = 0; i < fontButtons.length; i++) {
    if (fontButtons[i].getAttribute("data-font") === fontName) {
      fontButtons[i].classList.add("active");
      fontButtons[i].style.borderColor = "var(--color-primary)";
      fontButtons[i].setAttribute("aria-checked", "true");
    } else {
      fontButtons[i].classList.remove("active");
      fontButtons[i].style.borderColor = "";
      fontButtons[i].setAttribute("aria-checked", "false");
    }
  }

  localStorage.setItem("font", fontName);
}

for (var k = 0; k < fontButtons.length; k++) {
  fontButtons[k].addEventListener("click", function () {
    applyFont(this.getAttribute("data-font"));
  });
}

resetButton.addEventListener("click", function () {
  applyColor(0);
  applyFont("tajawal");
});

createColorButtons();

var savedColor = localStorage.getItem("colorIndex");
if (savedColor !== null) {
  applyColor(Number(savedColor));
} else {
  applyColor(0);
}

var savedFont = localStorage.getItem("font");
if (savedFont !== null) {
  applyFont(savedFont);
} else {
  applyFont("tajawal");
}

var scrollTopButton = document.getElementById("scroll-to-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 400) {
    scrollTopButton.classList.remove("opacity-0");
    scrollTopButton.classList.remove("invisible");
    scrollTopButton.classList.add("opacity-100");
    scrollTopButton.classList.add("visible");
  } else {
    scrollTopButton.classList.add("opacity-0");
    scrollTopButton.classList.add("invisible");
    scrollTopButton.classList.remove("opacity-100");
    scrollTopButton.classList.remove("visible");
  }
});

scrollTopButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
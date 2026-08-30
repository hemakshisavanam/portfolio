const header = document.getElementById("header");
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");
const progress = document.getElementById("scrollProgress");
const profileFrame = document.querySelector(".profile-frame");
const profileImage = document.querySelector(".profile-frame img");

if (profileImage) {
  profileImage.setAttribute("draggable", "false");
  profileImage.setAttribute("aria-hidden", "true");
}

if (profileFrame) {
  profileFrame.addEventListener("contextmenu", event => event.preventDefault());
  profileFrame.addEventListener("dragstart", event => event.preventDefault());
  profileFrame.addEventListener("mousedown", event => {
    if (event.button === 2) event.preventDefault();
  });
}

document.addEventListener("keydown", event => {
  const key = event.key.toLowerCase();
  const modifier = event.ctrlKey || event.metaKey;

  if (modifier && (key === "s" || key === "c" || key === "p" || key === "a")) {
    event.preventDefault();
  }

  if (event.key === "PrintScreen") {
    event.preventDefault();
  }
});

document.addEventListener("copy", event => {
  const selection = window.getSelection();
  if (selection && selection.rangeCount > 0 && profileFrame && profileFrame.contains(selection.anchorNode)) {
    event.preventDefault();
  }
});

menuToggle?.addEventListener("click", () => {
  const open = navbar.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
  menuToggle.innerHTML = open
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});
document.querySelectorAll(".navbar a").forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    if (menuToggle) menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});
const updateScroll = () => {
  const scrollTop = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${height ? (scrollTop / height) * 100 : 0}%`;
  header.classList.toggle("scrolled", scrollTop > 20);
};

window.addEventListener("scroll", updateScroll, { passive: true });
updateScroll();
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".navbar a")];
const setActiveNav = () => {
  const y = window.scrollY + 150;
  let current = sections[0]?.id;
  sections.forEach(section => {
    if (y >= section.offsetTop) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
};

window.addEventListener("scroll", setActiveNav, { passive: true });
setActiveNav();
document.getElementById("year").textContent = new Date().getFullYear();
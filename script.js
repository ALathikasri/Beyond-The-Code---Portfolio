// =====================================================
// BEYOND THE CODE — INTERACTIONS
// =====================================================

// 1. Dark / light theme with saved preference
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const themeLabel = themeToggle.querySelector(".theme-label");

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-theme", isDark);
  themeIcon.textContent = isDark ? "☀" : "☾";
  themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  document.querySelector('meta[name="theme-color"]').setAttribute("content", isDark ? "#171d18" : "#f6f3ec");
}

let savedTheme = "light";
try { savedTheme = localStorage.getItem("lathikasri-theme") || "light"; }
catch (error) { /* The site still works if browser storage is unavailable. */ }
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark-theme") ? "light" : "dark";
  applyTheme(nextTheme);
  try { localStorage.setItem("lathikasri-theme", nextTheme); }
  catch (error) { /* Theme switching remains available for this page session. */ }
});

// 2. Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

// 3. Subtle typing effect
const typedRole = document.getElementById("typedRole");
const roles = ["Aspiring Software Engineer", "AI & Machine Learning Enthusiast", "Frontend Developer in Progress"] ;
let roleIndex = 0;
let characterIndex = roles[0].length;
let deleting = false;

function typeRole() {
  // Respect reduced-motion preferences and keep a readable fallback.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typedRole.textContent = "Aspiring Developer";
    return;
  }

  const currentRole = roles[roleIndex];

  if (!deleting) {
    characterIndex++;
    typedRole.textContent = currentRole.slice(0, characterIndex);

    if (characterIndex >= currentRole.length) {
      deleting = true;
      setTimeout(typeRole, 1500);
      return;
    }
  } else {
    characterIndex--;
    typedRole.textContent = currentRole.slice(0, characterIndex);

    if (characterIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeRole, deleting ? 45 : 85);
}

setTimeout(typeRole, 1800);

// 4. Project category filters
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const filterEmpty = document.getElementById("filterEmpty");
const filterStatus = document.getElementById("filterStatus");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    let visibleCount = 0;

    projectCards.forEach((card) => {
      const categories = card.dataset.category.split(" ");
      const shouldShow = selectedFilter === "all" || categories.includes(selectedFilter);
      card.classList.toggle("is-hidden", !shouldShow);
      if (shouldShow) visibleCount++;
    });

    filterEmpty.hidden = visibleCount !== 0;
    const filterLabel = button.childNodes[0].textContent.trim();
    filterStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "project" : "projects"} for ${filterLabel}.`;
  });
});

// 5. Reveal sections gently as they enter the viewport
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}

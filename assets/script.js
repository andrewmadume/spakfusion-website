// Shared interaction layer for navigation, carousel, animation, FAQ, and forms.
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".main-nav a");
const backToTop = document.querySelector(".back-to-top");

if (menuButton) {
  menuButton.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("menu-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("menu-open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

const slides = document.querySelectorAll(".hero-slide");
let slideIndex = 0;

if (slides.length > 1) {
  setInterval(() => {
    slides[slideIndex].classList.remove("active");
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].classList.add("active");
  }, 4800);
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll("[data-animate]").forEach((element) => observer.observe(element));

document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const isOpen = item.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
});

window.addEventListener("scroll", () => {
  const y = window.scrollY;
  backToTop?.classList.toggle("visible", y > 520);

  document.querySelectorAll(".parallax").forEach((layer) => {
    const depth = Number(layer.dataset.depth || 0.08);
    layer.style.transform = `translateY(${y * depth}px)`;
  });
});

backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const form = document.querySelector(".quote-form");
const formMessage = document.querySelector(".form-message");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const required = ["name", "phone", "email", "service", "details"];
    const missing = required.filter((key) => !String(data.get(key) || "").trim());
    const email = String(data.get("email") || "");

    if (missing.length) {
      formMessage.textContent = "Please complete all required fields before submitting.";
      formMessage.style.color = "#b45309";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formMessage.textContent = "Please enter a valid email address.";
      formMessage.style.color = "#b45309";
      return;
    }

    formMessage.textContent = "Thank you. Your request is ready to send to SpakFusion.";
    formMessage.style.color = "#047857";
    form.reset();
  });
}

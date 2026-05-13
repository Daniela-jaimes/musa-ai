(function () {
  "use strict";

  var nav = document.querySelector(".navbar");
  var toggle = document.querySelector(".nav-toggle");
  var panel = document.querySelector(".nav-panel");
  var yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function setScrolled() {
    if (!nav) return;
    var y = window.scrollY || document.documentElement.scrollTop;
    nav.classList.toggle("is-scrolled", y > 24);
  }

  setScrolled();
  window.addEventListener("scroll", setScrolled, { passive: true });

  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      var next = !open;
      toggle.setAttribute("aria-expanded", String(next));
      toggle.setAttribute("aria-label", next ? "Cerrar menú" : "Abrir menú");
      panel.classList.toggle("is-open", next);
    });

    panel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menú");
        panel.classList.remove("is-open");
      });
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menú");
        panel.classList.remove("is-open");
      }
    });
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function initReveals() {
    var nodes = document.querySelectorAll("[data-reveal]");
    if (!nodes.length) return;

    if (reduceMotion.matches) {
      nodes.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    nodes.forEach(function (el) {
      observer.observe(el);
    });
  }

  initReveals();

  reduceMotion.addEventListener("change", function () {
    document.querySelectorAll("[data-reveal]").forEach(function (el) {
      if (reduceMotion.matches) el.classList.add("is-visible");
    });
  });
  const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");

function musaReply(message) {
  const text = message.toLowerCase();

  if (text.includes("pintura")) {
    return "La pintura puede ser una conversación silenciosa entre color y emoción.";
  }

  if (text.includes("fotografía")) {
    return "La luz siempre cuenta una historia antes que la cámara.";
  }

  if (text.includes("arte")) {
    return "El arte suele empezar cuando alguien se atreve a experimentar.";
  }

  return "Qué interesante... cuéntame más sobre esa idea creativa.";
}

sendBtn.addEventListener("click", () => {
  const message = userInput.value.trim();

  if (!message) return;

  const userMessage = document.createElement("div");
  userMessage.classList.add("message", "user");
  userMessage.textContent = message;

  chatBox.appendChild(userMessage);

  const musaMessage = document.createElement("div");
  musaMessage.classList.add("message", "musa");

  musaMessage.textContent = musaReply(message);

  setTimeout(() => {
    chatBox.appendChild(musaMessage);
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 600);

  userInput.value = "";
});
})();

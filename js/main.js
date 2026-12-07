/* ==========================================================================
   CONFIGURACIÓN GLOBAL - BOLETO CONFIRMADO CAMPAMENTOS
   Actualiza aquí el número de WhatsApp oficial antes de publicar.
   ========================================================================== */
const CONFIG = {
  whatsappNumber: "5210000000000" // Código país + número (sin + ni espacios)
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Menú móvil
  const navbar = document.querySelector(".navbar");
  const navToggle = document.querySelector(".nav-toggle");
  if (navToggle && navbar) {
    navToggle.addEventListener("click", () => {
      navbar.classList.toggle("menu-open");
    });
    navbar.querySelectorAll(".nav-menu a").forEach((a) => {
      a.addEventListener("click", () => navbar.classList.remove("menu-open"));
    });
  }

  // 2. Filtro de categoría en la barra elevada (Todos / Fútbol / Pádel y Tenis)
  const filterButtons = document.querySelectorAll(".filter-tab");
  const campCards = document.querySelectorAll(".camp-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selected = btn.getAttribute("data-filter");
      campCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (selected === "todos" || category === selected) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 3. Enlaces de WhatsApp
  const buildWaUrl = (text) =>
    `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;

  document.querySelectorAll("[data-wa-message]").forEach((el) => {
    el.setAttribute("href", buildWaUrl(el.getAttribute("data-wa-message")));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  // 4. Modal limpio de vista previa (para revisión solo del Inicio sin 404)
  // Cuando conectes las landings internas, quita data-preview-title y pon href="barcelona.html", etc.
  const modal = document.getElementById("previewModal");
  const modalKicker = document.getElementById("modalKicker");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalWaBtn = document.getElementById("modalWaBtn");
  const modalClose = document.getElementById("modalClose");

  const closeModal = () => modal?.classList.remove("open");

  document.querySelectorAll("[data-preview-title]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const title = trigger.getAttribute("data-preview-title");
      const status = trigger.getAttribute("data-preview-status") || "Detalle del programa";
      const desc = trigger.getAttribute("data-preview-desc");

      if (modalKicker) modalKicker.textContent = status;
      if (modalTitle) modalTitle.textContent = title;
      if (modalDesc) modalDesc.textContent = desc;
      if (modalWaBtn) {
        modalWaBtn.setAttribute(
          "href",
          buildWaUrl(`Hola, me interesa información sobre ${title}.`)
        );
      }
      modal?.classList.add("open");
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
});

/* ==========================================================================
   CONFIGURACIÓN GLOBAL - BOLETO CONFIRMADO CAMPAMENTOS
   Actualiza aquí el número de WhatsApp oficial antes de publicar.
   ========================================================================== */
const CONFIG = {
  // Coloca aquí el WhatsApp oficial (código país + número, sin + ni espacios)
  whatsappNumber: "525547000926"
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Menú móvil (compatible con index.html y landings)
  const navbar = document.querySelector(".navbar");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (navToggle && navbar) {
    navToggle.addEventListener("click", () => {
      navbar.classList.toggle("menu-open");
      navLinks?.classList.toggle("open");
    });
    navbar.querySelectorAll(".nav-menu a, .nav-links a").forEach((a) => {
      a.addEventListener("click", () => {
        navbar.classList.remove("menu-open");
        navLinks?.classList.remove("open");
      });
    });
  }

  // 2. Filtro de categoría en index.html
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

  // 3. Enlaces de WhatsApp globales
  const buildWaUrl = (text) =>
    `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;

  document.querySelectorAll("[data-wa-message]").forEach((el) => {
    el.setAttribute("href", buildWaUrl(el.getAttribute("data-wa-message")));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  // 4. Modal "En construcción" para tarjetas pendientes en index.html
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
      if (modalKicker) modalKicker.textContent = "En construcción";
      if (modalTitle) modalTitle.textContent = title;
      if (modalDesc) modalDesc.textContent = "Sección en construcción. Próximamente disponible.";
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

  // 5. Acordeón de Preguntas Frecuentes (landings)
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const icon = btn.querySelector(".faq-icon");
      item.classList.toggle("collapsed");
      if (icon) {
        icon.textContent = item.classList.contains("collapsed") ? "+" : "−";
      }
    });
  });

  // 6. Formulario de cotización -> Envía solicitud estructurada a WhatsApp (landings)
  const leadForm = document.getElementById("campLeadForm");
  if (leadForm) {
    leadForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const campName = leadForm.getAttribute("data-camp-name") || "Campamentos de Verano";
      const nombre = document.getElementById("nombre")?.value.trim() || "";
      const ciudad = document.getElementById("ciudad")?.value.trim() || "";
      const correo = document.getElementById("correo")?.value.trim() || "";
      const telefono = document.getElementById("telefono")?.value.trim() || "";
      const opcion = document.getElementById("opcion")?.value.trim() || "Información general";
      const notas = document.getElementById("notas")?.value.trim() || "";

      const lines = [
        `Hola equipo de Boleto Confirmado, me interesa información del campamento:`,
        `*Programa:* ${campName}`,
        `*Nombre:* ${nombre}`,
        `*Ciudad/País:* ${ciudad}`,
        `*Correo:* ${correo}`,
        `*Teléfono:* ${telefono}`,
        `*Opción de interés:* ${opcion}`
      ];
      if (notas) {
        lines.push(`*Comentarios:* ${notas}`);
      }

      window.open(buildWaUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
    });
  }
 // 7. Visor fluido para expandir imágenes al dar clic (solo en bloques con foto real)
  const photoTriggers = document.querySelectorAll(
    ".gallery-item.has-photo, .intro-photo-box.has-photo, .bento-location-visual.has-photo"
  );

  if (photoTriggers.length > 0) {
    const lightbox = document.createElement("div");
    lightbox.className = "img-lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.innerHTML = `
      <button type="button" class="img-lightbox-close" aria-label="Cerrar imagen">×</button>
      <img src="" alt="">
      <div class="img-lightbox-caption"></div>
    `;
    document.body.appendChild(lightbox);

    const lbImg = lightbox.querySelector("img");
    const lbCaption = lightbox.querySelector(".img-lightbox-caption");
    const lbClose = lightbox.querySelector(".img-lightbox-close");

    const openLightbox = (src, alt, caption) => {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      lbImg.src = src;
      lbImg.alt = alt;
      lbCaption.textContent = caption;

      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
      document.body.style.overflow = "hidden";

      requestAnimationFrame(() => {
        lightbox.classList.add("open");
      });
    };

    const closeLightbox = () => {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };

    photoTriggers.forEach((box) => {
      box.addEventListener("click", () => {
        const img = box.querySelector("img");
        if (!img) return;
        const title = box.querySelector("strong")?.textContent?.trim();
        openLightbox(img.src, img.alt || "", title || img.alt || "");
      });
    });

    lbClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }
});

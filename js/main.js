/* ============================================================
   Ebanistería Criollo & LC — main.js
   Menú móvil, revelado progresivo, filtros del portafolio,
   lightbox y formulario de cotización por WhatsApp.
   ============================================================ */

(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const WA_NUMBER = "573202924900";
  const WA_BASE = `https://api.whatsapp.com/send?phone=${WA_NUMBER}&text=`;

  /* ---------- Año del footer ---------- */
  $$("#year").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Menú móvil ---------- */
  const menuToggle = $(".menu-toggle");
  const nav = $("#main-nav");

  if (menuToggle && nav) {
    const setMenu = (open) => {
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
    };

    const isOpen = () => menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.addEventListener("click", () => {
      setMenu(!isOpen());
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isOpen()) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 960 && isOpen()) setMenu(false);
    });
  }

  /* ---------- Filtros del portafolio ---------- */
  const grid = $("#collection-grid") || $("#galeria");
  const filterBar = $("#filters");
  const filterStatus = $("#filter-status");
  const filterButtons = filterBar ? $$(".filter", filterBar) : [];
  const galleryItems = grid ? $$(".gallery-item", grid) : [];
  const FILTER_CATS = new Set(["cocinas", "salas", "alcobas", "vestidores", "escaleras"]);

  const normalizeFilter = (value) => {
    const clean = String(value || "").replace(/^#/, "").toLowerCase();
    return FILTER_CATS.has(clean) ? clean : "all";
  };

  const setHash = (filter) => {
    const target = filter === "all" ? location.pathname + location.search : `#${filter}`;
    try {
      history.replaceState(null, "", target);
    } catch (error) {
      /* file:// puede bloquear replaceState; el filtro sigue funcionando. */
    }
  };

  const applyFilter = (value, { scroll = false, updateHash = true } = {}) => {
    if (!filterBar || !galleryItems.length) return;

    const filter = normalizeFilter(value);
    let visible = 0;

    filterButtons.forEach((button) => {
      const active = (button.dataset.filter || "all") === filter;
      button.setAttribute("aria-pressed", String(active));
      button.classList.toggle("is-active", active);
    });

    galleryItems.forEach((item) => {
      const show = filter === "all" || item.dataset.cat === filter;
      item.hidden = !show;
      if (show) visible += 1;
    });

    if (filterStatus) {
      filterStatus.textContent = `Mostrando ${visible} ${visible === 1 ? "proyecto" : "proyectos"}.`;
    }

    if (updateHash) setHash(filter);

    if (scroll && grid) {
      requestAnimationFrame(() => {
        grid.scrollIntoView({ behavior: "auto", block: "start" });
      });
    }
  };

  if (filterBar && galleryItems.length) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        applyFilter(button.dataset.filter || "all");
      });
    });

    const initialHash = normalizeFilter(location.hash);
    if (initialHash !== "all") {
      applyFilter(initialHash, { scroll: true, updateHash: false });
    }

    window.addEventListener("hashchange", () => {
      const target = normalizeFilter(location.hash);
      applyFilter(target, { scroll: true, updateHash: false });
    });
  }

  /* ---------- Lightbox ---------- */
  const lightbox = $("#lightbox");
  const lightboxImg = $("#lightbox-img");
  const lightboxCaption = $("#lightbox-caption");
  const lightboxQuote = $("#lightbox-quote");
  const lightboxClose = lightbox ? $(".lightbox-close", lightbox) : null;
  const lightboxPrev = lightbox ? $(".lightbox-prev", lightbox) : null;
  const lightboxNext = lightbox ? $(".lightbox-next", lightbox) : null;

  if (lightbox && lightboxImg && galleryItems.length) {
    let current = 0;
    let lastTrigger = null;

    const visibleItems = () => galleryItems.filter((item) => !item.hidden);

    const renderSlide = (item) => {
      const source = $("img", item);
      if (!source) return;

      lightboxImg.src = source.currentSrc || source.src;
      lightboxImg.alt = source.alt || "";
      if (source.getAttribute("width")) lightboxImg.setAttribute("width", source.getAttribute("width"));
      if (source.getAttribute("height")) lightboxImg.setAttribute("height", source.getAttribute("height"));

      if (lightboxCaption) lightboxCaption.textContent = item.dataset.caption || source.alt || "";

      if (lightboxQuote) {
        const params = new URLSearchParams();
        if (item.dataset.quote) params.set("tipo", item.dataset.quote);
        if (item.dataset.quoteNote) params.set("nota", item.dataset.quoteNote);
        const query = params.toString();
        lightboxQuote.href = `contacto.html${query ? `?${query}` : ""}#formulario`;
      }
    };

    const openLightbox = (item) => {
      const list = visibleItems();
      current = Math.max(0, list.indexOf(item));
      lastTrigger = item;
      renderSlide(list[current]);

      if (typeof lightbox.showModal === "function") {
        if (!lightbox.open) lightbox.showModal();
      } else {
        lightbox.setAttribute("open", "");
      }

      document.body.classList.add("lightbox-open");
      if (lightboxClose) lightboxClose.focus();
    };

    const closeLightbox = () => {
      if (typeof lightbox.close === "function" && lightbox.open) {
        lightbox.close();
      } else {
        lightbox.removeAttribute("open");
      }
      document.body.classList.remove("lightbox-open");
      if (lastTrigger) lastTrigger.focus();
    };

    const move = (step) => {
      const list = visibleItems();
      if (list.length < 2) return;
      current = (current + step + list.length) % list.length;
      renderSlide(list[current]);
    };

    galleryItems.forEach((item) => {
      item.addEventListener("click", () => openLightbox(item));
    });

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener("click", () => move(-1));
    if (lightboxNext) lightboxNext.addEventListener("click", () => move(1));

    lightbox.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeLightbox();
    });

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (event) => {
      if (!lightbox.open) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        move(-1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        move(1);
      }
    });

    /* Cerrar el lightbox al navegar con el enlace de cotización. */
    if (lightboxQuote) {
      lightboxQuote.addEventListener("click", () => {
        document.body.classList.remove("lightbox-open");
      });
    }
  }

  /* ---------- Formulario de cotización ---------- */
  const form = $("#quote-form");

  if (form) {
    const nameInput = $("#nombre");
    const phoneInput = $("#telefono");
    const typeSelect = $("#tipo");
    const noteInput = $("#mensaje");
    const statusEl = $("#form-status");
    const copyButton = $("#copy-message");

    const fields = [
      { input: nameInput, error: $("#error-nombre") },
      { input: phoneInput, error: $("#error-telefono") },
      { input: typeSelect, error: $("#error-tipo") },
    ];

    const setStatus = (message) => {
      if (statusEl) statusEl.textContent = message;
    };

    const setError = (input, errorEl, message) => {
      if (errorEl) errorEl.textContent = message || "";
      if (!input) return;
      const field = input.closest(".field");
      if (field) field.classList.toggle("field--error", Boolean(message));
      input.setAttribute("aria-invalid", message ? "true" : "false");
    };

    const clearErrors = () => {
      fields.forEach(({ input, error }) => setError(input, error, ""));
    };

    fields.forEach(({ input, error }) => {
      if (!input) return;
      const reset = () => setError(input, error, "");
      input.addEventListener("input", reset);
      input.addEventListener("change", reset);
    });

    const validate = () => {
      clearErrors();
      let firstInvalid = null;

      if (!nameInput || !nameInput.value.trim()) {
        setError(nameInput, $("#error-nombre"), "Escribe tu nombre.");
        firstInvalid = firstInvalid || nameInput;
      }

      if (!typeSelect || !typeSelect.value) {
        setError(typeSelect, $("#error-tipo"), "Selecciona el tipo de proyecto.");
        firstInvalid = firstInvalid || typeSelect;
      }

      const phoneDigits = phoneInput ? phoneInput.value.replace(/\D/g, "") : "";
      if (phoneDigits && phoneDigits.length < 7) {
        setError(phoneInput, $("#error-telefono"), "Revisa el número de teléfono.");
        firstInvalid = firstInvalid || phoneInput;
      }

      if (firstInvalid) {
        firstInvalid.focus();
        setStatus("Revisa los campos marcados para continuar.");
        return false;
      }

      return true;
    };

    const buildMessage = () => {
      const name = nameInput ? nameInput.value.trim() : "";
      const phone = phoneInput ? phoneInput.value.trim() : "";
      const type = typeSelect ? typeSelect.value : "";
      const note = noteInput ? noteInput.value.trim() : "";

      const lines = [`Hola, soy ${name}.`, `Quiero cotizar: ${type}.`];
      if (note) lines.push(note);
      if (phone) lines.push(`Mi teléfono: ${phone}.`);

      return lines.join("\n");
    };

    const openWhatsApp = (message) => {
      const url = WA_BASE + encodeURIComponent(message);
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      link.remove();
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!validate()) return;

      openWhatsApp(buildMessage());
      setStatus("Abrimos WhatsApp en una pestaña nueva. Si no se abrió, revisa el bloqueo de ventanas emergentes.");
    });

    if (copyButton) {
      copyButton.addEventListener("click", async () => {
        if (!validate()) return;

        const message = buildMessage();

        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(message);
          } else {
            const helper = document.createElement("textarea");
            helper.value = message;
            helper.setAttribute("readonly", "");
            helper.style.position = "fixed";
            helper.style.opacity = "0";
            document.body.appendChild(helper);
            helper.select();
            document.execCommand("copy");
            helper.remove();
          }
          setStatus("Mensaje copiado. Puedes pegarlo en WhatsApp o en un correo.");
        } catch (error) {
          setStatus("No pudimos copiar automáticamente. Selecciona el texto y cópialo manualmente.");
        }
      });
    }

    /* Precargar tipo y nota cuando se llega desde el lightbox. */
    const params = new URLSearchParams(location.search);
    const preType = params.get("tipo");
    const preNote = params.get("nota");

    if (preType && typeSelect) {
      const match = Array.from(typeSelect.options).find(
        (option) => option.value.toLowerCase() === preType.toLowerCase()
      );
      if (match) {
        typeSelect.value = match.value;
        setStatus("Tipo de proyecto precargado. Revisa los datos y prepara tu mensaje.");
      }
    }

    if (preNote && noteInput && !noteInput.value) {
      noteInput.value = preNote;
    }
  }

  /* ---------- Revelado progresivo ---------- */
  const revealItems = $$(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (revealItems.length && "IntersectionObserver" in window && !reduceMotion) {
    document.documentElement.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
})();

/* ============================================================
   Ebanistería Criollo & LC — main.js
   Menú móvil, scrollspy, revelado progresivo, lightbox del
   portafolio y formulario de cotización por WhatsApp.
   ============================================================ */

(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const nav = $("#main-nav");
  const menuToggle = $(".menu-toggle");
  const navLinks = $$("#main-nav a[href^='#']");
  const sections = $$("main section[id]");
  const revealItems = $$(".reveal");
  const yearEl = $("#year");
  const header = $("#site-header");

  /* ---------- Año del footer ---------- */
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Header transparente sobre el hero ---------- */
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-top", window.scrollY < 40);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ---------- Menú móvil ---------- */
  const closeMenu = () => {
    if (!nav || !menuToggle) return;
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
    document.body.classList.remove("menu-open");
  };

  const openMenu = () => {
    if (!nav || !menuToggle) return;
    nav.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Cerrar menú");
    document.body.classList.add("menu-open");
    const firstLink = $("a", nav);
    if (firstLink) {
      requestAnimationFrame(() => firstLink.focus());
    }
  };

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.contains("is-open");
      isOpen ? closeMenu() : openMenu();
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => closeMenu());
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        closeMenu();
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 900) closeMenu();
    });

    // Cierra al hacer clic fuera del menú
    document.addEventListener("click", (e) => {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(e.target) || menuToggle.contains(e.target)) return;
      closeMenu();
    });
  }

  /* ---------- Scrollspy: enlace activo según sección visible ---------- */
  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          const hasLink = navLinks.some((link) => link.getAttribute("href") === `#${id}`);
          if (!hasLink) return;
          navLinks.forEach((link) => {
            const active = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("is-active", active);
          });
        });
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );
    sections.forEach((section) => spyObserver.observe(section));
  }

  /* ---------- Revelado progresivo ----------
     La clase reveal-ready solo se añade si este script se ejecuta.
     Si el JavaScript falla, el contenido permanece visible. */
  if (revealItems.length) {
    document.documentElement.classList.add("reveal-ready");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      revealItems.forEach((el) => el.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );
      revealItems.forEach((el) => revealObserver.observe(el));
    }
  }

  /* ---------- Lightbox del portafolio ---------- */
  const lightbox = $("#lightbox");
  const lightboxImg = $("#lightbox-img");
  const lightboxCaption = $("#lightbox-caption");
  const closeBtn = $(".lightbox-close", lightbox || document);
  const prevBtn = $(".lightbox-prev", lightbox || document);
  const nextBtn = $(".lightbox-next", lightbox || document);
  const lightboxQuote = $("#lightbox-quote");
  const galleryItems = $$("[data-lightbox]");
  let currentIndex = 0;
  let lastFocus = null;

  const showImage = (index) => {
    if (!galleryItems.length) return;
    currentIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentIndex];
    const img = $("img", item);
    const caption = item.dataset.caption || img?.alt || "";
    if (lightboxImg && img) {
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt || caption;
    }
    if (lightboxCaption) lightboxCaption.textContent = caption;
    if (lightboxQuote) {
      lightboxQuote.dataset.quote = item.dataset.quote || "";
      lightboxQuote.dataset.quoteNote = item.dataset.quoteNote || "";
    }
  };

  const step = (direction) => {
    if (!galleryItems.length) return;
    let next = currentIndex;
    for (let i = 0; i < galleryItems.length; i += 1) {
      next = (next + direction + galleryItems.length) % galleryItems.length;
      if (!galleryItems[next].hidden) {
        showImage(next);
        return;
      }
    }
  };

  const openLightbox = (index) => {
    if (!lightbox || typeof lightbox.showModal !== "function") return;
    lastFocus = document.activeElement;
    showImage(index);
    lightbox.showModal();
    document.body.classList.add("lightbox-open");
    closeBtn?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.close();
    document.body.classList.remove("lightbox-open");
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus({ preventScroll: true });
    }
  };

  if (lightbox && galleryItems.length) {
    galleryItems.forEach((item, index) => {
      item.addEventListener("click", () => {
        item.focus();
        openLightbox(index);
      });
    });

    closeBtn?.addEventListener("click", closeLightbox);
    prevBtn?.addEventListener("click", () => step(-1));
    nextBtn?.addEventListener("click", () => step(1));

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
      } else if (e.key === "Escape") {
        document.body.classList.remove("lightbox-open");
      }
    });

    lightbox.addEventListener("close", () => {
      document.body.classList.remove("lightbox-open");
      if (lastFocus && typeof lastFocus.focus === "function") {
        lastFocus.focus({ preventScroll: true });
      }
    });
  }

  /* ---------- Colección: filtros por tipo de espacio ---------- */
  const filtersEl = $("#filters");
  const filterStatus = $("#filter-status");
  const collectionItems = $$("[data-lightbox][data-cat]");

  if (filtersEl && collectionItems.length) {
    const filterButtons = $$(".filter", filtersEl);

    const setFilter = (category, updateUrl = true) => {
      const exists =
        category === "all" ||
        collectionItems.some((item) => item.dataset.cat === category);
      const target = exists ? category : "all";
      let visible = 0;

      collectionItems.forEach((item) => {
        const show = target === "all" || item.dataset.cat === target;
        item.hidden = !show;
        if (show) visible += 1;
      });

      filterButtons.forEach((button) => {
        const active = button.dataset.filter === target;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });

      if (filterStatus) {
        filterStatus.textContent = `Mostrando ${visible} ${
          visible === 1 ? "proyecto" : "proyectos"
        }.`;
      }

      if (updateUrl) {
        const hash = target === "all" ? "#colecciones" : `#colecciones/${target}`;
        window.history.replaceState(null, "", hash);
      }
    };

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => setFilter(button.dataset.filter));
    });

    const hashMatch = window.location.hash.match(/^#colecciones(?:\/([a-z-]+))?$/);
    if (hashMatch) {
      setFilter(hashMatch[1] || "all", false);
      if (hashMatch[1]) {
        window.requestAnimationFrame(() => {
          $("#colecciones")?.scrollIntoView();
        });
      }
    }
  }

  /* ---------- Formulario de cotización por WhatsApp ---------- */
  const form = $("#quote-form");
  const statusEl = $("#form-status");
  const WA_NUMBER = "573202924900";
  const WA_BASE = `https://api.whatsapp.com/send?phone=${WA_NUMBER}`;

  const setError = (fieldId, message) => {
    const field = $(`#${fieldId}`);
    const errorEl = $(`#error-${fieldId}`);
    const wrap = field?.closest(".field");
    if (errorEl) errorEl.textContent = message;
    if (wrap) wrap.classList.toggle("field--error", Boolean(message));
    if (field) {
      if (message) field.setAttribute("aria-invalid", "true");
      else field.removeAttribute("aria-invalid");
    }
  };

  const clearErrors = () => {
    ["nombre", "telefono", "tipo"].forEach((id) => setError(id, ""));
    if (statusEl) statusEl.textContent = "";
  };

  const getValues = () => ({
    nombre: $("#nombre")?.value.trim() || "",
    telefono: $("#telefono")?.value.trim() || "",
    tipo: $("#tipo")?.value || "",
    mensaje: $("#mensaje")?.value.trim() || "",
  });

  const buildMessage = (values) => {
    const lines = ["Hola, quiero cotizar un mueble."];
    if (values.tipo) lines.push(`Tipo: ${values.tipo}`);
    if (values.nombre) lines.push(`Nombre: ${values.nombre}`);
    if (values.telefono) lines.push(`Teléfono: ${values.telefono}`);
    if (values.mensaje) lines.push(`Mensaje: ${values.mensaje}`);
    return lines.join("\n");
  };

  const buildUrl = (values) => `${WA_BASE}&text=${encodeURIComponent(buildMessage(values))}`;

  const showFallbackLink = (url, message) => {
    if (!statusEl) return;
    statusEl.textContent = `${message} `;
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Abrir WhatsApp";
    statusEl.append(link);
  };

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      clearErrors();

      const values = getValues();
      let valid = true;

      if (values.nombre.length < 2) {
        setError("nombre", "Por favor escribe tu nombre.");
        valid = false;
      }

      if (values.telefono) {
        const phoneDigits = values.telefono.replace(/\D/g, "");
        if (phoneDigits.length < 7) {
          setError("telefono", "Ingresa un número válido o deja el campo vacío.");
          valid = false;
        }
      }

      if (!values.tipo) {
        setError("tipo", "Selecciona el tipo de proyecto.");
        valid = false;
      }

      if (!valid) {
        if (statusEl) statusEl.textContent = "Revisa los campos marcados para continuar.";
        const firstError = $(".field--error input, .field--error select, .field--error textarea", form);
        firstError?.focus();
        return;
      }

      const url = buildUrl(values);
      if (statusEl) statusEl.textContent = "Abriendo WhatsApp con tu mensaje...";

      const opened = window.open(url, "_blank");
      if (opened) {
        try {
          opened.opener = null;
        } catch (error) {
          // Algunos navegadores no permiten modificar opener; el enlace sigue siendo externo.
        }
        if (statusEl) {
          statusEl.textContent = "Abrimos WhatsApp en otra pestaña. Revisa y envía el mensaje allí. Tus datos siguen en el formulario.";
        }
      } else {
        showFallbackLink(url, "No pudimos abrir WhatsApp automáticamente.");
      }
    });

    const legacyCopy = (text) => {
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.top = "0";
      temp.style.left = "0";
      temp.style.width = "1px";
      temp.style.height = "1px";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.focus();
      temp.select();
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch (error) {
        copied = false;
      }
      temp.remove();
      return copied;
    };

    const copyBtn = $("#copy-message");
    copyBtn?.addEventListener("click", async () => {
      const text = buildMessage(getValues());
      let copied = legacyCopy(text);
      if (!copied && navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(text);
          copied = true;
        } catch (error) {
          copied = false;
        }
      }
      copyBtn.focus();
      if (statusEl) {
        statusEl.textContent = copied
          ? "Mensaje copiado. Pégalo en WhatsApp."
          : "No pudimos copiar el mensaje. Selecciona el texto y cópialo manualmente.";
      }
    });
  }

  /* ---------- Contexto de cotización desde proyectos y servicios ---------- */
  const messageField = $("#mensaje");
  if (messageField) {
    messageField.addEventListener("input", () => {
      messageField.dataset.autofill = "false";
    });
  }

  const applyQuote = (tipo, note) => {
    const select = $("#tipo");
    if (select && tipo) {
      const option = Array.from(select.options).find(
        (item) => item.value === tipo || item.textContent.trim() === tipo
      );
      if (option) select.value = option.value;
    }

    const message = $("#mensaje");
    if (message && note) {
      const isAutofill = message.dataset.autofill === "true";
      if (!message.value.trim() || isAutofill) {
        message.value = note;
        message.dataset.autofill = "true";
      }
    }

    setError("tipo", "");
    if (statusEl) statusEl.textContent = "";
  };

  $$("[data-quote]").forEach((link) => {
    link.addEventListener("click", () => {
      applyQuote(link.dataset.quote || "", link.dataset.quoteNote || "");
    });
  });

  /* ---------- Cotizar desde la foto ampliada ---------- */
  const lightboxQuoteLink = $("#lightbox-quote");
  lightboxQuoteLink?.addEventListener("click", (event) => {
    event.preventDefault();
    applyQuote(
      lightboxQuoteLink.dataset.quote || "",
      lightboxQuoteLink.dataset.quoteNote || ""
    );
    closeLightbox();
    window.setTimeout(() => {
      $("#contacto")?.scrollIntoView();
      $("#nombre")?.focus({ preventScroll: true });
    }, 120);
  });
})();

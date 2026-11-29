"use strict";

document.documentElement.classList.add("js");

const toggle = document.querySelector(".nav-toggle");
const navigation = document.querySelector(".nav-links");

if (toggle && navigation) {
  toggle.addEventListener("click", () => {
    const open = navigation.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation.classList.contains("is-open")) {
      navigation.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
  });
}

const filters = document.querySelector("[data-event-filters]");
const eventGrid = document.querySelector("[data-event-grid]");

if (filters && eventGrid) {
  const chips = Array.from(filters.querySelectorAll("[data-category]"));
  const cards = Array.from(eventGrid.querySelectorAll("[data-event-card]"));
  const search = filters.querySelector("input[type=search]");
  const order = filters.querySelector("select");
  const filterStatus = document.querySelector("[data-filter-status]");
  const empty = document.querySelector("[data-empty]");
  let category = "all";

  function normalize(value) {
    return value.toLocaleLowerCase("vi").normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/đ/g, "d");
  }

  const indexed = cards.map((card) => normalize(card.dataset.search));

  function refresh({ sort = false } = {}) {
    const terms = normalize(search.value).trim().split(/\s+/).filter(Boolean);
    let found = 0;

    cards.forEach((card, index) => {
      const matchesCategory = category === "all" || card.dataset.category === category ||
        (category === "chu-de" && card.dataset.themed === "true");
      const matchesQuery = terms.every((term) => indexed[index].includes(term));
      card.hidden = !(matchesCategory && matchesQuery);
      if (!card.hidden) found += 1;
    });

    if (sort) {
      const ordered = order.value === "guests"
        ? [...cards].sort((first, second) => Number(second.dataset.guests) - Number(first.dataset.guests))
        : cards;
      eventGrid.append(...ordered);
    }

    filterStatus.textContent = found === cards.length
      ? `${cards.length} sự kiện`
      : `${found} / ${cards.length} sự kiện`;
    empty.hidden = found > 0;
  }

  chips.forEach((chip) => chip.addEventListener("click", () => {
    category = chip.dataset.category;
    chips.forEach((item) => item.setAttribute("aria-pressed", String(item === chip)));
    refresh();
  }));
  search.addEventListener("input", () => refresh());
  order.addEventListener("change", () => refresh({ sort: true }));
  empty.querySelector("button").addEventListener("click", () => {
    search.value = "";
    order.value = "featured";
    category = "all";
    chips.forEach((chip) => chip.setAttribute("aria-pressed", String(chip.dataset.category === category)));
    refresh({ sort: true });
    search.focus();
  });
  filters.hidden = false;
  filterStatus.hidden = false;
  refresh();
}

const dialog = document.querySelector("[data-lightbox]");
const galleryLinks = Array.from(document.querySelectorAll("[data-gallery] a"));

if (dialog && galleryLinks.length && typeof dialog.showModal === "function") {
  const image = dialog.querySelector("img");
  const caption = dialog.querySelector("[data-caption]");
  const close = dialog.querySelector("[data-close]");
  const previous = dialog.querySelector("[data-previous]");
  const next = dialog.querySelector("[data-next]");
  let index = 0;
  let opener;
  let drag = null;

  previous.disabled = next.disabled = galleryLinks.length === 1;
  image.draggable = false;
  image.classList.toggle("is-draggable", !next.disabled);

  function show(nextIndex) {
    index = (nextIndex + galleryLinks.length) % galleryLinks.length;
    const link = galleryLinks[index];
    image.src = link.href;
    image.alt = link.querySelector("img").alt;
    caption.textContent = image.alt;
  }

  galleryLinks.forEach((link, position) => link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    show(position);
    dialog.showModal();
    close.focus();
  }));
  close.addEventListener("click", () => dialog.close());
  previous.addEventListener("click", () => show(index - 1));
  next.addEventListener("click", () => show(index + 1));

  image.addEventListener("pointerdown", (event) => {
    if (next.disabled || drag || !event.isPrimary || event.button !== 0) return;
    image.setPointerCapture(event.pointerId);
    drag = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
  });
  image.addEventListener("pointermove", (event) => {
    if (!drag || drag.pointerId !== event.pointerId) return;
    const horizontal = event.clientX - drag.x;
    const vertical = event.clientY - drag.y;
    image.style.transform = Math.abs(horizontal) > Math.abs(vertical)
      ? `translateX(${horizontal}px)`
      : "";
  });
  function resetDrag() {
    if (!drag) return;
    drag = null;
    image.style.removeProperty("transform");
  }
  function finishDrag(event) {
    if (!drag || drag.pointerId !== event.pointerId) return;
    const horizontal = event.clientX - drag.x;
    const vertical = event.clientY - drag.y;
    resetDrag();
    if (event.type !== "pointerup") return;
    if (Math.abs(horizontal) >= 42 && Math.abs(horizontal) > Math.abs(vertical) * 1.25) {
      show(index - Math.sign(horizontal));
    }
  }
  image.addEventListener("pointerup", finishDrag);
  image.addEventListener("pointercancel", finishDrag);
  image.addEventListener("lostpointercapture", finishDrag);

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(index - 1);
    if (event.key === "ArrowRight") show(index + 1);
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    resetDrag();
    if (opener) opener.focus();
  });
}

const inquiry = document.querySelector("[data-inquiry]");

if (inquiry) {
  const result = document.querySelector("[data-inquiry-result]");
  const preview = result.querySelector("textarea");
  const email = result.querySelector("[data-email]");
  const copyButton = result.querySelector("[data-copy]");
  const status = result.querySelector("[data-copy-status]");
  const menu = inquiry.elements.namedItem("menu");
  const selectedMenu = new URLSearchParams(location.search).get("goi");

  if (Array.from(menu.options).some((option) => option.value === selectedMenu)) {
    menu.value = selectedMenu;
  }

  function draft() {
    const fields = new FormData(inquiry);
    const get = (name) => String(fields.get(name) || "").trim();
    const date = get("date").split("-").reverse().join("/");
    const service = menu.value ? menu.selectedOptions[0].textContent.trim() : "";
    const lines = [
      "Tôi muốn được tư vấn tiệc lưu động với thông tin sau.",
      `Tên liên hệ: ${get("name")}`,
      get("event") && `Loại sự kiện: ${get("event")}`,
      date && `Ngày dự kiến: ${date}`,
      `Địa điểm: ${get("venue")}`,
      `Số khách: ${get("guests")}`,
      service && `Thực đơn quan tâm: ${service}`,
      get("notes") && `Yêu cầu khác: ${get("notes")}`,
      "Cảm ơn TH Catering."
    ];
    return "Chào TH Catering,\n\n" + lines.filter(Boolean).join("\n");
  }

  inquiry.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = inquiry.elements.namedItem("name");
    const venue = inquiry.elements.namedItem("venue");
    if (!name.value.trim() || !venue.value.trim()) {
      const control = !name.value.trim() ? name : venue;
      control.setCustomValidity("Vui lòng điền thông tin.");
      control.reportValidity();
      return;
    }
    const message = draft();
    const [recipient] = email.href.split("?");
    email.href = `${recipient}?subject=${encodeURIComponent("Yêu cầu tư vấn tiệc TH Catering")}&body=${encodeURIComponent(message)}`;
    preview.value = message;
    result.hidden = false;
    status.textContent = "";
    preview.focus();
  });

  inquiry.addEventListener("input", (event) => {
    if (typeof event.target.setCustomValidity === "function") event.target.setCustomValidity("");
    result.hidden = true;
  });

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(preview.value);
      status.textContent = "Đã sao chép. Bạn có thể dán nội dung vào Zalo.";
    } catch {
      preview.focus();
      preview.select();
      status.textContent = "Nội dung đã được chọn. Bạn có thể sao chép bằng phím tắt hoặc menu của thiết bị.";
    }
  });
  inquiry.hidden = false;
}

const heroCarousel = document.querySelector("[data-hero-carousel]");

if (heroCarousel) {
  const track = heroCarousel.querySelector("[data-hero-track]");
  const controls = heroCarousel.querySelector("[data-hero-controls]");
  const status = heroCarousel.querySelector("[data-hero-status]");
  const slides = Array.from(track.children);
  const dots = Array.from(controls.querySelectorAll("[data-hero-index]"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let active = 0;
  let drag = null;

  function nearestSlide() {
    return Math.min(slides.length - 1, Math.max(0, Math.round(track.scrollLeft / track.clientWidth)));
  }

  function syncHero() {
    const index = nearestSlide();
    if (index === active) return;
    dots[active].removeAttribute("aria-current");
    active = index;
    dots[active].setAttribute("aria-current", "true");
    status.textContent = `Ảnh ${active + 1} trên ${slides.length}. ${slides[active].querySelector("figcaption").textContent}`;
  }

  function showHero(index) {
    const wrapped = (index + slides.length) % slides.length;
    const behavior = reducedMotion.matches || wrapped !== index ? "auto" : "smooth";
    track.scrollTo({ left: slides[wrapped].offsetLeft, behavior });
  }

  track.addEventListener("scroll", syncHero, { passive: true });
  controls.querySelectorAll("[data-hero-step]").forEach((button) => button.addEventListener("click", () => {
    showHero(nearestSlide() + Number(button.dataset.heroStep));
  }));
  dots.forEach((button) => button.addEventListener("click", () => showHero(Number(button.dataset.heroIndex))));

  track.addEventListener("keydown", (event) => {
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!direction) return;
    event.preventDefault();
    showHero(nearestSlide() + direction);
  });

  track.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    track.setPointerCapture(event.pointerId);
    drag = { pointerId: event.pointerId, x: event.clientX, scroll: track.scrollLeft, index: nearestSlide() };
    track.classList.add("is-dragging");
  });
  track.addEventListener("pointermove", (event) => {
    if (!drag || drag.pointerId !== event.pointerId) return;
    track.scrollLeft = drag.scroll + drag.x - event.clientX;
  });
  function finishDrag(event) {
    if (!drag || drag.pointerId !== event.pointerId) return;
    const distance = event.type === "pointerup" ? drag.x - event.clientX : 0;
    const step = Math.abs(distance) >= 35 ? Math.sign(distance) : 0;
    const target = Math.max(0, Math.min(slides.length - 1, drag.index + step));
    drag = null;
    track.classList.remove("is-dragging");
    showHero(target);
  }
  track.addEventListener("pointerup", finishDrag);
  track.addEventListener("pointercancel", finishDrag);
  track.addEventListener("lostpointercapture", finishDrag);
  controls.hidden = false;
}

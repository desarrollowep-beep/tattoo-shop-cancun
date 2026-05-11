// Caribe Tattoos - interactions without frameworks.
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");
const body = document.body;

function closeMenu() {
    menuToggle.classList.remove("is-open");
    navMenu.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
}

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.classList.toggle("is-open");
        navMenu.classList.toggle("is-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", closeMenu);
    });
}

// Reveal animations when sections enter the viewport.
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.14 });

    revealItems.forEach((item) => revealObserver.observe(item));
} else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Gallery modal.
const modal = document.querySelector("#gallery-modal");
const modalImage = document.querySelector("#modal-image");
const modalClose = document.querySelector(".modal-close");
const galleryItems = document.querySelectorAll(".gallery-item");

function openModal(src, alt) {
    modalImage.src = src;
    modalImage.alt = alt;
    modal.hidden = false;
    body.style.overflow = "hidden";
    modalClose.focus();
}

function closeModal() {
    modal.hidden = true;
    modalImage.src = "";
    body.style.overflow = "";
}

galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
        const img = item.querySelector("img");
        openModal(item.dataset.full, img.alt);
    });
});

if (modal && modalClose) {
    modalClose.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !modal.hidden) {
            closeModal();
        }
    });
}

// Testimonials slider.
const sliderTrack = document.querySelector(".slider-track");
const slides = Array.from(document.querySelectorAll(".testimonial-card"));
const prevButton = document.querySelector('[data-slider="prev"]');
const nextButton = document.querySelector('[data-slider="next"]');
const dotsContainer = document.querySelector(".slider-dots");
let currentSlide = 0;
let sliderTimer;

function buildDots() {
    slides.forEach((_, index) => {
        const dot = document.createElement("button");
        dot.className = "slider-dot";
        dot.type = "button";
        dot.setAttribute("aria-label", `Ir al testimonio ${index + 1}`);
        dot.addEventListener("click", () => showSlide(index));
        dotsContainer.appendChild(dot);
    });
}

function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

    slides.forEach((slide, slideIndex) => {
        slide.classList.toggle("is-active", slideIndex === currentSlide);
        slide.setAttribute("aria-hidden", String(slideIndex !== currentSlide));
    });

    document.querySelectorAll(".slider-dot").forEach((dot, dotIndex) => {
        dot.classList.toggle("is-active", dotIndex === currentSlide);
    });

    restartSliderTimer();
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function restartSliderTimer() {
    window.clearInterval(sliderTimer);
    sliderTimer = window.setInterval(nextSlide, 6500);
}

if (sliderTrack && slides.length && dotsContainer) {
    buildDots();
    showSlide(0);

    prevButton.addEventListener("click", () => showSlide(currentSlide - 1));
    nextButton.addEventListener("click", nextSlide);
}

// WhatsApp form.
const contactForm = document.querySelector("#contact-form");
const quickForm = document.querySelector("#quick-form");
const whatsAppNumber = "529980000000";

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const phone = document.querySelector("#phone").value.trim();
        const message = document.querySelector("#message").value.trim();

        const text = `Hola Caribe Tattoos, soy ${name}. Mi WhatsApp es ${phone}. Quiero agendar una cita. Idea: ${message}`;
        const url = `https://wa.me/${whatsAppNumber}?text=${encodeURIComponent(text)}`;

        window.open(url, "_blank", "noopener,noreferrer");
    });
}

if (quickForm) {
    quickForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = quickForm.elements.quickName.value.trim();
        const phone = quickForm.elements.quickPhone.value.trim();
        const text = `Hola Caribe Tattoos, soy ${name}. Mi WhatsApp es ${phone}. Quiero agendar una consulta para un tatuaje.`;
        const url = `https://wa.me/${whatsAppNumber}?text=${encodeURIComponent(text)}`;

        window.open(url, "_blank", "noopener,noreferrer");
    });
}

// Dynamic year in footer.
const year = document.querySelector("#year");

if (year) {
    year.textContent = new Date().getFullYear();
}


/* =========================================================
   SITE ROOT
========================================================= */

function getSiteRoot() {

    const script = document.currentScript || document.querySelector('script[src*="js/main.js"]');

    if (!script) {
        return new URL("./", window.location.href);
    }

    return new URL("../", script.src);

}

const SITE_ROOT = getSiteRoot();

function resolveSiteUrl(path) {

    return new URL(path, SITE_ROOT).href;

}

function hydrateSiteLinks(root = document) {

    root.querySelectorAll("[data-site-link]").forEach(link => {
        link.href = resolveSiteUrl(link.dataset.siteLink);
    });

}

/* =========================================================
   PARTIALS
========================================================= */

async function loadPartial(id, file) {

    const el = document.getElementById(id);

    if (!el) return;

    try {

        const res = await fetch(resolveSiteUrl(file));

        if (!res.ok) {
            throw new Error(res.status);
        }

        const html = await res.text();

        el.innerHTML = html;

        hydrateSiteLinks(el);

    } catch (err) {

        console.error("Partial error:", file, err);

    }
}

/* =========================================================
   MENU (SAFE AFTER LOAD)
========================================================= */

function initMenu() {

    const button = document.getElementById("menu-toggle");
    const nav = document.getElementById("main-nav");

    if (!button || !nav) return;

    button.addEventListener("click", () => {
        nav.classList.toggle("active");
    });

}

/* =========================================================
   COUNTERS
========================================================= */

function animateCounters() {

    const counters = document.querySelectorAll(".counter");

    if (!counters.length) return;

    counters.forEach(counter => {

        const target = +counter.dataset.target;

        let value = 0;

        const step = target / 80;

        const timer = setInterval(() => {

            value += step;

            if (value >= target) {
                value = target;
                clearInterval(timer);
            }

            counter.textContent = Math.floor(value);

        }, 20);

    });

}

/* =========================================================
   REVEAL ON SCROLL
========================================================= */

function revealOnScroll() {

    const items = document.querySelectorAll(
        ".project-card, .service-card, .why-card, .case"
    );

    if (!items.length) return;

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }

        });

    }, {
        threshold: 0.15
    });

    items.forEach(el => observer.observe(el));

}

/* =========================================================
   INIT
========================================================= */

document.addEventListener("DOMContentLoaded", async () => {

    await loadPartial("header", "partials/header.html");
    await loadPartial("footer", "partials/footer.html");

    hydrateSiteLinks();

    initMenu();

    animateCounters();

    revealOnScroll();

});

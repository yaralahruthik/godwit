import "./styles.css";

/** Adds a hairline under the header once the page has scrolled past the hero. */
function trackHeaderScroll(): void {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const update = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
}

trackHeaderScroll();

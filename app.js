(function () {
  // Mobile navigation toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.classList.toggle("hidden");
    });
  }

  // Copy-to-clipboard buttons (email, BibTeX)
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = btn.getAttribute("data-copied-label") || "Copied";
        setTimeout(() => {
          btn.textContent = original;
        }, 1800);
      } catch (_) {
        // Fallback: no-op if clipboard API unavailable
      }
    });
  });
})();

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile navigation toggle
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  // 2. Category filter tabs
  const filterButtons = document.querySelectorAll(".filter-btn");
  const categoryCards = document.querySelectorAll(".category-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      categoryCards.forEach((card) => {
        const match = filter === "all" || card.dataset.group === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // 3. Copy address to clipboard
  const copyBtn = document.getElementById("copyAddressBtn");
  const roadAddress = document.getElementById("roadAddress");
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  }

  if (copyBtn && roadAddress) {
    copyBtn.addEventListener("click", async () => {
      const text = roadAddress.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        showToast("주소가 복사되었습니다.");
      } catch {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        showToast("주소가 복사되었습니다.");
      }
    });
  }

  // 4. Current year in footer
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});

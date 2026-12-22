(function () {
  "use strict";

  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = "shared-header.css";
  document.head.appendChild(stylesheet);

  const currentPage = window.location.pathname.split("/").pop().toLowerCase();
  const activePage =
    currentPage === "academics_cme.html" || currentPage === "college_viewer.html"
      ? "academics_main.html"
      : currentPage || "hometab.html";

  const links = [
    ["Home", "hometab.html"],
    ["History", "history.html"],
    ["Admission", "admission.html"],
    ["Academics", "academics_main.html"],
    ["Career Opportunities", "careers.html"],
    ["Research", "research.html"],
    ["Procurement", "procurement.html"]
  ];

  const linkMarkup = links
    .map(([label, href]) => {
      const active = href === activePage ? " is-active" : "";
      return `<a href="${href}" class="unified-header__link${active}"${active ? ' aria-current="page"' : ""}>${label}</a>`;
    })
    .join("");

  const mobileLinkMarkup = links
    .map(([label, href]) => {
      const active = href === activePage ? " is-active" : "";
      return `<a href="${href}" class="unified-header__link${active}"${active ? ' aria-current="page"' : ""}>${label}</a>`;
    })
    .join("");

  const header = document.createElement("header");
  header.className = "unified-header";
  header.id = "main-header";
  header.innerHTML = `
    <div class="unified-header__inner">
      <a href="hometab.html" class="unified-header__brand" aria-label="ZSCMST Home">
        <img src="https://zscmst.edu.ph/wp-content/uploads/2026/01/logo-1.png" alt="ZSCMST Official Seal" class="unified-header__logo">
        <span>
          <span class="unified-header__name">Zamboanga State College of Marine Sciences and Technology</span>
          <span class="unified-header__tagline">Center of Excellence for Fisheries</span>
        </span>
      </a>
      <nav class="unified-header__nav" aria-label="Main University Navigation">${linkMarkup}</nav>
      <button class="unified-header__toggle" type="button" aria-label="Toggle Navigation Menu" aria-expanded="false" aria-controls="unified-header-mobile">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>
    </div>
    <nav id="unified-header-mobile" class="unified-header__mobile" aria-label="Mobile University Navigation">${mobileLinkMarkup}</nav>
  `;

  document.querySelectorAll("body > header, body > .page-wrapper > header").forEach((oldHeader) => {
    oldHeader.remove();
  });

  document.body.prepend(header);
  document.body.classList.add("unified-header-active");

  const toggle = header.querySelector(".unified-header__toggle");
  const mobileMenu = header.querySelector(".unified-header__mobile");

  toggle.addEventListener("click", function () {
    const open = mobileMenu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  mobileMenu.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      mobileMenu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 1280) {
      mobileMenu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
})();

// Shared header component - edit style.css to change the header design.
(function () {
  "use strict";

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

  const portalMarkup =
    '<a href="https://student.zsmis.ph/student-access" class="unified-header__link unified-header__portal" target="_blank" rel="noopener noreferrer">Student Portal</a>';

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
      <nav class="unified-header__nav" aria-label="Main University Navigation">${linkMarkup}${portalMarkup}</nav>
      <button class="unified-header__toggle" type="button" aria-label="Toggle Navigation Menu" aria-expanded="false" aria-controls="unified-header-mobile">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>
    </div>
    <nav id="unified-header-mobile" class="unified-header__mobile" aria-label="Mobile University Navigation">${mobileLinkMarkup}${portalMarkup}</nav>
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

document.addEventListener('DOMContentLoaded', () => {
      if (window.lucide) {
        lucide.createIcons();
      }
    });

    // 1. Smart-Hiding Header (Hides on scroll down, reveals on scroll up)
    (function () {
      const header = document.getElementById('main-header');
      if (!header) return;

      let lastScrollY = window.scrollY;
      const scrollThreshold = 90;

      window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        if (currentScrollY <= 20) {
          header.classList.remove('header-hidden');
        } else if (currentScrollY > lastScrollY && currentScrollY > scrollThreshold) {
          header.classList.add('header-hidden');
        } else if (currentScrollY < lastScrollY) {
          header.classList.remove('header-hidden');
        }

        lastScrollY = currentScrollY;
      }, { passive: true });
    })();

    // 2. Mobile Navigation Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
    }

    function closeMobileMenu() {
      if (mobileMenu) {
        mobileMenu.classList.add('hidden');
      }
    }

    // 3. Research Projects Status Filter
    function filterResearchProjects(statusFilter) {
      const cards = document.querySelectorAll('#projects-ledger-grid .project-card');
      const btnAll = document.getElementById('filter-proj-all');
      const btnOngoing = document.getElementById('filter-proj-ongoing');
      const btnCompleted = document.getElementById('filter-proj-completed');

      const activeClass = 'px-3.5 py-2 text-xs font-bold uppercase tracking-wider bg-marine-900 text-white transition-colors';
      const inactiveClass = 'px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-marine-900 border-l border-slate-300 transition-colors';

      if (btnAll) btnAll.className = statusFilter === 'all' ? activeClass : inactiveClass;
      if (btnOngoing) btnOngoing.className = statusFilter === 'ongoing' ? activeClass : inactiveClass;
      if (btnCompleted) btnCompleted.className = statusFilter === 'completed' ? activeClass : inactiveClass;

      cards.forEach((card) => {
        const cardStatus = card.getAttribute('data-project-status');
        if (statusFilter === 'all' || cardStatus === statusFilter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    }

   // 4. Article, Program & Photo Carousel Modal Logic
    const modal = document.getElementById('resource-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const modalCarousel = document.getElementById('modal-carousel');
    const modalCarouselImg = document.getElementById('modal-carousel-img');
    const modalCarouselCounter = document.getElementById('modal-carousel-counter');
    const modalCarouselCaption = document.getElementById('modal-carousel-caption');
    const modalCarouselDots = document.getElementById('modal-carousel-dots');

    let currentCarouselImages = [];
    let currentSlideIndex = 0;

    const articleDatabase = {
      mampang: {
        title: 'ZSCMST Conducts Aquaculture-Related Trainings in Brgy. Mampang, Zamboanga City (August 12, 2026)',
        body: 'The Office of the Vice President for Research, Innovation, and Extension conducted a two-day training on Saline-Tolerant Population of Improved Nilotica (SPIN) Tilapia, Fish Diseases and Health Management, and Shrimp Hatchery Production in collaboration with the Local Government of Zamboanga – Office of the City Agriculturist in Brgy. Mampang, Zamboanga City, on July 4–5, 2026.\n\nAttended by fishpond operators from Brgys. Mampang, Manicahan, Vitali, Culianan, and Cawit, the training was conceptualized under the DOST-PCAARRD-funded AACT-SPIN project and the DA-ACEF-funded Upgrading of the Fish Health Diagnostic Laboratory in ZSCMST.',
        caption: 'Photo Credits: Abdullah Diamla (ZSCMST AACT-SPIN Project Staff) and Bonavie Palma (ZC-OCA)',
        images: [
          'https://research.zscmst.edu.ph/wp-content/uploads/2026/08/MT1-2-1024x538.png',
          'https://research.zscmst.edu.ph/wp-content/uploads/2026/08/MT2-3-1024x538.png',
          'https://research.zscmst.edu.ph/wp-content/uploads/2026/08/MT5-1-768x403.png'
        ]
      },
      featured: {
        title: 'ZSCMST Graduate School Earns International Recognition (December 7, 2026)',
        body: `
          <div class="space-y-5">
            <!-- Quick Event Highlights Strip -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-slate-50 border border-slate-200 p-3">
              <div class="flex items-center gap-2">
                <i data-lucide="calendar" class="w-4 h-4 text-marine-600 shrink-0"></i>
                <div>
                  <span class="block text-[10px] font-bold uppercase text-slate-400">Date</span>
                  <span class="text-xs font-bold text-marine-900">Dec 2–4, 2026</span>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <i data-lucide="map-pin" class="w-4 h-4 text-marine-600 shrink-0"></i>
                <div>
                  <span class="block text-[10px] font-bold uppercase text-slate-400">Venue</span>
                  <span class="text-xs font-bold text-marine-900">NVSU, Vizcaya</span>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <i data-lucide="users" class="w-4 h-4 text-marine-600 shrink-0"></i>
                <div>
                  <span class="block text-[10px] font-bold uppercase text-slate-400">Delegates</span>
                  <span class="text-xs font-bold text-marine-900">27 Researchers</span>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <i data-lucide="trophy" class="w-4 h-4 text-gold-600 shrink-0"></i>
                <div>
                  <span class="block text-[10px] font-bold uppercase text-slate-400">Recognition</span>
                  <span class="text-xs font-bold text-marine-900">13 Total Awards</span>
                </div>
              </div>
            </div>

            <!-- Shortened Summary -->
            <div class="space-y-3 text-sm text-slate-700 leading-relaxed">
              <p>
                The ZSCMST Graduate School captured <strong>13 international awards</strong> at the 5th International Conference on Pedagogical Research and Innovations hosted by Nueva Vizcaya State University (NVSU) in Bayombong, Nueva Vizcaya, in partnership with DepEd and institutions from Thailand, Vietnam, Malaysia, Europe, and Hawaii, USA.
              </p>
              <p>
                Guided by the theme <em>“Sparking Synergies: Research and Innovations in Action,”</em> 25 Master in Public Management (MPM) students and two MAED-ALS graduates—led by Dr. Edwin R. de los Reyes and Dr. Melchor B. Brillantes—earned honors across Best Paper and Best Presenter categories.
              </p>
            </div>

            <!-- Best Paper Awardees -->
            <div class="border border-slate-200 border-t-4 border-t-gold-500 bg-white">
              <div class="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <i data-lucide="file-badge" class="w-4 h-4 text-gold-600"></i>
                  <h4 class="font-display font-bold text-xs uppercase tracking-wider text-marine-900">Best Paper Awardees</h4>
                </div>
                <span class="px-2 py-0.5 bg-gold-100 text-marine-950 text-[10px] font-bold uppercase">6 Awards</span>
              </div>
              <ul class="divide-y divide-slate-100 text-xs">
                <li class="px-4 py-2.5 flex items-start justify-between gap-3">
                  <div>
                    <p class="font-bold text-slate-900">Ana Marie P. Cabanting</p>
                    <p class="text-slate-500 mt-0.5">Business Education, Entrepreneurship &amp; Industry-Responsive Programs</p>
                  </div>
                  <span class="px-2 py-0.5 bg-slate-100 text-marine-900 font-bold shrink-0">2nd Place</span>
                </li>
                <li class="px-4 py-2.5 flex items-start justify-between gap-3">
                  <div>
                    <p class="font-bold text-slate-900">Kristine Joy F. Esteban</p>
                    <p class="text-slate-500 mt-0.5">Business Education, Entrepreneurship &amp; Industry-Responsive Programs</p>
                  </div>
                  <span class="px-2 py-0.5 bg-slate-100 text-slate-700 font-bold shrink-0">3rd Place</span>
                </li>
                <li class="px-4 py-2.5 flex items-start justify-between gap-3">
                  <div>
                    <p class="font-bold text-slate-900">Dan Renon S. Pacquiao</p>
                    <p class="text-slate-500 mt-0.5">Innovation Technology &amp; Digital Innovation in Education and Industry</p>
                  </div>
                  <span class="px-2 py-0.5 bg-slate-100 text-slate-700 font-bold shrink-0">3rd Place</span>
                </li>
                <li class="px-4 py-2.5 flex items-start justify-between gap-3">
                  <div>
                    <p class="font-bold text-slate-900">Michael L. Botalon</p>
                    <p class="text-slate-500 mt-0.5">Sustainable Community Development (Track A)</p>
                  </div>
                  <span class="px-2 py-0.5 bg-slate-100 text-marine-900 font-bold shrink-0">2nd Place</span>
                </li>
                <li class="px-4 py-2.5 flex items-start justify-between gap-3">
                  <div>
                    <p class="font-bold text-slate-900">Lloyd Van R. Torres</p>
                    <p class="text-slate-500 mt-0.5">Sustainable Community Development (Track A)</p>
                  </div>
                  <span class="px-2 py-0.5 bg-slate-100 text-slate-700 font-bold shrink-0">3rd Place</span>
                </li>
                <li class="px-4 py-2.5 flex items-start justify-between gap-3">
                  <div>
                    <p class="font-bold text-slate-900">Erika Mae B. Astuto</p>
                    <p class="text-slate-500 mt-0.5">Sustainable Community Development (Track B)</p>
                  </div>
                  <span class="px-2 py-0.5 bg-slate-100 text-slate-700 font-bold shrink-0">3rd Place</span>
                </li>
              </ul>
            </div>

            <!-- Best Presenter Awardees -->
            <div class="border border-slate-200 border-t-4 border-t-marine-600 bg-white">
              <div class="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <i data-lucide="mic" class="w-4 h-4 text-marine-600"></i>
                  <h4 class="font-display font-bold text-xs uppercase tracking-wider text-marine-900">Best Presenter Awardees</h4>
                </div>
                <span class="px-2 py-0.5 bg-marine-100 text-marine-900 text-[10px] font-bold uppercase">7 Awards</span>
              </div>
              <ul class="divide-y divide-slate-100 text-xs">
                <li class="px-4 py-2.5 flex items-start justify-between gap-3">
                  <div>
                    <p class="font-bold text-slate-900">Ana Marie P. Cabanting</p>
                    <p class="text-slate-500 mt-0.5">Business Education, Entrepreneurship &amp; Industry-Responsive Programs</p>
                  </div>
                  <span class="px-2 py-0.5 bg-gold-500 text-marine-950 font-bold shrink-0">1st Place</span>
                </li>
                <li class="px-4 py-2.5 flex items-start justify-between gap-3">
                  <div>
                    <p class="font-bold text-slate-900">JB Daryl V. Pescadera</p>
                    <p class="text-slate-500 mt-0.5">Business Education, Entrepreneurship &amp; Industry-Responsive Programs</p>
                  </div>
                  <span class="px-2 py-0.5 bg-slate-100 text-slate-700 font-bold shrink-0">3rd Place</span>
                </li>
                <li class="px-4 py-2.5 flex items-start justify-between gap-3">
                  <div>
                    <p class="font-bold text-slate-900">Nurmin A. Sulaiman</p>
                    <p class="text-slate-500 mt-0.5">Educational Leadership, Teaching-Learning &amp; Curriculum Innovation (Track B)</p>
                  </div>
                  <span class="px-2 py-0.5 bg-slate-100 text-slate-700 font-bold shrink-0">3rd Place</span>
                </li>
                <li class="px-4 py-2.5 flex items-start justify-between gap-3">
                  <div>
                    <p class="font-bold text-slate-900">Arianna G. Salapuddin</p>
                    <p class="text-slate-500 mt-0.5">Sustainable Community Development (Track A)</p>
                  </div>
                  <span class="px-2 py-0.5 bg-slate-100 text-marine-900 font-bold shrink-0">2nd Place</span>
                </li>
                <li class="px-4 py-2.5 flex items-start justify-between gap-3">
                  <div>
                    <p class="font-bold text-slate-900">Veniel T. Agana</p>
                    <p class="text-slate-500 mt-0.5">Sustainable Community Development (Track A)</p>
                  </div>
                  <span class="px-2 py-0.5 bg-slate-100 text-slate-700 font-bold shrink-0">3rd Place</span>
                </li>
                <li class="px-4 py-2.5 flex items-start justify-between gap-3">
                  <div>
                    <p class="font-bold text-slate-900">Joy Cristine F. Melendrez</p>
                    <p class="text-slate-500 mt-0.5">Sustainable Community Development (Track B)</p>
                  </div>
                  <span class="px-2 py-0.5 bg-slate-100 text-marine-900 font-bold shrink-0">2nd Place</span>
                </li>
                <li class="px-4 py-2.5 flex items-start justify-between gap-3">
                  <div>
                    <p class="font-bold text-slate-900">Marlene Joy C. Perez</p>
                    <p class="text-slate-500 mt-0.5">Sustainable Community Development (Track B)</p>
                  </div>
                  <span class="px-2 py-0.5 bg-slate-100 text-slate-700 font-bold shrink-0">3rd Place</span>
                </li>
              </ul>
            </div>
          </div>
        `,
        caption: 'ZSCMST Graduate School delegation at the 5th International Conference on Pedagogical Research and Innovations (NVSU)',
        images: [
          'https://zscmst.edu.ph/wp-content/uploads/2026/12/viscaya-1024x768.jpg'
        ]
      },
      students: {
        title: 'ZSCMST Students Win Recognition in Graduate School International Research Conference (December 7, 2026)',
        body: 'Student delegates from ZSCMST earned four awards for Best Abstract and Best Oral Presentation at the Graduate School International Research Conference.',
        images: [
          'https://zscmst.edu.ph/wp-content/uploads/2026/12/1-768x576.jpg'
        ]
      },
      scopus: {
        title: 'ZSCMST Recognized Among Top Performing State Colleges in 2026 Scopus Outputs National Ranking (October 6, 2026)',
        body: 'ZSCMST was recognized among the top performing state colleges nationwide in the 2026 Scopus Outputs National Ranking, highlighting institutional research productivity and indexed publications.',
        images: []
      },
      manamo: {
        title: 'ZSCMST Opens MANA Mo 2026 Exhibit Through OVPREI (September 14, 2026)',
        body: 'In celebration of Maritime and Archipelagic Nation Awareness Month (MANA Mo 2026), the Office of the Vice President for Research, Innovation, and Extension opened an exhibit showcasing ZSCMST marine and aquaculture research initiatives.',
        images: []
      },
      enablerex: {
        title: 'EnABLeREx: Call for Proposals for Undergraduate and Graduate Thesis 2026 (January 19, 2026)',
        body: 'The Office of the Vice President for Research, Innovation, and Extension welcomes capsule research proposals from qualified ZSCMST undergraduate and graduate students for 2026 thesis grant support.',
        images: []
      }
    };

    function renderCarouselSlide() {
      if (!currentCarouselImages.length || !modalCarouselImg) return;

      modalCarouselImg.src = currentCarouselImages[currentSlideIndex];

      if (modalCarouselCounter) {
        modalCarouselCounter.textContent = `${currentSlideIndex + 1} / ${currentCarouselImages.length}`;
      }

      if (modalCarouselDots) {
        modalCarouselDots.innerHTML = currentCarouselImages
          .map((_, idx) => {
            const isActive = idx === currentSlideIndex;
            return `<button type="button" onclick="goToCarouselSlide(${idx})" aria-label="Go to photo ${idx + 1}" class="h-2.5 transition-all ${isActive ? 'w-6 bg-marine-900' : 'w-2.5 bg-slate-400 hover:bg-marine-600'}"></button>`;
          })
          .join('');
      }
    }

    function changeCarouselSlide(step) {
      if (!currentCarouselImages.length) return;
      currentSlideIndex = (currentSlideIndex + step + currentCarouselImages.length) % currentCarouselImages.length;
      renderCarouselSlide();
    }

    function goToCarouselSlide(index) {
      currentSlideIndex = index;
      renderCarouselSlide();
    }

    function openArticleModal(articleKey) {
      const entry = articleDatabase[articleKey];
      if (!entry) return;
      openResourceModal(entry.title, entry.body, entry.images || [], entry.caption || '');
    }

    function openResourceModal(title, body, images = [], caption = '') {
      if (!modal || !modalTitle || !modalBody) return;

      modalTitle.textContent = title;
      if (body.trim().startsWith('<')) {
        modalBody.classList.remove('whitespace-pre-line');
        modalBody.innerHTML = body;
      } else {
        modalBody.classList.add('whitespace-pre-line');
        modalBody.textContent = body;
      }

      if (modalCarousel && Array.isArray(images) && images.length > 0) {
        currentCarouselImages = images;
        currentSlideIndex = 0;
        if (modalCarouselCaption) {
          modalCarouselCaption.textContent = caption || 'ZSCMST RIE Documentation';
        }
        modalCarousel.classList.remove('hidden');
        renderCarouselSlide();
      } else if (modalCarousel) {
        currentCarouselImages = [];
        modalCarousel.classList.add('hidden');
      }

      modal.classList.remove('hidden');
      if (window.lucide) {
        lucide.createIcons();
      }
    }

    function closeResourceModal() {
      if (modal) {
        modal.classList.add('hidden');
      }
    }

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeResourceModal();
      });
    }

    // Keyboard Left/Right/Escape support while modal is open
    document.addEventListener('keydown', (e) => {
      if (!modal || modal.classList.contains('hidden')) return;
      if (e.key === 'Escape') closeResourceModal();
      if (e.key === 'ArrowLeft') changeCarouselSlide(-1);
      if (e.key === 'ArrowRight') changeCarouselSlide(1);
    });
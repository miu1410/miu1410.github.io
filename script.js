/* ==========================================================================
   M. MIFTAHUDDIN ZUHRI, S.T. — INTERACTIVE ENGINEERING PORTFOLIO & CV ENGINE
   Features:
   - Bilingual EN / ID instant switch + Obsidian / Alabaster luxury themes
   - Multi-photo chronological field galleries (9 KM 409–410 photos, BSB City, etc.)
   - Interactive 12-Sheet AutoCAD & 3D Blueprint Explorer (Zoom 100/175/240% + Dark Blueprint Invert)
   - Verified 14-Document Certificate Vault with original scan inspection
   - Unified Full-Screen Darkroom Lightbox supporting Projects, CAD Sheets, & Certificates
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_THEME_KEY = "miftahuddin_cv_theme_v6";
  const STORAGE_LANG_KEY = "miftahuddin_cv_lang_v6";

  let currentLang = "en";
  let activeExpFilter = "all";
  let activeProjFilter = "all";
  let activeCertFilter = "all";
  let activeCadGroup = "all";
  let activeCadIdx = 0;
  let cadInverted = false;
  let cardGalleryIndex = {};
  let activeModalProjectId = null;
  let activeModalSlideIdx = 0;

  // Unified Lightbox state (supports any array of { src, caption, title })
  let lightboxItems = [];
  let lightboxIdx = 0;
  let lightboxTitle = "";
  let toastTimer = null;

  function getCurrentDataset() {
    return window.PORTFOLIO_BILINGUAL_DATA[currentLang] || window.PORTFOLIO_BILINGUAL_DATA.en;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const toast = document.getElementById("toast-notice");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("visible");
    }, 2800);
  }

  function renderStaticUiAndProfile(data) {
    const { ui, profile: p } = data;
    document.documentElement.setAttribute("lang", currentLang);
    document.title =
      currentLang === "en"
        ? `${p.name}, S.T. — Junior Civil Engineer | Portfolio & CV`
        : `${p.name}, S.T. — Junior Civil Engineer | Portofolio & CV`;

    document.getElementById("brand-monogram").textContent = p.monogram;
    document.getElementById("brand-short-role").textContent = p.shortRole;
    document.getElementById("nav-profil").textContent = ui.nav.profile;
    document.getElementById("nav-pengalaman").textContent = ui.nav.experience;
    document.getElementById("nav-karya").textContent = ui.nav.projects;
    document.getElementById("nav-pendidikan").textContent = ui.nav.education;
    document.getElementById("nav-keahlian").textContent = ui.nav.skills;
    document.getElementById("nav-kontak").textContent = ui.nav.contact;

    document.getElementById("mnav-profil").textContent = ui.nav.profile;
    document.getElementById("mnav-pengalaman").textContent = ui.nav.experience;
    document.getElementById("mnav-karya").textContent = ui.nav.projects;
    document.getElementById("mnav-pendidikan").textContent = ui.nav.education;
    document.getElementById("mnav-keahlian").textContent = ui.nav.skills;
    document.getElementById("mnav-kontak").textContent = ui.nav.contact;

    document.getElementById("lang-toggle-label").textContent =
      currentLang === "en" ? "EN · ID" : "ID · EN";

    const hdrCvBtn = document.getElementById("download-cv-header-btn");
    const hdrCvLabel = document.getElementById("header-cv-label");
    if (hdrCvBtn) {
      const targetPdf =
        currentLang === "en"
          ? "assets/CV_ATS_ENGLISH_M_Miftahuddin_Zuhri.pdf"
          : "assets/CV_ATS_INDO_M_Miftahuddin_Zuhri.pdf";
      const targetDlName =
        currentLang === "en"
          ? "CV_ATS_ENGLISH_M_Miftahuddin_Zuhri.pdf"
          : "CV_ATS_INDO_M_Miftahuddin_Zuhri.pdf";
      hdrCvBtn.setAttribute("href", targetPdf);
      hdrCvBtn.setAttribute("download", targetDlName);
    }
    if (hdrCvLabel) {
      hdrCvLabel.textContent =
        currentLang === "en" ? "ATS CV · EN (PDF)" : "CV ATS · ID (PDF)";
    }

    const portfolioHref =
      currentLang === "en"
        ? "assets/Engineering_Portfolio_M_Miftahuddin_Zuhri.pdf?v=priv4"
        : "assets/Portofolio_Teknik_Sipil_M_Miftahuddin_Zuhri.pdf?v=priv4";
    const portfolioDl =
      currentLang === "en"
        ? "Engineering_Portfolio_M_Miftahuddin_Zuhri.pdf"
        : "Portofolio_Teknik_Sipil_M_Miftahuddin_Zuhri.pdf";
    const ctaPortfolio = document.getElementById("cta-download-portfolio");
    if (ctaPortfolio) {
      ctaPortfolio.setAttribute("href", portfolioHref);
      ctaPortfolio.setAttribute("download", portfolioDl);
    }
    const ctaPortfolioLbl = document.getElementById("cta-portfolio-label");
    if (ctaPortfolioLbl) {
      ctaPortfolioLbl.textContent =
        currentLang === "en" ? "Portfolio Book · EN (PDF)" : "Buku Portofolio · ID (PDF)";
    }
    const mobPortfolioBtn = document.getElementById("mobile-portfolio-pdf-btn");
    if (mobPortfolioBtn) {
      mobPortfolioBtn.setAttribute("href", portfolioHref);
      mobPortfolioBtn.setAttribute("download", portfolioDl);
    }
    const mobPortfolioLbl = document.getElementById("mobile-portfolio-label");
    if (mobPortfolioLbl) {
      mobPortfolioLbl.textContent =
        currentLang === "en" ? "Portfolio Book · EN (PDF) ↓" : "Buku Portofolio · ID (PDF) ↓";
    }

    const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
    document.getElementById("theme-toggle-label").textContent =
      currentTheme === "dark" ? ui.themeDarkLabel : ui.themeLightLabel;

    document.getElementById("hero-role-label").textContent = ui.heroKicker;
    document.getElementById("hero-headline").innerHTML = p.headlineHtml;
    document.getElementById("hero-summary").textContent = p.summary;
    document.getElementById("cta-explore-label").textContent = ui.ctaExplore;
    const enCvLbl = document.getElementById("cta-download-en-label");
    if (enCvLbl) enCvLbl.textContent = "CV English (PDF)";
    const idCvLbl = document.getElementById("cta-download-id-label");
    if (idCvLbl) idCvLbl.textContent = "CV Indonesia (PDF)";

    const heroImg = document.getElementById("hero-portrait-img");
    if (heroImg && p.heroImage) heroImg.src = p.heroImage;

    document.getElementById("meta-label-name").textContent = ui.metaLabels.nameRole;
    document.getElementById("meta-label-location").textContent = ui.metaLabels.location;
    document.getElementById("meta-label-edu").textContent = ui.metaLabels.education;
    document.getElementById("meta-label-qhse").textContent = ui.metaLabels.qhse;

    document.getElementById("meta-name-role").innerHTML =
      `<span class="meta-stack-primary">${escapeHtml(p.name)}, S.T.</span>` +
      `<span class="meta-stack-sub">${escapeHtml(p.role)}</span>`;
    document.getElementById("meta-location").innerHTML = p.locationSub
      ? `<span class="meta-stack-primary">${escapeHtml(p.location)}</span><span class="meta-stack-sub">${escapeHtml(p.locationSub)}</span>`
      : escapeHtml(p.location);
    document.getElementById("meta-education").innerHTML = p.educationSub
      ? `<span class="meta-stack-primary">${escapeHtml(p.educationShort)}</span><span class="meta-stack-sub">${escapeHtml(p.educationSub)}</span>`
      : escapeHtml(p.educationShort);
    document.getElementById("meta-availability").innerHTML = p.availabilitySub
      ? `<span class="meta-stack-primary">${escapeHtml(p.availability)}</span><span class="meta-stack-sub">${escapeHtml(p.availabilitySub)}</span>`
      : escapeHtml(p.availability);

    document.getElementById("hero-caption-left").textContent = p.heroCaptionLeft;
    document.getElementById("hero-caption-right").textContent = p.heroCaptionRight;

    document.getElementById("exp-section-index").textContent = ui.expSection.index;
    document.getElementById("exp-section-title").innerHTML = ui.expSection.titleHtml;
    document.getElementById("exp-section-subtitle").textContent = ui.expSection.subtitle;
    document.getElementById("exp-filter-all").textContent = ui.expSection.filters.all;
    document.getElementById("exp-filter-work").textContent = ui.expSection.filters.work;
    document.getElementById("exp-filter-research").textContent = ui.expSection.filters.research;

    document.getElementById("proj-section-index").textContent = ui.projSection.index;
    document.getElementById("proj-section-title").innerHTML = ui.projSection.titleHtml;
    document.getElementById("proj-section-subtitle").textContent = ui.projSection.subtitle;
    document.getElementById("proj-filter-all").textContent = ui.projSection.filters.all;
    document.getElementById("proj-filter-geotech").textContent = ui.projSection.filters.geotech;
    document.getElementById("proj-filter-building").textContent = ui.projSection.filters.building;
    document.getElementById("proj-filter-research").textContent = ui.projSection.filters.research;

    // CAD Explorer localized labels
    document.getElementById("cad-kicker").textContent =
      currentLang === "en"
        ? "OFFICIAL FINAL PROJECT WORKING DRAWINGS · 12 SHEETS · SCALE 1:15"
        : "LAMPIRAN GAMBAR KERJA TUGAS AKHIR RESMI · 12 LEMBAR · SKALA 1:15";
    document.getElementById("cad-title").textContent =
      currentLang === "en"
        ? "Interactive AutoCAD & 3D Blueprint Explorer — Series Retaining Basin"
        : "Eksplorasi Interaktif Blueprint AutoCAD & 3D — Bak Berangkai Penahan Banjir";
    document.getElementById("cad-subtitle").textContent =
      currentLang === "en"
        ? "Drawn by M. Miftahuddin Zuhri · Approved by Prof. Dr. H. Slamet Imam Wahyudi, DEA — Civil Engineering UNISSULA"
        : "Digambar oleh M. Miftahuddin Zuhri · Disetujui oleh Prof. Dr. H. Slamet Imam Wahyudi, DEA — Teknik Sipil UNISSULA";
    const cadDl = document.getElementById("cad-download-label");
    if (cadDl) {
      cadDl.textContent =
        currentLang === "en" ? "CAD Drawing Set (PDF) ↓" : "Unduh Lampiran CAD (PDF) ↓";
    }
    document.getElementById("cad-grp-all").textContent =
      currentLang === "en" ? "All (12)" : "Semua (12)";
    document.getElementById("cad-grp-2d").textContent =
      currentLang === "en" ? "2D Force Schemas (01–05)" : "Skema Gaya 2D (01–05)";
    document.getElementById("cad-grp-3d").textContent =
      currentLang === "en" ? "3D Orthographic (06–09)" : "Model 3D Multi-Tampak (06–09)";
    document.getElementById("cad-grp-proc").textContent =
      currentLang === "en" ? "3D Lab Procedure (10–12)" : "3D Prosedur Uji (10–12)";
    document.getElementById("cad-invert-label").textContent = cadInverted
      ? currentLang === "en"
        ? "Paper Mode"
        : "Mode Kertas"
      : currentLang === "en"
        ? "Blueprint Mode"
        : "Mode Blueprint";

    // Education & Verified Certificate Vault labels
    document.getElementById("edu-section-index").textContent = ui.eduSection.index;
    document.getElementById("edu-section-title").innerHTML = ui.eduSection.titleHtml;
    document.getElementById("edu-section-subtitle").textContent = ui.eduSection.subtitle;
    document.getElementById("edu-left-heading").textContent = ui.eduSection.leftHeading;
    document.getElementById("edu-left-tag").textContent = ui.eduSection.leftTag;
    document.getElementById("edu-right-heading").textContent =
      currentLang === "en" ? "Verified Certificate Vault" : "Brankas Sertifikat Terverifikasi";
    document.getElementById("edu-right-tag").textContent =
      currentLang === "en"
        ? "Ordered: AutoCAD 2D → 6 QHSE & ISO Training Certificates → Field & Academic Credentials"
        : "Urutan: AutoCAD 2D → 6 Sertifikat Pelatihan QHSE & ISO → Kerja Praktek & Akademik";
    document.getElementById("cert-filter-all").textContent =
      currentLang === "en" ? "All (15)" : "Semua (15)";
    document.getElementById("cert-filter-qhse").textContent =
      currentLang === "en" ? "QHSE & ISO (6)" : "QHSE & ISO (6)";
    document.getElementById("cert-filter-eng").textContent =
      currentLang === "en" ? "AutoCAD & Engineering (4)" : "AutoCAD & Teknik (4)";
    document.getElementById("cert-filter-acad").textContent =
      currentLang === "en" ? "English & Academic (5)" : "Bahasa & Akademik (5)";

    document.getElementById("skill-section-index").textContent = ui.skillSection.index;
    document.getElementById("skill-section-title").innerHTML = ui.skillSection.titleHtml;
    document.getElementById("skill-section-subtitle").textContent = ui.skillSection.subtitle;
    document.getElementById("lang-strip-label").textContent = ui.skillSection.langLabel;
    const langStripNote = document.getElementById("lang-strip-note");
    if (langStripNote) langStripNote.textContent = "";

    document.getElementById("contact-section-index").textContent = ui.contactSection.index;
    document.getElementById("contact-section-title").innerHTML = ui.contactSection.titleHtml;
    document.getElementById("contact-statement").innerHTML = ui.contactSection.statementHtml;
    document.getElementById("contact-lead").textContent = ui.contactSection.lead;
    document.getElementById("contact-email-display").textContent = p.email;
    document.getElementById("copy-email-status").textContent = ui.contactSection.copyBtn;

    document.getElementById("form-heading").textContent = ui.contactSection.formHeading;
    document.getElementById("label-sender-name").textContent = ui.contactSection.formName;
    document.getElementById("sender-name").placeholder = ui.contactSection.formNamePh;
    document.getElementById("label-sender-email").textContent = ui.contactSection.formEmail;
    document.getElementById("sender-email").placeholder = ui.contactSection.formEmailPh;
    document.getElementById("label-sender-subject").textContent = ui.contactSection.formSubject;
    document.getElementById("sender-subject").placeholder = ui.contactSection.formSubjectPh;
    document.getElementById("label-sender-message").textContent = ui.contactSection.formMessage;
    document.getElementById("sender-message").placeholder = ui.contactSection.formMessagePh;
    document.getElementById("form-submit-label").textContent = ui.contactSection.formSubmit;

    document.getElementById("close-case-modal-btn").textContent = ui.modal.close;
    document.getElementById("close-lightbox-btn").textContent = ui.modal.close;
    document.getElementById("modal-open-lightbox-btn").textContent =
      currentLang === "en" ? "⤢ Fullscreen" : "⤢ Layar Penuh";
    document.getElementById("modal-label-client").textContent = ui.modal.clientLabel;
    document.getElementById("modal-label-role").textContent = ui.modal.roleLabel;
    document.getElementById("modal-label-year").textContent = ui.modal.yearLabel;
    document.getElementById("modal-sec1-title").textContent = ui.modal.sec1;
    document.getElementById("modal-sec2-title").textContent = ui.modal.sec2;
    document.getElementById("modal-sec3-title").textContent = ui.modal.sec3;

    document.getElementById("footer-copyright").textContent =
      `© 2026 ${p.name}, S.T.`;
    const bttLbl = document.getElementById("back-to-top-label");
    if (bttLbl) bttLbl.textContent = ui.footerTop;
    else document.getElementById("back-to-top-link").textContent = ui.footerTop;
  }

  function renderMetrics(data) {
    document.getElementById("metrics-container").innerHTML = data.metrics
      .map(
        (m) => `
        <div class="metric-cell">
          <div class="metric-number">${escapeHtml(m.number)}</div>
          <div class="metric-label">${escapeHtml(m.label)}</div>
        </div>`
      )
      .join("");
  }

  function renderExperience(data) {
    const filtered = data.experience.filter((item) =>
      activeExpFilter === "all" ? true : item.type === activeExpFilter
    );
    document.getElementById("experience-list").innerHTML = filtered
      .map(
        (exp) => `
        <article class="ledger-row reveal is-visible">
          <div class="ledger-meta">
            <span class="ledger-period">${escapeHtml(exp.period)}</span>
            <span class="ledger-location">${escapeHtml(exp.location)}</span>
            <span class="ledger-type-tag">${escapeHtml(exp.typeLabel)}</span>
          </div>
          <div class="ledger-content">
            <div class="ledger-role-header">
              <h3 class="ledger-role">${escapeHtml(exp.role)}</h3>
              <span class="ledger-company">${escapeHtml(exp.company)}</span>
            </div>
            ${
              exp.projectTitle
                ? `<div class="ledger-project-name">${escapeHtml(exp.projectTitle)}</div>`
                : ""
            }
            <ul class="ledger-highlights">
              ${exp.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
            <div class="tag-cluster">
              ${exp.tags.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
            </div>
            ${
              exp.externalUrl
                ? `<div class="ledger-ext-wrap">
                    <a
                      href="${escapeHtml(exp.externalUrl)}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="journal-link-btn"
                    >${escapeHtml(exp.externalLabel || "Published Paper ↗")}</a>
                  </div>`
                : ""
            }
          </div>
        </article>`
      )
      .join("");
  }

  function renderProjects(data) {
    const grid = document.getElementById("projects-grid");
    const caseBtnText = data.ui.projSection.caseBtn;
    const photosLabel = data.ui.photosBadge || "Photos";
    const zoomText = currentLang === "en" ? "⤢ Zoom" : "⤢ Perbesar";
    const filtered = data.projects.filter((proj) =>
      activeProjFilter === "all" ? true : proj.category === activeProjFilter
    );

    grid.innerHTML = filtered
      .map((proj) => {
        const gallery =
          proj.gallery && proj.gallery.length
            ? proj.gallery
            : [{ src: proj.image, caption: proj.title }];
        const activeIdx = Math.min(cardGalleryIndex[proj.id] || 0, gallery.length - 1);
        const activePhoto = gallery[activeIdx];

        const thumbsHtml =
          gallery.length > 1
            ? `
          <div class="card-thumb-strip" role="group" aria-label="Project photo gallery">
            ${gallery
              .map(
                (g, gIdx) => `
                <button
                  type="button"
                  class="card-thumb-btn ${gIdx === activeIdx ? "active" : ""}"
                  data-card-proj="${escapeHtml(proj.id)}"
                  data-card-slide="${gIdx}"
                  title="${escapeHtml(g.caption)}"
                >
                  <img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.caption)}" loading="lazy" decoding="async" />
                </button>`
              )
              .join("")}
          </div>
          <div class="active-photo-caption">${escapeHtml(activePhoto.caption)}</div>`
            : "";

        const extBtnHtml = proj.externalUrl
          ? `<a
              href="${escapeHtml(proj.externalUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="journal-link-btn"
              id="btn-ext-${escapeHtml(proj.id)}"
            >
              <span>${escapeHtml(proj.externalLabel || "Journal ↗")}</span>
            </a>`
          : "";

        return `
        <article class="project-card reveal is-visible" data-project-id="${escapeHtml(proj.id)}">
          <div class="project-card-top">
            <span class="mono-label">${escapeHtml(proj.index)} / ${escapeHtml(proj.categoryLabel)}</span>
            <span class="mono-label">${escapeHtml(proj.year)}</span>
          </div>
          <div
            class="project-image-wrap ${proj.isDocumentGallery ? 'doc-contain' : ''}"
            role="button"
            tabindex="0"
            data-open-case="${escapeHtml(proj.id)}"
            aria-label="${escapeHtml(proj.title)}"
          >
            <img
              src="${escapeHtml(activePhoto.src)}"
              alt="${escapeHtml(activePhoto.caption)}"
              loading="lazy"
              decoding="async"
            />
            <button
              type="button"
              class="photo-zoom-btn"
              data-zoom-proj="${escapeHtml(proj.id)}"
              data-zoom-slide="${activeIdx}"
              aria-label="${zoomText} ${escapeHtml(proj.title)}"
            >
              ${zoomText}
            </button>
            <span class="gallery-count-pill">${gallery.length} ${escapeHtml(photosLabel)}</span>
          </div>
          ${thumbsHtml}
          <div class="project-title-row">
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
          </div>
          <div class="project-client" style="margin-bottom: 0.65rem;">
            ${escapeHtml(proj.client)}
          </div>
          <p class="project-desc">${escapeHtml(proj.summary)}</p>
          <div class="project-footer">
            <div class="tag-cluster">
              ${proj.tags
                .slice(0, 3)
                .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
                .join("")}
            </div>
            <div class="project-actions-cluster">
              ${extBtnHtml}
              <button
                type="button"
                class="case-study-btn"
                id="btn-case-${escapeHtml(proj.id)}"
                data-open-case="${escapeHtml(proj.id)}"
              >
                <span>${escapeHtml(caseBtnText)}</span>
                <span class="diag-arrow" aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     INTERACTIVE 12-SHEET CAD BLUEPRINT EXPLORER
     ------------------------------------------------------------------------ */
  function getFilteredCadSheets() {
    const sheets = window.CAD_BLUEPRINT_SHEETS || [];
    return activeCadGroup === "all"
      ? sheets
      : sheets.filter((s) => s.group === activeCadGroup);
  }

  function renderCadExplorer() {
    const sheets = getFilteredCadSheets();
    if (!sheets.length) return;
    if (activeCadIdx >= sheets.length) activeCadIdx = 0;
    if (activeCadIdx < 0) activeCadIdx = sheets.length - 1;

    const current = sheets[activeCadIdx];
    const caption = currentLang === "en" ? current.en : current.id;

    const imgEl = document.getElementById("cad-active-img");
    imgEl.src = current.src;
    imgEl.alt = caption;
    document.getElementById("cad-active-caption").textContent = caption;

    document.getElementById("cad-sheet-strip").innerHTML = sheets
      .map(
        (s, idx) => `
        <button
          type="button"
          class="cad-sheet-pill ${idx === activeCadIdx ? "active" : ""}"
          data-cad-idx="${idx}"
          title="${escapeHtml(currentLang === "en" ? s.en : s.id)}"
        >
          ${currentLang === "en" ? "Sheet" : "Lembar"} ${escapeHtml(s.num)}
        </button>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     EDUCATION & 14-DOCUMENT VERIFIED CERTIFICATE VAULT
     ------------------------------------------------------------------------ */
  function renderEducationAndCerts(data) {
    document.getElementById("education-list").innerHTML = data.education
      .map(
        (edu) => `
        <article class="edu-card">
          <span class="mono-label">${escapeHtml(edu.period)}</span>
          <h4 class="edu-degree" style="margin-top: 0.35rem;">${escapeHtml(edu.degree)}</h4>
          <div class="edu-school">${escapeHtml(edu.institution)}</div>
          <p class="edu-detail">${escapeHtml(edu.detail)}</p>
          ${edu.badge ? `<span class="edu-gpa">${escapeHtml(edu.badge)}</span>` : ""}
        </article>`
      )
      .join("");

    const inspectText =
      currentLang === "en" ? "✓ Inspect Original ↗" : "✓ Lihat Sertifikat Asli ↗";
    const filteredCerts = data.certifications.filter((c) =>
      activeCertFilter === "all" ? true : c.cat === activeCertFilter
    );

    document.getElementById("certifications-list").innerHTML = filteredCerts
      .map(
        (cert, cIdx) => `
        <article class="cert-vault-card">
          <div class="cert-card-top">
            <div
              class="cert-thumb-box"
              role="button"
              tabindex="0"
              data-open-cert="${cIdx}"
              title="${escapeHtml(cert.title)}"
            >
              <img src="${escapeHtml(cert.image)}" alt="${escapeHtml(cert.title)}" loading="lazy" decoding="async" />
            </div>
            <div>
              <h4 class="cert-card-title">${escapeHtml(cert.title)}</h4>
              <div class="cert-card-issuer">${escapeHtml(cert.issuer)}</div>
              ${cert.regNo ? `<div class="cert-card-reg">${escapeHtml(cert.regNo)}</div>` : ""}
            </div>
          </div>
          <div class="cert-card-bottom">
            <span class="mono-label">${escapeHtml(cert.year)}</span>
            <button
              type="button"
              class="cert-verify-btn"
              data-open-cert="${cIdx}"
            >
              <span>${inspectText}</span>
            </button>
          </div>
        </article>`
      )
      .join("");
  }

  function renderSkillsAndLanguages(data) {
    document.getElementById("skills-matrix").innerHTML = data.skills
      .map(
        (pillar) => `
        <div class="skill-pillar reveal is-visible">
          <span class="mono-label accent-text">${escapeHtml(pillar.index)}</span>
          <h3 class="pillar-title">${escapeHtml(pillar.title)}</h3>
          <p class="pillar-desc">${escapeHtml(pillar.description)}</p>
          <div class="skill-meter-list">
            ${pillar.items
              .map(
                (s) => `
                <div class="skill-meter-item">
                  <div class="skill-meter-top">
                    <span>${escapeHtml(s.name)}</span>
                    <span class="skill-level-label">${escapeHtml(s.level)}</span>
                  </div>
                  <div class="skill-track" aria-hidden="true">
                    <div class="skill-fill" style="width: ${Number(s.percent)}%;"></div>
                  </div>
                </div>`
              )
              .join("")}
          </div>
        </div>`
      )
      .join("");

    document.getElementById("languages-list").innerHTML = data.languages
      .map(
        (lang) => `
        <div class="language-item">
          <div class="language-name">${escapeHtml(lang.name)}</div>
          <div class="language-fluency">${escapeHtml(lang.fluency)}</div>
        </div>`
      )
      .join("");
  }

  function renderSocials(data) {
    document.getElementById("social-links-list").innerHTML = data.socials
      .map((s, idx) => {
        const isDownload = /\.pdf(\?|$)/i.test(s.url);
        const dlName = s.downloadName || "CV_ATS_ENGLISH_M_Miftahuddin_Zuhri.pdf";
        const attrs = isDownload
          ? `download="${escapeHtml(dlName)}"`
          : `target="_blank" rel="noopener noreferrer"`;
        return `
        <a
          href="${escapeHtml(s.url)}"
          ${attrs}
          class="social-row"
          id="social-link-${idx}"
        >
          <span class="social-row-text">
            <span class="social-row-title">${escapeHtml(s.label)}</span>
            <span class="social-row-sub">${escapeHtml(s.handle)}</span>
          </span>
          <span class="social-row-icon" aria-hidden="true">${isDownload ? "↓" : "↗"}</span>
        </a>`;
      })
      .join("");
  }

  function renderAll() {
    const data = getCurrentDataset();
    renderStaticUiAndProfile(data);
    renderMetrics(data);
    renderExperience(data);
    renderProjects(data);
    renderCadExplorer();
    renderEducationAndCerts(data);
    renderSkillsAndLanguages(data);
    renderSocials(data);
  }

  /* ------------------------------------------------------------------------
     TECHNICAL DOSSIER MODAL & UNIFIED FULLSCREEN DARKROOM LIGHTBOX
     ------------------------------------------------------------------------ */
  function renderModalGallery(project) {
    const gallery =
      project.gallery && project.gallery.length
        ? project.gallery
        : [{ src: project.image, caption: project.title }];
    const idx = Math.min(activeModalSlideIdx, gallery.length - 1);
    const active = gallery[idx];

    const imgEl = document.getElementById("modal-project-img");
    imgEl.src = active.src;
    imgEl.alt = active.caption;

    document.getElementById("modal-photo-caption").textContent = active.caption;
    document.getElementById("modal-photo-counter").textContent = `${idx + 1} / ${gallery.length}`;

    document.getElementById("modal-thumb-strip").innerHTML = gallery
      .map(
        (g, gIdx) => `
        <button
          type="button"
          class="modal-thumb-btn ${gIdx === idx ? "active" : ""}"
          data-modal-slide="${gIdx}"
          title="${escapeHtml(g.caption)}"
        >
          <img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.caption)}" loading="lazy" decoding="async" />
        </button>`
      )
      .join("");
  }

  function openCaseModal(projectId) {
    const data = getCurrentDataset();
    const project = data.projects.find((p) => p.id === projectId);
    if (!project) return;

    activeModalProjectId = projectId;
    activeModalSlideIdx = cardGalleryIndex[projectId] || 0;

    document.getElementById("modal-project-index").textContent =
      `${data.ui.projSection.caseBtn.toUpperCase()} ${project.index} — ${project.categoryLabel.toUpperCase()}`;

    renderModalGallery(project);

    document.getElementById("modal-project-title").textContent = project.title;
    document.getElementById("modal-project-summary").textContent = project.summary;
    document.getElementById("modal-project-client").textContent = project.client;
    document.getElementById("modal-project-role").textContent = project.role;
    document.getElementById("modal-project-year").textContent = project.year;
    document.getElementById("modal-project-challenge").textContent = project.challenge;
    document.getElementById("modal-project-solution").textContent = project.solution;
    document.getElementById("modal-project-impact").textContent = project.impact;

    const extWrap = document.getElementById("modal-external-link-wrap");
    if (extWrap) {
      extWrap.innerHTML = project.externalUrl
        ? `<a
            href="${escapeHtml(project.externalUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="journal-link-btn"
          >${escapeHtml(project.modalExternalLabel || project.externalLabel || "Published Paper ↗")}</a>`
        : "";
    }

    document.getElementById("modal-project-tags").innerHTML = project.tags
      .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
      .join("");

    const modalBackdrop = document.getElementById("case-study-modal");
    const modalBox = modalBackdrop.querySelector(".case-modal");
    if (modalBox) modalBox.scrollTop = 0;
    modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeCaseModal() {
    document.getElementById("case-study-modal").classList.remove("open");
    if (!lightboxItems.length) document.body.style.overflow = "";
    activeModalProjectId = null;
  }

  function renderLightboxSlide() {
    if (!lightboxItems.length) return;
    const len = lightboxItems.length;
    lightboxIdx = ((lightboxIdx % len) + len) % len;
    const slide = lightboxItems[lightboxIdx];

    const imgEl = document.getElementById("lightbox-img");
    imgEl.src = slide.src;
    imgEl.alt = slide.caption;
    document.getElementById("lightbox-counter").textContent = `${lightboxIdx + 1} / ${len}`;
    document.getElementById("lightbox-project-name").textContent = slide.title || lightboxTitle;
    document.getElementById("lightbox-caption").textContent = slide.caption;

    const dlBtn = document.getElementById("lightbox-download-btn");
    if (dlBtn) {
      dlBtn.setAttribute("href", slide.src);
      const cleanName = slide.src.split("?")[0].split("/").pop() || "certificate-protected.jpg";
      dlBtn.setAttribute("download", cleanName);
      dlBtn.textContent = currentLang === "en" ? "↓ Save" : "↓ Unduh";
    }

    document.getElementById("lightbox-prev-btn").style.display = len > 1 ? "inline-flex" : "none";
    document.getElementById("lightbox-next-btn").style.display = len > 1 ? "inline-flex" : "none";
  }

  function openLightboxCollection(items, startIdx, title) {
    if (!items || !items.length) return;
    lightboxItems = items;
    lightboxIdx = Number(startIdx) || 0;
    lightboxTitle = title || "";
    renderLightboxSlide();
    document.getElementById("photo-lightbox").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function openProjectLightbox(projectId, slideIdx) {
    const project = getCurrentDataset().projects.find((p) => p.id === projectId);
    if (!project) return;
    const gallery =
      project.gallery && project.gallery.length
        ? project.gallery
        : [{ src: project.image, caption: project.title }];
    openLightboxCollection(gallery, slideIdx, project.title);
  }

  function closeLightbox() {
    document.getElementById("photo-lightbox").classList.remove("open");
    lightboxItems = [];
    if (!activeModalProjectId) document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    if (!lightboxItems.length) return;
    lightboxIdx += delta;
    renderLightboxSlide();
  }

  /* ------------------------------------------------------------------------
     SCROLL PROGRESS BAR, REVEAL, SPY, THEME & CLOCK
     ------------------------------------------------------------------------ */
  function initScrollProgress() {
    const bar = document.getElementById("scroll-progress-bar");
    if (!bar) return;
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            const docEl = document.documentElement;
            const maxScroll = docEl.scrollHeight - docEl.clientHeight;
            const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
            bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );
    elements.forEach((el) => observer.observe(el));
  }

  function initScrollSpy() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".primary-nav .nav-link");
    if (!("IntersectionObserver" in window)) return;
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const data = getCurrentDataset();
    const label = document.getElementById("theme-toggle-label");
    if (label) {
      label.textContent = theme === "dark" ? data.ui.themeDarkLabel : data.ui.themeLightLabel;
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch (_) {}
  }

  function initPreferences() {
    try {
      const savedLang = localStorage.getItem(STORAGE_LANG_KEY);
      if (savedLang === "en" || savedLang === "id") currentLang = savedLang;
      const savedTheme = localStorage.getItem(STORAGE_THEME_KEY);
      if (savedTheme === "light" || savedTheme === "dark") {
        document.documentElement.setAttribute("data-theme", savedTheme);
      }
    } catch (_) {}
  }

  function scrollToPageTop(e) {
    if (e) e.preventDefault();
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }

  function bindEvents() {
    // Reliable Back to Top & Brand Logo scroll-to-top
    const backToTopBtn = document.getElementById("back-to-top-link");
    if (backToTopBtn) backToTopBtn.addEventListener("click", scrollToPageTop);
    const brandLink = document.getElementById("nav-brand-link");
    if (brandLink) brandLink.addEventListener("click", scrollToPageTop);

    document.getElementById("lang-toggle-btn").addEventListener("click", () => {
      currentLang = currentLang === "en" ? "id" : "en";
      try {
        localStorage.setItem(STORAGE_LANG_KEY, currentLang);
      } catch (_) {}
      renderAll();
      showToast(
        currentLang === "en" ? "Switched to English (ATS CV Edition)" : "Bahasa Indonesia diaktifkan"
      );
    });

    document.getElementById("theme-toggle-btn").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      showToast(next === "dark" ? "Obsidian dark theme active" : "Alabaster light theme active");
    });

    const printCvBtn = document.getElementById("cta-print-cv");
    if (printCvBtn) {
      printCvBtn.addEventListener("click", () => window.print());
    }

    const mobileBtn = document.getElementById("mobile-menu-toggle");
    const mobilePanel = document.getElementById("mobile-nav-panel");
    const closeMobileMenu = () => {
      mobilePanel.classList.remove("open");
      mobileBtn.setAttribute("aria-expanded", "false");
    };
    mobileBtn.addEventListener("click", () => {
      const isOpen = mobilePanel.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
    });
    document.querySelectorAll("#mobile-nav-panel a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });
    document.addEventListener("click", (e) => {
      if (mobilePanel.classList.contains("open") && !e.target.closest("#site-header")) {
        closeMobileMenu();
      }
    });

    // Smooth Sticky-Header-Aware Section Anchor Navigation
    document.querySelectorAll('a[href^="#"]:not(#nav-brand-link)').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const hash = anchor.getAttribute("href");
        if (!hash || hash === "#" || hash === "#top") {
          scrollToPageTop(e);
          return;
        }
        const target = document.querySelector(hash);
        if (!target) return;
        e.preventDefault();
        const headerEl = document.getElementById("site-header");
        const headerOffset = (headerEl ? headerEl.offsetHeight : 64) + 10;
        const targetTop = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset);
        window.scrollTo({ top: targetTop, left: 0, behavior: "smooth" });
      });
    });

    // Experience, Project & Certificate Filters
    document.querySelectorAll("[data-exp-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeExpFilter = btn.getAttribute("data-exp-filter");
        document
          .querySelectorAll("[data-exp-filter]")
          .forEach((b) => b.classList.toggle("active", b === btn));
        renderExperience(getCurrentDataset());
      });
    });

    document.querySelectorAll("[data-proj-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeProjFilter = btn.getAttribute("data-proj-filter");
        document
          .querySelectorAll("[data-proj-filter]")
          .forEach((b) => b.classList.toggle("active", b === btn));
        renderProjects(getCurrentDataset());
      });
    });

    document.querySelectorAll("[data-cert-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCertFilter = btn.getAttribute("data-cert-filter");
        document
          .querySelectorAll("[data-cert-filter]")
          .forEach((b) => b.classList.toggle("active", b === btn));
        renderEducationAndCerts(getCurrentDataset());
      });
    });

    // Certificate Vault Inspection Lightbox (Click + Enter/Space)
    const openCertFromTrigger = (trigger) => {
      const idx = Number(trigger.getAttribute("data-open-cert"));
      const filteredCerts = getCurrentDataset().certifications.filter((c) =>
        activeCertFilter === "all" ? true : c.cat === activeCertFilter
      );
      const items = filteredCerts.map((c) => ({
        src: c.image,
        title: c.title,
        caption: `${c.title} — ${c.issuer} (${c.regNo || c.year})`
      }));
      openLightboxCollection(items, idx);
    };
    document.getElementById("certifications-list").addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-cert]");
      if (trigger) openCertFromTrigger(trigger);
    });
    document.getElementById("certifications-list").addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const trigger = e.target.closest("[data-open-cert]");
      if (trigger) {
        e.preventDefault();
        openCertFromTrigger(trigger);
      }
    });

    // Interactive 12-Sheet CAD Blueprint Explorer Controls
    document.querySelectorAll("[data-cad-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCadGroup = btn.getAttribute("data-cad-group");
        activeCadIdx = 0;
        document
          .querySelectorAll("[data-cad-group]")
          .forEach((b) => b.classList.toggle("active", b === btn));
        renderCadExplorer();
      });
    });

    document.querySelectorAll("[data-cad-zoom]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const z = btn.getAttribute("data-cad-zoom");
        const vp = document.getElementById("cad-viewport");
        vp.setAttribute("data-zoom", z);
        if (z === "100") {
          vp.scrollTop = 0;
          vp.scrollLeft = 0;
        }
        document
          .querySelectorAll("[data-cad-zoom]")
          .forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    document.getElementById("cad-invert-btn").addEventListener("click", () => {
      cadInverted = !cadInverted;
      document.getElementById("cad-viewport").classList.toggle("blueprint-invert", cadInverted);
      renderStaticUiAndProfile(getCurrentDataset());
    });

    document.getElementById("cad-prev-btn").addEventListener("click", () => {
      activeCadIdx -= 1;
      renderCadExplorer();
    });
    document.getElementById("cad-next-btn").addEventListener("click", () => {
      activeCadIdx += 1;
      renderCadExplorer();
    });

    document.getElementById("cad-sheet-strip").addEventListener("click", (e) => {
      const pill = e.target.closest("[data-cad-idx]");
      if (!pill) return;
      activeCadIdx = Number(pill.getAttribute("data-cad-idx"));
      renderCadExplorer();
    });

    const openCadFullscreen = () => {
      const sheets = getFilteredCadSheets();
      const items = sheets.map((s) => ({
        src: s.src,
        title: "UNISSULA Civil Engineering Final Project CAD Set",
        caption: currentLang === "en" ? s.en : s.id
      }));
      openLightboxCollection(items, activeCadIdx);
    };
    document.getElementById("cad-fullscreen-btn").addEventListener("click", openCadFullscreen);
    document.getElementById("cad-active-img").addEventListener("click", () => {
      const vp = document.getElementById("cad-viewport");
      if (!vp || vp.getAttribute("data-zoom") === "100") {
        openCadFullscreen();
      }
    });

    // Project Cards & Case Study Modal (Click + Enter/Space)
    document.getElementById("projects-grid").addEventListener("click", (e) => {
      const zoomBtn = e.target.closest("[data-zoom-proj]");
      if (zoomBtn) {
        e.stopPropagation();
        openProjectLightbox(
          zoomBtn.getAttribute("data-zoom-proj"),
          zoomBtn.getAttribute("data-zoom-slide")
        );
        return;
      }
      const thumbBtn = e.target.closest("[data-card-slide]");
      if (thumbBtn) {
        const pid = thumbBtn.getAttribute("data-card-proj");
        const sIdx = Number(thumbBtn.getAttribute("data-card-slide"));
        cardGalleryIndex[pid] = sIdx;
        renderProjects(getCurrentDataset());
        return;
      }
      const trigger = e.target.closest("[data-open-case]");
      if (trigger) {
        openCaseModal(trigger.getAttribute("data-open-case"));
      }
    });
    document.getElementById("projects-grid").addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const trigger = e.target.closest('[data-open-case][role="button"]');
      if (trigger) {
        e.preventDefault();
        openCaseModal(trigger.getAttribute("data-open-case"));
      }
    });

    document.getElementById("modal-thumb-strip").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-modal-slide]");
      if (!btn || !activeModalProjectId) return;
      activeModalSlideIdx = Number(btn.getAttribute("data-modal-slide"));
      cardGalleryIndex[activeModalProjectId] = activeModalSlideIdx;
      const project = getCurrentDataset().projects.find((p) => p.id === activeModalProjectId);
      if (project) renderModalGallery(project);
    });

    document.getElementById("modal-open-lightbox-btn").addEventListener("click", () => {
      if (activeModalProjectId) openProjectLightbox(activeModalProjectId, activeModalSlideIdx);
    });
    document.getElementById("modal-project-img").addEventListener("click", () => {
      if (activeModalProjectId) openProjectLightbox(activeModalProjectId, activeModalSlideIdx);
    });

    document.getElementById("close-lightbox-btn").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev-btn").addEventListener("click", () => stepLightbox(-1));
    document.getElementById("lightbox-next-btn").addEventListener("click", () => stepLightbox(1));
    document.getElementById("photo-lightbox").addEventListener("click", (e) => {
      if (e.target.id === "photo-lightbox" || e.target.id === "lightbox-stage") closeLightbox();
    });

    // Mobile Touch Swipe Left / Right inside Fullscreen Lightbox
    let touchStartX = 0;
    let touchStartY = 0;
    const lightboxEl = document.getElementById("photo-lightbox");
    lightboxEl.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches && e.touches.length === 1) {
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        }
      },
      { passive: true }
    );
    lightboxEl.addEventListener(
      "touchend",
      (e) => {
        if (!lightboxItems.length || !e.changedTouches || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
          stepLightbox(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );

    document.getElementById("close-case-modal-btn").addEventListener("click", closeCaseModal);
    document.getElementById("case-study-modal").addEventListener("click", (e) => {
      if (e.target.id === "case-study-modal") closeCaseModal();
    });

    document.addEventListener("keydown", (e) => {
      if (lightboxItems.length) {
        if (e.key === "Escape") closeLightbox();
        else if (e.key === "ArrowLeft") stepLightbox(-1);
        else if (e.key === "ArrowRight") stepLightbox(1);
        return;
      }
      if (e.key === "Escape") {
        closeCaseModal();
        closeMobileMenu();
      }
    });

    document.getElementById("copy-email-btn").addEventListener("click", async () => {
      const data = getCurrentDataset();
      const email = data.profile.email;
      const statusBadge = document.getElementById("copy-email-status");
      try {
        await navigator.clipboard.writeText(email);
      } catch (_) {
        const temp = document.createElement("input");
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      statusBadge.textContent = data.ui.contactSection.copiedBtn;
      showToast(currentLang === "en" ? `Copied: ${email}` : `Email disalin: ${email}`);
      setTimeout(() => {
        statusBadge.textContent = getCurrentDataset().ui.contactSection.copyBtn;
      }, 2400);
    });

    document.getElementById("contact-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const formEl = e.target;
      const honeypot = document.getElementById("contact-honeypot");
      if (honeypot && honeypot.value.trim() !== "") {
        formEl.reset();
        return;
      }

      const senderName = document.getElementById("sender-name").value.trim();
      const senderEmail = document.getElementById("sender-email").value.trim();
      const subject = document.getElementById("sender-subject").value.trim();
      const body = document.getElementById("sender-message").value.trim();
      const targetEmail = getCurrentDataset().profile.email;

      const submitBtn = document.getElementById("submit-inquiry-btn");
      const submitLabel = document.getElementById("form-submit-label");
      const statusNote = document.getElementById("form-status-note");
      const originalBtnText = getCurrentDataset().ui.contactSection.formSubmit;

      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) {
        submitLabel.textContent = currentLang === "en" ? "Sending..." : "Mengirim...";
      }
      if (statusNote) {
        statusNote.className = "form-status-note";
        statusNote.textContent =
          currentLang === "en"
            ? "Sending your message directly to M. Miftahuddin Zuhri..."
            : "Mengirim pesan langsung ke email M. Miftahuddin Zuhri...";
      }

      try {
        const web3Key = (window.WEB3FORMS_ACCESS_KEY || "").trim();
        let response;
        if (web3Key) {
          response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify({
              access_key: web3Key,
              name: senderName,
              email: senderEmail,
              subject: `[Portfolio Web] ${subject}`,
              message: body,
              from_name: "Portfolio Website — M. Miftahuddin Zuhri",
              botcheck: ""
            })
          });
        } else {
          response = await fetch(`https://formsubmit.co/ajax/${targetEmail.trim()}`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify({
              name: senderName,
              email: senderEmail,
              subject: subject,
              _subject: `[Portfolio Web] ${subject}`,
              message: body,
              _template: "table",
              _captcha: "false",
              _honey: ""
            })
          });
        }

        const resJson = await response.json().catch(() => ({}));
        const rawMsg = String(resJson.message || "");
        const needsActivation = /needs\s+activation|activate\s+form/i.test(rawMsg);
        const isOk =
          response.ok &&
          (resJson.success === true || resJson.success === "true" || !("success" in resJson));

        if (needsActivation) {
          const actMsg =
            currentLang === "en"
              ? `One-time activation email sent to ${targetEmail}! Open Gmail (check Inbox or Spam) and click "Activate Form" once — after that, every message arrives directly in your inbox.`
              : `Email aktivasi 1 kali baru saja dikirim ke ${targetEmail}! Buka Gmail (cek Inbox atau folder Spam) lalu klik tombol "Activate Form" sekali saja — setelah itu semua pesan langsung masuk otomatis ke Gmail.`;
          if (statusNote) {
            statusNote.className = "form-status-note is-success";
            statusNote.textContent = actMsg;
          }
          showToast(
            currentLang === "en"
              ? "Check Gmail & click 'Activate Form' once ✓"
              : "Cek Gmail & klik 'Activate Form' 1x ✓"
          );
          formEl.reset();
          return;
        }

        if (!isOk) {
          throw new Error(rawMsg || `HTTP ${response.status}`);
        }

        const okMsg =
          currentLang === "en"
            ? `Thank you, ${senderName}! Your message has been sent directly to ${targetEmail}.`
            : `Terima kasih, ${senderName}! Pesan Anda telah terkirim langsung ke ${targetEmail}.`;
        if (statusNote) {
          statusNote.className = "form-status-note is-success";
          statusNote.textContent = okMsg;
        }
        showToast(
          currentLang === "en"
            ? "Message sent directly to inbox ✓"
            : "Pesan berhasil dikirim langsung ✓"
        );
        formEl.reset();
      } catch (err) {
        const detail = err && err.message ? ` (${err.message})` : "";
        if (statusNote) {
          statusNote.className = "form-status-note is-error";
          statusNote.textContent =
            currentLang === "en"
              ? `Could not send message right now${detail}. Please try again in a moment or use WhatsApp / Copy Email on the left.`
              : `Pesan belum dapat terkirim saat ini${detail}. Silakan coba sesaat lagi atau gunakan tombol WhatsApp / Salin Email di sebelah kiri.`;
        }
        showToast(
          currentLang === "en"
            ? "Submission failed — please retry"
            : "Pengiriman gagal — silakan coba lagi"
        );
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = originalBtnText;
      }
    });
  }

  function init() {
    initPreferences();
    renderAll();
    bindEvents();
    initScrollReveal();
    initScrollSpy();
    initScrollProgress();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

(function () {
  "use strict";

  const config = window.LINKTREE_CONFIG;
  if (!config) return;

  const SOCIAL_ICONS = {
    website: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
    youtube: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,
    email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`
  };

  const CARD_ICONS = {
    globe: SOCIAL_ICONS.website,
    vr: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4.5a2 2 0 0 1-1.6-.8l-1.1-1.47a1 1 0 0 0-1.6 0L8.1 17.2a2 2 0 0 1-1.6.8H4a2 2 0 0 1-2-2V8z"></path><circle cx="7.5" cy="11.5" r="1.5"></circle><circle cx="16.5" cy="11.5" r="1.5"></circle></svg>`,
    cube: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>`,
    factory: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path><path d="M17 18h1"></path><path d="M12 18h1"></path><path d="M7 18h1"></path></svg>`,
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`,
    leaf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path></svg>`,
    mail: SOCIAL_ICONS.email,
    file: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`,
    linkedin: SOCIAL_ICONS.linkedin,
    link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>`
  };

  const ARROW_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`;

  const root = document.documentElement;
  const brandLogoEl = document.getElementById("brand-logo");
  const themeToggleBtn = document.getElementById("theme-toggle");
  const shareBtn = document.getElementById("share-btn");
  const toastEl = document.getElementById("toast");

  let activeFilter = "all";
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (brandLogoEl && config.brand) {
      brandLogoEl.src = theme === "light" ? config.brand.logoLight : config.brand.logoDark;
    }
    try {
      localStorage.setItem("graphixeye-linkhub-theme", theme);
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem("graphixeye-linkhub-theme");
    } catch (_) {
      saved = null;
    }
    const initial = saved || config.brand?.defaultTheme || "dark";
    applyTheme(initial);

    themeToggleBtn?.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  function populateBrand() {
    const b = config.brand || {};
    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el && value) el.textContent = value;
    };

    setText("brand-name", b.name);
    setText("brand-tagline", b.tagline);
    setText("brand-bio", b.bio);
    setText("brand-slogan", b.slogan);
    setText("topbar-website-text", b.websiteLabel);
    setText("footer-brand", b.name);
    setText("footer-rights", b.copyrightText);
    setText("footer-year", String(new Date().getFullYear()));

    const topWebsite = document.getElementById("topbar-website");
    if (topWebsite && b.websiteUrl) {
      topWebsite.href = b.websiteUrl;
    }
  }

  function renderSocials() {
    const nav = document.getElementById("socials-nav");
    if (!nav) return;
    nav.innerHTML = "";

    (config.socials || []).forEach((item) => {
      if (!item.url) return;
      const a = document.createElement("a");
      a.className = "social-btn";
      a.href = item.url;
      a.setAttribute("aria-label", item.label || item.platform);
      a.title = item.label || item.platform;
      if (/^https?:/i.test(item.url)) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      a.innerHTML = SOCIAL_ICONS[item.platform] || SOCIAL_ICONS.website;
      nav.appendChild(a);
    });
  }

  function renderFilters() {
    const bar = document.getElementById("filter-bar");
    const groups = config.groups || [];
    if (!bar) return;
    bar.innerHTML = "";

    if (groups.length <= 2) return;

    const allBtn = createFilterPill("all", "All");
    bar.appendChild(allBtn);

    groups.forEach((group) => {
      bar.appendChild(createFilterPill(group.id, group.title));
    });
  }

  function createFilterPill(id, label) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-pill" + (activeFilter === id ? " is-active" : "");
    btn.textContent = label;
    btn.setAttribute("aria-pressed", String(activeFilter === id));
    btn.addEventListener("click", () => {
      activeFilter = id;
      renderFilters();
      renderGroups();
    });
    return btn;
  }

  function renderGroups() {
    const container = document.getElementById("links-container");
    if (!container) return;
    container.innerHTML = "";

    const groups = (config.groups || []).filter(
      (g) => activeFilter === "all" || g.id === activeFilter
    );

    groups.forEach((group) => {
      const section = document.createElement("section");
      section.className = "link-group";
      if (group.title) {
        section.setAttribute("aria-label", group.title);
        const heading = document.createElement("h2");
        heading.className = "group-title";
        heading.textContent = group.title;
        section.appendChild(heading);
      } else {
        section.setAttribute("aria-label", "Links");
      }

      const list = document.createElement("div");
      list.className = "link-list";

      (group.links || []).forEach((link) => {
        const a = document.createElement("a");
        a.className = "link-card" + (link.featured ? " is-featured" : "");
        a.href = link.url;

        if (/^https?:/i.test(link.url)) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }

        const iconWrap = document.createElement("span");
        iconWrap.className = "card-icon";
        iconWrap.innerHTML = CARD_ICONS[link.icon] || CARD_ICONS.link;

        const body = document.createElement("span");
        body.className = "card-body";

        const titleRow = document.createElement("span");
        titleRow.className = "card-title-row";

        const title = document.createElement("span");
        title.className = "card-title";
        title.textContent = link.title;
        titleRow.appendChild(title);

        if (link.badge) {
          const badge = document.createElement("span");
          badge.className = "card-badge";
          badge.textContent = link.badge;
          titleRow.appendChild(badge);
        }

        body.appendChild(titleRow);

        if (link.subtitle) {
          const sub = document.createElement("span");
          sub.className = "card-subtitle";
          sub.style.display = "block";
          sub.textContent = link.subtitle;
          body.appendChild(sub);
        }

        const arrow = document.createElement("span");
        arrow.className = "card-arrow";
        arrow.innerHTML = ARROW_ICON;

        a.appendChild(iconWrap);
        a.appendChild(body);
        a.appendChild(arrow);
        list.appendChild(a);
      });

      section.appendChild(list);
      container.appendChild(section);
    });
  }

  function initShare() {
    shareBtn?.addEventListener("click", async () => {
      const shareData = {
        title: config.brand?.name || document.title,
        text: config.brand?.tagline || "",
        url: window.location.href
      };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (_) {
          // Fall back to clipboard if user cancelled or share failed
        }
      }

      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Link copied to clipboard");
      } catch (_) {
        showToast("Copy URL from your browser address bar");
      }
    });
  }

  initTheme();
  populateBrand();
  renderSocials();
  renderFilters();
  renderGroups();
  initShare();
})();

(() => {
  const header = document.querySelector(".site-header");

  if (header) {
    const progressBar = document.createElement("div");
    progressBar.className = "header-scroll-bar";
    progressBar.setAttribute("aria-hidden", "true");
    header.appendChild(progressBar);

    const syncHeaderMetrics = () => {
      if (window.innerWidth > 768 && !header.classList.contains("is-scrolled")) {
        document.documentElement.style.setProperty(
          "--header-height",
          `${header.offsetHeight}px`
        );
      }
    };

    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      header.classList.toggle("is-scrolled", scrollTop > 12);

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
      header.style.setProperty("--scroll-progress", ratio.toFixed(4));
    };

    syncHeaderMetrics();
    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => {
      syncHeaderMetrics();
      onScroll();
    });

    // Barra de serviços inferior no celular no lugar do header superior
    const existingBar = document.querySelector(".mobile-service-bar");
    if (!existingBar) {
      const desktopLinks = Array.from(header.querySelectorAll(".nav a"));
      const currentPath = (
        window.location.pathname.split("/").pop() || "index.html"
      ).toLowerCase();
      const profilePages = new Set([
        "gabriel.html",
        "susana.html",
        "hubert.html",
        "andrey.html",
        "benjamin.html"
      ]);

      const icons = {
        home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>`,
        sites: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`,
        portfolio: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
        plans: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 2 9 4.5-9 4.5-9-4.5L12 2Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 17.5 9 4.5 9-4.5"/></svg>`,
        quote: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`
      };

      const homeHref = desktopLinks[0]?.getAttribute("href") || "principal.html";
      const navItems = [
        { href: homeHref, label: "Início", icon: icons.home, match: ["index.html", "principal.html", ""] },
        { href: "6.html", label: "Sites", icon: icons.sites, match: ["6.html"] },
        { href: "7.html", label: "Portfólio", icon: icons.portfolio, match: ["7.html", ...profilePages] },
        { href: "8.html", label: "Planos", icon: icons.plans, match: ["8.html"] },
        { href: "9.html", label: "Orçamento", icon: icons.quote, match: ["9.html"], cta: true }
      ];

      const bar = document.createElement("nav");
      bar.className = "mobile-service-bar";
      bar.setAttribute("aria-label", "Barra de serviços");

      navItems.forEach(item => {
        const link = document.createElement("a");
        link.className = `mobile-service-item${item.cta ? " is-cta" : ""}`;
        link.href = item.href;
        link.innerHTML = `${item.icon}<span>${item.label}</span>`;

        const desktopMatch = desktopLinks.find(
          a => a.getAttribute("href") === item.href && a.getAttribute("aria-current") === "page"
        );
        if (desktopMatch || item.match.includes(currentPath)) {
          link.setAttribute("aria-current", "page");
        }

        bar.appendChild(link);
      });

      document.body.appendChild(bar);
    }
  }

  // Rodapé preto estruturado e elegante em todas as páginas
  const footer = document.querySelector(".site-footer");
  if (footer) {
    footer.innerHTML = `
      <div class="footer-shell">
        <div class="footer-grid">
          <div class="footer-brand-col">
            <strong class="footer-brand-name">00brother</strong>
            <p class="footer-tagline">
              Ideias que ganham forma na web. Criação de sites profissionais, sistemas modernos e experiências digitais pensadas para valorizar a sua marca.
            </p>
            <a class="footer-cta" href="9.html">Solicitar orçamento ↗</a>
          </div>

          <div>
            <h3 class="footer-col-title">Navegação</h3>
            <nav class="footer-nav" aria-label="Links do rodapé">
              <a href="principal.html">Início</a>
              <a href="6.html">Sites entregues</a>
              <a href="7.html">Portfólio da equipe</a>
              <a href="8.html">Planos e serviços</a>
              <a href="9.html">Pedir orçamento</a>
            </nav>
          </div>

          <div>
            <h3 class="footer-col-title">Atendimento</h3>
            <div class="footer-contact-list">
              <a class="footer-contact-card" href="mailto:00brotherempresa@gmail.com">
                <span class="footer-contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
                </span>
                <span class="footer-contact-meta">
                  <span class="footer-contact-label">E-mail oficial</span>
                  <span class="footer-contact-value">00brotherempresa@gmail.com</span>
                </span>
              </a>

              <a class="footer-contact-card" href="https://wa.me/5543996350864">
                <span class="footer-contact-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </span>
                <span class="footer-contact-meta">
                  <span class="footer-contact-label">WhatsApp</span>
                  <span class="footer-contact-value">(43) 99635-0864</span>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© 2026 <strong>00brother</strong>. Todos os direitos reservados.</span>
          <span>Estúdio Digital · Desenvolvimento &amp; Design</span>
        </div>
      </div>
    `;
  }

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Animação das seções ao aparecerem na tela.
  if (!reduceMotion && "IntersectionObserver" in window) {
    const items = document.querySelectorAll(
      ".section-head, .card, .team-edit-hint, .band-inner, .form-layout, .project-card"
    );

    items.forEach((item, index) => {
      item.classList.add("scroll-reveal");
      item.style.setProperty(
        "--reveal-delay",
        `${(index % 3) * 90}ms`
      );
    });

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    });

    items.forEach(item => observer.observe(item));
  }
})();

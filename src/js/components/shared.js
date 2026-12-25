/**
 * Shared Header (with mobile overlay) & Footer renderer for static pages.
 */
export function renderSharedChrome() {
  const headerMount = document.getElementById("site-header");
  const footerMount = document.getElementById("site-footer");
  const activePage = document.body.dataset.page || "home";

  const navItems = [
    { key: "home", label: "01/HOME", href: "/" },
    { key: "projects", label: "02/PROJECTS", href: "/projects" },
    { key: "about", label: "03/ABOUT", href: "/about" },
    { key: "contact", label: "04/CONTACT", href: "/contact" },
  ];

  if (headerMount) {
    const desktopLinks = navItems
      .map((item) => {
        const isActive = item.key === activePage;
        const colorClass = isActive
          ? "text-accent"
          : "text-text-primary hover:text-accent";
        return `<a href="${item.href}" class="font-mono text-[12px] leading-[18px] tracking-[0.24px] uppercase transition-colors duration-200 ${colorClass}">${item.label}</a>`;
      })
      .join("");

    const mobileLinks = navItems
      .map((item) => {
        const isActive = item.key === activePage;
        const colorClass = isActive
          ? "text-accent"
          : "text-text-primary hover:text-accent";
        return `<a href="${item.href}" class="font-display text-[32px] font-bold uppercase tracking-[-0.02em] transition-colors duration-200 ${colorClass}">${item.label}</a>`;
      })
      .join("");

    headerMount.innerHTML = `
      <header class="fixed top-0 left-0 right-0 z-50 border-b border-border-subtle bg-bg-primary/90 backdrop-blur-md">
        <div class="mx-auto flex h-[58px] md:h-[68px] w-full max-w-[1440px] items-center justify-between px-6 md:px-16">
          <a href="/" class="font-mono text-[14px] font-bold tracking-[0.04em] uppercase text-accent">NOORTAHIR_</a>

          <nav aria-label="Primary Navigation" class="hidden md:flex items-center gap-8">
            ${desktopLinks}
          </nav>

          <div class="hidden md:block">
            <a href="/contact" class="btn-primary">INIT_CONV</a>
          </div>

          <button
            id="mobile-menu-open"
            type="button"
            aria-label="Open navigation menu"
            aria-expanded="false"
            class="md:hidden flex h-9 w-9 flex-col items-center justify-center gap-1.5 text-text-primary"
          >
            <span class="block h-0.5 w-6 bg-text-primary"></span>
            <span class="block h-0.5 w-6 bg-text-primary"></span>
            <span class="block h-0.5 w-6 bg-text-primary"></span>
          </button>
        </div>
      </header>

      <!-- Mobile Fullscreen Overlay -->
      <div
        id="mobile-menu-overlay"
        class="fixed inset-0 z-[60] hidden flex-col justify-between bg-bg-primary px-6 py-5"
        aria-hidden="true"
      >
        <div class="flex h-[58px] items-center justify-between">
          <a href="/" class="font-mono text-[14px] font-bold tracking-[0.04em] uppercase text-accent">NOORTAHIR_</a>
          <button
            id="mobile-menu-close"
            type="button"
            aria-label="Close navigation menu"
            class="flex h-9 w-9 items-center justify-center font-mono text-[22px] text-accent"
          >
            ✕
          </button>
        </div>

        <nav aria-label="Mobile Navigation" class="flex flex-col items-start gap-6 my-auto">
          ${mobileLinks}
          <div class="pt-4">
            <a href="/contact" class="btn-primary">INIT_CONV</a>
          </div>
        </nav>

        <div class="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
          NOORTAHIR_ // LAHORE, PK
        </div>
      </div>
    `;
  }

  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="border-t border-border-subtle bg-bg-primary pt-20 pb-8">
        <div class="container-site">
          <!-- Centered CTA Block -->
          <div class="mx-auto flex max-w-[600px] flex-col items-center text-center">
            <span class="text-eyebrow text-text-muted mb-3">08 / GET_IN_TOUCH</span>
            <h2 class="heading-section text-text-primary mb-4">GOT A PROJECT?</h2>
            <p class="font-sans text-[16px] leading-[1.65] tracking-[-0.01em] text-text-muted mb-7">
              Got a project? I help bring ideas to life with clean, scalable, and performance-focused development.
            </p>
            <div class="flex flex-wrap items-center justify-center gap-5 mb-5">
              <a href="/contact" class="btn-primary">INIT_CONV</a>
              <a href="https://github.com/NoorTahir21" target="_blank" rel="noopener noreferrer" class="font-mono text-[12px] text-text-primary hover:text-accent transition-colors">View Source</a>
            </div>
            <p class="font-mono text-[12px] leading-[18px] tracking-[0.24px] text-text-muted mb-10">
              noorkhokhar869@gmail.com
            </p>

            <!-- Portrait & DEV Signal Badge -->
            <div class="flex flex-col items-center w-full max-w-[289px] mb-16">
              <div class="w-full aspect-square overflow-hidden border border-border-subtle bg-surface-card mb-4">
                <img
                  src="/assets/images/profile/noor-tahir-portrait.jpg"
                  alt="Noor Tahir portrait"
                  class="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div class="flex w-full items-center gap-3">
                <div class="flex-1 flex flex-col gap-1.5">
                  <div class="signal-line"><span class="signal-pulse"></span></div>
                  <div class="signal-line"><span class="signal-pulse"></span></div>
                  <div class="signal-line"><span class="signal-pulse"></span></div>
                </div>
                <span class="inline-flex h-8 w-12 items-center justify-center rounded border border-border-subtle bg-surface-card font-mono text-[11px] font-bold tracking-[0.12em] text-accent">
                  DEV
                </span>
                <div class="flex-1 flex flex-col gap-1.5">
                  <div class="signal-line"><span class="signal-pulse"></span></div>
                  <div class="signal-line"><span class="signal-pulse"></span></div>
                  <div class="signal-line"><span class="signal-pulse"></span></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Giant Display Wordmark -->
          <div class="w-full overflow-hidden text-center mb-12">
            <p class="heading-display font-display-features text-[51px] md:text-[120px] text-accent select-none">
              NOORDEV_
            </p>
          </div>

          <!-- Bottom Legal & Social Bar -->
          <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-t border-border-subtle pt-6">
            <div class="flex flex-wrap items-center gap-4">
              <span class="font-mono text-[12px] font-bold uppercase text-accent">NOORTAHIR_</span>
              <span class="font-mono text-[11px] uppercase tracking-[0.1em] text-text-muted">© 2026 ALL RIGHTS RESERVED</span>
            </div>
            <div class="flex items-center gap-6 font-mono text-[11px] font-medium uppercase tracking-[0.12em]">
              <a href="https://github.com/NoorTahir21" target="_blank" rel="noopener noreferrer" class="text-text-muted hover:text-accent transition-colors">GITHUB</a>
              <a href="https://www.linkedin.com/in/noorulaintahir/" target="_blank" rel="noopener noreferrer" class="text-accent hover:opacity-80 transition-opacity">LINKEDIN</a>
              <a href="https://www.facebook.com/noor.khokhar.5648/" target="_blank" rel="noopener noreferrer" class="text-text-muted hover:text-accent transition-colors">FACEBOOK</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }
}

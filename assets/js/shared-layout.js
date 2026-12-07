(function () {
  var currentScript = document.currentScript;
  var currentPage = currentScript && currentScript.dataset.page;
  var pages = [
    {
      id: "umkm",
      href: "cara_mudah_aktivasi_paket_umkm_fingerspot_fix%20(1).html",
      label: "Aktivasi FREE Paket UMKM",
      footerTitle: "Panduan Aktivasi FREE Paket UMKM Fingerspot.io",
    },
    {
      id: "bundling",
      href: "aktivasi_bundling_v2%20(2).html",
      label: "Aktivasi Paket Bundling",
      footerTitle: "Panduan Aktivasi Paket Bundling Fingerspot.io",
    },
    {
      id: "employee",
      href: "panduan_tambah_registrasi_karyawan_revisi_final_v7%20(1).html",
      label: "Tambah & Registrasi Karyawan",
      footerTitle: "Panduan Tambah / Registrasi Karyawan Fingerspot.io",
    },
  ];

  var pageConfig = pages.find(function (page) { return page.id === currentPage; });
  if (!pageConfig) {
    console.error("Shared guide layout needs a valid data-page value.");
    return;
  }

  var main = document.querySelector("main");
  var oldHeader =
    document.querySelector(".guide-top") ||
    document.querySelector("body > .no-print.sticky") ||
    document.querySelector(".no-print.sticky") ||
    document.querySelector("body > .topbar") ||
    document.querySelector(".topbar");

  if (!main || !oldHeader) {
    console.error("Shared guide layout could not find the page header or main content.");
    return;
  }

  var menuButton = oldHeader.querySelector("#menu-toggle");
  var titleNode =
    oldHeader.querySelector(".guide-page-name") ||
    oldHeader.querySelector(".brand-lockup strong") ||
    oldHeader.querySelector(".text-sm.font-medium") ||
    oldHeader.querySelector(".text-sm.font-bold");
  var actions =
    oldHeader.querySelector(".guide-topbar-actions") ||
    oldHeader.querySelector(".guide-toolbar") ||
    oldHeader.querySelector(".bundle-actions");
  var actionNodes = actions ? Array.from(actions.children) : [];
  var title = titleNode
    ? titleNode.textContent.replace(/\s+/g, " ").trim()
    : document.title;

  var footers = Array.from(document.querySelectorAll("footer")).filter(function (node) {
    return !node.closest("dialog") && !node.closest(".document-view");
  });
  var footer =
    footers.find(function (node) {
      return node.classList.contains("site-footer") || node.parentElement === main;
    }) || footers[0];

  var oldDrawer = document.getElementById("drawer");
  var oldOverlay = document.getElementById("drawer-overlay");
  if (oldDrawer) oldDrawer.remove();
  if (oldOverlay) oldOverlay.remove();

  var header = document.createElement("header");
  header.className = "guide-shared-header guide-top no-print sticky";
  var headerInner = document.createElement("div");
  headerInner.className = "guide-shared-header-inner";
  var brand = document.createElement("div");
  brand.className = "guide-shared-brand";
  var logoLink = document.createElement("a");
  logoLink.className = "guide-shared-logo";
  logoLink.href = "index.html";
  logoLink.setAttribute("aria-label", "Beranda Panduan Fingerspot.io");
  var pageTitle = document.createElement("span");
  pageTitle.className = "guide-shared-title";
  pageTitle.textContent = title;
  var actionGroup = document.createElement("div");
  actionGroup.className = "guide-shared-actions";

  if (!menuButton) {
    menuButton = document.createElement("button");
    menuButton.id = "menu-toggle";
    menuButton.type = "button";
    menuButton.innerHTML =
      '<svg aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"></path></svg>';
  }
  menuButton.className = "guide-shared-menu no-print";
  menuButton.setAttribute("aria-label", "Buka menu panduan");
  menuButton.setAttribute("aria-controls", "drawer");
  menuButton.setAttribute("aria-expanded", "false");

  var logoImage = document.createElement("img");
  logoImage.className = "brand-logo";
  logoImage.src = "assets/images/fingerspot-logo.png";
  logoImage.alt = "Fingerspot.io";
  logoLink.appendChild(logoImage);

  brand.append(menuButton, logoLink, pageTitle);
  actionNodes.forEach(function (node) {
    actionGroup.appendChild(node);
  });
  headerInner.append(brand, actionGroup);
  header.appendChild(headerInner);
  oldHeader.remove();

  var overlay = document.createElement("div");
  overlay.id = "drawer-overlay";
  overlay.className = "guide-shared-overlay no-print";
  overlay.setAttribute("aria-hidden", "true");

  var drawer = document.createElement("aside");
  drawer.id = "drawer";
  drawer.className = "guide-shared-sidebar no-print";
  drawer.setAttribute("aria-label", "Navigasi panduan");
  drawer.setAttribute("aria-hidden", "true");
  drawer.inert = true;
  drawer.innerHTML =
    '<div class="guide-shared-sidebar-brand">' +
    '<a href="index.html" aria-label="Beranda Panduan Fingerspot.io">fingerspot.io</a>' +
    '<button id="drawer-close" type="button" aria-label="Tutup menu panduan">' +
    '<svg aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"></path></svg>' +
    "</button></div>" +
    '<nav id="drawer-nav" class="guide-shared-nav" aria-label="Navigasi panduan">' +
    '<div><p class="guide-shared-nav-label">MENU</p>' +
    '<a class="guide-shared-link" href="index.html"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m3 11 9-8 9 8v9h-6v-6H9v6H3z"></path></svg>Beranda</a></div>' +
    '<div><p class="guide-shared-nav-label">PANDUAN</p>' +
    pages.map(function (page) {
      var active = page.id === currentPage;
      return (
        '<a class="guide-shared-link"' +
        (active ? ' aria-current="page"' : "") +
        ' href="' + page.href + '">' +
        '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 3h14v18H5zM8 7h8M8 11h8M8 15h5"></path></svg>' +
        page.label +
        "</a>"
      );
    }).join("") +
    "</div></nav>";

  var sharedFooter = document.createElement("footer");
  sharedFooter.className = "guide-shared-footer";
  sharedFooter.appendChild(document.createTextNode(pageConfig.footerTitle));
  var footerNote = document.createElement("p");
  footerNote.textContent =
    "Tampilan dan fitur dapat berubah mengikuti pembaruan layanan Fingerspot.io.";
  sharedFooter.appendChild(footerNote);
  if (footer) footer.remove();
  main.appendChild(sharedFooter);

  document.body.insertBefore(header, main);
  document.body.insertBefore(overlay, main);
  document.body.insertBefore(drawer, main);

  var style = document.createElement("style");
  style.id = "guide-shared-layout-styles";
  style.textContent = `
    .guide-shared-header{position:sticky;top:0;z-index:50;width:100%;border-bottom:1px solid rgba(226,232,240,.85);background:rgba(255,255,255,.92);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
    .guide-shared-header-inner{box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;min-height:64px;padding:10px 24px}
    .guide-shared-brand{display:flex;align-items:center;gap:16px;min-width:0}
    .guide-shared-logo{display:inline-flex;flex:none;align-items:center}
    .guide-shared-logo img{display:block;width:auto!important;height:40px!important;max-width:150px;object-fit:contain}
    .guide-shared-title{min-width:0;overflow:hidden;color:#0f172a;font-size:14px;font-weight:700;text-overflow:ellipsis;white-space:nowrap}
    .guide-shared-menu{display:inline-flex;flex:0 0 44px;width:44px;height:44px;align-items:center;justify-content:center;border:0;border-radius:12px;background:transparent;color:#0f172a;cursor:pointer}
    #menu-toggle.guide-shared-menu{position:static!important;z-index:auto!important;top:auto!important;left:auto!important;transform:none!important}
    .guide-shared-menu:hover{background:#eaf4fd;color:#0369a1}
    .guide-shared-menu svg{width:23px;height:23px}
    .guide-shared-actions{display:flex;flex:none;align-items:center;justify-content:flex-end;gap:8px}
    .guide-shared-actions>a,.guide-shared-actions>button{min-height:44px}
    .guide-shared-actions .guide-action{padding:9px 14px;border-radius:12px;font-size:13px;font-weight:700}
    .guide-shared-overlay{position:fixed;inset:0;z-index:70;background:rgba(15,35,55,.28);opacity:0;pointer-events:none;transition:opacity .28s ease}
    .guide-shared-overlay.open{opacity:1;pointer-events:auto}
    .guide-shared-sidebar{position:fixed;z-index:80;top:var(--guide-header-height,64px);bottom:0;left:0;display:flex;width:260px;flex-direction:column;overflow:hidden;border-right:1px solid #dde4ea;background:#fff;transform:translateX(-100%);visibility:hidden;transition:transform .28s cubic-bezier(.22,1,.36,1),visibility 0s .28s}
    .guide-shared-sidebar.open{transform:translateX(0);visibility:visible;transition-delay:0s}
    .guide-shared-sidebar-brand{display:flex;flex:none;align-items:center;padding:18px 14px 8px}
    .guide-shared-sidebar-brand>a{color:#17212b;font-size:17px;font-weight:800;text-decoration:none}
    .guide-shared-sidebar-brand>button{display:grid;width:36px;height:36px;margin-left:auto;place-items:center;border:1px solid #dde4ea;border-radius:9px;background:#fff;color:#5f6b76;cursor:pointer}
    .guide-shared-sidebar-brand svg{width:18px;height:18px}
    .guide-shared-nav{flex:1;min-height:0;overflow-y:auto;padding:0 14px 16px}
    .guide-shared-nav>div+div{margin-top:20px}
    .guide-shared-nav-label{margin:10px 10px 8px;color:#5f6b76;font-size:11px;font-weight:800;letter-spacing:.14em}
    .guide-shared-link{display:flex;min-height:44px;align-items:center;gap:10px;padding:9px 12px;border-left:3px solid transparent;border-radius:10px;color:#5f6b76;font-size:14px;line-height:1.5;text-decoration:none}
    .guide-shared-link svg{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:1.7}
    .guide-shared-link:hover{background:#f6f8fa;color:#17212b}
    .guide-shared-link[aria-current=page]{border-left-color:#0b8ff3;background:#e8f4ff;color:#0b8ff3;font-weight:700}
    .guide-shared-link:focus-visible,.guide-shared-menu:focus-visible,.guide-shared-sidebar-brand>button:focus-visible{outline:2px solid #0369a1;outline-offset:2px}
    .guide-reference-cover{width:100%;max-width:1120px;margin:0 auto 32px;overflow:hidden;border:1px solid #dfe7ee;border-radius:24px;background:#fff;box-shadow:0 12px 34px rgba(21,52,75,.045)}
    .guide-reference-grid{display:grid;grid-template-columns:minmax(0,1.04fr) minmax(0,.96fr)}
    .guide-reference-copy{min-width:0;padding:clamp(28px,4vw,42px);background:#fff}
    .guide-reference-kicker{margin:0 0 12px;color:#0787c9;font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
    .guide-reference-title{max-width:540px;margin:0;color:#172033;font-size:clamp(31px,4.25vw,43px);font-weight:800;line-height:1.08;letter-spacing:-.045em}
    .guide-reference-accent{color:#078fce}
    .guide-reference-lead{max-width:560px;margin:16px 0 0;color:#65758a;font-size:14px;line-height:1.8}
    .guide-reference-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;margin-top:20px;overflow:hidden;border:1px solid #e1eaf2;border-radius:12px;background:#fff}
    .guide-reference-summary .benefit-item{display:flex;min-width:0;min-height:84px;flex-direction:column;justify-content:center;gap:3px;padding:12px 14px;border:0;border-right:1px solid #e1eaf2;background:transparent}
    .guide-reference-summary .benefit-item:last-child{border-right:0}
    .guide-reference-summary .benefit-value{color:#172033;font-size:22px;font-weight:850;line-height:1.1}
    .guide-reference-summary .benefit-label{margin:0;color:#65758a;font-size:12px;line-height:1.45}
    .guide-reference-notice{margin-top:16px;padding:12px 14px;border:0;border-left:3px solid #079fe3;border-radius:0 11px 11px 0;background:#edf8fe;color:#45627a;font-size:12px;line-height:1.6}
    .guide-reference-notice strong{display:block;margin-bottom:3px;color:#234861;font-size:12px}
    .guide-reference-notice-warning{border-left-color:#f5a623;background:#fff9ee;color:#61491f}
    .guide-reference-notice-warning strong{color:#76551f}
    .guide-reference-art,.guide-reference-cover .employee-cover-art{display:flex;min-width:0;align-items:center;justify-content:center;padding:clamp(24px,4vw,42px);border-top:0;border-left:1px solid #e4edf4;background:#f4f8fb}
    .guide-reference-art img,.guide-reference-cover .employee-cover-art img{display:block;width:100%;max-width:470px;height:auto;max-height:500px;border:1px solid #e8edf2;border-radius:20px;background:#fff;object-fit:contain;box-shadow:0 12px 30px rgba(21,52,75,.08)}
    .guide-shared-footer{max-width:1152px;margin:24px auto 0;padding:20px 24px;border-top:1px solid #e2e8f0;background:transparent;color:#64748b;font-size:12px;line-height:1.6;text-align:center}
    .guide-shared-footer p{margin:8px 0 0}
    body.guide-shared-drawer-open{overflow:hidden}
    @media screen and (min-width:1201px){
      .guide-shared-menu,.guide-shared-sidebar-brand,.guide-shared-overlay{display:none!important}
      .guide-shared-sidebar{transform:none;visibility:visible;pointer-events:auto}
      main.mx-auto{width:calc(100% - 260px)!important;max-width:none!important;margin:0 0 0 260px!important}
      main.mx-auto>*{max-width:1152px;margin-left:auto;margin-right:auto}
    }
    @media screen and (max-width:1200px){
      .guide-shared-sidebar{width:min(300px,calc(100vw - 40px));max-height:calc(100dvh - var(--guide-header-height,64px))}
      .guide-shared-sidebar.open{max-height:calc(100dvh - var(--guide-header-height,64px))}
      main.mx-auto{width:100%!important;max-width:1152px;margin-right:auto!important;margin-left:auto!important}
    }
    @media screen and (max-width:760px){
      .guide-reference-cover{border-radius:18px}
      .guide-reference-grid{grid-template-columns:1fr}
      .guide-reference-copy{padding:25px 22px}
      .guide-reference-title{font-size:clamp(30px,8vw,38px)}
      .guide-reference-art,.guide-reference-cover .employee-cover-art{padding:22px 18px;border-top:1px solid #e4edf4;border-left:0}
      .guide-reference-art img,.guide-reference-cover .employee-cover-art img{width:100%;max-width:470px}
      .guide-reference-summary .benefit-item{min-height:76px;padding:9px 8px}
      .guide-reference-summary .benefit-value{font-size:18px}
      .guide-reference-summary .benefit-label{font-size:10px}
    }
    @media screen and (max-width:380px){
      .guide-reference-summary{grid-template-columns:1fr}
      .guide-reference-summary .benefit-item{min-height:auto;border-right:0;border-bottom:1px solid #e1eaf2}
      .guide-reference-summary .benefit-item:last-child{border-bottom:0}
    }
    @media print{
      .guide-reference-cover{max-width:none;box-shadow:none;break-inside:avoid}
      .guide-reference-copy,.guide-reference-art{padding:8mm}
      .guide-reference-title{font-size:26pt}
      .guide-reference-lead{font-size:9pt}
      .guide-reference-art img,.guide-reference-cover .employee-cover-art img{max-width:100%;max-height:120mm;border-radius:5mm;box-shadow:none}
    }
    @media screen and (max-width:639px){
      .guide-shared-header-inner{flex-wrap:wrap;gap:8px;padding:8px 16px}
      .guide-shared-brand{width:100%;gap:12px}
      .guide-shared-logo img{height:32px!important;max-width:125px}
      .guide-shared-actions{width:100%}
      .guide-shared-actions .guide-action{padding:8px 12px}
    }
    @media print{
      .guide-shared-header,.guide-shared-sidebar,.guide-shared-overlay,.guide-shared-footer{display:none!important}
      main.mx-auto{width:auto!important;max-width:none!important;margin:0!important}
      main.mx-auto>*{max-width:none!important}
    }
    @media(prefers-reduced-motion:reduce){.guide-shared-sidebar,.guide-shared-overlay{transition:none}}
  `;
  document.head.appendChild(style);

  var closeButton = drawer.querySelector("#drawer-close");
  var desktop = window.matchMedia("(min-width: 1201px)");
  var lastFocus = null;

  function syncHeaderHeight() {
    var height = Math.round(header.getBoundingClientRect().height);
    document.documentElement.style.setProperty("--guide-header-height", height + "px");
    document.documentElement.style.setProperty("--topbar-h", height + "px");
  }

  function setOpen(open, restoreFocus) {
    open = Boolean(open && !desktop.matches);
    drawer.classList.toggle("open", open);
    overlay.classList.toggle("open", open);
    document.body.classList.toggle("guide-shared-drawer-open", open);
    drawer.inert = !open && !desktop.matches;
    drawer.setAttribute("aria-hidden", String(!open && !desktop.matches));
    drawer.setAttribute("role", open ? "dialog" : "navigation");
    if (open) {
      drawer.setAttribute("aria-modal", "true");
      lastFocus = document.activeElement;
      closeButton.focus({ preventScroll: true });
    } else {
      drawer.removeAttribute("aria-modal");
      if (restoreFocus && lastFocus) lastFocus.focus({ preventScroll: true });
    }
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute(
      "aria-label",
      open ? "Tutup menu panduan" : "Buka menu panduan",
    );
  }

  menuButton.addEventListener("click", function () {
    setOpen(!drawer.classList.contains("open"), true);
  });
  closeButton.addEventListener("click", function () {
    setOpen(false, true);
  });
  overlay.addEventListener("click", function () {
    setOpen(false, true);
  });
  drawer.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setOpen(false, false);
    });
  });
  document.addEventListener("keydown", function (event) {
    if (!drawer.classList.contains("open")) return;
    if (event.key === "Escape") {
      setOpen(false, true);
    } else if (event.key === "Tab") {
      var nodes = Array.from(drawer.querySelectorAll("a,button")).filter(
        function (node) { return node.getClientRects().length; },
      );
      var first = nodes[0];
      var last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
  desktop.addEventListener("change", function () {
    setOpen(false, false);
  });
  window.addEventListener("resize", syncHeaderHeight);
  syncHeaderHeight();
  setOpen(false, false);
  window.fingerspotSharedLayoutMounted = true;
})();

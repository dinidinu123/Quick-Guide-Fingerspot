(function () {
  var currentScript = document.currentScript;
  var currentPage = currentScript && currentScript.dataset.page;
  var pages = [
    {
      id: "umkm",
      menu: "Aktivasi Paket",
      href: "cara_mudah_aktivasi_paket_umkm_fingerspot_fix%20(1).html",
      label: "Aktivasi FREE Paket UMKM",
      footerTitle: "Panduan Aktivasi FREE Paket UMKM Fingerspot.io",
    },
    {
      id: "bundling",
      menu: "Aktivasi Paket",
      href: "aktivasi_bundling_v2%20(2).html",
      label: "Aktivasi Paket Bundling",
      footerTitle: "Panduan Aktivasi Paket Bundling Fingerspot.io",
    },
    {
      id: "employee",
      menu: "Karyawan",
      href: "panduan_tambah_registrasi_karyawan_revisi_final_v7%20(1).html",
      label: "Tambah & Registrasi Karyawan",
      footerTitle: "Panduan Tambah / Registrasi Karyawan Fingerspot.io",
    },
    {
      id: "employee-device",
      menu: "Karyawan",
      href: "panduan_karyawan_dari_perangkat_absensi.html",
      label: "Menambahkan Karyawan dari Perangkat Absensi",
      footerTitle: "Panduan Menambahkan Karyawan dari Perangkat Absensi Fingerspot.io",
    },
    {
      id: "employee-app",
      menu: "Karyawan",
      href: "panduan_karyawan_app_mobile_revisi_v8.html",
      label: "Tambah Pengguna App Karyawan",
      footerTitle: "Panduan Tambah Pengguna App Karyawan Fingerspot.io",
    },
    {
      id: "device",
      menu: "Perangkat Absensi",
      href: "panduan_tambah_perangkat_absensi_explore_cetak_v2.html",
      label: "Tambah Perangkat Absensi",
      footerTitle: "Panduan Tambah Perangkat Absensi Fingerspot.io",
    },
    {
      id: "warranty",
      menu: "Perangkat Absensi",
      href: "panduan_aktivasi_garansi_explore_cetak.html",
      label: "Aktivasi Garansi Perangkat",
      footerTitle: "Panduan Aktivasi Garansi Perangkat Absensi Fingerspot.io",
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
    '<button id="drawer-close" type="button" aria-label="Tutup menu panduan">' +
    '<svg aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"></path></svg>' +
    "</button></div>" +
    '<nav id="drawer-nav" class="guide-shared-nav" aria-label="Navigasi panduan">' +
    '<div><p class="guide-shared-nav-label">MENU</p>' +
    '<a class="guide-shared-link" href="index.html"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m3 11 9-8 9 8v9h-6v-6H9v6H3z"></path></svg>Beranda</a></div>' +
    Array.from(new Set(pages.map(function (page) { return page.menu; }))).map(function (menu) {
      return '<details class="guide-shared-guide-list"><summary>' + menu +
        '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"></path></svg>' +
        '</summary>' +
        pages.filter(function (page) { return page.menu === menu; }).map(function (page) {
          var active = page.id === currentPage;
          return (
            '<a class="guide-shared-link"' +
            (active ? ' aria-current="page"' : "") +
            ' href="' + page.href + '">' +
            '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 3h14v18H5zM8 7h8M8 11h8M8 15h5"></path></svg>' +
            page.label +
            "</a>"
          );
        }).join("") + "</details>";
    }).join("") + "</nav>";
  drawer.firstElementChild.prepend(logoLink.cloneNode(true));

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
      var nodes = Array.from(drawer.querySelectorAll("a,button,summary")).filter(
        function (node) {
          return node.getClientRects().length &&
            (node.tagName === "SUMMARY" || !node.closest("details:not([open])"));
        },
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

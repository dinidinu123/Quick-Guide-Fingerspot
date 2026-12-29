(function () {
  var currentScript = document.currentScript;
  var currentPage = currentScript && currentScript.dataset.page;
  var pages = [
    {
      id: "umkm",
      menu: "Aktivasi Paket",
      href: "aktivasi-free-paket-umkm.html",
      label: "Aktivasi FREE Paket UMKM",
      footerTitle: "Panduan Aktivasi FREE Paket UMKM Fingerspot.io",
    },
    {
      id: "bundling",
      menu: "Aktivasi Paket",
      href: "aktivasi-paket-bundling.html",
      label: "Aktivasi Paket Bundling",
      footerTitle: "Panduan Aktivasi Paket Bundling Fingerspot.io",
    },
    {
      id: "aktivasi-paket-mobilepro",
      menu: "Aktivasi Paket",
      href: "aktivasi-paket-mobilepro.html",
      label: "Aktivasi Paket MobilePro",
      footerTitle: "Aktivasi Paket MobilePro Fingerspot.io",
    },
    {
      id: "pembelian-layanan-add-on",
      menu: "Aktivasi Paket",
      href: "pembelian-layanan-add-on.html",
      label: "Pembelian Layanan Add-On",
      footerTitle: "Pembelian Layanan Add-On Fingerspot.io",
    },
    {
      id: "employee",
      menu: "Karyawan",
      href: "tambah-dan-registrasi-karyawan.html",
      label: "Tambah & Registrasi Karyawan",
      footerTitle: "Panduan Tambah / Registrasi Karyawan Fingerspot.io",
    },
    {
      id: "employee-device",
      menu: "Karyawan",
      href: "tambah-karyawan-dari-perangkat-absensi.html",
      label: "Tambah Karyawan dari Perangkat Absensi",
      footerTitle: "Panduan Tambah Karyawan dari Perangkat Absensi Fingerspot.io",
    },
    {
      id: "employee-app",
      menu: "Karyawan",
      href: "tambah-pengguna-app-karyawan.html",
      label: "Tambah Pengguna App Karyawan",
      footerTitle: "Panduan Tambah Pengguna App Karyawan Fingerspot.io",
    },
    {
      id: "absensi-tidak-ditampilkan",
      menu: "Karyawan",
      href: "absensi-tidak-ditampilkan.html",
      label: "Tambah Karyawan ke Absensi Tidak Ditampilkan",
      footerTitle: "Panduan Tambah Karyawan ke Absensi Tidak Ditampilkan Fingerspot.io",
    },
    {
      id: "tambah-verifikasi-karyawan",
      menu: "Karyawan",
      href: "tambah-verifikasi-karyawan.html",
      label: "Tambah Verifikasi Karyawan",
      footerTitle: "Panduan Tambah Verifikasi Karyawan Fingerspot.io",
    },
    {
      id: "tambah-atasan-lain",
      menu: "Karyawan",
      href: "tambah-atasan-lain.html",
      label: "Tambah Atasan Lain",
      footerTitle: "Panduan Tambah Atasan Lain Fingerspot.io",
    },
    {
      id: "ubah-jadwal-karyawan",
      menu: "Karyawan",
      href: "ubah-jadwal-karyawan.html",
      label: "Ubah Jadwal Karyawan",
      footerTitle: "Panduan Ubah Jadwal Karyawan Fingerspot.io",
    },
    {
      id: "tambah-kantor",
      menu: "Kantor",
      href: "tambah-kantor.html",
      label: "Tambah Kantor",
      footerTitle: "Panduan Tambah Kantor Fingerspot.io",
    },
    {
      id: "tambah-admin-perangkat-absensi",
      menu: "Kantor",
      href: "tambah-admin-perangkat-absensi.html",
      label: "Tambah Admin Perangkat Absensi",
      footerTitle: "Panduan Tambah Admin Perangkat Absensi Fingerspot.io",
    },
    {
      id: "karyawan-kerja-di-beberapa-kantor",
      menu: "Karyawan",
      href: "karyawan-kerja-di-beberapa-kantor.html",
      label: "Karyawan Kerja di Beberapa Kantor",
      footerTitle: "Panduan Karyawan Kerja di Beberapa Kantor Fingerspot.io",
    },
    {
      id: "device",
      menu: "Perangkat Absensi",
      href: "tambah-perangkat-absensi.html",
      label: "Tambah Perangkat Absensi",
      footerTitle: "Panduan Tambah Perangkat Absensi Fingerspot.io",
    },
    {
      id: "warranty",
      menu: "Perangkat Absensi",
      href: "aktivasi-garansi-perangkat.html",
      label: "Aktivasi Garansi Perangkat",
      footerTitle: "Panduan Aktivasi Garansi Perangkat Absensi Fingerspot.io",
    },
    {
      id: "schedule",
      menu: "Absensi",
      href: "membuat-jadwal-kerja.html",
      label: "Membuat Jadwal Kerja",
      footerTitle: "Panduan Membuat Jadwal Kerja Fingerspot.io",
    },
    {
      id: "attendance",
      menu: "Absensi",
      href: "melihat-data-absensi-dari-perangkat.html",
      label: "Melihat Data Absensi dari Perangkat",
      footerTitle: "Panduan Melihat Data Absensi dari Perangkat Fingerspot.io",
    },
    {
      id: "gps",
      menu: "Absensi",
      href: "melihat-data-absensi-gps.html",
      label: "Melihat Data Absensi GPS",
      footerTitle: "Panduan Melihat Data Absensi GPS Fingerspot.io",
    },
    {
      id: "absensi-gps-dan-pengelolaan-spot",
      menu: "Absensi",
      href: "absensi-gps-dan-pengelolaan-spot.html",
      label: "Absensi GPS & Pengelolaan Spot",
      footerTitle: "Absensi GPS & Pengelolaan Spot Fingerspot.io",
    },
    {
      id: "absence-report",
      menu: "Laporan",
      href: "laporan-tidak-absensi.html",
      label: "Laporan Tidak Absensi",
      footerTitle: "Panduan Laporan Tidak Absensi Fingerspot.io",
    },
    {
      id: "unregistered-report",
      menu: "Laporan",
      href: "laporan-karyawan-belum-registrasi.html",
      label: "Laporan Karyawan Belum Registrasi",
      footerTitle: "Panduan Laporan Karyawan Belum Registrasi Fingerspot.io",
    },
    {
      id: "attendance-report",
      menu: "Laporan",
      href: "laporan-kehadiran.html",
      label: "Laporan Kehadiran",
      footerTitle: "Panduan Laporan Kehadiran Fingerspot.io",
    },
    {
      id: "attendance-detail-report",
      menu: "Laporan",
      href: "laporan-detail-kehadiran.html",
      label: "Laporan Detail Kehadiran",
      footerTitle: "Panduan Laporan Detail Kehadiran Fingerspot.io",
    },
    {
      id: "employee-location-report",
      menu: "Laporan",
      href: "pantau-lokasi-karyawan.html",
      label: "Pantau Lokasi Karyawan",
      footerTitle: "Panduan Pantau Lokasi Karyawan Fingerspot.io",
    },
    {
      id: "leave-request-report",
      menu: "Laporan",
      href: "laporan-pengajuan-izin.html",
      label: "Laporan Pengajuan Izin",
      footerTitle: "Panduan Laporan Pengajuan Izin Fingerspot.io",
    },
    {
      id: "overtime-request-report",
      menu: "Laporan",
      href: "laporan-pengajuan-lembur.html",
      label: "Laporan Pengajuan Lembur",
      footerTitle: "Panduan Laporan Pengajuan Lembur Fingerspot.io",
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
  var standalone = location.protocol === "file:";
  var logoLink = document.createElement(standalone ? "span" : "a");
  logoLink.className = "guide-shared-logo";
  if (!standalone) {
    logoLink.href = "index.html";
    logoLink.target = "_top";
    logoLink.setAttribute("aria-label", "Beranda Panduan Fingerspot.io");
  }
  var pageTitle = document.createElement("span");
  pageTitle.className = "guide-shared-title";
  pageTitle.textContent = title.replace(/^Panduan\s+/i, "").replace(/\s*\|\s*Fingerspot\.io$/i, "");
  var actionGroup = document.createElement("div");
  actionGroup.className = "guide-shared-actions";

  var logoImage = document.createElement("img");
  logoImage.className = "brand-logo";
  logoImage.src = "data:image/png;base64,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";
  logoImage.alt = "Fingerspot.io";
  logoLink.appendChild(logoImage);

  brand.append(logoLink, pageTitle);
  actionNodes.forEach(function (node) {
    actionGroup.appendChild(node);
  });
  headerInner.append(brand, actionGroup);
  header.appendChild(headerInner);
  oldHeader.remove();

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
  document.documentElement.classList.add("guide-content-only");
  var readingProgress = document.createElement("div");
  readingProgress.className = "guide-reading-progress";
  readingProgress.setAttribute("aria-hidden", "true");
  header.appendChild(readingProgress);

  var progressFrame;
  function updateReadingProgress() {
    progressFrame = undefined;
    var distance = document.documentElement.scrollHeight - window.innerHeight;
    var progress = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
    readingProgress.style.transform = "scaleX(" + progress + ")";
  }
  function scheduleReadingProgress() {
    if (progressFrame === undefined) progressFrame = requestAnimationFrame(updateReadingProgress);
  }
  window.addEventListener("scroll", scheduleReadingProgress, { passive: true });
  window.addEventListener("resize", scheduleReadingProgress, { passive: true });
  if ("ResizeObserver" in window) new ResizeObserver(scheduleReadingProgress).observe(main);
  updateReadingProgress();

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("guide-in-view");
        reveal.unobserve(entry.target);
      });
    }, { threshold: 0.03 });
    main.querySelectorAll(".flow-panel,.quick-nav,.overview,.prep-grid,.quick-prep,.qr-intro,.step-card").forEach(function (section) {
      reveal.observe(section);
    });
  }

  var explore = document.getElementById("explore");
  if (explore && "animate" in Element.prototype) {
    explore.querySelectorAll(".explore-copy,.explore-shots,.explore-branches").forEach(function (area) {
      var refresh;
      new MutationObserver(function () {
        if (!explore.open || reducedMotion.matches || !area.childElementCount) return;
        if (refresh) refresh.cancel();
        refresh = area.animate([
          { opacity: 0, transform: "translateY(12px)" },
          { opacity: 1, transform: "translateY(0)" }
        ], { duration: 220, easing: "ease-out" });
      }).observe(area, { childList: true });
    });
  }

  window.fingerspotSharedLayoutMounted = true;
})();

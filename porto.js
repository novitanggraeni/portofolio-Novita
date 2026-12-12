
// =========================================
// 1. PENGATURAN DASAR
// =========================================

const ASSET_PATH = "assets/";

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  [...parent.querySelectorAll(selector)];


// =========================================
// 2. DATA PENCAPAIAN
// =========================================

const achievements = [
  {
    title: "Juara 3 — Lomba Video Edukasi",
    sub: "Hari Gizi Nasional 2026",
    image: "ex1.jpeg"
  },
  {
    title: "Juara 1 — Lomba Halang Rintang",
    sub: "Tingkat se-DKI Jakarta",
    image: "ex2.jpeg"
  }
];


// =========================================
// 3. DATA PENGALAMAN
// =========================================

const experiences = [
  {
    title: "Peserta Lomba Kepalangmerahan",
    desc: "Mengikuti kompetisi kepalangmerahan tingkat Jakarta Timur sebagai bagian dari proses belajar dan pengembangan pengetahuan PMR.",
    images: [
      "kpm1.jpeg",
      "kpm2.jpeg"
    ],
    label: "COMPETITION"
  },
  {
    title: "Latihan Gabungan PMR",
    desc: "Mengikuti latihan gabungan sebagai wadah untuk memperkuat silaturahmi, kerja sama, dan pertukaran informasi antaranggota.",
    images: [
      "latgab1.jpeg",
      "latgab2.jpeg",
      "latgab3.jpeg"
    ],
    label: "COLLABORATION"
  },
  {
    title: "Donor Darah & Skrining Kesehatan",
    desc: "Menjadi bagian dari kegiatan donor darah di SMKN 69 Jakarta serta mendukung pelaksanaan skrining kesehatan bagi warga sekolah.",
    images: [
      "donor darah.jpeg",
      "skrinning.jpeg"
    ],
    label: "SOCIAL ACTION"
  },
  {
    title: "Pelatihan On Site: QHSE, Working at Height & Tower Maintenance",
    desc: "Mengikuti pelatihan yang membahas Quality, Health, Safety, and Environment (QHSE), keselamatan kerja di ketinggian, serta pemeliharaan menara. Kegiatan ini memberikan wawasan mengenai standar keselamatan, penggunaan APD, dan penerapan prosedur K3 di lapangan.",
    images: [
      "qhse.jpeg"
    ],
    label: "FIELD TRAINING"
  }
];


// =========================================
// 4. DATA PROJECT
// =========================================

const projects = [
  {
    n: "01",
    category: "WEB DEVELOPMENT",
    title: "Website Media Edukasi Interaktif PRS",
    desc: "Mengembangkan website edukasi kesehatan mengenai HIV/AIDS menggunakan HTML dan CSS. Karya ini disusun dan dipresentasikan dalam ajang Pendidikan Remaja Sebaya (PRS), serta didokumentasikan melalui GitHub.",
    images: [
      "prsweb.png"
    ],
    tags: ["HTML", "CSS", "EDUCATION"],
    link: "https://novitanggraeni.github.io/PRS-PMR-SAGRAHA-SMKN-69-JAKARTA/",
    linkText: "KUNJUNGI WEBSITE ↗"
  },
  {
    n: "02",
    category: "DIGITAL MARKETING",
    title: "Website Promosi Produk — Novira Store",
    desc: "Membangun situs web untuk memperkenalkan produk secara digital. Projek ini menitikberatkan pada navigasi, estetika visual, dan penyampaian informasi produk.",
    images: [
      "novweb.png"
    ],
    tags: ["WEB DESIGN", "PRODUCT PROMOTION"],
    link: "https://novitanggraeni.github.io/nooviraaastore._/",
    linkText: "KUNJUNGI WEBSITE ↗"
  },
  {
    n: "03",
    category: "CUSTOMER EXPERIENCE",
    title: "Website Customer Feedback Novira Store",
    desc: "Merancang website Customer Feedback sebagai media pengumpulan ulasan pelanggan. Fitur penilaian, saran, dan kritik dapat menjadi bahan evaluasi untuk meningkatkan kualitas produk dan pelayanan toko.",
    images: [
      "ulasanweb.png"
    ],
    tags: ["HTML", "CSS", "FEEDBACK"],
    link: "https://novitanggraeni.github.io/novitanggraeni/",
    linkText: "KUNJUNGI WEBSITE ↗"
  },
  {
    n: "04",
    category: "VISUAL DESIGN",
    title: "Poster & Ilustrasi Kreatif",
    desc: "Eksplorasi desain visual dengan tema kebudayaan lokal, promosi produk kuliner, serta ilustrasi identitas toko makanan.",
    images: [
      "1.jpg",
      "2.jpg",
      "3.jpg"
    ],
    tags: ["POSTER", "PROMOTION", "ILLUSTRATION"]
  },
  {
    n: "05",
    category: "BRANDING & INFOGRAPHIC",
    title: "Desain Informasi dan Identitas Visual",
    desc: "Kumpulan karya yang mencakup media informasi K3LH, desain biodata, infografis sejarah, serta eksplorasi logo merek Novira Store.",
    images: [
      "4.jpg",
      "5.jpg",
      "6.jpg",
      "7.jpg",
      "8.jpg"
    ],
    tags: ["INFOGRAPHIC", "BRANDING", "LAYOUT"]
  },
  {
    n: "06",
    category: "DATA MANAGEMENT",
    title: "Pengolahan Data & Administrasi Kelas",
    desc: "Melakukan perekapan dan pengelolaan data skrining kesehatan siswa kelas 10–12 secara sistematis. Projek lainnya berupa pencatatan pemasukan dan pengeluaran kelas secara berkala untuk mendukung transparansi dana.",
    images: [
      "dok1.png",
      "dok2.png"
    ],
    tags: ["DATA INPUT", "SPREADSHEET", "ADMINISTRATION"]
  },
  {
    n: "07",
    category: "DOCUMENT MANAGEMENT",
    title: "Pembuatan Dokumen Administrasi Resmi",
    desc: "Menyusun dan merapikan dokumen administrasi, seperti surat resmi, surat peminjaman ruangan, notulen kegiatan, serta rekap data menggunakan perangkat perkantoran.",
    images: [
      "9.jpg",
      "10.jpg",
      "11.jpg",
      "12.jpg"
    ],
    tags: ["MICROSOFT WORD", "DOCUMENT", "SPREADSHEET"]
  },
  {
    n: "08",
    category: "PROMOTIONAL DESIGN",
    title: "Desain Poster Promosi Produk",
    desc: "Membuat materi promosi visual untuk produk makanan, antara lain keripik pisang dan bola susu. Desain disusun dengan memperhatikan informasi produk, varian, harga, dan ajakan pembelian.",
    images: [
      "13.jpg",
      "14.jpg",
      "15.jpg"
    ],
    tags: ["PRODUCT DESIGN", "PROMOTION", "SOCIAL MEDIA"]
  }
];


// =========================================
// 5. DATA SERTIFIKAT
// =========================================

const certificates = [
  {
    title: "Piagam Penghargaan — Juara 1 Halang Rintang",
    image: "pmi.jpg"
  },
  {
    title: "Sertifikat Penulis Terpilih",
    image: "sertif1.png"
  },
  {
    title: "Sertifikat Penghargaan Lomba Cipta Puisi",
    image: "sertif2.png"
  },
  {
    title: "Sertifikat Pelatihan On Site — QHSE & Working at Height",
    image: "sertif3.png"
  }
];


// =========================================
// 6. FUNGSI MEMBUAT GAMBAR
// =========================================

function createImage(file, alt, caption = alt) {
  const image = document.createElement("img");

  image.src = ASSET_PATH + file;
  image.alt = alt;
  image.loading = "lazy";
  image.dataset.caption = caption;

  return image;
}


// =========================================
// 7. MENAMPILKAN PENCAPAIAN
// =========================================

function renderAchievements() {
  const container = $("#achievementGrid");

  if (!container) {
    console.warn("Elemen #achievementGrid tidak ditemukan.");
    return;
  }

  container.innerHTML = "";

  achievements.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "achievement-card reveal";

    const image = createImage(
      item.image,
      item.title,
      item.title
    );

    const caption = document.createElement("div");
    caption.className = "achievement-caption";

    const number = document.createElement("span");
    number.textContent = `MILESTONE 0${index + 1}`;

    const title = document.createElement("h3");
    title.textContent = item.title;

    const sub = document.createElement("p");
    sub.textContent = item.sub;

    caption.append(number, title, sub);
    card.append(image, caption);
    container.appendChild(card);
  });
}


// =========================================
// 8. MENAMPILKAN PENGALAMAN
// =========================================

function renderExperiences() {
  const container = $("#experienceGrid");

  if (!container) {
    console.warn("Elemen #experienceGrid tidak ditemukan.");
    return;
  }

  container.innerHTML = "";

  experiences.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "experience-card reveal";

    const gallery = document.createElement("div");
    gallery.className = "experience-images";

    if (item.images.length === 1) {
      gallery.classList.add("single-image");
    }

    item.images.forEach((file, imageIndex) => {
      const image = createImage(
        file,
        `${item.title} — foto ${imageIndex + 1}`,
        `${item.title} · Foto ${imageIndex + 1}`
      );

      gallery.appendChild(image);
    });

    const label = document.createElement("div");
    label.className = "exp-index";
    label.textContent =
      `JOURNAL 0${index + 1} / ${item.label}`;

    const title = document.createElement("h3");
    title.textContent = item.title;

    const description = document.createElement("p");
    description.textContent = item.desc;

    card.append(
      gallery,
      label,
      title,
      description
    );

    container.appendChild(card);
  });
}


// =========================================
// 9. MENAMPILKAN PROJECT
// =========================================

function renderProjects() {
  const container = $("#projectGrid");

  if (!container) {
    console.warn("Elemen #projectGrid tidak ditemukan.");
    return;
  }

  container.innerHTML = "";

  projects.forEach(item => {
    const card = document.createElement("article");
    card.className = "project-card reveal";

    const topLine = document.createElement("div");
    topLine.className = "project-topline";

    const number = document.createElement("span");
    number.className = "project-number";
    number.textContent = item.n;

    const category = document.createElement("span");
    category.className = "project-category";
    category.textContent = item.category;

    topLine.append(number, category);

    const gallery = document.createElement("div");
    gallery.className = "project-images";

    if (item.images.length === 1) {
      gallery.classList.add("single-image");
    }

    item.images.forEach((file, index) => {
      const image = createImage(
        file,
        `${item.title} — dokumentasi ${index + 1}`,
        `${item.title} · Foto ${index + 1}`
      );

      gallery.appendChild(image);
    });

    const title = document.createElement("h3");
    title.textContent = item.title;

    const description = document.createElement("p");
    description.textContent = item.desc;

    const tags = document.createElement("div");
    tags.className = "project-tags";

    item.tags.forEach(tag => {
      const span = document.createElement("span");
      span.textContent = tag;
      tags.appendChild(span);
    });

    card.append(
      topLine,
      gallery,
      title,
      description,
      tags
    );

    if (item.link) {
      const link = document.createElement("a");

      link.className = "project-link";
      link.href = item.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = item.linkText;

      card.appendChild(link);
    }

    container.appendChild(card);
  });

  const count = $("#projectCount");

  if (count) {
    count.textContent =
      String(projects.length).padStart(2, "0");
  }
}


// =========================================
// 10. MENAMPILKAN SERTIFIKAT
// =========================================

function renderCertificates() {
  const container = $("#certificateGrid");

  if (!container) {
    console.warn("Elemen #certificateGrid tidak ditemukan.");
    return;
  }

  container.innerHTML = "";

  certificates.forEach(item => {
    const card = document.createElement("article");
    card.className = "certificate-card reveal";

    const image = createImage(
      item.image,
      item.title,
      item.title
    );

    const title = document.createElement("p");
    title.textContent = item.title;

    card.append(image, title);
    container.appendChild(card);
  });
}


// =========================================
// 11. LIGHTBOX GALERI FOTO
// =========================================

function setupLightbox() {
  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightboxImage");
  const lightboxCaption = $("#lightboxCaption");
  const closeButton = $("#lightboxClose");
  const prevButton = $("#lightboxPrev");
  const nextButton = $("#lightboxNext");

  if (
    !lightbox ||
    !lightboxImage ||
    !lightboxCaption ||
    !closeButton ||
    !prevButton ||
    !nextButton
  ) {
    console.warn("Elemen lightbox belum lengkap.");
    return;
  }

  let gallery = [];
  let galleryIndex = 0;
  let previousFocus = null;

  function showLightboxImage() {
    const item = gallery[galleryIndex];

    if (!item) return;

    lightboxImage.src = item.src;
    lightboxImage.alt = item.caption;
    lightboxCaption.textContent = item.caption;
  }

  function openLightbox(image) {
    gallery = $$("img[data-caption]").map(item => ({
      src: item.src,
      caption: item.dataset.caption || item.alt
    }));

    galleryIndex = gallery.findIndex(
      item => item.src === image.src
    );

    if (galleryIndex < 0) return;

    previousFocus = document.activeElement;

    showLightboxImage();

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    closeButton.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    lightboxImage.removeAttribute("src");

    if (previousFocus && previousFocus.focus) {
      previousFocus.focus();
    }
  }

  function moveLightbox(step) {
    if (!gallery.length) return;

    galleryIndex =
      (galleryIndex + step + gallery.length) %
      gallery.length;

    showLightboxImage();
  }

  document.addEventListener("click", event => {
    const target = event.target;

    if (!(target instanceof Element)) return;

    const image = target.closest("img[data-caption]");

    if (image) {
      openLightbox(image);
    }
  });

  closeButton.addEventListener(
    "click",
    closeLightbox
  );

  prevButton.addEventListener(
    "click",
    () => moveLightbox(-1)
  );

  nextButton.addEventListener(
    "click",
    () => moveLightbox(1)
  );

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", event => {
    if (!lightbox.classList.contains("open")) return;

    if (event.key === "Escape") {
      closeLightbox();
    }

    if (event.key === "ArrowRight") {
      moveLightbox(1);
    }

    if (event.key === "ArrowLeft") {
      moveLightbox(-1);
    }
  });
}


// =========================================
// 12. MENU NAVIGASI MOBILE
// =========================================

function setupMobileMenu() {
  const menuToggle = $("#menuToggle");
  const nav = $("#nav");

  if (!menuToggle || !nav) {
    console.warn("Elemen menu mobile tidak ditemukan.");
    return;
  }

  function closeMenu() {
    nav.classList.remove("open");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );
  }

  menuToggle.addEventListener("click", event => {
    event.stopPropagation();

    const isOpen = nav.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );
  });

  $$(".nav a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", event => {
    const topbar = $(".topbar");

    if (topbar && !topbar.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}


// =========================================
// 13. EFEK NAVBAR SAAT SCROLL
// =========================================

function setupNavbarScroll() {
  const topbar = $(".topbar");

  if (!topbar) return;

  function updateNavbar() {
    topbar.classList.toggle(
      "scrolled",
      window.scrollY > 40
    );
  }

  window.addEventListener(
    "scroll",
    updateNavbar,
    { passive: true }
  );

  updateNavbar();
}


// =========================================
// 14. SCROLL PROGRESS
// =========================================

function setupScrollProgress() {
  const progressBar = $("#scrollProgress");

  if (!progressBar) return;

  function updateScrollProgress() {
    const scrollable =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const progress = scrollable > 0
      ? (window.scrollY / scrollable) * 100
      : 0;

    progressBar.style.width = progress + "%";
  }

  window.addEventListener(
    "scroll",
    updateScrollProgress,
    { passive: true }
  );

  window.addEventListener(
    "resize",
    updateScrollProgress
  );

  updateScrollProgress();
}


// =========================================
// 15. ANIMASI SCROLL REVEAL
// =========================================

function setupScrollReveal() {
  const elements = $$(".reveal");

  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => {
      element.classList.add("visible");
    });

    return;
  }

  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08
    }
  );

  elements.forEach(element => {
    revealObserver.observe(element);
  });
}


// =========================================
// 16. TOMBOL KEMBALI KE ATAS
// =========================================

function setupBackToTop() {
  const backTop = $("#backTop");

  if (!backTop) return;

  backTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}


// =========================================
// 17. JALANKAN SEMUA FUNGSI
// =========================================

function initPortfolio() {
  renderAchievements();
  renderExperiences();
  renderProjects();
  renderCertificates();

  setupMobileMenu();
  setupNavbarScroll();
  setupScrollProgress();
  setupScrollReveal();
  setupLightbox();
  setupBackToTop();

  console.log("Portfolio Novita berhasil dimuat.");
}


// Pastikan HTML selesai dimuat sebelum JavaScript dijalankan.

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initPortfolio
  );
} else {
  initPortfolio();
}

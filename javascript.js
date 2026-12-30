/* =========================================================
   GALUH GUYTAMA — PERSONAL DIGITAL ARCHIVE
   Application Engine, State Persistence & Private Studio
   ========================================================= */

const STORAGE_KEY = "galuh_guytama_archive_v1";

// Authentic default dataset — NO fabricated dates, awards,
// places, certificates, or real social accounts.
function createDefaultData() {
  return {
    profile: {
      fullName: "Galuh Guytama",
      nickname: "Galuh",
      location: "Cinere, Depok, Indonesia",
      headline: "HELLO, I’M GALUH.",
      subheadline: "Just a person building his own journey, one experience at a time.",
      shortIntro:
        "Halo semuanya, perkenalkan gue Galuh Guytama.\n\nSeorang mahasiswa yang sedang menekuni dunia teknologi, mantan staf pendukung di lingkungan perbankan BUMN, dan penikmat sepak bola yang percaya bahwa proses jauh lebih menarik untuk diceritakan daripada hasil instan.",
      profilePhoto: "galuh.jpeg",
      currentInterests: [
        "Teknologi & IT",
        "FC Barcelona",
        "Futsal",
        "Gaming",
        "Eksplorasi Produk Digital",
      ],
      aboutLead:
        "Gue Galuh Guytama — lahir  10, maret, 2006 di Jakarta Selatan dan menjalani masa kecil gue hingga saat ini di Kota Cinere, Depok. Arsip ini bukan CV formal atau halaman pamer pencapaian, tapi ruang catatan pribadi gue untuk merekam siapa gue hari ini, dari mana gue berangkat, dan ke arah mana gue sedang melangkah.",
      aboutStory:
        "Gue juga Pernah bekerja di lingkungan operasional perbankan membuat gue melihat langsung bagaimana kedisiplinan, detail, dan cara berkomunikasi dengan banyak orang membentuk karakter kerja. Sekarang, sambil terus melanjutkan kuliah di bidang Teknologi Informatika di Universitas Pamulang, gue sedang fokus membangun fondasi baru lewat dunia pemrograman dan eksplorasi produk digital.",
      aboutPerspective:
        "Buat gue, hidup bukan soal siapa yang paling cepat sampai. Setiap orang punya garis start dan ritmenya masing-masing. Selama masih mau belajar, jujur sama proses sendiri, dan tetap menikmati hal-hal kecil di luar layar, itu sudah cukup untuk terus bergerak maju.",
      aboutAmbition:
        "Ke depan, gue ingin menyelesaikan studi dengan bekal skill teknis yang nyata, berkembang di jalur teknologi, dan tetap menjaga sisi sederhana sebagai manusia yang suka ngopi, main futsal, dan mengikuti cerita sepak bola.",
      values: [
        { title: "Otentik apa adanya", note: "Nggak perlu dipoles berlebihan untuk terlihat keren." },
        { title: "Belajar pelan tapi nyata", note: "Lebih suka paham dasarnya daripada sekadar ikut tren." },
        { title: "Menghargai proses kerja", note: "Pengalaman lapangan selalu punya pelajaran yang nggak tertulis di buku." },
      ],
    },
    experiences: [
      {
        id: "exp-yarsi",
        role: "Tenaga Alih Daya (Pramubakti)",
        unit: "Kantor Cabang Pembantu Universitas Yarsi",
        sector: "Lingkungan Perbankan BUMN",
        vendor: "Puriasri Bhaktikarya",
        period: "2024-2025",
        summary:
          "Menjalani peran pendukung operasional di lingkungan kantor cabang pembantu perbankan BUMN melalui penempatan vendor alih daya.",
        responsibilities: [
          "Rincian tugas harian dapat dilengkapi melalui mode Studio.",
        ],
        environment:
          "Bekerja dalam ritme pelayanan perbankan yang menuntut kerapian, sikap profesional, dan koordinasi dengan tim cabang.",
        skills: [
          "Adaptasi lingkungan kerja formal",
          "Komunikasi & etika pelayanan",
          "Kedisiplinan operasional",
        ],
        lessons:
          "Memahami bahwa setiap peran di dalam sebuah tim—sekecil apa pun terlihat—punya kontribusi langsung terhadap kenyamanan dan kelancaran operasional.",
        note: "Tidak ada tanggal kerja, sertifikat, atau pencapaian yang dikarang. Lengkapi data aktual di Studio.",
      },
    ],
    education: {
      institution: "Universitas Pamulang (UNPAM)",
      field: "Teknologi Informasi / Informatika",
      status: "Mahasiswa Aktif (Detail semester belum diisi)",
      story:
        "Keputusan melanjutkan kuliah di bidang Teknologi Informasi adalah bagian dari usaha membuka peluang karier yang lebih baik sekaligus mengikuti rasa ingin tahu gue terhadap cara kerja teknologi dan produk digital.",
      reasons:
        "Memilih UNPAM sebagai tempat bertumbuh secara realistis—memberikan ruang untuk terus menempuh pendidikan tinggi sambil menata langkah karier di bidang yang benar-benar ingin didalami.",
      learningFocus: [
        "Dasar pemrograman & pengembangan aplikasi web/mobile",
        "Struktur logika & pemecahan masalah teknis",
        "Eksplorasi antarmuka dan pengalaman pengguna (UI/UX)",
      ],
      projects: [
        {
          title: "Galuh Guytama — Personal Digital Archive",
          note: "Aplikasi arsip digital personal ini sendiri sebagai ruang praktik belajar HTML, CSS, JavaScript, dan arsitektur aplikasi mobile.",
        },
      ],
      ambition:
        "Terus mengasah kemampuan ngoding, memperbanyak proyek nyata dari hal yang dekat dengan keseharian, dan mempersiapkan diri untuk peluang karier di industri teknologi.",
    },
    hobbies: [
      {
        id: "hob-football",
        label: "Sepak Bola",
        category: "Olahraga",
        tone: "tone-olive",
        photo: "galuh_sepak_bola.jpeg",
        title: "Lebih dari sekadar 90 menit di lapangan.",
        story:
          "Sepak bola selalu jadi salah satu hal yang paling mudah menyambungkan obrolan. Dari nonton pertandingan, bahas taktik, sampai mengamati bagaimana sebuah tim bermain dengan identitasnya sendiri.",
        detail: "Topik yang paling sering diikuti: ritme permainan, chemistry tim, dan pertandingan besar.",
      },
      {
        id: "hob-barca",
        label: "FC Barcelona",
        category: "Klub",
        tone: "tone-barca",
        photo: "campnou.jpg",
        title: "Identitas permainan, bukan cuma trofi.",
        story:
          "Alasan menyukai FC Barcelona selalu kembali ke cara mereka bermain: penguasaan bola, kesabaran membangun serangan, dan keberanian menjaga filosofi klub.",
        detail: "Sebuah klub yang punya cara tersendiri dalam bercerita lewat sepak bola.",
      },
      {
        id: "hob-messi",
        label: "Era Messi",
        category: "Inspirasi Sepak Bola",
        tone: "tone-stone",
        photo: "trio_msn.jpg",
        photoPosition: "center 20%",
        title: "Era Lionel Messi bersama Barcelona.",
        story:
          "Masa ketika menonton sepak bola terasa seperti menyaksikan seni. Ketenangan mengambil keputusan di ruang sempit dan konsistensi dari musim ke musim jadi alasan kenapa era itu selalu membekas.",
        detail: "Bukan cuma soal gol, tapi soal kesederhanaan gerak yang bikin hal sulit terlihat mudah.",
      },
      {
        id: "hob-futsal",
        label: "Futsal",
        category: "Aktivitas Fisik",
        tone: "tone-olive",
        photo: "galuh_futsal.jpeg",
        title: "Ruang cepat untuk gerak, keringat, dan tawa.",
        story:
          "Kalau sepak bola adalah tontonan, futsal adalah tempat langsung merasakan ritme permainan bareng teman-teman. Tempo cepat, ruang kecil, dan selalu jadi pelepas penat terbaik.",
        detail: "Aktivitas lapangan rutin saat ada waktu luang bersama teman.",
      },
      {
        id: "hob-gaming",
        label: "Gaming",
        category: "Hiburan Digital",
        tone: "tone-stone",
        photo: "galuh_gaming.jpeg",
        photoLayout: "full",
        title: "Tempat istirahat sejenak dari rutinitas.",
        story:
          "Gaming buat gue adalah cara sederhana untuk melepas pikiran setelah aktivitas seharian, sekaligus menikmati bagaimana desain dunia digital dan mekanik permainan dibangun.",
        detail: "Judul game favorit dapat ditambahkan sendiri melalui mode Studio.",
      },
      {
        id: "hob-tech",
        label: "Teknologi & Produk",
        category: "Eksplorasi",
        tone: "tone-rust",
        photo: "galuh_teknologi.jpeg",
        photoLayout: "full",
        title: "Penasaran dengan cara produk digital bekerja.",
        story:
          "Sering memperhatikan detail kecil di aplikasi yang dipakai sehari-hari—kenapa alurnya terasa enak, kenapa tampilannya mudah dipahami, dan bagaimana ide sederhana bisa berubah jadi produk yang berguna.",
        detail: "Fokus saat ini: membangun aplikasi mobile dan antarmuka yang terasa manusiawi.",
      },
    ],
    hangouts: [],
    timeline: [
      {
        id: "tl-work",
        year: "Periode kerja",
        category: "work",
        title: "Bekerja di lingkungan perbankan BUMN",
        description:
          "Menjalani peran Tenaga Alih Daya (Pramubakti) di KCP Universitas Yarsi melalui vendor Puriasri Bhaktikarya.",
      },
      {
        id: "tl-unpam",
        year: "Saat ini",
        category: "education",
        title: "Menempuh kuliah di Universitas Pamulang",
        description:
          "Memulai dan melanjutkan perjalanan akademik di bidang Teknologi Informasi / Informatika.",
      },
      {
        id: "tl-tech",
        year: "Sedang berjalan",
        category: "tech",
        title: "Belajar membangun aplikasi & produk digital",
        description:
          "Fokus mempelajari dasar HTML, CSS, JavaScript, serta konsep perancangan antarmuka mobile yang autentik.",
      },
    ],
    contacts: [
      { id: "ig", platform: "Instagram", handle: "@instagram_belum_diisi", url: "", isPlaceholder: true },
      { id: "wa", platform: "WhatsApp", handle: "Nomor belum diisi", url: "", isPlaceholder: true },
      { id: "email", platform: "Email", handle: "email@belumdiisi.com", url: "", isPlaceholder: true },
      { id: "github", platform: "GitHub", handle: "github.com/belum-diisi", url: "", isPlaceholder: true },
      { id: "linkedin", platform: "LinkedIn", handle: "linkedin.com/in/belum-diisi", url: "", isPlaceholder: true },
    ],
  };
}

// =========================================================
// STATE MANAGEMENT
// =========================================================
let state = loadState();
let currentRoute = "home"; // home | about | archive | hangout | contact | studio
let currentArchiveTab = "experience"; // experience | education | hobbies | journey
let currentHobbyId = state.hobbies[0]?.id || "";
let currentTimelineFilter = "all";
let currentStudioTab = "profile"; // profile | experience | education | hobbies | hangout | timeline | contacts | system
let toastTimer = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultData();
    const parsed = JSON.parse(raw);
    return { ...createDefaultData(), ...parsed };
  } catch (err) {
    console.warn("Gagal membaca arsip lokal, memakai data bawaan.", err);
    return createDefaultData();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (err) {
    showToast("Memori penyimpanan penuh — coba foto lebih kecil.");
    return false;
  }
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function showToast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

// Resize image file before storing in localStorage so mobile uploads stay fast
function readAndCompressImage(file, maxWidth = 960, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Gagal membaca file gambar."));
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = () => reject(new Error("Format gambar tidak didukung."));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// =========================================================
// NAVIGATION & CHROME
// =========================================================
const viewRoot = document.getElementById("view-root");
const mainViewport = document.getElementById("main-viewport");
const studioBtn = document.getElementById("open-studio-btn");
const indexDrawer = document.getElementById("index-drawer");
const openIndexBtn = document.getElementById("open-index-btn");
const sheetBackdrop = document.getElementById("sheet-backdrop");
const sheetTitle = document.getElementById("sheet-title");
const sheetBody = document.getElementById("sheet-body");

function navigate(route, options = {}) {
  currentRoute = route;
  if (options.archiveTab) currentArchiveTab = options.archiveTab;
  if (options.studioTab) currentStudioTab = options.studioTab;
  closeDrawer();
  closeSheet();
  updateNavHighlight();
  renderCurrentView();
  mainViewport.scrollTo({ top: 0, behavior: "instant" });
}

function updateNavHighlight() {
  document.querySelectorAll(".nav-item").forEach((btn) => {
    const isActive = btn.dataset.route === currentRoute;
    btn.classList.toggle("active", isActive);
    if (isActive) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });
  studioBtn.classList.toggle("active", currentRoute === "studio");
}

function openDrawer() {
  renderDrawerList();
  indexDrawer.classList.add("open");
  indexDrawer.setAttribute("aria-hidden", "false");
  openIndexBtn.setAttribute("aria-expanded", "true");
}

function closeDrawer() {
  indexDrawer.classList.remove("open");
  indexDrawer.setAttribute("aria-hidden", "true");
  openIndexBtn.setAttribute("aria-expanded", "false");
}

function openSheet(title, htmlContent) {
  sheetTitle.textContent = title;
  sheetBody.innerHTML = htmlContent;
  sheetBackdrop.classList.add("open");
  sheetBackdrop.setAttribute("aria-hidden", "false");
}

function closeSheet() {
  sheetBackdrop.classList.remove("open");
  sheetBackdrop.setAttribute("aria-hidden", "true");
}

function renderDrawerList() {
  const items = [
    { num: "A", title: "Beranda", sub: "Introduction", route: "home" },
    { num: "B", title: "Tentang Gue", sub: "Storytelling", route: "about" },
    { num: "C", title: "Pengalaman", sub: "Banking Sector", route: "archive", tab: "experience" },
    { num: "D", title: "Perkuliahan", sub: "UNPAM / IT", route: "archive", tab: "education" },
    { num: "E", title: "Minat & Hobi", sub: "Football · Tech", route: "archive", tab: "hobbies" },
    { num: "F", title: "Nongkrong", sub: "Photo Journal", route: "hangout" },
    { num: "G", title: "Perjalanan", sub: "Timeline", route: "archive", tab: "journey" },
    { num: "H", title: "Kontak", sub: "Connect", route: "contact" },
  ];

  const container = document.getElementById("drawer-nav-list");
  container.innerHTML = items
    .map(
      (item) => `
      <button class="drawer-item" data-jump-route="${item.route}" data-jump-tab="${item.tab || ""}">
        <span class="d-num">${item.num}</span>
        <span class="d-title">${item.title}</span>
        <span class="d-sub">${item.sub}</span>
      </button>
    `
    )
    .join("");

  container.querySelectorAll(".drawer-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      navigate(btn.dataset.jumpRoute, { archiveTab: btn.dataset.jumpTab || undefined });
    });
  });
}

// =========================================================
// VIEW RENDERER DISPATCH
// =========================================================
function renderCurrentView() {
  // Restart subtle entrance animation
  viewRoot.style.animation = "none";
  void viewRoot.offsetWidth;
  viewRoot.style.animation = "";

  if (currentRoute === "home") renderHome();
  else if (currentRoute === "about") renderAbout();
  else if (currentRoute === "archive") renderArchive();
  else if (currentRoute === "hangout") renderHangout();
  else if (currentRoute === "contact") renderContact();
  else if (currentRoute === "studio") renderStudio();
}

function renderColophon() {
  return `
    <footer class="colophon">
      <p>${escapeHtml(state.profile.fullName)} — Arsip Personal</p>
      <p>Cinere, Depok</p>
    </footer>
  `;
}

// =========================================================
// A. HOME — EDITORIAL COVER
// =========================================================
function renderHome() {
  const p = state.profile;
  const photoMarkup = p.profilePhoto
    ? `<img src="${p.profilePhoto}" alt="Foto profil ${escapeHtml(p.fullName)}" />`
    : `
      <div class="photo-placeholder">
        <span class="placeholder-cross">+</span>
        <span class="placeholder-note">Foto profil belum diunggah.<br/>Tambahkan di Studio.</span>
      </div>
    `;

  viewRoot.innerHTML = `
    <div class="cover-strip">
      <span class="label-mono">EDISI PERSONAL — VOL. 01</span>
      <span class="label-mono label-olive">${escapeHtml(p.location)}</span>
    </div>

    <section class="hero">
      <h1 class="display-title">${escapeHtml(p.headline)}</h1>
      <p class="subhead hero-sub">${escapeHtml(p.subheadline)}</p>
    </section>

    <section class="portrait-spread">
      <div class="portrait-frame">${photoMarkup}</div>
      <div class="portrait-aside">
        <div class="aside-meta">
          <span class="label-mono">NAMA</span>
          <p class="aside-value">${escapeHtml(p.fullName)}</p>
        </div>
        <div class="aside-meta">
          <span class="label-mono">FOKUS</span>
          <p class="aside-value">${escapeHtml(state.education.institution)}</p>
        </div>
        <div class="aside-meta">
          <span class="label-mono">ARSIP</span>
          <p class="aside-value">${state.hangouts.length} lokasi · ${state.timeline.length} catatan</p>
        </div>
      </div>
    </section>

    <section class="intro-band">
      <span class="label-mono" style="margin-bottom: 10px;">PENGANTAR SINGKAT</span>
      <p class="body-copy intro-copy">${escapeHtml(p.shortIntro)}</p>
      <div class="tag-line" style="margin-top: 16px;">
        ${p.currentInterests.map((i) => `<span class="tag">${escapeHtml(i)}</span>`).join("")}
      </div>
      <div style="margin-top: 20px;">
        <button class="text-action-btn" data-nav="about">Baca cerita lengkap →</button>
      </div>
    </section>

    <section class="chapter-list" aria-label="Daftar Bab Arsip">
      <div style="padding: 18px 0 6px;">
        <span class="label-mono">DAFTAR BAB</span>
      </div>
      <button class="chapter-row" data-nav="about">
        <span class="chapter-num">01</span>
        <span>
          <span class="chapter-name">Tentang Gue</span>
          <span class="chapter-sub">Latar belakang, karakter, dan cara pandang</span>
        </span>
        <span class="chapter-arrow">→</span>
      </button>
      <button class="chapter-row" data-nav="archive" data-tab="experience">
        <span class="chapter-num">02</span>
        <span>
          <span class="chapter-name">Pengalaman Kerja</span>
          <span class="chapter-sub">Rekam jejak di lingkungan perbankan BUMN</span>
        </span>
        <span class="chapter-arrow">→</span>
      </button>
      <button class="chapter-row" data-nav="archive" data-tab="education">
        <span class="chapter-num">03</span>
        <span>
          <span class="chapter-name">Dunia Perkuliahan</span>
          <span class="chapter-sub">Universitas Pamulang — Teknologi Informasi</span>
        </span>
        <span class="chapter-arrow">→</span>
      </button>
      <button class="chapter-row" data-nav="archive" data-tab="hobbies">
        <span class="chapter-num">04</span>
        <span>
          <span class="chapter-name">Minat &amp; Hobi</span>
          <span class="chapter-sub">Sepak bola, FC Barcelona, Messi, futsal, gaming &amp; tech</span>
        </span>
        <span class="chapter-arrow">→</span>
      </button>
      <button class="chapter-row" data-nav="hangout">
        <span class="chapter-num">05</span>
        <span>
          <span class="chapter-name">Nongkrong &amp; Eksplorasi</span>
          <span class="chapter-sub">Jurnal foto tempat, kopi, dan akhir pekan</span>
        </span>
        <span class="chapter-arrow">→</span>
      </button>
      <button class="chapter-row" data-nav="archive" data-tab="journey">
        <span class="chapter-num">06</span>
        <span>
          <span class="chapter-name">Perjalanan</span>
          <span class="chapter-sub">Linimasa pendidikan, kerja &amp; langkah ke depan</span>
        </span>
        <span class="chapter-arrow">→</span>
      </button>
      <button class="chapter-row" data-nav="contact">
        <span class="chapter-num">07</span>
        <span>
          <span class="chapter-name">Kontak</span>
          <span class="chapter-sub">Tautan sosial media &amp; ruang diskusi</span>
        </span>
        <span class="chapter-arrow">→</span>
      </button>
    </section>

    ${renderColophon()}
  `;

  viewRoot.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", () => {
      navigate(el.dataset.nav, { archiveTab: el.dataset.tab || undefined });
    });
  });
}

// =========================================================
// B. ABOUT ME — TENTANG GUE
// =========================================================
function renderAbout() {
  const p = state.profile;
  viewRoot.innerHTML = `
    <section class="section-pad">
      <div class="kicker-row">
        <span class="label-mono">BAB 01 / TENTANG GUE</span>
        <span class="label-mono label-rust">BIOGRAFI</span>
      </div>

      <h1 class="display-title" style="font-size: 40px;">
        Tentang<br /><em>${escapeHtml(p.nickname)}.</em>
      </h1>

      <div style="margin-top: 22px;">
        <p class="body-copy dropcap">${escapeHtml(p.aboutLead)}</p>
        <p class="body-copy">${escapeHtml(p.aboutStory)}</p>
      </div>

      <blockquote class="pull-quote">
        “${escapeHtml(p.aboutPerspective)}”
      </blockquote>

      <div style="margin-top: 22px;">
        <span class="label-mono" style="margin-bottom: 10px;">ARAH KE DEPAN</span>
        <p class="body-copy">${escapeHtml(p.aboutAmbition)}</p>
      </div>
    </section>

    <div class="rule"></div>

    <section class="section-pad">
      <span class="label-mono">PRINSIP &amp; NILAI</span>
      <h2 class="section-title" style="margin-top: 6px;">Hal yang selalu dijaga.</h2>

      <div class="values-list">
        ${p.values
          .map(
            (v, idx) => `
          <div class="value-row">
            <span class="label-mono label-olive">0${idx + 1}</span>
            <div>
              <p class="value-title">${escapeHtml(v.title)}</p>
              <p class="body-copy" style="font-size: 14px;">${escapeHtml(v.note)}</p>
            </div>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="btn-row" style="margin-top: 24px;">
        <button class="btn-primary" id="about-to-exp">Lihat Pengalaman</button>
        <button class="btn-outline" id="about-to-studio">Edit di Studio</button>
      </div>
    </section>

    ${renderColophon()}
  `;

  document.getElementById("about-to-exp").addEventListener("click", () => {
    navigate("archive", { archiveTab: "experience" });
  });
  document.getElementById("about-to-studio").addEventListener("click", () => {
    navigate("studio", { studioTab: "profile" });
  });
}

// =========================================================
// C / D / E / G. ARCHIVE HUB
// =========================================================
function renderArchive() {
  const tabs = [
    { id: "experience", label: "Pengalaman" },
    { id: "education", label: "Perkuliahan" },
    { id: "hobbies", label: "Minat & Hobi" },
    { id: "journey", label: "Perjalanan" },
  ];

  viewRoot.innerHTML = `
    <div class="subtab-bar" role="tablist" aria-label="Kategori Arsip">
      ${tabs
        .map(
          (t) => `
        <button
          class="subtab ${currentArchiveTab === t.id ? "active" : ""}"
          role="tab"
          aria-selected="${currentArchiveTab === t.id}"
          data-arch-tab="${t.id}"
        >${t.label}</button>
      `
        )
        .join("")}
    </div>
    <div id="archive-content"></div>
    ${renderColophon()}
  `;

  viewRoot.querySelectorAll("[data-arch-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentArchiveTab = btn.dataset.archTab;
      renderArchive();
    });
  });

  const target = document.getElementById("archive-content");
  if (currentArchiveTab === "experience") renderExperienceSection(target);
  else if (currentArchiveTab === "education") renderEducationSection(target);
  else if (currentArchiveTab === "hobbies") renderHobbiesSection(target);
  else if (currentArchiveTab === "journey") renderJourneySection(target);
}

// C. EXPERIENCE
function renderExperienceSection(container) {
  container.innerHTML = `
    <section class="section-pad">
      <div class="kicker-row">
        <span class="label-mono">BAB 02 / PENGALAMAN KERJA</span>
        <span class="label-mono label-olive">${state.experiences.length} ENTRI</span>
      </div>

      <h1 class="section-title">Rekam jejak <em>profesional.</em></h1>
      <p class="body-copy" style="margin-top: 10px;">
        Catatan pengalaman kerja nyata tanpa tanggal, penghargaan, atau klaim yang dilebih-lebihkan.
      </p>

      ${state.experiences
        .map(
          (exp) => `
        <article class="dossier-item">
          <div class="dossier-meta">
            <span class="tag tag-olive">${escapeHtml(exp.sector || "Pengalaman")}</span>
            <span class="label-mono">${escapeHtml(exp.period || "Periode belum diisi")}</span>
          </div>
          <h2 class="dossier-role">${escapeHtml(exp.role)}</h2>
          <p class="dossier-org">${escapeHtml(exp.unit)}${exp.vendor ? ` — Vendor: ${escapeHtml(exp.vendor)}` : ""}</p>
          <p class="body-copy">${escapeHtml(exp.summary)}</p>

          <div class="dossier-grid">
            <div class="dossier-block">
              <h4>Lingkungan Kerja</h4>
              <p class="body-copy" style="font-size: 14px;">${escapeHtml(exp.environment)}</p>
            </div>
            <div class="dossier-block">
              <h4>Tanggung Jawab</h4>
              <ul class="editorial-bullets">
                ${(exp.responsibilities || []).map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
              </ul>
            </div>
            <div class="dossier-block">
              <h4>Keterampilan yang Terbangun</h4>
              <div class="tag-line" style="margin-top: 4px;">
                ${(exp.skills || []).map((s) => `<span class="tag tag-muted">${escapeHtml(s)}</span>`).join("")}
              </div>
            </div>
            <div class="dossier-block">
              <h4>Pelajaran Profesional</h4>
              <p class="body-copy" style="font-size: 14px;">${escapeHtml(exp.lessons)}</p>
            </div>
          </div>
          ${exp.note ? `<div class="auth-note">${escapeHtml(exp.note)}</div>` : ""}
        </article>
      `
        )
        .join("")}

      <div style="margin-top: 20px;">
        <button class="btn-outline" id="edit-exp-btn">Kelola Pengalaman di Studio →</button>
      </div>
    </section>
  `;

  document.getElementById("edit-exp-btn").addEventListener("click", () => {
    navigate("studio", { studioTab: "experience" });
  });
}

// D. EDUCATION
function renderEducationSection(container) {
  const ed = state.education;
  container.innerHTML = `
    <section class="section-pad">
      <div class="kicker-row">
        <span class="label-mono">BAB 03 / DUNIA PERKULIAHAN</span>
        <span class="label-mono label-rust">AKADEMIK</span>
      </div>

      <h1 class="section-title">${escapeHtml(ed.institution)}</h1>
      <p class="dossier-org" style="margin-top: 8px; color: var(--rust);">${escapeHtml(ed.field)}</p>
      <span class="tag tag-muted" style="display: inline-block; margin-bottom: 18px;">${escapeHtml(ed.status)}</span>

      <p class="body-copy dropcap">${escapeHtml(ed.story)}</p>

      <div class="dossier-grid">
        <div class="dossier-block">
          <h4>Alasan Memilih UNPAM</h4>
          <p class="body-copy" style="font-size: 14px;">${escapeHtml(ed.reasons)}</p>
        </div>

        <div class="dossier-block">
          <h4>Fokus Belajar &amp; Pemrograman</h4>
          <ul class="editorial-bullets">
            ${(ed.learningFocus || []).map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
          </ul>
        </div>

        <div class="dossier-block">
          <h4>Proyek &amp; Eksplorasi</h4>
          ${(ed.projects || [])
            .map(
              (pr) => `
            <div style="padding: 12px 0; border-bottom: 1px solid var(--rule);">
              <p style="font-weight: 600; font-size: 14.5px;">${escapeHtml(pr.title)}</p>
              <p class="body-copy" style="font-size: 13.5px; margin-top: 4px;">${escapeHtml(pr.note)}</p>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="dossier-block">
          <h4>Target Akademik</h4>
          <p class="body-copy" style="font-size: 14px;">${escapeHtml(ed.ambition)}</p>
        </div>
      </div>

      <div style="margin-top: 22px;">
        <button class="btn-outline" id="edit-edu-btn">Perbarui Info Kuliah di Studio →</button>
      </div>
    </section>
  `;

  document.getElementById("edit-edu-btn").addEventListener("click", () => {
    navigate("studio", { studioTab: "education" });
  });
}

// E. HOBBIES — DEDICATED VISUAL STORYTELLING
function renderHobbiesSection(container) {
  if (!state.hobbies.length) {
    container.innerHTML = `<section class="section-pad"><div class="empty-archive"><h3>Belum ada hobi tercatat</h3><p>Tambahkan lewat mode Studio.</p></div></section>`;
    return;
  }

  const activeHobby = state.hobbies.find((h) => h.id === currentHobbyId) || state.hobbies[0];
  currentHobbyId = activeHobby.id;
  const activeIdx = state.hobbies.findIndex((h) => h.id === activeHobby.id);

  container.innerHTML = `
    <section class="section-pad">
      <div class="kicker-row">
        <span class="label-mono">BAB 04 / MINAT &amp; HOBI</span>
        <span class="label-mono">${String(activeIdx + 1).padStart(2, "0")} / ${String(state.hobbies.length).padStart(2, "0")}</span>
      </div>

      <h1 class="section-title" style="margin-bottom: 16px;">Hal-hal yang <em>menghidupkan</em> hari.</h1>

      <div class="hobby-selector" role="tablist" aria-label="Pilih topik hobi">
        ${state.hobbies
          .map(
            (h) => `
          <button
            class="hobby-chip ${h.id === activeHobby.id ? "active" : ""}"
            role="tab"
            aria-selected="${h.id === activeHobby.id}"
            data-hobby-id="${escapeHtml(h.id)}"
          >${escapeHtml(h.label)}</button>
        `
          )
          .join("")}
      </div>

      <article class="hobby-feature">
        ${
          activeHobby.photo && activeHobby.photoLayout === "full"
            ? `
          <figure class="hobby-photo-full">
            <div class="hobby-photo-caption">
              <span class="label-mono">${escapeHtml(activeHobby.category)}</span>
              <span class="label-mono">NO. 0${activeIdx + 1}</span>
            </div>
            <img src="${escapeHtml(activeHobby.photo)}" alt="${escapeHtml(activeHobby.label)}" />
            <figcaption class="hobby-photo-title">${escapeHtml(activeHobby.label)}</figcaption>
          </figure>
        `
            : `
          <div
            class="hobby-banner ${escapeHtml(activeHobby.tone || "tone-stone")}"
            ${
              activeHobby.photo
                ? `style="background-image: linear-gradient(rgba(23,23,23,0.35), rgba(23,23,23,0.72)), url('${escapeHtml(activeHobby.photo)}'); background-size: cover; background-position: ${escapeHtml(activeHobby.photoPosition || "center")};"`
                : ""
            }
          >
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span class="hobby-banner-index">${escapeHtml(activeHobby.category)}</span>
              <span class="hobby-banner-index">NO. 0${activeIdx + 1}</span>
            </div>
            <h2 class="hobby-banner-title">${escapeHtml(activeHobby.label)}</h2>
          </div>
        `
        }

        <h3 class="subhead" style="color: var(--ink); margin-bottom: 12px;">${escapeHtml(activeHobby.title)}</h3>
        <p class="body-copy">${escapeHtml(activeHobby.story)}</p>

        <div class="hobby-meta-row">
          <span class="label-mono">CATATAN</span>
          <span style="font-size: 13px; color: var(--ink-soft); text-align: right; max-width: 65%;">${escapeHtml(activeHobby.detail)}</span>
        </div>
      </article>
    </section>
  `;

  container.querySelectorAll("[data-hobby-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentHobbyId = btn.dataset.hobbyId;
      renderHobbiesSection(container);
    });
  });
}

// G. JOURNEY — INTERACTIVE TIMELINE
function renderJourneySection(container) {
  const filters = [
    { id: "all", label: "Semua" },
    { id: "work", label: "Kerja" },
    { id: "education", label: "Kuliah" },
    { id: "tech", label: "Teknologi" },
    { id: "personal", label: "Pribadi" },
  ];

  const items = state.timeline.filter((item) =>
    currentTimelineFilter === "all" ? true : item.category === currentTimelineFilter
  );

  const catLabel = {
    work: "Kerja",
    education: "Kuliah",
    tech: "Teknologi",
    personal: "Pribadi",
  };

  container.innerHTML = `
    <section class="section-pad">
      <div class="kicker-row">
        <span class="label-mono">BAB 06 / PERJALANAN</span>
        <span class="label-mono label-olive">${items.length} MILESTONE</span>
      </div>

      <h1 class="section-title" style="margin-bottom: 12px;">Linimasa <em>bertumbuh.</em></h1>
      <p class="body-copy" style="margin-bottom: 18px;">
        Menghubungkan pengalaman kerja, perkuliahan, proses belajar teknologi, dan langkah baru di masa depan.
      </p>

      <div class="filter-row">
        ${filters
          .map(
            (f) => `
          <button class="hobby-chip ${currentTimelineFilter === f.id ? "active" : ""}" data-tl-filter="${f.id}">
            ${f.label}
          </button>
        `
          )
          .join("")}
      </div>

      ${
        items.length
          ? `
        <div class="timeline">
          ${items
            .map(
              (item) => `
            <div class="timeline-item">
              <span class="timeline-dot cat-${escapeHtml(item.category)}"></span>
              <div style="display:flex; gap:10px; align-items:center;">
                <span class="label-mono label-rust">${escapeHtml(item.year)}</span>
                <span class="label-mono">· ${escapeHtml(catLabel[item.category] || item.category)}</span>
              </div>
              <h3 class="timeline-title">${escapeHtml(item.title)}</h3>
              <p class="body-copy" style="font-size: 14px;">${escapeHtml(item.description)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      `
          : `<div class="empty-archive"><p style="margin-bottom:0;">Belum ada catatan pada kategori ini.</p></div>`
      }

      <div style="margin-top: 22px;">
        <button class="btn-primary" id="add-tl-quick-btn">+ Tambah Catatan Perjalanan</button>
      </div>
    </section>
  `;

  container.querySelectorAll("[data-tl-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentTimelineFilter = btn.dataset.tlFilter;
      renderJourneySection(container);
    });
  });

  document.getElementById("add-tl-quick-btn").addEventListener("click", openAddTimelineSheet);
}

// =========================================================
// F. HANGOUT & EXPLORATION — NONGKRONG
// =========================================================
function renderHangout() {
  viewRoot.innerHTML = `
    <section class="section-pad">
      <div class="kicker-row">
        <span class="label-mono">BAB 05 / NONGKRONG</span>
        <span class="label-mono label-rust">${state.hangouts.length} ARSIP</span>
      </div>

      <h1 class="section-title">Jurnal <em>tempat &amp; cerita.</em></h1>
      <p class="body-copy" style="margin-top: 10px; margin-bottom: 18px;">
        Arsip visual tempat ngopi, ruang santai, kuliner, atau akhir pekan. Sengaja dikosongkan agar hanya berisi tempat yang benar-benar pernah dikunjungi Galuh.
      </p>

      <div class="gallery-toolbar">
        <span class="label-mono">FOTO &amp; LOKASI</span>
        <button class="btn-primary" id="open-add-hangout-btn">+ Tambah Momen</button>
      </div>

      ${
        state.hangouts.length === 0
          ? `
        <div class="empty-archive">
          <h3>Belum ada tempat yang dicatat.</h3>
          <p>Unggah foto pertamamu beserta nama lokasi, tanggal, dan catatan pribadi kapan pun kamu siap.</p>
          <button class="btn-outline" id="empty-add-hangout-btn">Catat Lokasi Pertama</button>
        </div>
      `
          : `
        <div class="gallery-feed">
          ${state.hangouts
            .map(
              (entry) => `
            <article class="journal-entry">
              ${
                entry.photo
                  ? `<img class="journal-photo" src="${entry.photo}" alt="${escapeHtml(entry.place)}" />`
                  : `<div class="journal-photo-empty"><span class="placeholder-note">Tanpa foto</span></div>`
              }
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <span class="tag tag-muted">${escapeHtml(entry.category || "Nongkrong")}</span>
                <span class="label-mono">${escapeHtml(entry.date || "Tanggal belum diisi")}</span>
              </div>
              <h2 class="journal-title">${escapeHtml(entry.place)}</h2>
              ${entry.location ? `<p class="label-mono" style="margin-bottom:8px;">${escapeHtml(entry.location)}</p>` : ""}
              <p class="body-copy" style="font-size: 14px;">${escapeHtml(entry.note || "Tidak ada catatan tambahan.")}</p>
              <div style="margin-top: 10px;">
                <button class="text-action-btn" style="color:var(--rust); border-bottom-color:var(--rust);" data-del-hangout="${escapeHtml(entry.id)}">Hapus catatan</button>
              </div>
            </article>
          `
            )
            .join("")}
        </div>
      `
      }
    </section>

    ${renderColophon()}
  `;

  document.getElementById("open-add-hangout-btn").addEventListener("click", openAddHangoutSheet);
  const emptyBtn = document.getElementById("empty-add-hangout-btn");
  if (emptyBtn) emptyBtn.addEventListener("click", openAddHangoutSheet);

  viewRoot.querySelectorAll("[data-del-hangout]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.hangouts = state.hangouts.filter((h) => h.id !== btn.dataset.delHangout);
      saveState();
      renderHangout();
      showToast("Catatan nongkrong dihapus.");
    });
  });
}

function openAddHangoutSheet() {
  let pendingPhoto = "";
  openSheet(
    "TAMBAH CATATAN NONGKRONG",
    `
    <form class="form-stack" id="hangout-form">
      <div class="field">
        <label for="h-place">Nama Tempat *</label>
        <input id="h-place" type="text" required placeholder="Contoh: Kedai kopi lokal" />
      </div>
      <div class="field">
        <label for="h-loc">Kota / Area</label>
        <input id="h-loc" type="text" placeholder="Contoh: Cinere, Depok" />
      </div>
      <div class="field">
        <label for="h-cat">Kategori</label>
        <select id="h-cat">
          <option value="Coffee Shop">Coffee Shop</option>
          <option value="Outdoor">Outdoor</option>
          <option value="Kuliner">Kuliner</option>
          <option value="Akhir Pekan">Akhir Pekan</option>
          <option value="Perjalanan">Perjalanan</option>
        </select>
      </div>
      <div class="field">
        <label for="h-date">Tanggal</label>
        <input id="h-date" type="date" />
      </div>
      <div class="field">
        <label for="h-note">Catatan Pribadi</label>
        <textarea id="h-note" placeholder="Cerita singkat, suasana, atau kenapa tempat ini berkesan..."></textarea>
      </div>
      <div class="field">
        <label for="h-photo">Foto (Opsional)</label>
        <div class="file-upload-box">
          <span class="label-mono">PILIH FOTO DARI PERANGKAT</span>
          <input id="h-photo" type="file" accept="image/*" />
          <img id="h-photo-preview" class="preview-thumb" style="display:none;" alt="Pratinjau foto" />
        </div>
      </div>
      <button type="submit" class="btn-primary">Simpan ke Jurnal</button>
    </form>
  `
  );

  const fileInput = document.getElementById("h-photo");
  const preview = document.getElementById("h-photo-preview");
  fileInput.addEventListener("change", async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    try {
      pendingPhoto = await readAndCompressImage(file);
      preview.src = pendingPhoto;
      preview.style.display = "block";
    } catch (err) {
      showToast(err.message);
    }
  });

  document.getElementById("hangout-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const place = document.getElementById("h-place").value.trim();
    if (!place) return;

    state.hangouts.unshift({
      id: `hg-${Date.now()}`,
      place,
      location: document.getElementById("h-loc").value.trim(),
      category: document.getElementById("h-cat").value,
      date: document.getElementById("h-date").value,
      note: document.getElementById("h-note").value.trim(),
      photo: pendingPhoto,
    });

    if (saveState()) {
      closeSheet();
      renderHangout();
      showToast("Momen tersimpan ke arsip.");
    }
  });
}

function openAddTimelineSheet() {
  openSheet(
    "TAMBAH CATATAN PERJALANAN",
    `
    <form class="form-stack" id="timeline-form">
      <div class="field">
        <label for="tl-year">Waktu / Tahun *</label>
        <input id="tl-year" type="text" required placeholder="Contoh: 2026 / Sedang berjalan" />
      </div>
      <div class="field">
        <label for="tl-cat">Kategori</label>
        <select id="tl-cat">
          <option value="personal">Pribadi</option>
          <option value="education">Kuliah</option>
          <option value="work">Kerja</option>
          <option value="tech">Teknologi</option>
        </select>
      </div>
      <div class="field">
        <label for="tl-title">Judul Milestone *</label>
        <input id="tl-title" type="text" required placeholder="Tulis momen penting..." />
      </div>
      <div class="field">
        <label for="tl-desc">Cerita Singkat *</label>
        <textarea id="tl-desc" required placeholder="Apa yang terjadi atau sedang dibangun?"></textarea>
      </div>
      <button type="submit" class="btn-primary">Simpan ke Linimasa</button>
    </form>
  `
  );

  document.getElementById("timeline-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.timeline.unshift({
      id: `tl-${Date.now()}`,
      year: document.getElementById("tl-year").value.trim(),
      category: document.getElementById("tl-cat").value,
      title: document.getElementById("tl-title").value.trim(),
      description: document.getElementById("tl-desc").value.trim(),
    });
    saveState();
    closeSheet();
    if (currentRoute === "archive" && currentArchiveTab === "journey") renderArchive();
    else renderStudio();
    showToast("Catatan perjalanan ditambahkan.");
  });
}

// =========================================================
// H. CONTACT — CONNECT WITH ME
// =========================================================
function renderContact() {
  viewRoot.innerHTML = `
    <section class="section-pad">
      <div class="kicker-row">
        <span class="label-mono">BAB 07 / KONTAK</span>
        <span class="label-mono label-olive">TERBUKA</span>
      </div>

      <h1 class="display-title" style="font-size: 40px;">Mari <em>terhubung.</em></h1>
      <p class="body-copy" style="margin-top: 12px; margin-bottom: 18px;">
        Kalau ingin ngobrol soal teknologi, proyek kolaborasi, sepak bola, atau sekadar menyapa, tautan di bawah dapat diperbarui dengan akun asli melalui mode Studio.
      </p>

      <div>
        ${state.contacts
          .map(
            (c) => `
          <div class="contact-row">
            <div>
              <p class="contact-platform">${escapeHtml(c.platform)}</p>
              <p class="contact-value ${c.isPlaceholder ? "is-placeholder" : ""}">${escapeHtml(c.handle)}</p>
            </div>
            <div>
              ${
                c.url
                  ? `<a class="btn-outline" href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer">Buka</a>`
                  : `<button class="btn-outline" data-copy-contact="${escapeHtml(c.handle)}" data-is-ph="${c.isPlaceholder ? "1" : "0"}">Salin</button>`
              }
            </div>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="auth-note">
        Semua akun di atas masih berupa placeholder. Perbarui dengan tautan asli di <strong>Studio → Kontak</strong>.
      </div>

      <div style="margin-top: 20px;">
        <button class="btn-primary" id="contact-studio-btn">Atur Tautan di Studio</button>
      </div>
    </section>

    ${renderColophon()}
  `;

  viewRoot.querySelectorAll("[data-copy-contact]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (btn.dataset.isPh === "1") {
        showToast("Tautan masih placeholder — ubah di Studio.");
        return;
      }
      try {
        await navigator.clipboard.writeText(btn.dataset.copyContact);
        showToast("Kontak disalin.");
      } catch {
        showToast("Gagal menyalin.");
      }
    });
  });

  document.getElementById("contact-studio-btn").addEventListener("click", () => {
    navigate("studio", { studioTab: "contacts" });
  });
}

// =========================================================
// PRIVATE STUDIO / PERSONAL CMS
// =========================================================
function renderStudio() {
  const tabs = [
    { id: "profile", label: "Profil & Bio" },
    { id: "experience", label: "Pengalaman" },
    { id: "education", label: "Kuliah" },
    { id: "hobbies", label: "Hobi" },
    { id: "timeline", label: "Linimasa" },
    { id: "contacts", label: "Kontak" },
    { id: "system", label: "Cadangan" },
  ];

  viewRoot.innerHTML = `
    <div class="studio-banner">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="label-mono">AREA PRIVAT / STUDIO</span>
        <button class="close-btn" id="exit-studio-btn">← KELUAR</button>
      </div>
      <h2>Kelola Arsip Personal</h2>
      <p>Semua perubahan tersimpan otomatis di penyimpanan lokal perangkat ini. Terpisah dari tampilan baca publik.</p>
    </div>

    <div class="subtab-bar" role="tablist" aria-label="Menu Studio">
      ${tabs
        .map(
          (t) => `
        <button class="subtab ${currentStudioTab === t.id ? "active" : ""}" data-studio-tab="${t.id}">${t.label}</button>
      `
        )
        .join("")}
    </div>

    <section class="section-pad" id="studio-body"></section>
  `;

  document.getElementById("exit-studio-btn").addEventListener("click", () => navigate("home"));
  viewRoot.querySelectorAll("[data-studio-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentStudioTab = btn.dataset.studioTab;
      renderStudio();
    });
  });

  const body = document.getElementById("studio-body");
  if (currentStudioTab === "profile") renderStudioProfile(body);
  else if (currentStudioTab === "experience") renderStudioExperience(body);
  else if (currentStudioTab === "education") renderStudioEducation(body);
  else if (currentStudioTab === "hobbies") renderStudioHobbies(body);
  else if (currentStudioTab === "timeline") renderStudioTimeline(body);
  else if (currentStudioTab === "contacts") renderStudioContacts(body);
  else if (currentStudioTab === "system") renderStudioSystem(body);
}

function renderStudioProfile(container) {
  const p = state.profile;
  container.innerHTML = `
    <form class="form-stack" id="studio-profile-form">
      <div class="field">
        <label>Foto Profil</label>
        <div class="file-upload-box">
          <span class="label-mono">UNGGAH FOTO POTRET</span>
          <input id="sp-photo" type="file" accept="image/*" />
          ${
            p.profilePhoto
              ? `<img src="${p.profilePhoto}" class="preview-thumb" alt="Foto profil saat ini" />`
              : `<p class="field-hint">Belum ada foto profil.</p>`
          }
        </div>
      </div>
      <div class="field">
        <label for="sp-name">Nama Lengkap</label>
        <input id="sp-name" type="text" value="${escapeHtml(p.fullName)}" />
      </div>
      <div class="field">
        <label for="sp-loc">Lokasi</label>
        <input id="sp-loc" type="text" value="${escapeHtml(p.location)}" />
      </div>
      <div class="field">
        <label for="sp-head">Headline Beranda</label>
        <input id="sp-head" type="text" value="${escapeHtml(p.headline)}" />
      </div>
      <div class="field">
        <label for="sp-sub">Subheadline Beranda</label>
        <input id="sp-sub" type="text" value="${escapeHtml(p.subheadline)}" />
      </div>
      <div class="field">
        <label for="sp-intro">Pengantar Singkat</label>
        <textarea id="sp-intro">${escapeHtml(p.shortIntro)}</textarea>
      </div>
      <div class="field">
        <label for="sp-lead">Cerita Tentang Gue — Pembuka</label>
        <textarea id="sp-lead">${escapeHtml(p.aboutLead)}</textarea>
      </div>
      <div class="field">
        <label for="sp-story">Cerita Tentang Gue — Perjalanan</label>
        <textarea id="sp-story">${escapeHtml(p.aboutStory)}</textarea>
      </div>
      <div class="field">
        <label for="sp-quote">Kutipan / Perspektif Hidup</label>
        <textarea id="sp-quote">${escapeHtml(p.aboutPerspective)}</textarea>
      </div>
      <div class="field">
        <label for="sp-amb">Arah Ke Depan</label>
        <textarea id="sp-amb">${escapeHtml(p.aboutAmbition)}</textarea>
      </div>
      <div class="btn-row">
        <button type="submit" class="btn-primary">Simpan Profil</button>
        ${p.profilePhoto ? `<button type="button" class="btn-outline btn-danger" id="remove-photo-btn">Hapus Foto</button>` : ""}
      </div>
    </form>
  `;

  document.getElementById("sp-photo").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      state.profile.profilePhoto = await readAndCompressImage(file, 800, 0.8);
      saveState();
      renderStudioProfile(container);
      showToast("Foto profil diperbarui.");
    } catch (err) {
      showToast(err.message);
    }
  });

  const rmBtn = document.getElementById("remove-photo-btn");
  if (rmBtn) {
    rmBtn.addEventListener("click", () => {
      state.profile.profilePhoto = "";
      saveState();
      renderStudioProfile(container);
      showToast("Foto profil dihapus.");
    });
  }

  document.getElementById("studio-profile-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.profile.fullName = document.getElementById("sp-name").value.trim() || state.profile.fullName;
    state.profile.location = document.getElementById("sp-loc").value.trim();
    state.profile.headline = document.getElementById("sp-head").value.trim();
    state.profile.subheadline = document.getElementById("sp-sub").value.trim();
    state.profile.shortIntro = document.getElementById("sp-intro").value.trim();
    state.profile.aboutLead = document.getElementById("sp-lead").value.trim();
    state.profile.aboutStory = document.getElementById("sp-story").value.trim();
    state.profile.aboutPerspective = document.getElementById("sp-quote").value.trim();
    state.profile.aboutAmbition = document.getElementById("sp-amb").value.trim();
    saveState();
    showToast("Profil berhasil disimpan.");
  });
}

function renderStudioExperience(container) {
  container.innerHTML = `
    <div style="margin-bottom: 18px;">
      <button class="btn-primary" id="studio-add-exp">+ Tambah Pengalaman</button>
    </div>
    ${state.experiences
      .map(
        (exp) => `
      <div class="studio-record">
        <div>
          <p class="studio-record-title">${escapeHtml(exp.role)}</p>
          <p class="studio-record-meta">${escapeHtml(exp.unit)} · ${escapeHtml(exp.period)}</p>
        </div>
        <div class="btn-row">
          <button class="btn-outline" style="min-height:34px; padding:0 10px;" data-edit-exp="${escapeHtml(exp.id)}">Edit</button>
          <button class="btn-outline btn-danger" style="min-height:34px; padding:0 10px;" data-del-exp="${escapeHtml(exp.id)}">Hapus</button>
        </div>
      </div>
    `
      )
      .join("")}
  `;

  document.getElementById("studio-add-exp").addEventListener("click", () => openExperienceForm());
  container.querySelectorAll("[data-edit-exp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = state.experiences.find((x) => x.id === btn.dataset.editExp);
      if (target) openExperienceForm(target);
    });
  });
  container.querySelectorAll("[data-del-exp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.experiences = state.experiences.filter((x) => x.id !== btn.dataset.delExp);
      saveState();
      renderStudioExperience(container);
      showToast("Pengalaman dihapus.");
    });
  });
}

function openExperienceForm(existing = null) {
  openSheet(
    existing ? "EDIT PENGALAMAN" : "TAMBAH PENGALAMAN",
    `
    <form class="form-stack" id="exp-form">
      <div class="field">
        <label for="ef-role">Peran / Posisi *</label>
        <input id="ef-role" type="text" required value="${escapeHtml(existing?.role || "")}" />
      </div>
      <div class="field">
        <label for="ef-unit">Tempat / Unit Kerja *</label>
        <input id="ef-unit" type="text" required value="${escapeHtml(existing?.unit || "")}" />
      </div>
      <div class="field">
        <label for="ef-vendor">Vendor (Opsional)</label>
        <input id="ef-vendor" type="text" value="${escapeHtml(existing?.vendor || "")}" />
      </div>
      <div class="field">
        <label for="ef-period">Periode Kerja</label>
        <input id="ef-period" type="text" placeholder="Contoh: Tahun mulai – selesai" value="${escapeHtml(existing?.period || "")}" />
      </div>
      <div class="field">
        <label for="ef-summary">Ringkasan</label>
        <textarea id="ef-summary">${escapeHtml(existing?.summary || "")}</textarea>
      </div>
      <div class="field">
        <label for="ef-resp">Tanggung Jawab (satu per baris)</label>
        <textarea id="ef-resp">${escapeHtml((existing?.responsibilities || []).join("\n"))}</textarea>
      </div>
      <div class="field">
        <label for="ef-skills">Keterampilan (pisahkan dengan koma)</label>
        <input id="ef-skills" type="text" value="${escapeHtml((existing?.skills || []).join(", "))}" />
      </div>
      <button type="submit" class="btn-primary">Simpan Pengalaman</button>
    </form>
  `
  );

  document.getElementById("exp-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const record = {
      id: existing ? existing.id : `exp-${Date.now()}`,
      role: document.getElementById("ef-role").value.trim(),
      unit: document.getElementById("ef-unit").value.trim(),
      vendor: document.getElementById("ef-vendor").value.trim(),
      sector: existing?.sector || "Pengalaman Kerja",
      period: document.getElementById("ef-period").value.trim() || "Periode belum diisi",
      summary: document.getElementById("ef-summary").value.trim(),
      responsibilities: document
        .getElementById("ef-resp")
        .value.split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      environment: existing?.environment || "Lingkungan kerja profesional.",
      skills: document
        .getElementById("ef-skills")
        .value.split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      lessons: existing?.lessons || "Dapat diperbarui di Studio.",
      note: "",
    };

    if (existing) {
      state.experiences = state.experiences.map((x) => (x.id === existing.id ? record : x));
    } else {
      state.experiences.unshift(record);
    }
    saveState();
    closeSheet();
    renderStudio();
    showToast("Pengalaman disimpan.");
  });
}

function renderStudioEducation(container) {
  const ed = state.education;
  container.innerHTML = `
    <form class="form-stack" id="studio-edu-form">
      <div class="field">
        <label for="ed-inst">Institusi</label>
        <input id="ed-inst" type="text" value="${escapeHtml(ed.institution)}" />
      </div>
      <div class="field">
        <label for="ed-field">Program Studi / Bidang</label>
        <input id="ed-field" type="text" value="${escapeHtml(ed.field)}" />
      </div>
      <div class="field">
        <label for="ed-status">Status / Semester</label>
        <input id="ed-status" type="text" value="${escapeHtml(ed.status)}" />
      </div>
      <div class="field">
        <label for="ed-story">Cerita Perkuliahan</label>
        <textarea id="ed-story">${escapeHtml(ed.story)}</textarea>
      </div>
      <div class="field">
        <label for="ed-reason">Alasan Memilih Kampus</label>
        <textarea id="ed-reason">${escapeHtml(ed.reasons)}</textarea>
      </div>
      <div class="field">
        <label for="ed-amb">Target Akademik</label>
        <textarea id="ed-amb">${escapeHtml(ed.ambition)}</textarea>
      </div>
      <button type="submit" class="btn-primary">Simpan Info Kuliah</button>
    </form>
  `;

  document.getElementById("studio-edu-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.education.institution = document.getElementById("ed-inst").value.trim();
    state.education.field = document.getElementById("ed-field").value.trim();
    state.education.status = document.getElementById("ed-status").value.trim();
    state.education.story = document.getElementById("ed-story").value.trim();
    state.education.reasons = document.getElementById("ed-reason").value.trim();
    state.education.ambition = document.getElementById("ed-amb").value.trim();
    saveState();
    showToast("Info perkuliahan disimpan.");
  });
}

function renderStudioHobbies(container) {
  container.innerHTML = `
    <form class="form-stack" id="add-hobby-form" style="padding-bottom: 20px; border-bottom: 1px solid var(--rule); margin-bottom: 14px;">
      <span class="label-mono">TAMBAH TOPIK HOBI BARU</span>
      <div class="field">
        <label for="hb-label">Nama Hobi *</label>
        <input id="hb-label" type="text" required placeholder="Contoh: Fotografi jalanan" />
      </div>
      <div class="field">
        <label for="hb-title">Judul Cerita *</label>
        <input id="hb-title" type="text" required placeholder="Kalimat singkat yang menggambarkan minat ini" />
      </div>
      <div class="field">
        <label for="hb-story">Cerita</label>
        <textarea id="hb-story" placeholder="Kenapa kamu menyukai hal ini?"></textarea>
      </div>
      <button type="submit" class="btn-primary">+ Tambah Hobi</button>
    </form>

    ${state.hobbies
      .map(
        (h) => `
      <div class="studio-record">
        <div>
          <p class="studio-record-title">${escapeHtml(h.label)}</p>
          <p class="studio-record-meta">${escapeHtml(h.category)}</p>
        </div>
        <button class="btn-outline btn-danger" style="min-height:34px; padding:0 10px;" data-del-hobby="${escapeHtml(h.id)}">Hapus</button>
      </div>
    `
      )
      .join("")}
  `;

  document.getElementById("add-hobby-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.hobbies.push({
      id: `hob-${Date.now()}`,
      label: document.getElementById("hb-label").value.trim(),
      category: "Minat Personal",
      tone: "tone-stone",
      title: document.getElementById("hb-title").value.trim(),
      story: document.getElementById("hb-story").value.trim() || "Catatan dapat dilengkapi kapan saja.",
      detail: "Ditambahkan melalui Studio.",
    });
    saveState();
    renderStudioHobbies(container);
    showToast("Hobi baru ditambahkan.");
  });

  container.querySelectorAll("[data-del-hobby]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.hobbies = state.hobbies.filter((h) => h.id !== btn.dataset.delHobby);
      saveState();
      renderStudioHobbies(container);
      showToast("Hobi dihapus.");
    });
  });
}

function renderStudioTimeline(container) {
  container.innerHTML = `
    <div style="margin-bottom: 18px;">
      <button class="btn-primary" id="st-add-tl">+ Tambah Catatan Linimasa</button>
    </div>
    ${state.timeline
      .map(
        (item) => `
      <div class="studio-record">
        <div>
          <p class="studio-record-title">${escapeHtml(item.title)}</p>
          <p class="studio-record-meta">${escapeHtml(item.year)} · ${escapeHtml(item.category)}</p>
        </div>
        <button class="btn-outline btn-danger" style="min-height:34px; padding:0 10px;" data-del-tl="${escapeHtml(item.id)}">Hapus</button>
      </div>
    `
      )
      .join("")}
  `;

  document.getElementById("st-add-tl").addEventListener("click", openAddTimelineSheet);
  container.querySelectorAll("[data-del-tl]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.timeline = state.timeline.filter((x) => x.id !== btn.dataset.delTl);
      saveState();
      renderStudioTimeline(container);
      showToast("Catatan linimasa dihapus.");
    });
  });
}

function renderStudioContacts(container) {
  container.innerHTML = `
    <form class="form-stack" id="studio-contacts-form">
      ${state.contacts
        .map(
          (c, i) => `
        <div class="field" style="padding-bottom: 14px; border-bottom: 1px solid var(--rule);">
          <label>${escapeHtml(c.platform)} — Tampilan Teks</label>
          <input type="text" data-ch-idx="${i}" value="${escapeHtml(c.handle)}" />
          <label style="margin-top:8px;">URL Tautan (opsional)</label>
          <input type="url" data-cu-idx="${i}" placeholder="https://..." value="${escapeHtml(c.url || "")}" />
        </div>
      `
        )
        .join("")}
      <button type="submit" class="btn-primary">Simpan Kontak</button>
    </form>
  `;

  document.getElementById("studio-contacts-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.contacts = state.contacts.map((c, i) => {
      const handle = container.querySelector(`[data-ch-idx="${i}"]`).value.trim();
      const url = container.querySelector(`[data-cu-idx="${i}"]`).value.trim();
      return {
        ...c,
        handle: handle || c.handle,
        url,
        isPlaceholder: !url && /belum/i.test(handle),
      };
    });
    saveState();
    showToast("Tautan kontak diperbarui.");
  });
}

function renderStudioSystem(container) {
  container.innerHTML = `
    <div class="form-stack">
      <div class="auth-note" style="margin-top:0;">
        Data arsip disimpan di <code>localStorage</code> browser/perangkat ini. Gunakan fitur ekspor untuk menyimpan salinan cadangan.
      </div>
      <div class="btn-row">
        <button class="btn-primary" id="export-json-btn">Ekspor Cadangan JSON</button>
        <button class="btn-outline btn-danger" id="reset-data-btn">Reset ke Bawaan</button>
      </div>
    </div>
  `;

  document.getElementById("export-json-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "galuh-guytama-arsip.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("File cadangan JSON diunduh.");
  });

  document.getElementById("reset-data-btn").addEventListener("click", () => {
    state = createDefaultData();
    saveState();
    renderStudioSystem(container);
    showToast("Arsip dikembalikan ke data awal.");
  });
}

// =========================================================
// THEME: LIGHT & DARK MODE (ARCHIVAL PAPER / CHARCOAL)
// =========================================================
const THEME_KEY = "galuh_guytama_theme_v1";
const themeToggleBtn = document.getElementById("theme-toggle-btn");
const themeToggleLabel = document.getElementById("theme-toggle-label");
const themeMetaTag = document.querySelector('meta[name="theme-color"]');

function getPreferredTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // ignore storage errors
  }
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.setAttribute("data-theme", theme);
  themeToggleLabel.textContent = isDark ? "✹" : "⏾";
  themeToggleBtn.setAttribute("aria-pressed", String(isDark));
  themeToggleBtn.setAttribute(
    "aria-label",
    isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap"
  );
  if (themeMetaTag) {
    themeMetaTag.setAttribute("content", isDark ? "#141412" : "#F5F2EB");
  }
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore storage errors
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  applyTheme(next);
  showToast(next === "dark" ? "Mode gelap aktif." : "Mode terang aktif.");
}

// =========================================================
// GLOBAL EVENT WIRING
// =========================================================
themeToggleBtn.addEventListener("click", toggleTheme);
document.getElementById("go-home-btn").addEventListener("click", () => navigate("home"));
studioBtn.addEventListener("click", () => navigate(currentRoute === "studio" ? "home" : "studio"));
openIndexBtn.addEventListener("click", openDrawer);
document.getElementById("close-index-btn").addEventListener("click", closeDrawer);
document.getElementById("drawer-studio-btn").addEventListener("click", () => navigate("studio"));

document.getElementById("close-sheet-btn").addEventListener("click", closeSheet);
sheetBackdrop.addEventListener("click", (e) => {
  if (e.target === sheetBackdrop) closeSheet();
});

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.addEventListener("click", () => navigate(btn.dataset.route));
});

// Close overlays on Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeDrawer();
    closeSheet();
  }
});

// Boot application
applyTheme(getPreferredTheme());
updateNavHighlight();
renderCurrentView();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js");
  });
}
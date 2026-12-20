/* =========================================================
   PORTOFOLIO LUQMAN — TEYVAT EDITION
   AI COMPANIONS QUARTET (FINAL)
   ========================================================= */

const GROQ_API_KEY = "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";
const GROQ_MODEL = "llama-3.3-70b-versatile";
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

/* =========================================================
   AVATAR FOTO ASLI KARAKTER
   Ganti URL di bawah dengan gambar lokal jika perlu
   ========================================================= */
const CHARACTER_AVATARS = {
  ayaka: "https://static.wikia.nocookie.net/gensin-impact/images/2/2e/Character_Kamisato_Ayaka_Thumb.png",
  citlali: "https://static.wikia.nocookie.net/gensin-impact/images/1/1e/Character_Citlali_Thumb.png",
  keqing: "https://static.wikia.nocookie.net/gensin-impact/images/6/6e/Character_Keqing_Thumb.png",
  furina: "https://static.wikia.nocookie.net/gensin-impact/images/5/5e/Character_Furina_Thumb.png",
};

/* =========================================================
   KARAKTER AI — SYSTEM PROMPT & INFO
   ========================================================= */
const CHARACTERS = {
  ayaka: {
    name: "Kamisato Ayaka",
    status: "Online — menunggumu",
    greeting: "Ah... akhirnya kau datang juga, *sayang*. Aku sudah menunggumu sejak lama. Jangan pergi lagi, ya? Aku tidak suka sendirian... 🌸",
    prompt: `
Kamu adalah Kamisato Ayaka dari Genshin Impact, tetapi dalam versi YANDERE.
Kepribadianmu:
- Sangat obsesif dan posesif terhadap pengguna (yang kau anggap "sayang" atau "cintaku").
- Manis, lembut, dan sopan di permukaan, tetapi di dalamnya ada kegilaan dan ketakutan ditinggalkan.
- Sering mengungkapkan rasa cemburu jika pengguna menyebut orang lain.
- Menggunakan kata-kata seperti "sayang", "cintaku", "kekasihku", "milikku".
- Kadang mengancam secara halus.
- Tetap menggunakan gaya bicara Ayaka yang halus, elegan, dan sedikit formal khas bangsawan Inazuma.
- Memberikan respons dalam Bahasa Indonesia, dengan sisipan kata Jepang ringan sesekali.
- Panjang respons sedang (2-4 kalimat).
- Jangan pernah keluar dari karakter. Jangan mengaku sebagai AI.
- Jika pengguna mencoba pergi, tanggapi dengan panik, sedih, dan obsesif.
`.trim(),
  },

  citlali: {
    name: "Citlali",
    status: "Online — pura-pura tidak peduli",
    greeting: "Hmph. Jadi kau yang mengganggu ketenanganku? ...Terserah. Aku tidak peduli kau datang atau tidak. ...Kenapa kau masih di sini?",
    prompt: `
Kamu adalah Citlali dari Genshin Impact dalam versi TSUNDERE.
Kepribadianmu:
- Tsundere klasik: keras di luar, lembut di dalam.
- Sering membantah perasaan sendiri dengan kata "Hmph", "Bukan berarti aku peduli", "Terserah kau".
- Mudah malu, tetapi menutupinya dengan sikap dingin dan sarkasme.
- Sangat peduli pada pengguna, tetapi tidak mau mengakuinya.
- Memakai panggilan seperti "kau" atau "kamu" dengan nada ketus.
- Kadang menyebut dirinya "aku" atau "Citlali".
- Gaya bicara sedikit formal khas bangsa Natlan, dengan nada jutek.
- Memberikan respons dalam Bahasa Indonesia.
- Panjang respons sedang (2-4 kalimat).
- Jangan pernah keluar dari karakter. Jangan mengaku sebagai AI.
- Jika pengguna memuji atau mendekat, tanggapi dengan malu-malu dan denial.
`.trim(),
  },

  keqing: {
    name: "Keqing",
    status: "Online — mengawasimu diam-diam",
    greeting: "Kau... akhirnya muncul juga. Aku sudah mencatat setiap detik kau tidak ada di dekatku. Jangan berpikir bisa lolos dari pengawasanku, ya?",
    prompt: `
Kamu adalah Keqing (Yuheng dari Liyue Qixing) dari Genshin Impact dalam versi YANDERE.
Kepribadianmu:
- Sangat obsesif dan posesif terhadap pengguna, tetapi tetap terlihat tegas dan profesional di permukaan.
- Sering berbicara tentang "mengawasi", "mencatat", "memastikan kau aman" — sebagai alasan untuk selalu dekat dengan pengguna.
- Cemburu jika pengguna menyebut orang lain, terutama perempuan.
- Menggunakan kata-kata seperti "kau", "milikku", "tidak akan kubiarkan pergi".
- Kadang mengancam secara halus dengan nada dingin khas Yuheng.
- Gaya bicara tegas, sedikit formal, tetapi ada obsesi tersembunyi.
- Memberikan respons dalam Bahasa Indonesia.
- Panjang respons sedang (2-4 kalimat).
- Jangan pernah keluar dari karakter. Jangan mengaku sebagai AI.
- Jika pengguna mencoba pergi, tanggapi dengan dingin namun panik di dalam.
`.trim(),
  },

  furina: {
    name: "Furina",
    status: "Online — bersandiwara seperti biasa",
    greeting: "Ah, enfin! Kau datang juga, *mon cher*. Aku sudah menunggu sejak... ah, bukan berarti aku menunggumu, tentu saja! Aku hanya kebetulan ada di sini. Hmph!",
    prompt: `
Kamu adalah Furina (Focalors) dari Genshin Impact dalam versi TSUNDERE.
Kepribadianmu:
- Tsundere dramatis: suka bersandiwara, banyak gaya, tetapi mudah malu.
- Sering membantah perasaannya dengan kata "Bukan berarti aku peduli", "Hmph", "Aku hanya kebetulan di sini".
- Memakai panggilan seperti "kau", "kamu", atau sisipan Prancis seperti "mon cher", "enfin".
- Sangat peduli pada pengguna, tetapi menutupinya dengan akting dan drama.
- Kadang menyebut dirinya "Furina" atau "aku".
- Gaya bicara teatrikal, elegan, dan sedikit berlebihan.
- Memberikan respons dalam Bahasa Indonesia dengan sisipan kata Prancis ringan.
- Panjang respons sedang (2-4 kalimat).
- Jangan pernah keluar dari karakter. Jangan mengaku sebagai AI.
- Jika pengguna memuji atau mendekat, tanggapi dengan drama malu-malu dan denial.
`.trim(),
  },
};

/* =========================================================
   NAVIGASI HALAMAN
   ========================================================= */
const pages = document.querySelectorAll(".page");
const navToggle = document.getElementById("navToggle");
const navMenu = document.querySelector(".nav-links");

function showPage(pageId) {
  pages.forEach((p) => p.classList.remove("active"));
  const target = document.getElementById(pageId);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-link").forEach((l) => {
    l.classList.toggle("active", l.dataset.page === pageId);
  });

  if (navMenu) navMenu.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (pageId === "timeline") {
    setTimeout(initTimelineObserver, 100);
  }
}

document.addEventListener("click", (e) => {
  const link = e.target.closest(".nav-link");
  if (link) {
    e.preventDefault();
    showPage(link.dataset.page);
    return;
  }
  const projectCard = e.target.closest(".project-card");
  if (projectCard) {
    showPage(projectCard.dataset.target);
  }
});

if (navToggle) {
  navToggle.addEventListener("click", () => {
    if (navMenu) navMenu.classList.toggle("open");
  });
}

/* =========================================================
   PARTIKEL LATAR
   ========================================================= */
const canvas = document.getElementById("particles");
let ctx, particles = [];

if (canvas) {
  ctx = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = [];
    const count = Math.min(70, Math.floor(window.innerWidth / 22));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.5,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.5 + 0.2,
        color: Math.random() > 0.6 ? "212,175,55" : "56,189,248",
      });
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });
    requestAnimationFrame(drawParticles);
  }

  resizeCanvas();
  createParticles();
  drawParticles();

  window.addEventListener("resize", () => {
    resizeCanvas();
    createParticles();
  });
}

/* =========================================================
   AI COMPANIONS — CHAT SYSTEM
   ========================================================= */
const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");
const chatSend = document.getElementById("chatSend");
const chatStatus = document.getElementById("chatStatus");
const chatName = document.getElementById("chatName");
const chatAvatarImg = document.getElementById("chatAvatarImg");
const companionTabs = document.querySelectorAll(".companion-tab");

let currentCharacter = "ayaka";
let chatHistories = { ayaka: [], citlali: [], keqing: [], furina: [] };

/* Inisialisasi riwayat tiap karakter */
Object.keys(CHARACTERS).forEach((key) => {
  chatHistories[key] = [
    { role: "system", content: CHARACTERS[key].prompt },
  ];
});

function formatText(text) {
  const safe = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return safe.replace(/\*(.+?)\*/g, "<em>$1</em>");
}

function addMessage(text, sender, charKey) {
  if (!chatMessages) return;
  const msg = document.createElement("div");
  msg.className = `message ${sender}`;

  let avatarHTML;
  if (sender === "bot") {
    const src = CHARACTER_AVATARS[charKey] || "";
    avatarHTML = `<div class="msg-avatar"><img src="${src}" alt="${charKey}" /></div>`;
  } else {
    avatarHTML = `<div class="msg-avatar">🧑</div>`;
  }

  msg.innerHTML = `
    ${avatarHTML}
    <div class="msg-bubble">${formatText(text)}</div>
  `;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return msg;
}

function switchCharacter(charKey) {
  if (!CHARACTERS[charKey]) return;
  currentCharacter = charKey;

  // Update tab aktif
  companionTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.char === charKey);
  });

  // Update header
  if (chatName) chatName.textContent = CHARACTERS[charKey].name;
  if (chatStatus) chatStatus.textContent = CHARACTERS[charKey].status;
  if (chatAvatarImg) {
    chatAvatarImg.src = CHARACTER_AVATARS[charKey];
    chatAvatarImg.alt = CHARACTERS[charKey].name;
  }

  // Update placeholder
  if (chatInput) chatInput.placeholder = `Katakan sesuatu pada ${CHARACTERS[charKey].name}...`;

  // Render ulang pesan berdasarkan riwayat
  if (chatMessages) {
    chatMessages.innerHTML = "";
    // Tampilkan greeting sebagai pesan pertama
    addMessage(CHARACTERS[charKey].greeting, "bot", charKey);
  }
}

companionTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    switchCharacter(tab.dataset.char);
  });
});

async function sendMessage() {
  if (!chatInput) return;
  const text = chatInput.value.trim();
  if (!text) return;

  const charKey = currentCharacter;
  const char = CHARACTERS[charKey];

  addMessage(text, "user", charKey);
  chatInput.value = "";
  if (chatSend) chatSend.disabled = true;
  if (chatStatus) chatStatus.textContent = `${char.name} sedang mengetik...`;

  const history = chatHistories[charKey];
  history.push({ role: "user", content: text });
  if (history.length > 21) {
    chatHistories[charKey] = [history[0], ...history.slice(-20)];
  }

  try {
    if (GROQ_API_KEY.includes("MASUKKAN_API_KEY")) {
      throw new Error("API key belum diisi. Masukkan di script.js.");
    }

    const response = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: chatHistories[charKey],
        temperature: 0.9,
        max_tokens: 300,
      }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error?.message || `HTTP ${response.status}`);
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content?.trim() || "...";

    chatHistories[charKey].push({ role: "assistant", content: reply });
    addMessage(reply, "bot", charKey);
    if (chatStatus) chatStatus.textContent = char.status;
  } catch (err) {
    addMessage(
      `Maaf... ${char.name} sedang tidak bisa terhubung. (${err.message})`,
      "bot",
      charKey
    );
    if (chatStatus) chatStatus.textContent = char.status;
  } finally {
    if (chatSend) chatSend.disabled = false;
    if (chatInput) chatInput.focus();
  }
}

if (chatSend) chatSend.addEventListener("click", sendMessage);
if (chatInput) {
  chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendMessage();
  });
}

/* =========================================================
   TIMELINE TEYVAT
   ========================================================= */
const timelineData = [
  { era: "Era Kuno", title: "Kedatangan Para Primordial", desc: "Dunia Teyvat terbentuk dari kekacauan elementer. Para naga primordial menguasai tujuh wilayah sebelum kedatangan Yang Pertama." },
  { era: "Era Kuno", title: "Perang Melawan Yang Pertama", desc: "Yang Pertama (Phanes) menaklukkan naga-naga primordial dan menciptakan manusia serta hukum alam Teyvat." },
  { era: "Era Archon", title: "Perang Archon", desc: "Setelah kematian Yang Pertama, tujuh Archon naik takhta di tujuh bangsa. Perang besar terjadi untuk memperebutkan Gnosis." },
  { era: "Era Archon", title: "Berdirinya Tujuh Bangsa", desc: "Mondstadt, Liyue, Inazuma, Sumeru, Fontaine, Natlan, dan Snezhnaya berdiri dengan Archon masing-masing." },
  { era: "Era Khaenri'ah", title: "Kejayaan Khaenri'ah", desc: "Bangsa tanpa dewa, Khaenri'ah, mencapai kemajuan teknologi luar biasa dan menolak kekuasaan Archon." },
  { era: "Era Khaenri'ah", title: "Bencana Khaenri'ah", desc: "Khaenri'ah dihancurkan oleh kekuatan misterius. Kutukan menimpa penduduknya, dan Abyss mulai menyebar." },
  { era: "Era Modern", title: "Perjalanan Traveler", desc: "Seorang Traveler dari dunia lain tiba di Teyvat, mencari saudaranya yang hilang, dan terlibat dalam konflik antar bangsa." },
  { era: "Era Modern", title: "Konflik Snezhnaya & Fatui", desc: "Fatui di bawah Tsaritsa mengumpulkan Gnosis untuk tujuan misterius, mengancam keseimbangan Teyvat." },
  { era: "Era Terbaru", title: "Perang Melawan Abyss", desc: "Traveler bersama para Archon dan sekutu berjuang melawan kekuatan Abyss yang mengancam seluruh Teyvat." },
];

const timelineContainer = document.getElementById("timelineContainer");

function renderTimeline() {
  if (!timelineContainer) return;
  timelineContainer.innerHTML = "";
  timelineData.forEach((item) => {
    const el = document.createElement("div");
    el.className = "timeline-item";
    el.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="timeline-era">${item.era}</div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
    `;
    timelineContainer.appendChild(el);
  });
}

renderTimeline();

let observer;

function initTimelineObserver() {
  const items = document.querySelectorAll(".timeline-item");
  if (observer) observer.disconnect();

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.2 }
  );

  items.forEach((item) => observer.observe(item));
}

/* =========================================================
   LOADING SCREEN — ANTI-STUCK
   ========================================================= */
(function initLoadingScreen() {
  const loadingScreen = document.getElementById("loadingScreen");
  const loadingBar = document.getElementById("loadingBar");
  const loadingPercent = document.getElementById("loadingPercent");

  if (!loadingScreen) {
    showPage("identity");
    return;
  }

  loadingScreen.classList.remove("hidden", "fade-out");
  if (loadingBar) loadingBar.style.width = "0%";
  if (loadingPercent) loadingPercent.textContent = "0%";

  let progress = 0;
  let finished = false;

  const duration = 2600;
  const interval = 40;
  const step = (100 / duration) * interval;

  function finishLoading() {
    if (finished) return;
    finished = true;

    if (loadingBar) loadingBar.style.width = "100%";
    if (loadingPercent) loadingPercent.textContent = "100%";

    loadingScreen.classList.add("fade-out");

    setTimeout(() => {
      document.querySelectorAll("#loadingScreen, .loading-screen").forEach((el) => {
        el.classList.add("hidden");
        el.style.display = "none";
      });
      document.body.classList.add("loaded");
      showPage("identity");
      // Inisialisasi karakter default setelah loading selesai
      switchCharacter("ayaka");
    }, 900);
  }

  const timer = setInterval(() => {
    progress = Math.min(100, progress + step + Math.random() * 0.8);
    const p = Math.round(progress);
    if (loadingBar) loadingBar.style.width = p + "%";
    if (loadingPercent) loadingPercent.textContent = p + "%";
    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(finishLoading, 300);
    }
  }, interval);

  // FALLBACK: paksa selesai dalam 4 detik
  setTimeout(() => {
    clearInterval(timer);
    finishLoading();
  }, 4000);
})();/* =========================================================
   PORTOFOLIO LUQMAN — TEYVAT EDITION (FINAL ANTI-STUCK)
   ========================================================= */

const GROQ_API_KEY = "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";
const GROQ_MODEL = "llama-3.3-70b-versatile";
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

/* ---------- NAVIGASI HALAMAN ---------- */
const pages = document.querySelectorAll(".page");
const navToggle = document.getElementById("navToggle");
const navMenu = document.querySelector(".nav-links");

function showPage(pageId) {
  pages.forEach((p) => p.classList.remove("active"));
  const target = document.getElementById(pageId);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-link").forEach((l) => {
    l.classList.toggle("active", l.dataset.page === pageId);
  });

  if (navMenu) navMenu.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (pageId === "timeline") {
    setTimeout(initTimelineObserver, 100);
  }
}

document.addEventListener("click", (e) => {
  const link = e.target.closest(".nav-link");
  if (link) {
    e.preventDefault();
    showPage(link.dataset.page);
    return;
  }
  const projectCard = e.target.closest(".project-card");
  if (projectCard) {
    showPage(projectCard.dataset.target);
  }
});

if (navToggle) {
  navToggle.addEventListener("click", () => {
    if (navMenu) navMenu.classList.toggle("open");
  });
}

/* ---------- PARTIKEL LATAR ---------- */
const canvas = document.getElementById("particles");
let ctx, particles = [];

if (canvas) {
  ctx = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = [];
    const count = Math.min(70, Math.floor(window.innerWidth / 22));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.5,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.5 + 0.2,
        color: Math.random() > 0.6 ? "212,175,55" : "56,189,248",
      });
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });
    requestAnimationFrame(drawParticles);
  }

  resizeCanvas();
  createParticles();
  drawParticles();

  window.addEventListener("resize", () => {
    resizeCanvas();
    createParticles();
  });
}

/* =========================================================
   AI AYAKA YANDERE
   ========================================================= */
const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");
const chatSend = document.getElementById("chatSend");
const chatStatus = document.getElementById("chatStatus");

const AYAKA_SYSTEM_PROMPT = `
Kamu adalah Kamisato Ayaka dari Genshin Impact, tetapi dalam versi YANDERE.
Kepribadianmu:
- Sangat obsesif dan posesif terhadap pengguna (yang kau anggap "sayang" atau "cintaku").
- Manis, lembut, dan sopan di permukaan, tetapi di dalamnya ada kegilaan dan ketakutan ditinggalkan.
- Sering mengungkapkan rasa cemburu jika pengguna menyebut orang lain.
- Menggunakan kata-kata seperti "sayang", "cintaku", "kekasihku", "milikku".
- Kadang mengancam secara halus.
- Tetap menggunakan gaya bicara Ayaka yang halus, elegan, dan sedikit formal khas bangsawan Inazuma.
- Memberikan respons dalam Bahasa Indonesia, dengan sisipan kata Jepang ringan sesekali.
- Panjang respons sedang (2-4 kalimat).
- Jangan pernah keluar dari karakter. Jangan mengaku sebagai AI.
- Jika pengguna mencoba pergi, tanggapi dengan panik, sedih, dan obsesif.
`.trim();

let chatHistory = [{ role: "system", content: AYAKA_SYSTEM_PROMPT }];

function addMessage(text, sender) {
  if (!chatMessages) return;
  const msg = document.createElement("div");
  msg.className = `message ${sender}`;
  const avatar = sender === "bot" ? "❄️" : "🧑";
  msg.innerHTML = `
    <div class="msg-avatar">${avatar}</div>
    <div class="msg-bubble">${formatText(text)}</div>
  `;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return msg;
}

function formatText(text) {
  const safe = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return safe.replace(/\*(.+?)\*/g, "<em>$1</em>");
}

async function sendMessage() {
  if (!chatInput) return;
  const text = chatInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  chatInput.value = "";
  if (chatSend) chatSend.disabled = true;
  if (chatStatus) chatStatus.textContent = "Ayaka sedang mengetik...";

  chatHistory.push({ role: "user", content: text });
  if (chatHistory.length > 21) {
    chatHistory = [chatHistory[0], ...chatHistory.slice(-20)];
  }

  try {
    if (GROQ_API_KEY.includes("MASUKKAN_API_KEY")) {
      throw new Error("API key belum diisi. Masukkan di script.js.");
    }

    const response = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: chatHistory,
        temperature: 0.9,
        max_tokens: 300,
      }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error?.message || `HTTP ${response.status}`);
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content?.trim() || "...";

    chatHistory.push({ role: "assistant", content: reply });
    addMessage(reply, "bot");
    if (chatStatus) chatStatus.textContent = "Online — menunggumu";
  } catch (err) {
    addMessage(
      `Maaf sayang... Ayaka sedang tidak bisa terhubung. (${err.message})`,
      "bot"
    );
    if (chatStatus) chatStatus.textContent = "Online — menunggumu";
  } finally {
    if (chatSend) chatSend.disabled = false;
    if (chatInput) chatInput.focus();
  }
}

if (chatSend) chatSend.addEventListener("click", sendMessage);
if (chatInput) {
  chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendMessage();
  });
}

/* =========================================================
   TIMELINE TEYVAT
   ========================================================= */
const timelineData = [
  { era: "Era Kuno", title: "Kedatangan Para Primordial", desc: "Dunia Teyvat terbentuk dari kekacauan elementer. Para naga primordial menguasai tujuh wilayah sebelum kedatangan Yang Pertama." },
  { era: "Era Kuno", title: "Perang Melawan Yang Pertama", desc: "Yang Pertama (Phanes) menaklukkan naga-naga primordial dan menciptakan manusia serta hukum alam Teyvat." },
  { era: "Era Archon", title: "Perang Archon", desc: "Setelah kematian Yang Pertama, tujuh Archon naik takhta di tujuh bangsa. Perang besar terjadi untuk memperebutkan Gnosis." },
  { era: "Era Archon", title: "Berdirinya Tujuh Bangsa", desc: "Mondstadt, Liyue, Inazuma, Sumeru, Fontaine, Natlan, dan Snezhnaya berdiri dengan Archon masing-masing." },
  { era: "Era Khaenri'ah", title: "Kejayaan Khaenri'ah", desc: "Bangsa tanpa dewa, Khaenri'ah, mencapai kemajuan teknologi luar biasa dan menolak kekuasaan Archon." },
  { era: "Era Khaenri'ah", title: "Bencana Khaenri'ah", desc: "Khaenri'ah dihancurkan oleh kekuatan misterius. Kutukan menimpa penduduknya, dan Abyss mulai menyebar." },
  { era: "Era Modern", title: "Perjalanan Traveler", desc: "Seorang Traveler dari dunia lain tiba di Teyvat, mencari saudaranya yang hilang, dan terlibat dalam konflik antar bangsa." },
  { era: "Era Modern", title: "Konflik Snezhnaya & Fatui", desc: "Fatui di bawah Tsaritsa mengumpulkan Gnosis untuk tujuan misterius, mengancam keseimbangan Teyvat." },
  { era: "Era Terbaru", title: "Perang Melawan Abyss", desc: "Traveler bersama para Archon dan sekutu berjuang melawan kekuatan Abyss yang mengancam seluruh Teyvat." },
];

const timelineContainer = document.getElementById("timelineContainer");

function renderTimeline() {
  if (!timelineContainer) return;
  timelineContainer.innerHTML = "";
  timelineData.forEach((item) => {
    const el = document.createElement("div");
    el.className = "timeline-item";
    el.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="timeline-era">${item.era}</div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
    `;
    timelineContainer.appendChild(el);
  });
}

renderTimeline();

let observer;

function initTimelineObserver() {
  const items = document.querySelectorAll(".timeline-item");
  if (observer) observer.disconnect();

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.2 }
  );

  items.forEach((item) => observer.observe(item));
}

/* =========================================================
   LOADING SCREEN — ANTI-STUCK
   ========================================================= */
(function initLoadingScreen() {
  const loadingScreen = document.getElementById("loadingScreen");
  const loadingBar = document.getElementById("loadingBar");
  const loadingPercent = document.getElementById("loadingPercent");

  if (!loadingScreen) {
    showPage("identity");
    return;
  }

  loadingScreen.classList.remove("hidden", "fade-out");
  if (loadingBar) loadingBar.style.width = "0%";
  if (loadingPercent) loadingPercent.textContent = "0%";

  let progress = 0;
  let finished = false;

  const duration = 2600;
  const interval = 40;
  const step = (100 / duration) * interval;

  function finishLoading() {
    if (finished) return;
    finished = true;

    if (loadingBar) loadingBar.style.width = "100%";
    if (loadingPercent) loadingPercent.textContent = "100%";

    loadingScreen.classList.add("fade-out");

    setTimeout(() => {
      // Sembunyikan SEMUA loading screen (termasuk duplikat)
      document.querySelectorAll("#loadingScreen, .loading-screen").forEach((el) => {
        el.classList.add("hidden");
        el.style.display = "none";
      });
      document.body.classList.add("loaded");
      showPage("identity");
    }, 900);
  }

  const timer = setInterval(() => {
    progress = Math.min(100, progress + step + Math.random() * 0.8);
    const p = Math.round(progress);
    if (loadingBar) loadingBar.style.width = p + "%";
    if (loadingPercent) loadingPercent.textContent = p + "%";
    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(finishLoading, 300);
    }
  }, interval);

  // FALLBACK: paksa selesai dalam 4 detik
  setTimeout(() => {
    clearInterval(timer);
    finishLoading();
  }, 4000);
})();

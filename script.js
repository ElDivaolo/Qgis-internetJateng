/* =========================================================
   Peta Kekuatan Sinyal Seluler Jawa Tengah - script.js
   Sumber data: BPS Provinsi Jawa Tengah, 2025
   (tanda "-" pada CSV ditulis sebagai 0)
   ========================================================= */

// ---------- DATA (satu tempat, mudah diganti) ----------
// Format: [kode, nama, sangatKuat, kuat, lemah, tidakAda]
const RAW = [
  ["3301", "Kab. Cilacap", 78, 181, 25, 0],
  ["3302", "Kab. Banyumas", 89, 239, 3, 0],
  ["3303", "Kab. Purbalingga", 67, 172, 0, 0],
  ["3304", "Kab. Banjarnegara", 57, 212, 9, 0],
  ["3305", "Kab. Kebumen", 50, 406, 4, 0],
  ["3306", "Kab. Purworejo", 63, 404, 27, 0],
  ["3307", "Kab. Wonosobo", 41, 213, 11, 0],
  ["3308", "Kab. Magelang", 27, 303, 42, 0],
  ["3309", "Kab. Boyolali", 44, 211, 12, 0],
  ["3310", "Kab. Klaten", 172, 229, 0, 0],
  ["3311", "Kab. Sukoharjo", 38, 129, 0, 0],
  ["3312", "Kab. Wonogiri", 59, 226, 9, 0],
  ["3313", "Kab. Karanganyar", 36, 141, 0, 0],
  ["3314", "Kab. Sragen", 50, 153, 5, 0],
  ["3315", "Kab. Grobogan", 126, 149, 5, 0],
  ["3316", "Kab. Blora", 76, 208, 11, 0],
  ["3317", "Kab. Rembang", 126, 165, 3, 0],
  ["3318", "Kab. Pati", 157, 247, 2, 0],
  ["3319", "Kab. Kudus", 79, 53, 0, 0],
  ["3320", "Kab. Jepara", 69, 124, 2, 0],
  ["3321", "Kab. Demak", 83, 166, 0, 0],
  ["3322", "Kab. Semarang", 62, 169, 4, 0],
  ["3323", "Kab. Temanggung", 56, 216, 17, 0],
  ["3324", "Kab. Kendal", 81, 199, 6, 0],
  ["3325", "Kab. Batang", 79, 165, 4, 0],
  ["3326", "Kab. Pekalongan", 65, 214, 6, 0],
  ["3327", "Kab. Pemalang", 64, 155, 4, 0],
  ["3328", "Kab. Tegal", 107, 167, 13, 0],
  ["3329", "Kab. Brebes", 79, 210, 7, 1],
  ["3371", "Kota Magelang", 17, 0, 0, 0],
  ["3372", "Kota Surakarta", 49, 5, 0, 0],
  ["3373", "Kota Salatiga", 16, 7, 0, 0],
  ["3374", "Kota Semarang", 103, 74, 0, 0],
  ["3375", "Kota Pekalongan", 8, 19, 0, 0],
  ["3376", "Kota Tegal", 21, 6, 0, 0],
];
const DATA = RAW.map(([kode, nama, sk, k, l, t]) => ({ kode, nama, sk, k, l, t, total: sk + k + l + t }));
const TOTAL = DATA.reduce((a, d) => ({ sk: a.sk + d.sk, k: a.k + d.k, l: a.l + d.l, t: a.t + d.t, total: a.total + d.total }), { sk: 0, k: 0, l: 0, t: 0, total: 0 });
// Total resmi BPS Jateng: 2394 / 5937 / 231 / 1 / 8563 (harus sama dengan TOTAL di atas)

const WARNA = { sk: "#22c55e", k: "#3b82f6", l: "#f59e0b", t: "#ef4444" };
const fmt = (n) => n.toLocaleString("id-ID");
const pct = (n, total) => ((n / total) * 100).toFixed(2).replace(".", ",") + "%";

// ---------- NAVBAR ----------
const navbar = document.getElementById("navbar");
const progress = document.getElementById("progress");
const toTop = document.getElementById("toTop");
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

function onScroll() {
  const y = window.scrollY;
  navbar.classList.toggle("scrolled", y > 40);
  toTop.classList.toggle("show", y > 600);
  const h = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

hamburger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  hamburger.classList.toggle("open", open);
  hamburger.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menu.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", false);
  })
);

// Scroll spy
const links = [...menu.querySelectorAll("a")];
const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => s && spy.observe(s));

// ---------- SCROLL REVEAL ----------
const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        revealObs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 80 + "ms";
  revealObs.observe(el);
});

// ---------- TYPEWRITER ----------
const kalimat = "Memetakan sinyal telepon seluler di desa/kelurahan per kabupaten/kota (2025)";
const typed = document.getElementById("typed");
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typed.textContent = kalimat;
} else {
  let i = 0;
  (function ketik() {
    typed.textContent = kalimat.slice(0, ++i);
    if (i < kalimat.length) setTimeout(ketik, 38);
  })();
}

// ---------- COUNTER ----------
const counterObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.target);
      const dec = parseInt(el.dataset.decimals || "0", 10);
      const suffix = el.dataset.suffix || "";
      const dur = 1600;
      const t0 = performance.now();
      (function step(now) {
        const p = Math.min((now - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        el.textContent = val.toLocaleString("id-ID", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suffix;
        if (p < 1) requestAnimationFrame(step);
      })(t0);
      counterObs.unobserve(el);
    });
  },
  { threshold: 0.6 }
);
document.querySelectorAll(".count").forEach((c) => counterObs.observe(c));

// ---------- PARTIKEL HERO ----------
(function particles() {
  const canvas = document.getElementById("particles");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  const warna = Object.values(WARNA);
  let w, h, pts;
  function resize() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
    const n = Math.min(70, Math.floor((w * h) / 22000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 2 + 1, c: warna[Math.floor(Math.random() * 4)],
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7);
      ctx.fillStyle = p.c; ctx.globalAlpha = 0.8; ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy);
        if (d < 120) {
          ctx.globalAlpha = (1 - d / 120) * 0.25;
          ctx.strokeStyle = "#8fb4ff"; ctx.lineWidth = 0.7;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  resize(); draw();
  window.addEventListener("resize", resize);
})();

// ---------- TAB PETA ----------
const PETA = {
  "sangat-kuat": {
    judul: "Sinyal Sangat Kuat", warna: WARNA.sk, key: "sk",
    desk: "Desa/kelurahan dengan kualitas sinyal terbaik. Semakin pekat hijau, semakin banyak desa bersinyal sangat kuat di wilayah itu.",
    ramp: "linear-gradient(90deg,#e5f5e0,#a1d99b,#41ab5d,#006d2c)",
  },
  kuat: {
    judul: "Sinyal Kuat", warna: WARNA.k, key: "k",
    desk: "Desa/kelurahan dengan sinyal kuat, kategori yang paling dominan di Jawa Tengah. Semakin pekat biru, semakin banyak desanya.",
    ramp: "linear-gradient(90deg,#deebf7,#9ecae1,#4292c6,#08519c)",
  },
  lemah: {
    judul: "Sinyal Lemah", warna: WARNA.l, key: "l",
    desk: "Desa/kelurahan dengan sinyal lemah. Wilayah dengan oranye pekat perlu perhatian untuk peningkatan infrastruktur jaringan.",
    ramp: "linear-gradient(90deg,#feedde,#fdbe85,#fd8d3c,#d94701)",
  },
  "tidak-ada": {
    judul: "Tidak Ada Sinyal", warna: WARNA.t, key: "t",
    desk: "Desa/kelurahan yang belum terjangkau sinyal sama sekali (blank spot). Hanya satu desa, yaitu di Kabupaten Brebes.",
    ramp: "linear-gradient(90deg,#fee5d9,#fcae91,#fb6a4a,#cb181d)",
  },
};
const tabs = [...document.querySelectorAll(".tab")];
const frame = document.getElementById("framePeta");
const mapFrame = document.getElementById("mapFrame");

function pilihPeta(nama, fokus) {
  const p = PETA[nama];
  tabs.forEach((t) => {
    const aktif = t.dataset.peta === nama;
    t.classList.toggle("active", aktif);
    t.setAttribute("aria-selected", aktif);
    t.tabIndex = aktif ? 0 : -1;
    if (aktif && fokus) t.focus();
  });
  mapFrame.style.setProperty("--c", p.warna);
  document.querySelector(".map-info").style.setProperty("--c-info", p.warna);
  mapFrame.classList.add("loading");
  const url = "peta/" + nama + "/index.html";
  frame.src = url;
  document.getElementById("btnTab").href = url;
  document.getElementById("infoJudul").textContent = p.judul;
  document.getElementById("infoDesk").textContent = p.desk;
  document.getElementById("infoJumlah").textContent = fmt(TOTAL[p.key]);
  document.getElementById("infoPersen").textContent = pct(TOTAL[p.key], TOTAL.total) + " dari seluruh desa/kelurahan";
  document.getElementById("infoRamp").style.background = p.ramp;
}
frame.addEventListener("load", () => mapFrame.classList.remove("loading"));
setTimeout(() => mapFrame.classList.remove("loading"), 6000); // jaga-jaga jika peta gagal dimuat
tabs.forEach((t) => t.addEventListener("click", () => pilihPeta(t.dataset.peta)));
document.querySelector(".tabs").addEventListener("keydown", (e) => {
  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
  const i = tabs.findIndex((t) => t.classList.contains("active"));
  const next = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
  pilihPeta(tabs[next].dataset.peta, true);
});
document.getElementById("btnFull").addEventListener("click", () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else if (mapFrame.requestFullscreen) mapFrame.requestFullscreen();
  else window.open(frame.src, "_blank");
});
pilihPeta("sangat-kuat");

// ---------- GRAFIK (Chart.js) ----------
if (window.Chart) {
  Chart.defaults.color = "#9fb0d0";
  Chart.defaults.font.family = "Inter, sans-serif";
  Chart.defaults.borderColor = "rgba(255,255,255,.08)";

  // Bar chart bertumpuk
  const urut = {
    kode: (a, b) => a.kode.localeCompare(b.kode),
    sk: (a, b) => b.sk - a.sk,
    persen: (a, b) => b.sk / b.total - a.sk / a.total,
    lemah: (a, b) => b.l + b.t - (a.l + a.t),
  };
  const barChart = new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: { labels: [], datasets: [
      { label: "Sangat Kuat", data: [], backgroundColor: WARNA.sk },
      { label: "Kuat", data: [], backgroundColor: WARNA.k },
      { label: "Lemah", data: [], backgroundColor: WARNA.l },
      { label: "Tidak Ada Sinyal", data: [], backgroundColor: WARNA.t },
    ] },
    options: {
      indexAxis: "y", responsive: true, maintainAspectRatio: false,
      animation: { duration: 1100, easing: "easeOutQuart" },
      scales: { x: { stacked: true, title: { display: true, text: "Jumlah desa/kelurahan" } }, y: { stacked: true, ticks: { autoSkip: false, font: { size: 11 } } } },
      plugins: {
        legend: { position: "top" },
        tooltip: { callbacks: { footer: (items) => {
          const d = DATA.find((x) => x.nama === items[0].label);
          return d ? "Total: " + fmt(d.total) + " desa/kelurahan" : "";
        } } },
      },
    },
  });
  function isiBar(mode) {
    const d = [...DATA].sort(urut[mode]);
    barChart.data.labels = d.map((x) => x.nama);
    barChart.data.datasets[0].data = d.map((x) => x.sk);
    barChart.data.datasets[1].data = d.map((x) => x.k);
    barChart.data.datasets[2].data = d.map((x) => x.l);
    barChart.data.datasets[3].data = d.map((x) => x.t);
    barChart.update();
  }
  isiBar("kode");
  document.getElementById("sortBar").addEventListener("change", (e) => isiBar(e.target.value));

  // Donut chart + filter wilayah
  const sel = document.getElementById("selectWilayah");
  sel.innerHTML = '<option value="all">Seluruh Jawa Tengah</option>' + DATA.map((d) => `<option value="${d.kode}">${d.nama}</option>`).join("");
  const donut = new Chart(document.getElementById("donutChart"), {
    type: "doughnut",
    data: { labels: ["Sangat Kuat", "Kuat", "Lemah", "Tidak Ada Sinyal"], datasets: [{ data: [], backgroundColor: Object.values(WARNA), borderColor: "#0b1220", borderWidth: 3, hoverOffset: 10 }] },
    options: {
      responsive: true, maintainAspectRatio: false, cutout: "62%",
      animation: { animateRotate: true, duration: 1000 },
      plugins: {
        legend: { position: "bottom" },
        tooltip: { callbacks: { label: (c) => {
          const tot = c.dataset.data.reduce((a, b) => a + b, 0);
          return ` ${c.label}: ${fmt(c.parsed)} (${pct(c.parsed, tot)})`;
        } } },
      },
    },
  });
  function isiDonut(kode) {
    const d = kode === "all" ? { ...TOTAL, nama: "Jawa Tengah" } : DATA.find((x) => x.kode === kode);
    donut.data.datasets[0].data = [d.sk, d.k, d.l, d.t];
    donut.update();
    document.getElementById("donutTotal").innerHTML = `<b>${fmt(d.total)}</b> desa/kelurahan di ${d.nama}`;
  }
  isiDonut("all");
  sel.addEventListener("change", (e) => isiDonut(e.target.value));
} else {
  console.warn("Chart.js gagal dimuat (periksa koneksi internet).");
}

// ---------- AKORDEON METODOLOGI ----------
document.querySelectorAll(".step-head").forEach((btn) => {
  btn.addEventListener("click", () => {
    const body = btn.nextElementSibling;
    const buka = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", buka);
    body.style.maxHeight = buka ? body.scrollHeight + "px" : 0;
  });
});

// ---------- FORM KONTAK ----------
// Form ini hanya tampilan. Agar benar-benar terkirim:
// 1) Daftar di https://formspree.io dan buat form baru
// 2) Ganti FORM_URL dengan endpoint milikmu, misal "https://formspree.io/f/xxxxxxx"
const FORM_URL = ""; // TODO: isi endpoint Formspree
const form = document.getElementById("contactForm");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = { nama: form.fNama, email: form.fEmail, pesan: form.fPesan };
  let ok = true;
  const set = (el, msg) => {
    el.classList.toggle("invalid", !!msg);
    el.parentElement.querySelector(".err").textContent = msg || "";
    if (msg) ok = false;
  };
  set(f.nama, f.nama.value.trim().length < 2 ? "Nama minimal 2 karakter." : "");
  set(f.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value) ? "" : "Format email tidak valid.");
  set(f.pesan, f.pesan.value.trim().length < 10 ? "Pesan minimal 10 karakter." : "");
  if (!ok) return;

  if (FORM_URL) {
    try {
      await fetch(FORM_URL, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
    } catch (err) {
      alert("Pesan gagal dikirim. Coba lagi nanti.");
      return;
    }
  }
  document.getElementById("formOk").hidden = false;
  form.reset();
  setTimeout(() => (document.getElementById("formOk").hidden = true), 5000);
});

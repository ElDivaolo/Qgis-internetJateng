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

const KEYS = ["sk", "k", "l", "t"];
const LABEL = ["Sangat kuat", "Kuat", "Lemah", "Tidak ada sinyal"];
const WARNA = { sk: "#22c55e", k: "#3b82f6", l: "#f59e0b", t: "#ef4444" };
const COL = KEYS.map((k) => WARNA[k]);
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s) => document.querySelector(s);
const fmt = (n) => n.toLocaleString("id-ID");
const pct = (n, total) => ((n / total) * 100).toFixed(2).replace(".", ",") + "%";

// ---------- NAVBAR ----------
const navbar = $("#navbar"), progress = $("#progress"), toTop = $("#toTop");
const hamburger = $("#hamburger"), menu = $("#menu");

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
const spy = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
  }),
  { rootMargin: "-45% 0px -50% 0px" }
);
links.forEach((a) => { const s = document.querySelector(a.getAttribute("href")); if (s) spy.observe(s); });

// ---------- MOSAIK: 1 kotak = 1 desa/kelurahan ----------
(function mosaic() {
  const wrap = $("#mosaic"), canvas = $("#mosaicCanvas"), ctx = canvas.getContext("2d");
  const tip = $("#mosaicTip"), pin = $("#mosaicPin"), info = $("#mosaicInfo");
  const sel = $("#sorot"), lgs = [...document.querySelectorAll(".lg")];
  const N = TOTAL.total;

  // Urutan kotak: per kategori, di dalam kategori urut kab/kota.
  // Nilai tiap kotak = kategori * 64 + indeks wilayah (maks 3*64+34 = 226, muat di Uint8).
  const cells = new Uint8Array(N);
  let n = 0;
  KEYS.forEach((key, c) => DATA.forEach((d, r) => { for (let i = 0; i < d[key]; i++) cells[n++] = c * 64 + r; }));

  let cols, rows, size, step, w, h, dpr;
  let progressIntro = REDUCED ? 1 : 0;
  const st = { cat: null, pinned: null, reg: null, hoverReg: null };

  function layout() {
    dpr = window.devicePixelRatio || 1;
    w = wrap.clientWidth;
    size = w < 600 ? 3 : w < 900 ? 5 : 6;
    step = size + 1;
    cols = Math.floor((w + 1) / step);
    rows = Math.ceil(N / cols);
    h = rows * step - 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.height = h + "px";
    const last = N - 1;
    pin.style.left = (last % cols) * step + size / 2 + "px";
    pin.style.top = Math.floor(last / cols) * step + size / 2 + "px";
    draw();
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const lim = Math.floor(N * progressIntro);
    const reg = st.hoverReg != null ? st.hoverReg : st.reg;
    const cat = st.cat != null ? st.cat : st.pinned;
    for (let i = 0; i < lim; i++) {
      const v = cells[i], c = v >> 6, r = v & 63;
      let a = 0.92;
      if (reg != null) a = r === reg ? 1 : 0.12;
      else if (cat != null) a = c === cat ? 1 : 0.14;
      ctx.globalAlpha = a;
      ctx.fillStyle = COL[c];
      ctx.fillRect((i % cols) * step, Math.floor(i / cols) * step, size, size);
    }
    ctx.globalAlpha = 1;
  }

  // Animasi pembuka: kotak terisi dari atas ke bawah (satu kali)
  function intro() {
    const t0 = performance.now(), dur = 1900;
    (function frame(now) {
      const p = Math.min((now - t0) / dur, 1);
      progressIntro = 1 - Math.pow(1 - p, 3);
      draw();
      if (p < 1) requestAnimationFrame(frame);
      else { pin.hidden = false; }
    })(t0);
  }

  // Hitung naik angka pada legenda
  function countUp() {
    lgs.forEach((btn) => {
      const el = btn.querySelector("b"), target = +el.dataset.n;
      if (REDUCED) { el.textContent = fmt(target); return; }
      const t0 = performance.now(), dur = 1900;
      (function step(now) {
        const p = Math.min((now - t0) / dur, 1);
        el.textContent = fmt(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    });
  }

  // Dropdown wilayah
  sel.innerHTML = '<option value="">Semua wilayah</option>' + DATA.map((d, i) => `<option value="${i}">${d.nama}</option>`).join("");
  function ringkas(r) {
    const d = DATA[r];
    return `<b>${d.nama}</b>: ${fmt(d.total)} desa/kelurahan. ` +
      `${fmt(d.sk)} sangat kuat, ${fmt(d.k)} kuat, ${fmt(d.l)} lemah, ${fmt(d.t)} tidak ada sinyal.`;
  }
  const infoDefault = info.innerHTML;
  sel.addEventListener("change", () => {
    st.reg = sel.value === "" ? null : +sel.value;
    info.innerHTML = st.reg == null ? infoDefault : ringkas(st.reg);
    draw();
  });

  // Hover kotak
  function idxAt(e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    const col = Math.floor(x / step), row = Math.floor(y / step);
    if (col < 0 || col >= cols || row < 0) return { i: -1, x, y };
    const i = row * cols + col;
    return { i: i < N * progressIntro ? i : -1, x, y };
  }
  function onMove(e) {
    const { i, x, y } = idxAt(e);
    if (i < 0) return leave();
    const v = cells[i], c = v >> 6, r = v & 63;
    tip.hidden = false;
    tip.textContent = `${DATA[r].nama} · ${LABEL[c]}`;
    const tw = tip.offsetWidth;
    tip.style.left = Math.max(0, Math.min(x + 14, w - tw)) + "px";
    tip.style.top = Math.max(0, y - 38) + "px";
    if (st.hoverReg !== r) {
      st.hoverReg = r;
      info.innerHTML = ringkas(r);
      draw();
    }
  }
  function leave() {
    tip.hidden = true;
    if (st.hoverReg != null) {
      st.hoverReg = null;
      info.innerHTML = st.reg == null ? infoDefault : ringkas(st.reg);
      draw();
    }
  }
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerdown", onMove);
  canvas.addEventListener("pointerleave", leave);

  // Legenda: sorot kategori (hover/fokus), klik untuk mengunci
  lgs.forEach((btn) => {
    const c = +btn.dataset.cat;
    btn.addEventListener("pointerenter", () => { st.cat = c; draw(); });
    btn.addEventListener("pointerleave", () => { st.cat = null; draw(); });
    btn.addEventListener("focus", () => { st.cat = c; draw(); });
    btn.addEventListener("blur", () => { st.cat = null; draw(); });
    btn.addEventListener("click", () => {
      st.pinned = st.pinned === c ? null : c;
      lgs.forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.cat === st.pinned)));
      draw();
    });
  });

  let rt;
  window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(layout, 120); });
  layout();
  if (REDUCED) { pin.hidden = false; countUp(); } else { intro(); countUp(); }
})();

// ---------- TAB PETA ----------
const PETA = {
  "sangat-kuat": {
    judul: "Sinyal sangat kuat", warna: WARNA.sk, key: "sk",
    desk: "Desa/kelurahan dengan kualitas sinyal terbaik. Makin pekat hijau, makin banyak desa bersinyal sangat kuat di wilayah itu.",
    ramp: "linear-gradient(90deg,#e5f5e0,#a1d99b,#41ab5d,#006d2c)",
  },
  kuat: {
    judul: "Sinyal kuat", warna: WARNA.k, key: "k",
    desk: "Kategori yang paling dominan di Jawa Tengah. Makin pekat biru, makin banyak desanya.",
    ramp: "linear-gradient(90deg,#deebf7,#9ecae1,#4292c6,#08519c)",
  },
  lemah: {
    judul: "Sinyal lemah", warna: WARNA.l, key: "l",
    desk: "Desa/kelurahan dengan sinyal lemah. Wilayah dengan oranye pekat perlu perhatian untuk peningkatan infrastruktur.",
    ramp: "linear-gradient(90deg,#feedde,#fdbe85,#fd8d3c,#d94701)",
  },
  "tidak-ada": {
    judul: "Tidak ada sinyal", warna: WARNA.t, key: "t",
    desk: "Desa/kelurahan yang belum terjangkau sinyal sama sekali. Hanya satu desa, yaitu di Kabupaten Brebes.",
    ramp: "linear-gradient(90deg,#fee5d9,#fcae91,#fb6a4a,#cb181d)",
  },
};
const tabs = [...document.querySelectorAll(".tab")];
const frame = $("#framePeta"), mapFrame = $("#mapFrame");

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
  $(".map-info").style.setProperty("--c-info", p.warna);
  mapFrame.classList.add("loading");
  const url = "peta/" + nama + "/index.html";
  frame.src = url;
  $("#btnTab").href = url;
  $("#infoJudul").textContent = p.judul;
  $("#infoDesk").textContent = p.desk;
  $("#infoJumlah").textContent = fmt(TOTAL[p.key]);
  $("#infoPersen").textContent = pct(TOTAL[p.key], TOTAL.total) + " dari seluruh desa/kelurahan";
  $("#infoRamp").style.background = p.ramp;
}
frame.addEventListener("load", () => mapFrame.classList.remove("loading"));
setTimeout(() => mapFrame.classList.remove("loading"), 6000); // jaga-jaga jika peta gagal dimuat
tabs.forEach((t) => t.addEventListener("click", () => pilihPeta(t.dataset.peta)));
$(".tabs").addEventListener("keydown", (e) => {
  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
  const i = tabs.findIndex((t) => t.classList.contains("active"));
  const next = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
  pilihPeta(tabs[next].dataset.peta, true);
});
$("#btnFull").addEventListener("click", () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else if (mapFrame.requestFullscreen) mapFrame.requestFullscreen();
  else window.open(frame.src, "_blank");
});
pilihPeta("sangat-kuat");

// ---------- GRAFIK (Chart.js) ----------
if (window.Chart) {
  Chart.defaults.color = "#9aabcb";
  Chart.defaults.font.family = "Hanken Grotesk, sans-serif";
  Chart.defaults.borderColor = "rgba(255,255,255,.08)";

  // Donat + filter wilayah
  const selW = $("#selectWilayah");
  selW.innerHTML = '<option value="all">Seluruh Jawa Tengah</option>' + DATA.map((d) => `<option value="${d.kode}">${d.nama}</option>`).join("");
  const donut = new Chart($("#donutChart"), {
    type: "doughnut",
    data: { labels: LABEL, datasets: [{ data: [], backgroundColor: COL, borderColor: "#0e1730", borderWidth: 3, hoverOffset: 10 }] },
    options: {
      responsive: true, maintainAspectRatio: false, cutout: "62%",
      animation: { animateRotate: true, duration: 900 },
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
    $("#donutTotal").innerHTML = `<b>${fmt(d.total)}</b> desa/kelurahan di ${d.nama}`;
  }
  isiDonut("all");
  selW.addEventListener("change", (e) => isiDonut(e.target.value));

  // Batang: wilayah dengan desa bersinyal lemah / tanpa sinyal
  const rawan = DATA.filter((d) => d.l + d.t > 0).sort((a, b) => b.l + b.t - (a.l + a.t));
  $("#barBox").style.height = rawan.length * 22 + 70 + "px";
  new Chart($("#barChart"), {
    type: "bar",
    data: {
      labels: rawan.map((d) => d.nama),
      datasets: [
        { label: "Lemah", data: rawan.map((d) => d.l), backgroundColor: WARNA.l },
        { label: "Tidak ada sinyal", data: rawan.map((d) => d.t), backgroundColor: WARNA.t },
      ],
    },
    options: {
      indexAxis: "y", responsive: true, maintainAspectRatio: false,
      animation: { duration: 900, easing: "easeOutQuart" },
      scales: {
        x: { stacked: true, title: { display: true, text: "Jumlah desa/kelurahan" } },
        y: { stacked: true, ticks: { autoSkip: false, font: { size: 11 } }, grid: { display: false } },
      },
      plugins: { legend: { position: "top" } },
    },
  });
} else {
  console.warn("Chart.js gagal dimuat (periksa koneksi internet).");
}

// ---------- TABEL DATA (cari + urutkan) ----------
(function tabel() {
  const tbody = $("#tbody"), tfoot = $("#tfoot"), cari = $("#cari");
  const ths = [...document.querySelectorAll("#tabelData th[aria-sort], #tabelData th")];
  let key = "kode", dir = 1, q = "";
  const seg = (d) => KEYS.map((k, c) => `<i style="width:${(d[k] / d.total) * 100}%;background:${COL[c]}" title="${LABEL[c]}: ${fmt(d[k])}"></i>`).join("");

  function render() {
    const list = DATA.filter((d) => d.nama.toLowerCase().includes(q))
      .sort((a, b) => (key === "kode" ? a.kode.localeCompare(b.kode) : a[key] - b[key]) * dir);
    tbody.innerHTML = list.length
      ? list.map((d) => `<tr><td>${d.nama}</td><td class="n">${fmt(d.sk)}</td><td class="n">${fmt(d.k)}</td><td class="n">${fmt(d.l)}</td><td class="n">${fmt(d.t)}</td><td class="n">${fmt(d.total)}</td><td><div class="mini">${seg(d)}</div></td></tr>`).join("")
      : '<tr><td colspan="7">Tidak ada wilayah yang cocok. Coba kata kunci lain.</td></tr>';
    tfoot.innerHTML = `<tr><td>Jawa Tengah</td><td class="n">${fmt(TOTAL.sk)}</td><td class="n">${fmt(TOTAL.k)}</td><td class="n">${fmt(TOTAL.l)}</td><td class="n">${fmt(TOTAL.t)}</td><td class="n">${fmt(TOTAL.total)}</td><td><div class="mini">${seg(TOTAL)}</div></td></tr>`;
  }
  document.querySelectorAll("#tabelData th button").forEach((btn) =>
    btn.addEventListener("click", () => {
      const k = btn.dataset.sort;
      dir = key === k ? -dir : k === "kode" ? 1 : -1;
      key = k;
      document.querySelectorAll("#tabelData th").forEach((th) => th.removeAttribute("aria-sort"));
      btn.parentElement.setAttribute("aria-sort", dir === 1 ? "ascending" : "descending");
      render();
    })
  );
  cari.addEventListener("input", () => { q = cari.value.trim().toLowerCase(); render(); });
  render();
})();

// ---------- AKORDEON METODOLOGI ----------
document.querySelectorAll(".step-head").forEach((btn) => {
  btn.addEventListener("click", () => {
    const body = btn.nextElementSibling;
    const buka = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", buka);
    body.style.maxHeight = buka ? body.scrollHeight + "px" : 0;
  });
});

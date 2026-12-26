/* =========================================================
   SUTOMO TOWER — pengaturan yang sering diganti ada di sini
   ========================================================= */

// 1) Nomor WhatsApp marketing. Format internasional TANPA tanda + dan spasi.
//    Contoh: 0812-3456-7890  ->  "6281234567890"
const WA_NUMBER = "6285360111818"; // 0853-6011-1818

// 2) Pesan pembuka otomatis saat calon tenant klik tombol WhatsApp.
const WA_MESSAGE = "Halo Marketing Sutomo Tower, saya tertarik untuk sewa kantor. Boleh minta info unit yang tersedia?";

// 3) Daftar SEMUA unit (sumber: Pricelist November 2026).
//    size = luas m², rent = sewa per tahun, fee = vendor fee per bulan.
//    available: true  -> tombol "Tanya unit ini" ke WhatsApp
//    available: false -> tulisan "Tersewa" (tidak bisa diklik)
//    Kalau ada unit yang baru tersewa / kosong lagi, cukup ganti true/false-nya.
const UNITS = [
  { name: "2A", floor: 2, size: 31, rent: 15500000, fee: 1550000, available: false },
  { name: "2B", floor: 2, size: 49, rent: 22540000, fee: 2254000, available: false },
  { name: "2C", floor: 2, size: 68, rent: 31280000, fee: 3128000, available: false },
  { name: "2D", floor: 2, size: 61, rent: 28060000, fee: 2806000, available: true },
  { name: "2E", floor: 2, size: 44, rent: 20240000, fee: 2024000, available: false },
  { name: "2F", floor: 2, size: 70, rent: 32200000, fee: 3220000, available: false },
  { name: "2G", floor: 2, size: 29, rent: 14500000, fee: 1450000, available: false },
  { name: "2H", floor: 2, size: 29, rent: 14500000, fee: 1450000, available: false },
  { name: "2I", floor: 2, size: 29, rent: 14500000, fee: 1450000, available: false },
  { name: "2J", floor: 2, size: 29, rent: 14500000, fee: 1450000, available: false },
  { name: "2K", floor: 2, size: 29, rent: 14500000, fee: 1450000, available: false },
  { name: "2L", floor: 2, size: 29, rent: 14500000, fee: 1450000, available: false },
  { name: "3A", floor: 3, size: 29, rent: 14500000, fee: 1450000, available: false },
  { name: "3B", floor: 3, size: 29, rent: 14500000, fee: 1450000, available: false },
  { name: "3C", floor: 3, size: 29, rent: 14500000, fee: 1450000, available: false },
  { name: "3D", floor: 3, size: 29, rent: 14500000, fee: 1450000, available: false },
  { name: "3E", floor: 3, size: 27, rent: 13500000, fee: 1350000, available: false },
  { name: "3F", floor: 3, size: 17, rent: 8500000, fee: 850000, available: false },
  { name: "3G", floor: 3, size: 17, rent: 8500000, fee: 850000, available: false },
  { name: "3H", floor: 3, size: 17, rent: 8500000, fee: 850000, available: false },
  { name: "3I", floor: 3, size: 168, rent: 70560000, fee: 7056000, available: false },
  { name: "3J", floor: 3, size: 49, rent: 22540000, fee: 2254000, available: true },
  { name: "3K", floor: 3, size: 31, rent: 15500000, fee: 1550000, available: false },
  { name: "4A", floor: 4, size: 31, rent: 15500000, fee: 1550000, available: false },
  { name: "4B", floor: 4, size: 49, rent: 22540000, fee: 2254000, available: true },
  { name: "4C", floor: 4, size: 68, rent: 31280000, fee: 3128000, available: true },
  { name: "4D", floor: 4, size: 99, rent: 45540000, fee: 4554000, available: false },
  { name: "4E", floor: 4, size: 91, rent: 38220000, fee: 3822000, available: false },
  { name: "4F", floor: 4, size: 60, rent: 27600000, fee: 2760000, available: true },
  { name: "4G", floor: 4, size: 60, rent: 27600000, fee: 2760000, available: false },
  { name: "4H", floor: 4, size: 60, rent: 27600000, fee: 2760000, available: false },
  { name: "5A", floor: 5, size: 31, rent: 15500000, fee: 1550000, available: false },
  { name: "5B", floor: 5, size: 49, rent: 22540000, fee: 2254000, available: true },
  { name: "5C", floor: 5, size: 68, rent: 31280000, fee: 3128000, available: false },
  { name: "5D", floor: 5, size: 116, rent: 48720000, fee: 4872000, available: false },
  { name: "5E", floor: 5, size: 73, rent: 33580000, fee: 3358000, available: false },
  { name: "5F", floor: 5, size: 60, rent: 27600000, fee: 2760000, available: false },
  { name: "5G", floor: 5, size: 60, rent: 27600000, fee: 2760000, available: false },
  { name: "5H", floor: 5, size: 60, rent: 27600000, fee: 2760000, available: false },
  { name: "6A", floor: 6, size: 31, rent: 15500000, fee: 1550000, available: false },
  { name: "6B", floor: 6, size: 49, rent: 22540000, fee: 2254000, available: false },
  { name: "6C", floor: 6, size: 68, rent: 31280000, fee: 3128000, available: false },
  { name: "6D", floor: 6, size: 99, rent: 45540000, fee: 4554000, available: false },
  { name: "6E", floor: 6, size: 73, rent: 33580000, fee: 3358000, available: false },
  { name: "6F", floor: 6, size: 60, rent: 27600000, fee: 2760000, available: false },
  { name: "6G", floor: 6, size: 60, rent: 27600000, fee: 2760000, available: false },
  { name: "6H", floor: 6, size: 60, rent: 27600000, fee: 2760000, available: false },
  { name: "Lantai 7", floor: 7, size: 560, rent: 212800000, fee: 21280000, available: true, fullFloor: true },
];

/* ===================== Jangan diubah di bawah ini ===================== */

const $ = (id) => document.getElementById(id);
const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");
const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
const unitTitle = (u) => (u.fullFloor ? u.name : `Unit ${u.name}`);
const floors = [...new Set(UNITS.map((u) => u.floor))].sort((a, b) => b - a);
const onFloor = (f) => UNITS.filter((u) => u.floor === f);
const free = (list) => list.filter((u) => u.available).length;

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Yang sedang dibuka: nomor lantai, "free" (semua yang tersedia), atau "all" (semua unit).
// Awalnya lantai yang paling banyak unit kosongnya.
let current = floors.reduce((best, f) => (free(onFloor(f)) > free(onFloor(best)) ? f : best), floors[0]);

// Gedung: satu tombol per lantai, satu kotak per unit
$("tower").innerHTML = floors.map((f) => {
  const list = onFloor(f), n = free(list);
  const cells = list.map((u) => `<i class="cell${u.available ? " cell--ok" : ""}${u.fullFloor ? " cell--full" : ""}"></i>`).join("");
  return `<button type="button" class="floor" data-floor="${f}" aria-label="Lantai ${f}, ${n ? n + " unit tersedia" : "penuh"}">
    <b>${f}</b><span class="floor__cells" aria-hidden="true">${cells}</span>
    <small>${n ? n + " tersedia" : "Penuh"}</small></button>`;
}).join("");

const row = (u) => {
  const msg = `Halo Marketing Sutomo Tower, saya tertarik dengan ${unitTitle(u)}. Apakah masih tersedia dan bisa dijadwalkan survei?`;
  const action = u.available
    ? `<a class="btn btn--blue btn--sm" href="${waLink(msg)}" target="_blank" rel="noopener" aria-label="Tanya ${unitTitle(u)} lewat WhatsApp">Tanya unit</a>`
    : `<span class="rented">Tersewa</span>`;
  return `<li class="row${u.available ? "" : " row--rented"}">
    <div class="row__name"><b>${u.name}</b><span>${u.size} m²${typeof current === "string" && !u.fullFloor ? `, lantai ${u.floor}` : ""}</span></div>
    <div class="row__price"><b>${rupiah(u.rent)}<small>/tahun</small></b><span>Vendor fee ${rupiah(u.fee)}/bulan</span></div>
    ${action}</li>`;
};

const render = () => {
  const single = typeof current === "number";
  const list = (single ? onFloor(current) : current === "free" ? UNITS.filter((u) => u.available) : [...UNITS])
    .sort((a, b) => (b.available - a.available) || (a.floor - b.floor) || a.name.localeCompare(b.name));
  const n = free(list);

  $("panelTitle").textContent = single ? `Lantai ${current}` : current === "free" ? "Semua yang tersedia" : "Semua unit";
  $("panelSub").textContent = current === "free" ? `${n} unit siap disurvei`
    : n ? `${n} dari ${list.length} unit tersedia` : `Semua ${list.length} unit sudah tersewa`;
  $("rows").innerHTML = list.length ? list.map(row).join("")
    : `<li class="rows__empty">Semua unit sedang tersewa. Hubungi marketing untuk info unit berikutnya.</li>`;
  $("shareNote").textContent = "";

  $("planBtn").hidden = $("planCard").hidden = !single;
  if (single) {
    const src = `assets/img/denah/lantai-${current}.webp`, title = `Denah lantai ${current}`;
    [$("planBtn"), $("planCard")].forEach((b) => { b.dataset.src = src; b.dataset.title = title; });
    $("planImg").src = src;
    $("planName").textContent = title;
  }
  document.querySelectorAll(".floor").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.floor === String(current))));
  document.querySelectorAll(".views button").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.view === current)));
};

// Link khusus: #lantai-4, #unit-tersedia, atau #semua-unit
const toHash = () => (current === "free" ? "#unit-tersedia" : current === "all" ? "#semua-unit" : `#lantai-${current}`);
const fromHash = () => {
  if (location.hash === "#unit-tersedia") return "free";
  if (location.hash === "#semua-unit") return "all";
  const m = location.hash.match(/^#lantai-(\d+)$/);
  return m && floors.includes(Number(m[1])) ? Number(m[1]) : null;
};
const show = (view) => {
  current = view;
  render();
  if (!calm) $("rows").animate(
    [{ opacity: 0.2, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
    { duration: 260, easing: "cubic-bezier(.2,.7,.2,1)" });
};
// Di HP dan tablet daftar unit ada di bawah gedung, jadi layar diarahkan ke daftarnya
const small = matchMedia("(max-width: 960px)");
const listSpot = () => document.querySelector(small.matches ? ".panel" : ".picker");
const revealList = () => { if (small.matches) listSpot().scrollIntoView({ behavior: calm ? "auto" : "smooth" }); };
const openFromLink = async () => {
  const view = fromHash();
  if (view === null) return;
  history.scrollRestoration = "manual";
  show(view);
  listSpot().scrollIntoView({ behavior: "instant" });
  // Ulangi sekali setelah font siap, karena tinggi teks bisa berubah
  if (document.fonts) {
    const y = scrollY;
    await document.fonts.ready;
    if (Math.abs(scrollY - y) < 4) listSpot().scrollIntoView({ behavior: "instant" });
  }
};

$("tower").addEventListener("click", (e) => {
  const b = e.target.closest(".floor");
  if (b) { show(Number(b.dataset.floor)); history.replaceState(null, "", toHash()); revealList(); }
});
document.querySelectorAll("[data-view]").forEach((b) => b.addEventListener("click", () => {
  show(b.dataset.view);
  if (b.tagName === "BUTTON") { history.replaceState(null, "", toHash()); revealList(); }
}));
document.querySelector('.views [data-view="free"]').textContent = `Tersedia (${free(UNITS)})`;
document.querySelector('.views [data-view="all"]').textContent = `Semua unit (${UNITS.length})`;

// Bagikan: menu bagikan bawaan di HP, atau salin link di laptop
$("shareBtn").addEventListener("click", async () => {
  const url = location.href.split("#")[0] + toHash();
  const title = `Sutomo Tower: ${$("panelTitle").textContent}`;
  try {
    if (navigator.share && matchMedia("(pointer: coarse)").matches) await navigator.share({ title, url });
    else { await navigator.clipboard.writeText(url); $("shareNote").textContent = "Link disalin. Tinggal tempel di chat."; }
  } catch (err) {
    if (err.name !== "AbortError") $("shareNote").textContent = `Salin link ini: ${url}`;
  }
});

$("factAvailable").textContent = free(UNITS);
render();
window.addEventListener("hashchange", openFromLink);
window.addEventListener("load", openFromLink);

// Kotak unit yang tersedia menyala dari lantai bawah ke atas saat gedung terlihat
if (!calm && "IntersectionObserver" in window) {
  const tower = $("tower");
  document.querySelectorAll(".floor").forEach((f, i) => f.style.setProperty("--d", `${(floors.length - 1 - i) * 110}ms`));
  tower.classList.add("is-dark");
  const lamp = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { tower.classList.remove("is-dark"); lamp.disconnect(); }
  }, { threshold: 0.35 });
  lamp.observe(tower);
}

// Tandai menu sesuai bagian yang sedang dilihat
if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
    const link = document.querySelector(`.nav__links a[href="#${e.target.id}"]`);
    if (e.isIntersecting) link.setAttribute("aria-current", "true"); else link.removeAttribute("aria-current");
  }), { rootMargin: "-45% 0px -54% 0px" });
  ["unit", "fasilitas", "tenant", "lokasi", "tanya"].forEach((id) => spy.observe($(id)));
}

// Semua tombol marketing menuju WhatsApp dengan pesan pembuka
document.querySelectorAll(".js-wa").forEach((a) => {
  a.href = waLink(WA_MESSAGE);
  a.target = "_blank";
  a.rel = "noopener";
});

// Menu HP
const nav = $("nav"), toggle = $("navToggle");
const setMenu = (open) => {
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
};
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
$("navLinks").addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

// Galeri geser
const strip = $("strip");
const slide = (dir) => strip.scrollBy({ left: dir * strip.clientWidth * 0.7, behavior: calm ? "auto" : "smooth" });
const stripEnds = () => {
  $("stripPrev").disabled = strip.scrollLeft < 8;
  $("stripNext").disabled = strip.scrollLeft + strip.clientWidth > strip.scrollWidth - 8;
};
$("stripPrev").addEventListener("click", () => slide(-1));
$("stripNext").addEventListener("click", () => slide(1));
strip.addEventListener("scroll", stripEnds, { passive: true });
window.addEventListener("resize", stripEnds);
window.addEventListener("load", stripEnds);
stripEnds();

// Popup denah dan foto. Foto galeri bisa digeser dengan tombol atau panah keyboard.
const zoom = $("zoom");
const photos = [...strip.querySelectorAll(".js-zoom")];
let photo = -1;
const openZoom = (b) => {
  photo = photos.indexOf(b);
  $("zoomImg").src = b.dataset.src;
  $("zoomImg").alt = b.dataset.title;
  $("zoomTitle").textContent = b.dataset.title;
  zoom.classList.toggle("zoom--photo", photo >= 0);
  $("zoomNav").hidden = photo < 0;
  $("zoomCount").textContent = `${photo + 1} dari ${photos.length}`;
  if (!zoom.open) zoom.showModal();
};
const turn = (dir) => { if (photo >= 0) openZoom(photos[(photo + dir + photos.length) % photos.length]); };
document.addEventListener("click", (e) => {
  const b = e.target.closest(".js-zoom");
  if (b) openZoom(b);
  else if (e.target === zoom) zoom.close();
});
$("zoomClose").addEventListener("click", () => zoom.close());
$("zoomPrev").addEventListener("click", () => turn(-1));
$("zoomNext").addEventListener("click", () => turn(1));
zoom.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") turn(-1);
  if (e.key === "ArrowRight") turn(1);
});

// Menu atas dapat bayangan halus saat halaman di-scroll
const navShadow = () => nav.classList.toggle("is-scrolled", scrollY > 8);
navShadow();
addEventListener("scroll", navShadow, { passive: true });

// Bagian halaman muncul perlahan saat di-scroll, berurutan dalam satu kelompok
const groups = [".head", ".about > img", ".about > div", ".panel", ".picker__side", ".pricing > div", ".wide", ".fac > div",
  ".strip__head", ".directory picture", ".board__row", ".steps h2", ".steps li", ".loc > div", ".loc iframe",
  ".near__group", ".faq h2", ".faq details", ".cta__in > *"];
const items = [];
groups.forEach((sel) => {
  const list = document.querySelectorAll(sel);
  list.forEach((el, i) => {
    el.classList.add("rv");
    if (el.matches("img, picture, iframe, .wide")) el.classList.add("rv--img");
    el.style.setProperty("--rd", `${Math.min(i, 6) * 90}ms`);
    items.push(el);
  });
});
if (calm || !("IntersectionObserver" in window)) items.forEach((el) => el.classList.add("in"));
else {
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  items.forEach((el) => seen.observe(el));
}

// Angka di bagian pembuka menghitung naik sekali saat halaman dibuka
if (!calm) document.querySelectorAll(".facts dd").forEach((dd, i) => {
  const node = [...dd.childNodes].find((n) => n.nodeType === 3 && /\d/.test(n.textContent));
  if (!node) return;
  const text = node.textContent, target = parseFloat(text.replace(/[^\d,]/g, "").replace(",", "."));
  if (!target) return;
  const decimals = text.includes(",") ? 1 : 0, start = performance.now() + 500 + i * 120, dur = 1200;
  const fmt = (v) => text.replace(/[\d,]+/, v.toFixed(decimals).replace(".", ","));
  node.textContent = fmt(0);
  const tick = (now) => {
    const t = Math.min(1, Math.max(0, (now - start) / dur)), k = 1 - Math.pow(1 - t, 3);
    node.textContent = fmt(target * k);
    if (t < 1) requestAnimationFrame(tick); else node.textContent = text;
  };
  requestAnimationFrame(tick);
});

$("year").textContent = new Date().getFullYear();

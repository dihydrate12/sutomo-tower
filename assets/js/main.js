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
//    available: false -> tombol abu-abu "Tersewa"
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

const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");
const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
const planOf = (u) => `assets/img/denah/lantai-${u.floor}.jpg`;

// Render kartu unit: yang tersedia tampil duluan, lalu urut lantai & nama
const unitsEl = document.getElementById("units");
if (unitsEl) {
  const sorted = [...UNITS].sort((a, b) =>
    (b.available - a.available) || (a.floor - b.floor) || a.name.localeCompare(b.name));
  unitsEl.innerHTML = sorted.map((u) => {
    const title = u.fullFloor ? u.name : `Unit ${u.name}`;
    const msg = `Halo Marketing Sutomo Tower, saya tertarik dengan ${title}. Apakah masih tersedia dan bisa dijadwalkan survei?`;
    const cls = ["unit", "reveal"];
    if (u.fullFloor && u.available) cls.push("unit--featured");
    if (!u.available) cls.push("unit--rented");
    const cta = u.available
      ? `<a class="btn ${u.fullFloor ? "btn--primary" : "btn--dark"}" href="${waLink(msg)}" target="_blank" rel="noopener">Tanya unit ini</a>`
      : `<span class="btn btn--rented" aria-disabled="true">Tersewa</span>`;
    return `
      <article class="${cls.join(" ")}" data-floor="${u.floor}" data-status="${u.available ? "available" : "rented"}">
        ${u.fullFloor ? '<p class="unit__tag">Satu lantai penuh</p>' : ""}
        <div class="unit__top">
          <div>
            <div class="unit__name">${u.name}</div>
            <div class="unit__floor">${u.fullFloor ? "Semua tim dalam satu area" : "Lantai " + u.floor}</div>
          </div>
          <span class="unit__size">${u.size} m²</span>
        </div>
        <div class="unit__price">${rupiah(u.rent)} <small>/ tahun</small></div>
        <div class="unit__fee">Vendor fee ${rupiah(u.fee)} / bulan</div>
        <div class="unit__actions">
          ${cta}
          <button type="button" class="unit__plan js-plan" data-src="${planOf(u)}" data-title="Denah Lantai ${u.floor}">Lihat denah lantai ${u.floor}</button>
        </div>
      </article>`;
  }).join("");

  // Hitung jumlah unit di tombol filter status
  const count = (s) => UNITS.filter((u) => s === "all" || (s === "available") === u.available).length;
  document.querySelectorAll('[data-status-filter]').forEach((b) => {
    const n = b.querySelector(".chip__n"); if (n) n.textContent = count(b.dataset.statusFilter);
  });
}

// Filter: status (semua/tersedia/tersewa) + lantai
const state = { status: "all", floor: "all" };
const applyFilters = () => {
  let shown = 0;
  document.querySelectorAll(".unit").forEach((card) => {
    const ok = (state.status === "all" || card.dataset.status === state.status) &&
               (state.floor === "all" || card.dataset.floor === state.floor);
    card.classList.toggle("is-hidden", !ok);
    if (ok) { shown++; card.classList.add("is-visible"); }
  });
  const empty = document.getElementById("unitsEmpty");
  if (empty) empty.hidden = shown > 0;
};
document.querySelectorAll(".filters").forEach((group) => {
  group.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip"); if (!chip) return;
    group.querySelectorAll(".chip").forEach((c) => { c.classList.remove("is-active"); c.setAttribute("aria-pressed", "false"); });
    chip.classList.add("is-active"); chip.setAttribute("aria-pressed", "true");
    if (chip.dataset.statusFilter) state.status = chip.dataset.statusFilter;
    if (chip.dataset.floorFilter) state.floor = chip.dataset.floorFilter;
    applyFilters();
  });
});

// Semua tombol marketing -> WhatsApp
document.querySelectorAll(".js-wa").forEach((a) => {
  a.href = waLink(WA_MESSAGE);
  a.target = "_blank";
  a.rel = "noopener";
});

// Navbar: berubah putih saat scroll + menu HP
const nav = document.getElementById("nav");
const toggle = document.getElementById("navToggle");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
});
document.querySelectorAll("#navLinks a").forEach((a) => a.addEventListener("click", () => {
  nav.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
}));

// Animasi muncul saat scroll
document.querySelectorAll(".section__head, .about__text, .about__media, .facilities li, .tenant-floor, .pricing, .location__text, .location__map")
  .forEach((el) => el.classList.add("reveal"));
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Popup denah
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lightboxImg");
const closeLb = () => { lb.hidden = true; document.body.style.overflow = ""; };
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".js-plan");
  if (btn) {
    lbImg.src = btn.dataset.src; lbImg.alt = btn.dataset.title;
    lb.hidden = false; document.body.style.overflow = "hidden";
  } else if (e.target === lb || e.target.id === "lightboxClose") closeLb();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) closeLb(); });

// Ikon & tahun
if (window.lucide) window.lucide.createIcons({ attrs: { "stroke-width": 1.75 } });
document.getElementById("year").textContent = new Date().getFullYear();

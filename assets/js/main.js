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

// Lantai yang terbuka pertama kali: yang paling banyak unit kosongnya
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
    <div class="row__name"><b>${u.name}</b><span>${u.size} m²</span></div>
    <div class="row__price"><b>${rupiah(u.rent)}<small>/tahun</small></b><span>Vendor fee ${rupiah(u.fee)}/bulan</span></div>
    ${action}</li>`;
};

const render = () => {
  const all = current === "all";
  const list = all ? [...UNITS] : onFloor(current);
  list.sort((a, b) => (b.available - a.available) || (a.floor - b.floor) || a.name.localeCompare(b.name));
  const n = free(list);
  const shown = $("onlyAvailable").checked ? list.filter((u) => u.available) : list;

  $("panelTitle").textContent = all ? "Semua lantai" : `Lantai ${current}`;
  $("panelSub").textContent = n ? `${n} dari ${list.length} unit tersedia` : `Semua ${list.length} unit sudah tersewa`;
  $("rows").innerHTML = shown.length
    ? shown.map(row).join("")
    : `<li class="rows__empty">Belum ada unit tersedia di lantai ini. Coba pilih lantai lain.</li>`;

  const plan = $("planBtn");
  plan.hidden = all;
  if (!all) {
    plan.textContent = `Lihat denah lantai ${current}`;
    plan.dataset.src = `assets/img/denah/lantai-${current}.jpg`;
    plan.dataset.title = `Denah lantai ${current}`;
  }
  document.querySelectorAll(".floor").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.floor === String(current))));
  $("allFloors").setAttribute("aria-pressed", String(all));
};

$("tower").addEventListener("click", (e) => {
  const b = e.target.closest(".floor");
  if (b) { current = Number(b.dataset.floor); render(); }
});
$("allFloors").addEventListener("click", () => { current = "all"; render(); });
$("onlyAvailable").addEventListener("change", render);
$("factAvailable").textContent = free(UNITS);
render();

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

// Popup denah dan foto
const zoom = $("zoom");
document.addEventListener("click", (e) => {
  const b = e.target.closest(".js-zoom");
  if (b) {
    $("zoomImg").src = b.dataset.src;
    $("zoomImg").alt = b.dataset.title;
    $("zoomTitle").textContent = b.dataset.title;
    zoom.showModal();
  } else if (e.target === zoom) zoom.close();
});
$("zoomClose").addEventListener("click", () => zoom.close());

$("year").textContent = new Date().getFullYear();

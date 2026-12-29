const P = {
  share: "M12 15V3m-5 5 5-5 5 5M5 12v8h14v-8",
  download: "M12 3v12m-5-5 5 5 5-5M4 20h16",
  upload: "M12 16V4m-5 5 5-5 5 5M4 20h16",
  edit: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
  trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6",
  addlist: "M4 6h12M4 12h8M4 18h8M18 14v8M14 18h8",
  home: "M3 11l9-8 9 8v10h-6v-6H9v6H3z",
  doa: "M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14",
  hafal:
    "M12 5c-3-4-8 0-6 3-4 2-2 8 1 7 0 5 5 5 5 2 0 3 5 3 5-2 3 1 5-5 1-7 2-3-3-7-6-3v12",
  stat: "M5 21v-7M12 21V9M19 21V3",
  back: "M20 12H4m7-7-7 7 7 7",
  next: "M4 12h16m-7-7 7 7-7 7",
  bell: "M6 17V10a6 6 0 0112 0v7l2 2H4zM10 22h4",
  search: "M10 3a7 7 0 100 14 7 7 0 000-14zm5 12 6 6",
  save: "M4 4h13l3 3v13H4zM8 4v5h7V4M8 20v-6h8v6",
  filter: "M3 6h18M7 12h10M10 18h4",
  eye: "M2 12q10-14 20 0-10 14-20 0zm10-3a3 3 0 100 6 3 3 0 000-6",
  off: "M2 12q10-14 20 0-10 14-20 0zM4 3l16 18",
  check: "M4 12l5 5L20 6",
  bulb: "M9 18h6M10 22h4M8 15a7 7 0 118 0z",
  star: "M12 2l3 7h7l-6 4 2 8-6-5-6 5 2-8-6-4h7z",
  bed: "M3 5v15M3 10h16q2 0 2 3v7M3 16h18M7 7h3v3H7z",
  family:
    "M8 4a3 3 0 100 6 3 3 0 000-6zm9 2a2.500 2.500 0 100 5 2.500 2.500 0 000-5zM2 21v-4q6-8 12 0v4zm12-7q8-3 8 7h-6",
  mosque: "M3 21h18M6 21v-7q0-4 6-7 6 3 6 7v7M12 7V3M10 21v-4q2-3 4 0v4",
  sun: "M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2",
};
const ic = (n, c = "") =>
  `<svg class="ic ${c}" viewBox="0 0 24 24"><path d="${P[n]}"/></svg>`;
const CATS = {
  "Doa Harian": "bed",
  Keluarga: "family",
  Pendidikan: "doa",
  Ibadah: "mosque",
  Lainnya: "star",
};
let theme = "hijau";
try {
  const p = JSON.parse(localStorage.getItem("dzace-pref"));
  if (p && p.theme === "gelap") theme = "gelap";
} catch (e) {}
document.documentElement.dataset.theme = theme;
const texts = (d) =>
  `<p class="t-latin" data-peek>${esc(d.latin)}</p><p class="t-mean" data-peek>${esc(d.mean)}</p>`;
const themeButton = () => {
  const dark = theme === "gelap";
  const path = dark
    ? "M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"
    : "M20 15A9 9 0 019 4a9 9 0 1011 11z";
  return `<button class="theme" data-theme-toggle aria-label="${dark ? "Mode terang" : "Mode gelap"}"><svg class="ic" viewBox="0 0 24 24"><path d="${path}"/></svg></button>`;
};
document.addEventListener("click", (e) => {
  const peek = e.target.closest("[data-peek]");
  if (peek) return peek.classList.toggle("blur");
  if (!e.target.closest("[data-theme-toggle]")) return;
  theme = theme === "gelap" ? "hijau" : "gelap";
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("dzace-pref", JSON.stringify({ theme }));
  } catch (err) {}
  $(".theme").outerHTML = themeButton();
});
const $ = (s) => document.querySelector(s);
const esc = (s = "") =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const seed = (title, cat, text, latin, mean) => ({
  title,
  cat,
  text,
  latin,
  mean,
  done: false,
});
let data = {
  d1: seed(
    "Doa Sebelum Tidur",
    "Doa Harian",
    "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    "Bismikallahumma amuutu wa ahyaa",
    "Dengan nama-Mu ya Allah, aku mati dan aku hidup.",
  ),
  d2: seed(
    "Doa Kedua Orang Tua",
    "Keluarga",
    "رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
    "Rabbighfir lii wa liwaalidayya warhamhumaa kamaa rabbayaanii shaghiiraa",
    "Ya Tuhanku, ampunilah aku dan kedua orang tuaku, dan sayangilah mereka sebagaimana mereka mendidikku waktu kecil.",
  ),
  d3: seed(
    "Doa Sebelum Belajar",
    "Pendidikan",
    "رَبِّ زِدْنِي عِلْمًا",
    "Rabbi zidnii 'ilmaa",
    "Ya Tuhanku, tambahkanlah ilmu kepadaku.",
  ),
  d4: seed(
    "Doa Masuk Masjid",
    "Ibadah",
    "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    "Allahummaftah lii abwaaba rahmatik",
    "Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.",
  ),
};
Object.assign(data.d1, { done: true, fav: true });
data.d3.done = true;
let favOnly = false,
  page = "home",
  filter = "Semua",
  query = "",
  editing = null,
  step = 0,
  shown = false,
  canSave = true;
try {
  const saved = JSON.parse(localStorage.getItem("bukudoa"));
  if (saved) {
    delete saved.cfg;
    data = saved;
  }
} catch (e) {
  canSave = false;
}
function save() {
  if (!canSave)
    return alert("Penyimpanan tidak tersedia, perubahan tidak tersimpan.");
  try {
    localStorage.setItem("bukudoa", JSON.stringify(data));
  } catch (e) {
    alert("Gagal menyimpan.");
  }
}
const list = () => Object.entries(data);
const catOf = (d) => (CATS[d.cat] ? d.cat : "Lainnya");
const pct = (a) =>
  a.length
    ? Math.round((a.filter(([, d]) => d.done).length / a.length) * 100)
    : 0;
const track = (p, c = "") =>
  `<div class="track ${c}"><i style="width:${p}%"></i></div>`;
const badge = (d) =>
  `<span class="badge ${d.done ? "ok" : ""}">${d.done ? "Sudah" : "Belum"} Hafal</span>`;
const bar = (t, r) =>
  `<div class="bar"><button data-go="home" aria-label="Kembali">${ic("back")}</button>${t}${r === "save" ? `<button data-submit aria-label="Simpan">${ic("save")}</button>` : `<span style="width:32px"></span>`}</div>`;
const item = ([
  id,
  d,
]) => `<article class="card doa"><div class="row">${ic(CATS[catOf(d)], "big blue")}<div class="grow" data-open><b>${esc(d.title)}</b><small>${catOf(d)}</small></div><button class="star ${d.fav ? "on" : ""}" data-star="${id}" aria-label="Favorit">${ic("star")}</button></div>
<div class="arab" data-open>${esc(d.text)}</div><div class="end">${badge(d)}</div><div class="more" hidden>${texts(d)}<button class="act" data-edit="${id}" aria-label="Ubah" title="Ubah">${ic("edit")}</button><button class="act danger" data-del="${id}" aria-label="Hapus" title="Hapus">${ic("trash")}</button><button class="act" data-card="${id}" aria-label="Bagikan kartu" title="Bagikan kartu">${ic("share")}</button><button class="act" data-file="${id}" aria-label="Simpan sebagai file" title="Simpan sebagai file">${ic("download")}</button></div></article>`;
const found = () =>
  list()
    .filter(
      ([, d]) =>
        (filter === "Semua" || catOf(d) === filter) &&
        (!favOnly || d.fav) &&
        String(d.title).toLowerCase().includes(query.toLowerCase()),
    )
    .map(item)
    .join("") || '<p class="center">Belum ada doa.</p>';
const stat3 = (i, n, l, c = "") =>
  `<div class="card ${c}">${ic(i, "big")}<b>${n}</b>${l}</div>`;
const pages = {
  home() {
    const all = list(),
      ok = all.filter(([, d]) => d.done).length,
      l = all.at(-1);
    return [
      `<div class="bar"><span class="brand"><img src="svg/icon.svg" width="38" alt="">DZACE</span></div><p><b>Assalamu'alaikum</b></p><h1>Selamat datang di<br>DZACE!</h1><p class="sub">Jadikan setiap doa sebagai pengingat untuk selalu dekat dengan Allah.</p>`,
      `<div class="card mint center verse">${verseHtml()}</div><div class="stats">${stat3("doa", all.length, "Total Doa")}${stat3("check", ok, "Sudah Hafal")}${stat3("hafal", all.length - ok, "Belum Hafal", "orange")}</div>
<div class="between"><h2>Progres Hafalan</h2><h2>${pct(all)}%</h2></div>${track(pct(all))}<div class="between"><h2>Doa Terbaru</h2><button class="link" data-go="doa">Lihat Semua ${ic("next")}</button></div>${l ? `<div class="card row" data-go="doa">${ic(CATS[catOf(l[1])], "big blue")}<div class="grow"><b>${esc(l[1].title)}</b><small>${catOf(l[1])}</small></div>${badge(l[1])}</div>` : ""}<h2>Cadangan Data</h2><button class="btn" data-backup>${ic("download")}Simpan Semua ke File</button><button class="btn line" data-restore>${ic("upload")}Pulihkan dari File</button><footer>Dibuat oleh ACE<br>arilhidayat202@gmail.com</footer>`,
    ];
  },
  doa() {
    return [
      bar("Semua Doa", "search", "data-find"),
      `<div class="row"><form class="search" id="cari" role="search" action="#">${ic("search")}<input id="q" type="search" enterkeyhint="search" autocomplete="off" placeholder="Cari doa..." aria-label="Cari doa" value="${esc(query)}"><button type="button" class="clear" data-clear aria-label="Hapus pencarian" ${query ? "" : "hidden"}>&times;</button></form><button class="star ${favOnly ? "on" : ""}" data-fav aria-label="Hanya favorit">${ic("filter")}</button></div><div class="chips">${["Semua", ...Object.keys(CATS)].map((c) => `<button class="${c === filter ? "on" : ""}" data-cat="${c}">${c}</button>`).join("")}</div><div id="cards">${found()}</div>`,
    ];
  },
  add() {
    const d = data[editing] || {},
      f = (n, l, h) =>
        `<label>${l}<textarea name="${n}" rows="1" dir="auto" placeholder="${h}">${esc(d[n])}</textarea></label>`;
    return [
      bar(editing ? "Ubah Doa" : "Tulis Doa Baru", "save", "data-submit"),
      `<div class="card mint row">${ic("bulb", "big")}<span>Simpan doa dalam<br>ruang pribadimu</span></div><form id="form"><label>Judul Doa *<input name="title" required placeholder="Contoh: Doa Sebelum Makan" value="${esc(d.title)}"></label><label>Kategori<select name="cat">${Object.keys(
        CATS,
      )
        .map((c) => `<option ${d.cat === c ? "selected" : ""}>${c}</option>`)
        .join(
          "",
        )}</select></label>${f("text", "Teks Arab", "Tuliskan doa dalam bahasa Arab...")}${f("latin", "Bacaan Latin", "Tuliskan bacaan latin...")}${f("mean", "Arti / Terjemahan", "Tuliskan arti doa...")}<label class="cek"><input type="checkbox" name="done" ${d.done ? "checked" : ""}>Saya sudah hafal doa ini</label><button class="btn">${ic("save")}Simpan Doa</button></form>`,
    ];
  },
  hafal() {
    const top = bar("Ruang Hafalan", "stat", 'data-go="stat"'),
      todo = list().filter(([, d]) => !d.done);
    if (!todo.length)
      return [
        top,
        '<div class="card mint center">Semua doa sudah hafal.</div>',
      ];
    step %= todo.length;
    const [id, d] = todo[step];
    return [
      top,
      `<div class="card mint"><div class="row">${ic("hafal", "huge")}<div><b>Latihan Hafalan</b><br>Ayo hafalkan doa<br>secara bertahap!</div></div><p>${todo.length} doa lagi perlu dipelajari</p>${track(pct(list()))}</div><div class="card center"><span class="count">${step + 1} / ${todo.length}</span><br><b>${esc(d.title)}</b><div class="arab lg">${esc(d.text)}</div>${texts(d)}<div class="card mint">${shown ? "Cocokkan hafalanmu dengan teks di atas." : `${ic("off", "big")}<br><b>Teks Disembunyikan</b><small>Coba hafalkan terlebih dahulu</small>`}</div><button class="btn" data-show>${ic("eye")}${shown ? "Sembunyikan" : "Lihat Jawaban"}</button><button class="btn alt" data-done="${id}">${ic("check")}Saya Sudah Hafal</button><button class="btn line" data-next>Doa Berikutnya ${ic("next")}</button></div>`,
    ];
  },
  stat() {
    const all = list(),
      ok = all.filter(([, d]) => d.done).length;
    return [
      `${bar("Progres Hafalan", "stat", 'data-go="hafal"')}<div class="ring" style="--p:${pct(all)}%"><b>${pct(all)}%</b>Tingkat Hafalan</div>`,
      `<div class="stats">${stat3("check", ok, "Sudah Hafal", "mint")}${stat3("doa", all.length - ok, "Belum Hafal", "gold")}</div><div class="between"><h2>Rincian Kategori</h2><button class="link" data-go="doa">Lihat Semua ${ic("next")}</button></div><div class="card">${Object.entries(
        CATS,
      )
        .map(([c, i]) => {
          const p = pct(all.filter(([, d]) => catOf(d) === c));
          return `<div class="row line">${ic(c === "Doa Harian" ? "sun" : i, "big")}<div class="grow">${c}${track(p, p < 60 ? "low" : "")}</div><b>${p}%</b></div>`;
        })
        .join("")}</div>`,
    ];
  },
};
let lastPage;
function render() {
  $("#view").classList.toggle("enter", page !== lastPage);
  lastPage = page;
  const [top, body] = pages[page]();
  $("#top").innerHTML = top + themeButton();
  $("#top").className = page;
  $("#view").innerHTML = body;
  $("#nav").innerHTML = [
    ["home", "Beranda"],
    ["doa", "Doa"],
    ["add", "Tambah"],
    ["hafal", "Hafalan"],
    ["stat", "Progres"],
  ]
    .map(([p, l]) =>
      p === "add"
        ? `<button class="plus" data-go="add" aria-label="Tambah doa"><span>+</span></button>`
        : `<button class="${p === (page.startsWith("g") ? "doa" : page) ? "on" : ""}" data-go="${p}">${ic(p)}${l}</button>`,
    )
    .join("");
}
document.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-go],[data-cat],[data-open],[data-star],[data-edit],[data-del],[data-show],[data-done],[data-next],[data-fav],[data-find],[data-submit]",
  );
  if (!t) return;
  const k = t.dataset;
  if ("open" in k) {
    const m = t.closest("article").querySelector(".more");
    m.hidden = !m.hidden;
    return;
  }
  if ("find" in k) return $("#q").focus();
  if ("submit" in k) return $("#form").requestSubmit();
  if (k.go) {
    page = k.go;
    editing = null;
    shown = false;
    scrollTo(0, 0);
  }
  if (k.cat) filter = k.cat;
  if ("fav" in k) favOnly = !favOnly;
  if (k.star) {
    data[k.star].fav = !data[k.star].fav;
    save();
  }
  if (k.edit) {
    editing = k.edit;
    page = "add";
    scrollTo(0, 0);
  }
  if (k.del) {
    if (!confirm("Hapus doa ini?")) return;
    delete data[k.del];
    save();
  }
  if ("show" in k) shown = !shown;
  if (k.done) {
    data[k.done].done = true;
    shown = false;
    save();
  }
  if ("next" in k) {
    step++;
    shown = false;
  }
  render();
});
document.addEventListener("input", (e) => {
  if (e.target.id === "q") $(".clear").hidden = !e.target.value;
});
document.addEventListener("click", (e) => {
  if (!e.target.closest("[data-clear]")) return;
  query = $("#q").value = "";
  $(".clear").hidden = true;
  $("#cards").innerHTML = found();
  $("#q").focus();
});
document.addEventListener("submit", (e) => {
  if (e.target.id !== "cari") return;
  e.preventDefault();
  query = $("#q").value.trim();
  $("#cards").innerHTML = found();
  $("#q").blur();
});
document.addEventListener("submit", (e) => {
  if (e.target.id !== "form") return;
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  if (!f.title.trim()) return;
  const id = editing || "d" + Date.now().toString(36);
  data[id] = { ...data[id], ...f, done: !!f.done };
  save();
  editing = null;
  page = "doa";
  filter = "Semua";
  query = "";
  favOnly = false;
  render();
});
/* Renungan: ganti otomatis, online dari alquran.cloud, offline dari daftar ini */
const VERSE_MINUTES = 5;
const OFFLINE = [
  [
    "Al-Baqarah: 152",
    "فَاذْكُرُونِي أَذْكُرْكُمْ",
    "Ingatlah kepada-Ku, niscaya Aku ingat kepadamu.",
  ],
  [
    "Al-Insyirah: 6",
    "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
    "Sesungguhnya bersama kesulitan ada kemudahan.",
  ],
  [
    "Ar-Ra'd: 28",
    "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
    "Ingatlah, hanya dengan mengingat Allah hati menjadi tenteram.",
  ],
  [
    "Al-Baqarah: 286",
    "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
    "Allah tidak membebani seseorang melainkan sesuai kesanggupannya.",
  ],
  [
    "Al-Baqarah: 153",
    "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
    "Sesungguhnya Allah bersama orang-orang yang sabar.",
  ],
  [
    "Gafir: 60",
    "ادْعُونِي أَسْتَجِبْ لَكُمْ",
    "Berdoalah kepada-Ku, niscaya akan Aku perkenankan bagimu.",
  ],
  [
    "Ibrahim: 7",
    "لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
    "Jika kamu bersyukur, pasti Aku akan menambah nikmat kepadamu.",
  ],
  ["Taha: 114", "رَبِّ زِدْنِي عِلْمًا", "Ya Tuhanku, tambahkanlah ilmu kepadaku."],
];
const ONLINE = [
  "2:152",
  "2:153",
  "2:186",
  "2:286",
  "3:139",
  "3:159",
  "8:46",
  "13:28",
  "14:7",
  "16:97",
  "20:114",
  "29:69",
  "39:53",
  "40:60",
  "50:16",
  "65:3",
  "94:5",
  "94:6",
];
const slot = () => Math.floor(Date.now() / (VERSE_MINUTES * 60000));
let verse, verseSlot;
function verseHtml() {
  const [ref, arab, mean] = verse;
  return `<b>Renungan Hari Ini</b><div class="arab">${esc(arab)}</div>"${esc(mean)}"<small>(QS. ${esc(ref)})</small>`;
}
function showVerse(v) {
  verse = v;
  const box = document.querySelector(".verse");
  if (box) box.innerHTML = verseHtml();
}
async function nextVerse() {
  const now = slot();
  verseSlot = now;
  showVerse(OFFLINE[now % OFFLINE.length]);
  if (!navigator.onLine) return;
  try {
    const res = await fetch(
      `https://api.alquran.cloud/v1/ayah/${ONLINE[now % ONLINE.length]}/editions/quran-uthmani,id.indonesian`,
    );
    if (!res.ok) return;
    const [ar, id] = (await res.json()).data;
    if (now !== verseSlot || !ar.text || !id.text) return;
    showVerse([
      `${ar.surah.englishName}: ${ar.numberInSurah}`,
      ar.text,
      id.text,
    ]);
  } catch (e) {
    /* tetap pakai ayat offline */
  }
}
nextVerse();
setInterval(() => slot() !== verseSlot && nextVerse(), 15000);
window.addEventListener("online", nextVerse);
/* Kelompok doa: satu judul berisi banyak ayat */
let groups = {},
  gid = null,
  groupsOk = true;
try {
  groups = JSON.parse(localStorage.getItem("dzace-group")) || {};
} catch (e) {
  groupsOk = false;
}
function saveGroups(next) {
  try {
    if (!groupsOk) throw 0;
    localStorage.setItem("dzace-group", JSON.stringify(next));
    groups = next;
    return true;
  } catch (e) {
    alert("Gagal menyimpan kelompok doa.");
    return false;
  }
}
const tabs = () =>
  `<div class="chips tabs">${[
    ["doa", "Doa Satuan"],
    ["group", "Kelompok Doa"],
  ]
    .map(
      ([p, l]) =>
        `<button class="${page === p ? "on" : ""}" data-go="${p}">${l}</button>`,
    )
    .join("")}</div>`;
const ayatFields = (a = {}) =>
  `<fieldset class="card ayat"><legend></legend>
  <label>Judul Ayat<input data-f="title" value="${esc(a.title)}" placeholder="Contoh: Pembuka"></label>
  <label>Ayat (Arab)<textarea data-f="arab" rows="2" dir="auto" required>${esc(a.arab)}</textarea></label>
  <label>Latin<textarea data-f="latin" rows="2">${esc(a.latin)}</textarea></label>
  <label>Terjemahan<textarea data-f="mean" rows="2">${esc(a.mean)}</textarea></label>
  <label>Deskripsi (opsional)<textarea data-f="note" rows="2">${esc(a.note)}</textarea></label>
  <button type="button" class="act danger" data-grm aria-label="Hapus ayat ini" title="Hapus ayat ini">${ic("trash")}</button></fieldset>`;
const doaPage = pages.doa;
pages.doa = () => {
  const [top, body] = doaPage();
  return [top, tabs() + body];
};
pages.group = () => [
  bar("Kelompok Doa"),
  tabs() +
    `<button class="btn" data-gedit="">+ Buat Kelompok Doa</button><br>` +
    (Object.entries(groups)
      .map(
        ([
          id,
          g,
        ]) => `<details class="card"><summary><b>${esc(g.title)}</b><small>${g.items.length} ayat</small></summary>
${g.items.map((a, i) => `<section class="verse-item"><span class="count">Ayat ${i + 1}</span>${a.title ? `<h2>${esc(a.title)}</h2>` : ""}<div class="arab">${esc(a.arab)}</div>${texts(a)}${a.note ? `<p class="note">${esc(a.note)}</p>` : ""}<button class="act" data-vcard="${id}:${i}" aria-label="Bagikan kartu ayat" title="Bagikan kartu ayat">${ic("share")}</button></section>`).join("")}
<button class="act" data-gedit="${id}" aria-label="Ubah atau tambah ayat" title="Ubah atau tambah ayat">${ic("addlist")}</button><button class="act danger" data-gdel="${id}" aria-label="Hapus kelompok" title="Hapus kelompok">${ic("trash")}</button><button class="act" data-gfile="${id}" aria-label="Simpan kelompok sebagai file" title="Simpan kelompok sebagai file">${ic("download")}</button></details>`,
      )
      .join("") || '<p class="center">Belum ada kelompok doa.</p>'),
];
pages.gform = () => {
  const g = groups[gid] || { title: "", items: [{}] };
  return [
    bar(gid ? "Ubah Kelompok" : "Kelompok Baru").replace(
      'data-go="home"',
      'data-go="group"',
    ),
    `<form id="gform"><label>Judul Pengelompokan *<input name="title" required value="${esc(g.title)}"></label>
<div id="ayats">${g.items.map(ayatFields).join("")}</div>
<button type="button" class="btn line" data-gadd>+ Tambah Ayat</button><button class="btn">Simpan Kelompok</button></form>`,
  ];
};
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-gedit],[data-gdel],[data-gadd],[data-grm]");
  if (!t) return;
  const k = t.dataset;
  if ("gadd" in k) {
    $("#ayats").insertAdjacentHTML("beforeend", ayatFields());
    return $("#ayats").lastElementChild.querySelector("textarea").focus();
  }
  if ("grm" in k) {
    if ($("#ayats").children.length === 1) return alert("Minimal satu ayat.");
    if (confirm("Hapus ayat ini?")) t.closest("fieldset").remove();
    return;
  }
  if ("gdel" in k) {
    if (!confirm("Hapus kelompok doa ini?")) return;
    const next = { ...groups };
    delete next[k.gdel];
    saveGroups(next);
  } else {
    gid = k.gedit || null;
    page = "gform";
    scrollTo(0, 0);
  }
  render();
});
document.addEventListener("submit", (e) => {
  if (e.target.id !== "gform") return;
  e.preventDefault();
  const title = e.target.elements.title.value.trim();
  const items = [...e.target.querySelectorAll("fieldset")].map((box) =>
    Object.fromEntries(
      [...box.querySelectorAll("[data-f]")].map((x) => [
        x.dataset.f,
        x.value.trim(),
      ]),
    ),
  );
  if (!title || items.some((a) => !a.arab))
    return alert("Judul dan setiap ayat harus diisi.");
  if (
    !saveGroups({
      ...groups,
      [gid || "g" + Date.now().toString(36)]: { title, items },
    })
  )
    return;
  page = "group";
  scrollTo(0, 0);
  render();
});
render();

/* riak saat disentuh */
document.addEventListener("pointerdown", (e) => {
  if (!e.target.closest("button, summary, [data-open], [data-peek]")) return;
  const dot = document.createElement("span");
  dot.className = "ripple";
  dot.style.left = e.clientX + "px";
  dot.style.top = e.clientY + "px";
  document.body.append(dot);
  setTimeout(() => dot.remove(), 600);
});
if ("serviceWorker" in navigator && location.protocol.startsWith("http"))
  navigator.serviceWorker.register("sw.js");

/* kotak teks mengikuti panjang isinya */
function grow(t) {
  const y = scrollY;
  t.style.height = "auto";
  t.style.height = t.scrollHeight + 2 + "px";
  scrollTo(0, y);
}
const growAll = () => document.querySelectorAll("textarea").forEach(grow);
document.addEventListener("input", (e) => e.target.matches("textarea") && grow(e.target));
new MutationObserver(growAll).observe($("#view"), { childList: true, subtree: true });
window.addEventListener("resize", growAll);
document.fonts?.ready.then(growAll);
growAll();

/* berbagi, cadangan, dan pemulihan */
function download(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}
const fileName = (t) => "dzace-" + (String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40) || "doa");
const saveFile = (title, doa, group) =>
  download(new Blob([JSON.stringify({ app: "dzace", doa, group }, null, 2)], { type: "application/json" }), fileName(title) + ".json");

function wrap(ctx, text, width) {
  const lines = [];
  for (const part of String(text).split("\n")) {
    let line = "";
    for (const word of part.split(" ")) {
      const test = line ? line + " " + word : word;
      if (ctx.measureText(test).width <= width) {
        line = test;
        continue;
      }
      if (line) lines.push(line);
      line = "";
      for (const ch of word) {
        if (ctx.measureText(line + ch).width > width) {
          lines.push(line);
          line = "";
        }
        line += ch;
      }
    }
    lines.push(line);
  }
  return lines;
}
async function shareCard(title, d) {
  await Promise.all([
    document.fonts.load("80px 'Scheherazade New'", d.arab || "\u0627"),
    ...["400", "italic 400", "800"].map((w) => document.fonts.load(`${w} 40px 'Plus Jakarta Sans'`, "a\u0101" + title + d.latin + d.mean)),
    document.fonts.load("700 72px 'Cinzel Decorative'"),
  ]).catch(() => {});
  const c = document.createElement("canvas");
  c.width = 1080;
  c.height = 1920;
  const x = c.getContext("2d");
  const bg = x.createLinearGradient(0, 0, 0, 1920);
  bg.addColorStop(0, "#04231a");
  bg.addColorStop(1, "#2c6b55");
  x.fillStyle = bg;
  x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "#faf7ee";
  x.beginPath();
  x.roundRect ? x.roundRect(60, 220, 960, 1540, 48) : x.rect(60, 220, 960, 1540);
  x.fill();
  const parts = [
    [title, "800", 52, "'Plus Jakarta Sans'", "#0b4a36"],
    [d.arab, "400", 86, "'Scheherazade New'", "#14261f"],
    [d.latin, "italic 400", 40, "'Plus Jakarta Sans'", "#2f7d4f"],
    [d.mean, "400", 38, "'Plus Jakarta Sans'", "#14261f"],
  ].filter((p) => p[0]);
  let blocks, height, k = 1.05;
  do {
    k -= 0.05;
    blocks = parts.map(([text, weight, size, family, color]) => {
      const font = `${weight} ${size * k}px ${family}, serif`;
      x.font = font;
      return { font, color, rtl: family === "'Scheherazade New'", step: size * k * (family === "'Scheherazade New'" ? 2 : 1.5), lines: wrap(x, text, 840) };
    });
    height = blocks.reduce((h, b) => h + b.lines.length * b.step + 50, -50);
  } while (height > 1420 && k > 0.35);
  if (height > 1420) return alert("Teks terlalu panjang untuk satu kartu.");
  x.textAlign = "center";
  x.textBaseline = "middle";
  let y = 990 - height / 2;
  for (const b of blocks) {
    x.font = b.font;
    x.fillStyle = b.color;
    x.direction = b.rtl ? "rtl" : "ltr";
    for (const line of b.lines) {
      x.fillText(line, 540, y + b.step / 2);
      y += b.step;
    }
    y += 50;
  }
  x.direction = "ltr";
  x.fillStyle = "#fff";
  x.font = "700 72px 'Cinzel Decorative', serif";
  x.fillText("DZACE", 540, 130);
  x.font = "32px 'Plus Jakarta Sans', sans-serif";
  x.fillText("Tempat menyimpan setiap doa", 540, 1815);
  x.font = "800 36px 'Plus Jakarta Sans', sans-serif";
  x.fillText("dzace.vercel.app", 540, 1875);
  c.toBlob(async (blob) => {
    const file = new File([blob], fileName(title) + ".png", { type: "image/png" });
    if (navigator.canShare?.({ files: [file] })) {
      try {
        return await navigator.share({ files: [file], text: "Simpan doa dan hafalan mu di Dzace: https://dzace.vercel.app" });
      } catch (e) {
        if (e.name === "AbortError") return;
      }
    }
    download(blob, file.name);
  });
}
/* gabungkan tanpa menimpa data yang sudah ada */
function merge(current, incoming, fields, prefix) {
  const tidy = (raw) =>
    Object.fromEntries(
      fields.map((f) => {
        if (f === "items") {
          const items = Array.isArray(raw.items) ? raw.items : [];
          return [f, items.map((a) => Object.fromEntries(["title", "arab", "latin", "mean", "note"].map((k) => [k, String(a?.[k] ?? "")])))];
        }
        return [f, f === "done" || f === "fav" ? raw[f] === true : String(raw[f] ?? "")];
      }),
    );
  // status hafal dan favorit tidak membuat doa dianggap berbeda
  const same = (a) => JSON.stringify(fields.filter((f) => f !== "done" && f !== "fav").map((f) => tidy(a)[f]));
  const out = { ...current };
  const known = new Set(Object.values(out).map(same));
  let added = 0;
  for (const [id, raw] of Object.entries(incoming || {})) {
    if (!raw || typeof raw.title !== "string" || known.has(same(raw))) continue;
    const key = /^[dg][a-z0-9]+$/.test(id) && !Object.hasOwn(out, id) ? id : prefix + Date.now().toString(36) + added;
    out[key] = tidy(raw);
    known.add(same(raw));
    added++;
  }
  return [out, added];
}
function restore() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".json,application/json";
  input.onchange = async () => {
    try {
      const f = JSON.parse(await input.files[0].text());
      if (f.app !== "dzace") throw 0;
      const [doa, n] = merge(data, f.doa, ["title", "cat", "text", "latin", "mean", "done", "fav"], "d");
      const [group, m] = merge(groups, f.group, ["title", "items"], "g");
      if (m && !saveGroups(group)) return;
      data = doa;
      if (n) save();
      render();
      alert(`Selesai: ${n} doa dan ${m} kelompok ditambahkan.`);
    } catch (e) {
      alert("File tidak bisa dibaca. Pilih file cadangan DZACE (.json).");
    }
  };
  input.click();
}
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-card],[data-file],[data-gfile],[data-vcard],[data-backup],[data-restore]");
  if (!t) return;
  const k = t.dataset;
  if (k.card) {
    const d = data[k.card];
    shareCard(d.title, { ...d, arab: d.text });
  }
  if (k.vcard) {
    const [id, i] = k.vcard.split(":");
    const a = groups[id].items[i];
    shareCard(a.title || groups[id].title, a);
  }
  if (k.file) saveFile(data[k.file].title, { [k.file]: data[k.file] }, {});
  if (k.gfile) saveFile(groups[k.gfile].title, {}, { [k.gfile]: groups[k.gfile] });
  if ("backup" in k) saveFile("cadangan-" + new Date().toISOString().slice(0, 10), data, groups);
  if ("restore" in k) restore();
});

/* tombol unduh aplikasi: hanya muncul kalau belum terpasang */
let installPrompt = null;
const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
function syncInstall() {
  const show = page === "home" && !standalone() && (installPrompt || isIos);
  const btn = $(".install");
  if (!show) return btn?.remove();
  if (btn) return;
  $("#top").insertAdjacentHTML("beforeend", `<button class="install">${ic("download")}Unduh Aplikasi</button>`);
}
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installPrompt = e;
  syncInstall();
});
window.addEventListener("appinstalled", () => {
  installPrompt = null;
  syncInstall();
});
document.addEventListener("click", async (e) => {
  if (!e.target.closest(".install")) return;
  if (!installPrompt) return alert("Di iPhone: tekan tombol Bagikan di Safari, lalu pilih Tambah ke Layar Utama.");
  const p = installPrompt;
  await p.prompt();
  if ((await p.userChoice).outcome === "accepted") installPrompt = null;
  syncInstall();
});
new MutationObserver(syncInstall).observe($("#top"), { childList: true });
syncInstall();

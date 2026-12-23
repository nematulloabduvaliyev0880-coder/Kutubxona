// ===== 1. Ma'lumotlar (brauzer xotirasida saqlanadi) =====
const KALIT = "kutubxona_v2";
const boshlangich = {
  kitoblar: KITOBLAR,
  azolar: [{ id: 1, ism: "Ali Valiyev", telefon: "+998 90 000 00 00" }],
  ijaralar: []
};
let db = JSON.parse(localStorage.getItem(KALIT)) || boshlangich;
let tahrirId = null; // tahrirlanayotgan kitob

// ===== 2. Yordamchi funksiyalar =====
const $ = (id) => document.getElementById(id);
const bugun = () => new Date().toLocaleDateString("sv-SE"); // YYYY-MM-DD
const top_ = (royxat, id) => royxat.find((x) => x.id === Number(id));
// Foydalanuvchi matnini xavfsiz chiqarish
const xavfsiz = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const faol = () => db.ijaralar.filter((i) => !i.qaytgan);
const mavjud = (k) => k.soni - faol().filter((i) => i.kitobId === k.id).length;
const tugma = (amal, id, matn) => `<button class="link" data-amal="${amal}" data-id="${id}">${matn}</button>`;
const bosh = (ustun) => `<tr><td colspan="${ustun}">Hozircha ma’lumot yo‘q. Yuqoridagi shakldan qo‘shing.</td></tr>`;

// ===== 3. Ekranga chizish =====
function chizStatistika() {
  const kechikkan = faol().filter((i) => i.muddat < bugun()).length;
  const jami = db.kitoblar.reduce((s, k) => s + k.soni, 0);
  const kartalar = [["Jami nusxalar", jami], ["A’zolar", db.azolar.length], ["Ijaradagi kitoblar", faol().length], ["Muddati o‘tgan", kechikkan]];
  $("statistika").innerHTML = kartalar
    .map(([nom, son]) => `<div class="panel border-t-4 border-t-muhr"><p>${nom}</p><p class="font-sarlavha text-4xl">${son}</p></div>`)
    .join("");

  const janrlar = {};
  db.kitoblar.forEach((k) => (janrlar[k.janr] = (janrlar[k.janr] || 0) + k.soni));
  $("janrlar").innerHTML = Object.entries(janrlar)
    .map(([janr, son]) => `<div><p>${janr}: ${son}</p><div class="h-2 rounded bg-javon" style="width:${(son / jami) * 100}%"></div></div>`)
    .join("") || "Kitoblar hali qo‘shilmagan.";
}

function chizKitoblar() {
  const soz = $("qidiruv").value.toLowerCase();
  const janr = $("filtr").value;
  const royxat = db.kitoblar.filter((k) =>
    (k.nom + " " + k.muallif).toLowerCase().includes(soz) && (!janr || k.janr === janr));
  $("kitobJadval").innerHTML = royxat.map((k) => `<tr>
      <td>${xavfsiz(k.nom)}</td><td>${xavfsiz(k.muallif)}</td><td>${k.janr}</td>
      <td>${mavjud(k)} / ${k.soni}</td>
      <td>${tugma("tahrir", k.id, "Tahrirlash")}${tugma("kitobOchir", k.id, "O‘chirish")}</td>
    </tr>`).join("") || bosh(5);
}

function chizAzolar() {
  $("azoJadval").innerHTML = db.azolar.map((a) => `<tr>
      <td>${xavfsiz(a.ism)}</td><td>${xavfsiz(a.telefon)}</td>
      <td>${faol().filter((i) => i.azoId === a.id).length}</td>
      <td>${tugma("azoOchir", a.id, "O‘chirish")}</td>
    </tr>`).join("") || bosh(4);
}

function chizIjara() {
  const f = $("ijaraForm");
  f.elements.kitobId.innerHTML = `<option value="">Kitobni tanlang</option>` + db.kitoblar
    .filter((k) => mavjud(k) > 0).map((k) => `<option value="${k.id}">${xavfsiz(k.nom)}</option>`).join("");
  f.elements.azoId.innerHTML = `<option value="">A’zoni tanlang</option>` + db.azolar
    .map((a) => `<option value="${a.id}">${xavfsiz(a.ism)}</option>`).join("");
  f.elements.muddat.min = bugun();

  $("ijaraJadval").innerHTML = db.ijaralar.map((i) => {
    const holat = i.qaytgan ? "Qaytarilgan"
      : (i.muddat < bugun() ? `<span class="mr-3 text-red-700">Muddati o‘tgan</span>` : "") + tugma("qaytar", i.id, "Qaytarib olish");
    return `<tr><td>${xavfsiz(top_(db.kitoblar, i.kitobId)?.nom ?? "O‘chirilgan")}</td>
      <td>${xavfsiz(top_(db.azolar, i.azoId)?.ism ?? "O‘chirilgan")}</td><td>${i.muddat}</td><td>${holat}</td></tr>`;
  }).join("") || bosh(4);
}

function yangila() {
  localStorage.setItem(KALIT, JSON.stringify(db));
  chizStatistika();
  chizKitoblar();
  chizAzolar();
  chizIjara();
  chizKatalog();
}

// ===== 4. Hodisalar =====
document.querySelectorAll("[data-page]").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll(".page").forEach((s) => s.classList.toggle("hidden", s.id !== b.dataset.page));
}));

$("kitobForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const m = Object.fromEntries(new FormData(e.target));
  m.soni = Number(m.soni);
  if (tahrirId) {
    const k = top_(db.kitoblar, tahrirId);
    const berilgan = k.soni - mavjud(k);
    if (m.soni < berilgan) return alert(`Ijarada ${berilgan} ta nusxa bor, soni bundan kam bo‘lmaydi.`);
    Object.assign(k, m);
    tahrirId = null;
  } else {
    db.kitoblar.push({ id: Date.now(), ...m });
  }
  e.target.reset();
  yangila();
});

$("azoForm").addEventListener("submit", (e) => {
  e.preventDefault();
  db.azolar.push({ id: Date.now(), ...Object.fromEntries(new FormData(e.target)) });
  e.target.reset();
  yangila();
});

$("ijaraForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const m = Object.fromEntries(new FormData(e.target));
  db.ijaralar.push({ id: Date.now(), kitobId: Number(m.kitobId), azoId: Number(m.azoId), muddat: m.muddat, qaytgan: false });
  e.target.reset();
  yangila();
});

// Jadvaldagi barcha tugmalar (event delegation)
document.querySelector("main").addEventListener("click", (e) => {
  const { amal, id } = e.target.dataset;
  if (!amal) return;
  const n = Number(id);
  if (amal === "tahrir") {
    const k = top_(db.kitoblar, n);
    const f = $("kitobForm");
    ["nom", "muallif", "janr", "soni"].forEach((x) => (f.elements[x].value = k[x]));
    tahrirId = n;
    return f.scrollIntoView();
  }
  if (amal === "qaytar") top_(db.ijaralar, n).qaytgan = true;
  if (amal === "kitobOchir") {
    if (faol().some((i) => i.kitobId === n)) return alert("Bu kitob ijarada. Avval qaytarib oling.");
    if (!confirm("Kitob o‘chirilsinmi?")) return;
    db.kitoblar = db.kitoblar.filter((k) => k.id !== n);
    if (tahrirId === n) { tahrirId = null; $("kitobForm").reset(); }
  }
  if (amal === "azoOchir") {
    if (faol().some((i) => i.azoId === n)) return alert("Bu a’zoda qaytarilmagan kitob bor.");
    if (!confirm("A’zo o‘chirilsinmi?")) return;
    db.azolar = db.azolar.filter((a) => a.id !== n);
  }
  yangila();
});

$("qidiruv").addEventListener("input", chizKitoblar);
$("filtr").addEventListener("change", chizKitoblar);

// Janr ro‘yxatlarini to‘ldirish
const variantlar = JANRLAR.map((j) => `<option>${j}</option>`).join("");
$("kitobForm").elements.janr.innerHTML = variantlar;
$("filtr").innerHTML = $("katJanr").innerHTML = `<option value="">Barcha janrlar</option>` + variantlar;
yangila();


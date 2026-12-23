// ===== Kitob javonlari va o‘qish zali =====
const RANG = { "O‘zbek adabiyoti": "#7A2E2E", "Jahon adabiyoti": "#1F3A5F", "Tarix": "#6B4A1E", "Ilm-fan": "#245C58", "Dasturlash": "#2F2F3A", "Bolalar": "#A64B12", "Rivojlanish": "#4C3A6E" };
const BET_HAJMI = 1400; // bir betdagi belgilar soni
let tanlangan = null, betlar = [], bet = 0, shrift = 18;

function chizKatalog() {
  const soz = $("katQidiruv").value.toLowerCase();
  const janr = $("katJanr").value;
  const royxat = db.kitoblar.filter((k) =>
    (k.nom + " " + k.muallif).toLowerCase().includes(soz) && (!janr || k.janr === janr));
  $("katSoni").textContent = `${royxat.length} ta kitob`;
  // Har bir janr alohida javon
  $("kartalar").innerHTML = JANRLAR.map((j) => {
    const javondagi = royxat.filter((k) => k.janr === j);
    if (!javondagi.length) return "";
    const muqovalar = javondagi.map((k) => `<button data-kitob="${k.id}" style="background:${RANG[j]}"
        class="flex h-52 w-36 shrink-0 flex-col justify-between rounded-r-md border-l-8 border-black/30 p-3 text-left text-white shadow-lg transition hover:-translate-y-2">
        <i data-lucide="${IKONKA[j]}" class="h-6 w-6 text-amber-300"></i>
        <span class="font-sarlavha leading-tight">${xavfsiz(k.nom)}</span>
        <span class="text-xs">${xavfsiz(k.muallif)}</span>
      </button>`).join("");
    return `<div><h3 class="mb-2 font-sarlavha text-xl">${j} (${javondagi.length})</h3>
      <div class="flex items-end gap-3 overflow-x-auto border-b-[14px] border-amber-900 px-3 pt-3">${muqovalar}</div></div>`;
  }).join("") || "Bunday kitob topilmadi. Boshqa so‘z bilan qidiring.";
  lucide.createIcons();
}

// Kitob sahifasi
$("kartalar").addEventListener("click", (e) => {
  const b = e.target.closest("[data-kitob]");
  if (!b) return;
  tanlangan = top_(db.kitoblar, b.dataset.kitob);
  $("oqNom").textContent = tanlangan.nom;
  $("oqMuallif").textContent = `${tanlangan.muallif}, ${tanlangan.janr}. Mavjud: ${mavjud(tanlangan)} / ${tanlangan.soni}`;
  $("oqHavola").href = "https://www.google.com/search?q=" + encodeURIComponent(`${tanlangan.nom} ${tanlangan.muallif} kitob`);
  $("ijaraTugma").disabled = mavjud(tanlangan) === 0;
  matnOch();
  $("oquvchi").showModal();
});

// Matnni betlarga bo‘lib ko‘rsatish
function matnOch() {
  const matn = localStorage.getItem("matn_" + tanlangan.id);
  betlar = matn ? matn.match(new RegExp(`[\\s\\S]{1,${BET_HAJMI}}(\\s|$)|[\\s\\S]{1,${BET_HAJMI}}`, "g")) : [];
  bet = Math.min(Number(localStorage.getItem("bet_" + tanlangan.id)) || 0, Math.max(betlar.length - 1, 0));
  betKorsat();
}

function betKorsat() {
  $("oqMatn").textContent = betlar[bet] || MATNLAR[tanlangan.nom] || "Qisqacha mazmun hali kiritilmagan.";
  $("oqMatn").style.fontSize = shrift + "px";
  $("betlash").classList.toggle("hidden", !betlar.length);
  $("betRaqam").textContent = `${bet + 1} / ${betlar.length}`;
  if (betlar.length) localStorage.setItem("bet_" + tanlangan.id, bet); // xatcho‘p
}

const varaqla = (qadam) => { bet = Math.max(0, Math.min(bet + qadam, betlar.length - 1)); betKorsat(); };
$("oldingi").onclick = () => varaqla(-1);
$("keyingi").onclick = () => varaqla(1);
$("kichik").onclick = () => { shrift = Math.max(14, shrift - 2); betKorsat(); };
$("katta").onclick = () => { shrift = Math.min(28, shrift + 2); betKorsat(); };

// Kitob matnini .txt fayldan yuklash
$("fayl").addEventListener("change", async (e) => {
  const f = e.target.files[0];
  if (!f) return;
  try {
    localStorage.setItem("matn_" + tanlangan.id, await f.text());
    localStorage.removeItem("bet_" + tanlangan.id);
    matnOch();
  } catch {
    alert("Fayl juda katta. Kichikroq .txt fayl tanlang.");
  }
  e.target.value = "";
});

// Kitob sahifasidan ijaraga o‘tish
$("ijaraTugma").onclick = () => {
  $("oquvchi").close();
  document.querySelector('[data-page="ijara"]').click();
  $("ijaraForm").elements.kitobId.value = tanlangan.id;
};

$("katQidiruv").addEventListener("input", chizKatalog);
$("katJanr").addEventListener("change", chizKatalog);

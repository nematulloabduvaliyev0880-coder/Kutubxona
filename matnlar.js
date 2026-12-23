// Boshlang‘ich kitoblar bazasi: "Nomi|Muallif" (janr bo‘yicha)
const BAZA = {
  "O‘zbek adabiyoti": ["O‘tkan kunlar|Abdulla Qodiriy","Mehrobdan chayon|Abdulla Qodiriy","Kecha va kunduz|Cho‘lpon","Sarob|Abdulla Qahhor","Shum bola|G‘afur G‘ulom","Dunyoning ishlari|O‘tkir Hoshimov","Ikki eshik orasi|O‘tkir Hoshimov","Ufq|Said Ahmad","Navoiy|Oybek","Qutlug‘ qon|Oybek","Bahor qaytmaydi|O‘tkir Hoshimov","Xamsa|Alisher Navoiy"],
  "Jahon adabiyoti": ["Urush va tinchlik|Lev Tolstoy","Anna Karenina|Lev Tolstoy","Jinoyat va jazo|Fyodor Dostoyevskiy","Chol va dengiz|Ernest Xeminguey","1984|Jorj Oruell","Molxona|Jorj Oruell","Don Kixot|Migel de Servantes","Gamlet|Uilyam Shekspir","Alkimyogar|Paulo Koelo","Oq kema|Chingiz Aytmatov","Asrga tatigulik kun|Chingiz Aytmatov","Sefillar|Viktor Gyugo"],
  "Tarix": ["Yulduzli tunlar|Pirimqul Qodirov","Avlodlar dovoni|Pirimqul Qodirov","Ulug‘bek xazinasi|Odil Yoqubov","Ko‘hna dunyo|Odil Yoqubov","Temur tuzuklari|Amir Temur","Boburnoma|Zahiriddin Muhammad Bobur","Sapiens|Yuval Noa Xarari","Shajarayi turk|Abulg‘ozi Bahodirxon"],
  "Ilm-fan": ["Vaqtning qisqacha tarixi|Stiven Xoking","Kosmos|Karl Sagan","Xudbin gen|Richard Dokinz","Turlarning kelib chiqishi|Charlz Darvin","Al-jabr val-muqobala|Muhammad al-Xorazmiy","Tib qonunlari|Abu Ali ibn Sino"],
  "Dasturlash": ["Eloquent JavaScript|Marijn Haverbeke","Clean Code|Robert Martin","The Pragmatic Programmer|Andrew Hunt, David Thomas","You Don’t Know JS|Kyle Simpson","HTML and CSS|Jon Duckett","JavaScript: The Good Parts|Douglas Crockford","Python Crash Course|Eric Matthes","Introduction to Algorithms|Cormen va boshqalar"],
  "Bolalar": ["Sariq devni minib|Xudoyberdi To‘xtaboyev","Kichkina shahzoda|Antuan de Sent-Ekzyuperi","Tom Soyerning boshidan kechirganlari|Mark Tven","Robinzon Kruzo|Daniel Defo","Garri Potter va falsafiy tosh|J. K. Rouling","Alisa mo‘jizalar mamlakatida|Lyuis Kerroll","Pinokkio|Karlo Kollodi"],
  "Rivojlanish": ["Atom odatlar|Jeyms Klir","Boy ota, kambag‘al ota|Robert Kiyosaki","Muvaffaqiyatli insonlarning 7 ko‘nikmasi|Stiven Kovi","O‘yla va boy bo‘l|Napoleon Xill","Do‘st orttirish sirlari|Deyl Karnegi","Sekin va tez o‘ylash|Daniel Kaneman"]
};
const KITOBLAR = Object.entries(BAZA)
  .flatMap(([janr, royxat]) => royxat.map((q) => [...q.split("|"), janr]))
  .map(([nom, muallif, janr], i) => ({ id: i + 1, nom, muallif, janr, soni: (i % 4) + 1 }));
const JANRLAR = Object.keys(BAZA);
const IKONKA = { "O‘zbek adabiyoti": "feather", "Jahon adabiyoti": "globe", "Tarix": "landmark", "Ilm-fan": "atom", "Dasturlash": "code", "Bolalar": "rocket", "Rivojlanish": "trending-up" };
const MATNLAR = {};

// Deneme sitesi ayarları.
// Nasıl kurulur: ../KAYIT-KURULUM.md
//
// KVKK Aydınlatma Metni (kvkk.html) için veri sorumlusu bilgileri. Bu ikisi dolmadan site paylaşılmamalı.
//
// yontem: e-posta kaydının ve anonim ölçüm olaylarının nereye gideceği
//   'sheets'   → (şu anki) Google E-Tablolar. sheetsAdres = Apps Script web uygulaması adresi (…/exec).
//                Bu adres gizli değildir: yalnızca satır EKLER, kimse kayıtları okuyamaz.
//   'netlify'  → Netlify Forms (site Netlify'da yayındayken).
//   'supabase' → Supabase tablosu (../supabase/supabase_kayit.sql). adres + anahtar doldurulmalı.
//   'yok'      → Hiçbir yere gönderilmez.
// Site kendi bilgisayarında (dosya ya da localhost) açıkken her durumda "deneme modu" çalışır, hiçbir şey gönderilmez.
//
// Supabase seçilirse BURAYA YALNIZCA "anon public" / "publishable" anahtar yazılır.
// "service_role" / "secret" anahtarını ve Evren (yapay zekâ) anahtarını BU DOSYAYA ASLA YAZMA.

window.KAYIT_AYAR = {
  veriSorumlusu: 'Elif Gümüş',          // ya da şirket unvanı
  iletisim: 'elifgumus429@gmail.com',   // KVKK başvuruları için e-posta adresi (sayfada herkese açık görünür)

  yontem: 'sheets',
  sheetsAdres: 'https://script.google.com/macros/s/AKfycbw_Szk5ZLJy1Xtcq3-F5D3CL8DdN2ZvuR8Llt3EcEChA1OI8iKNjxfOvxUxgljID-KQ/exec',  // 27.11.2026, sürüm 1

  // Supabase seçeneği için (şimdilik kullanılmıyor)
  adres: '',
  anahtar: '',
  tablo: 'deneme_kayit',
};

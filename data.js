/* =========================================================
   DATA WEBSITE — CUKUP EDIT FILE INI SAJA
   - Taruh video di folder  assets/video/
   - Taruh voice note di    assets/audio/
   - Taruh foto di          assets/foto/
   Kalau "src" dikosongkan (""), akan tampil contoh/placeholder.
   ========================================================= */

const BIRTHDAY = {
  nama: "Sesil",                   // nama yang ulang tahun
  panggilan: "Shecil",             // panggilan akrab (dipakai di beberapa kalimat)
  umur: 21,                        // ⚠️ CEK: umur yang dirayakan
  tanggalLahir: "2005-12-09",      // ⚠️ CEK: TAHUN-BULAN-TANGGAL (untuk tanggal & hitungan hari hidup)
  passcode: "0912",                // kode layar kunci (4 angka) = tanggal + bulan lahir
  petunjukPasscode: "hint: tanggal & bulan lahirmu (DDMM)",
  fotoUtama: "assets/foto/durian.jpg",
  fotoKolase: ["assets/foto/hiu.jpg", "assets/foto/kacamata.jpg"],
  musik: "",                       // musik latar, contoh: "assets/audio/lagu.mp3"
  pembuka: "Untuk Sesil — si paling lucu, paling random, dan paling disayang banyak orang. Ini kumpulan ucapan dari mereka semua 💗",
  rahasia: "Kamu dikelilingi banyak orang yang sayang sama kamu, Sil. Semua video, suara, dan surat di sini buktinya. Jangan pernah lupa itu ya! 💌",
  penutup: "Semoga tahun ini penuh tawa, cinta, dan mimpi yang jadi nyata. Terima kasih sudah lahir ke dunia, Shecil. Kami semua sayang kamu!",
  dari: "Teman-temanmu"
};

/* ---------- GALERI FOTO ---------- */
const GALERI = [
  { src: "assets/foto/durian.jpg",   caption: "duren party 👑" },
  { src: "assets/foto/hiu.jpg",      caption: "mode hiu: ON 🦈" },
  { src: "assets/foto/kacamata.jpg", caption: "nunggu kereta 🚉" },
  { src: "assets/foto/piyama.jpg",   caption: "pose andalan 💅" },
  { src: "assets/foto/cosplay.jpg",  caption: "cosplay era ✨" },
  { src: "assets/foto/masker.jpg",   caption: "skincare night 🧖" },
  { src: "assets/foto/glitter.jpg",  caption: "glitter queen 💎" },
  { src: "assets/foto/pijat.jpg",    caption: "healing dulu ✌️" },
  { src: "assets/foto/tidur.jpg",    caption: "belajar… zzz 📚" },
];

/* ---------- VIDEO UCAPAN ---------- */
const VIDEOS = [
  { dari: "Rangga Po", src: "assets/video/rangga.mp4", thumbnail: "", caption: "Imaginature Kreatif 🎬" },
];

/* ---------- VOICE NOTE (diputar di piringan hitam) ---------- */
const VOICE_NOTES = [
  { dari: "Agong Ciyak",                judul: "Ucapan dari Agong",      src: "assets/audio/agong-ciyak.ogg" },
  { dari: "Alit Tulalit",               judul: "Ucapan dari Alit",       src: "assets/audio/alit-tulalit.ogg" },
  { dari: "Anesa · Imaginature Kreatif", judul: "Ucapan dari Anesa",     src: "assets/audio/anesa-imaginature-kreatif.ogg" },
  { dari: "Anesa · Imaginature Kreatif", judul: "Anesa (bagian 2)",      src: "assets/audio/anesa-imaginature-kreatif-2.ogg" },
  { dari: "Auraaaaaa",                  judul: "Ucapan dari Aura",       src: "assets/audio/auraaaaaa.mp3" },
  { dari: "Carina · adik Ka Anest",     judul: "Ucapan dari Carina",     src: "assets/audio/carina-adik-ka-anest.ogg" },
  { dari: "Nalaa · Imaginature Kreatif", judul: "Ucapan dari Nalaa",     src: "assets/audio/nalaa-imaginature-kreatif.ogg" },
  { dari: "Fiqiii",                     judul: "Ucapan dari Fiqi",       src: "assets/audio/fiqiii.ogg" },
  { dari: "Iky · sohib Bagus",          judul: "Ucapan dari Iky",        src: "assets/audio/iky-sohib-bagus.ogg" },
  { dari: "Isaaa · Drunken Master",     judul: "Ucapan dari Isa",        src: "assets/audio/isaaa-drunken-master.ogg" },
  { dari: "Jell · Imaginature Kreatif", judul: "Ucapan dari Jell",       src: "assets/audio/jell-imaginature-kreatif.ogg" },
  { dari: "Moura · Imaginature Kreatif", judul: "Ucapan dari Moura",     src: "assets/audio/moura-imaginature-kreatif.ogg" },
  { dari: "Moura · Imaginature Kreatif", judul: "Moura (bagian 2)",      src: "assets/audio/moura-imaginature-kreatif-2.ogg" },
];

/* ---------- SURAT / KATA-KATA (amplop yang bisa dibuka) ---------- */
const MESSAGES = [
  { dari: "Hauraa", pesan: `Haiii sesillll 👋🏻👋🏻
Happy Birthday yaaa!! 💗🌻
Hope in this new chapter smua hal baik selalu menyertai kamu, brings a lot of happiness to u 💖, smoga km jg diberi kelancaran di segala urusan yg lg km jalanin sekarang maupun kedepannya ✨, smua impian yg km impikan tercapai 🐣.
Pokoknya wishing u all the best thing in life 🙌🏻
Hope life always gives you reasons to smile yaaa!! :>` },
  { dari: "Anonim", pesan: `Happy birthday Shecil, jujur sebenernya aku lupa banget ultah kamu 😭 karna lagi sibuk banget sekarang, makasih sil udah lahir ke dunia ini, jadi aku gk cantik sendirian (hehe), makasih udah hadir di hidup aku, bersyukur pake banget bisa punya temen kayak kamu, yang bisa nerima aku apa adanya, meski kita jarang kontakan, jarang ketemu, tapi hubungan kita masih tetep awet, sampe kapanpun kita harus tetep jadi temen yang sedeket sekarang ya sil, kamu bener" temen berharga buat aku. Panjang umur, sehat selalu, bahagia selalu. Jujur aku skrg tiap liat sg kamu yg produktif, happy terus sm cowokmu, aku beneran seseneng itu sil kyk bersyukur banget akhirnya kamu dikelilingi orang baik, dapet pasangan yang pas dan sesuai standard kamu. Aku ikut bahagia kalau kamu bahagia. Be happy terus shecil, doa aku selalu yg terbaik buat kamu, love you full!! -enemy to lovers km jaman smk 🤭` },
  { dari: "Ijull Gembel", pesan: `happy birthday sesil im nobody just a friend of your bf but thank you for keeping him. he seems haapy to be with you, it seems like that bagus alsetiawan is best gift from god to you. it sounds like im something but bagus is much more than a friends. he is on my side when i was let down and need someone to talk to. not just him but everyone is around him giving a positive energy, maybe i let down your boyfriend feelings without noticing. but you’re so lucky to have a bf like this young boy, can’t wait to attend your guys wedding. so i can put monopoly’s money on yo guys gifting. happy birthday sesil, sorry i dont talk much when we and bagus meet, and im sorry i dont buy your craft handed sunflowers at the college. im happy you guys happy` },
];

/* ---------- ISI BALON (game pecahkan balon) ---------- */
const BALLOON_WISHES = [
  "Sehat selalu 💪", "Rezeki lancar 💸", "Makin glowing ✨", "Banyak tawa 😂",
  "Mimpi terwujud 🌙", "Dikelilingi cinta 💕", "Liburan seru ✈️", "Duren gratis 👑",
];

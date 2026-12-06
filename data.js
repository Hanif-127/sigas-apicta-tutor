window.SIGAS_DATA = {
  roadmap: [
    {
      day: "Hari 1",
      date: "Malam Ini / 7 Desember · 50 Menit",
      title: "Fondasi PANCAVIP + Lancar Slide 11",
      subtitle: "Pahami 5 Aturan Emas & kuasai presentasi tunjuk fisik alat.",
      tasks: [
        { id: "d1-1", text: "Baca & pahami 8 huruf PANCAVIP + 5 Aturan Emas", meta: "Tab 2 · 15 menit" },
        { id: "d1-2", text: "Klik semua kata di Bedah Kalimat Interaktif (6 kalimat)", meta: "Tab 2 · 10 menit" },
        { id: "d1-3", text: "Dengarkan audio & ucapkan kata sulit di Kamus (Hardware)", meta: "Tab 4 · 10 menit" },
        { id: "d1-4", text: "Latihan Slide 11 sambil tunjuk alat fisik 5× (target 25–35 dtk)", meta: "Tab 3 · Pakai Stopwatch" }
      ]
    },
    {
      day: "Hari 2",
      date: "8 Desember (Equipment Testing) · 45 Menit",
      title: "Latihan Refleks Susun Kalimat + Q&A Juri",
      subtitle: "Ubah pemahaman jadi refleks bicara spontan saat ditanya juri.",
      tasks: [
        { id: "d2-1", text: "Selesaikan Kuis 5 Aturan Emas minimal skor ≥ 80%", meta: "Tab 5 · Latihan A" },
        { id: "d2-2", text: "Selesaikan 8 soal Susun Kalimat SIGAS (Word Builder)", meta: "Tab 5 · Latihan B" },
        { id: "d2-3", text: "Latihan 6 Q&A Teknis (No Wi-Fi, Listrik Mati, Uap Masak, Lantai, Solenoid, Interlock)", meta: "Tab 6 · Klik 🔊 Juri" },
        { id: "d2-4", text: "Latihan passing giliran dengan Fabian (Teknis vs Bisnis)", meta: "Tab 6 · Q&A #11 & #12" }
      ]
    },
    {
      day: "Hari 3",
      date: "9 Desember (Judging Day) · 15 Menit Pagi",
      title: "Pemanasan Suara & Mental Siap Panggung",
      subtitle: "Jangan hafal materi baru—fokus tenang, pelan, dan jelas.",
      tasks: [
        { id: "d3-1", text: "Uji Slide 11 pakai Mode 3 (Tutup Teks) 2× lancar", meta: "Tab 3 · Mode 3" },
        { id: "d3-2", text: "Klik 'Acak Pertanyaan Juri' 5× dan jawab spontan dengan suara lantang", meta: "Tab 6 · Random Judge" },
        { id: "d3-3", text: "Hafal 2 kalimat penyelamat jika juri bicara terlalu cepat", meta: "Tab 6 · Q&A #12" },
        { id: "d3-4", text: "Cek alat fisik SIGAS, power 12V, pod MQ-6, & HP demo siap tampil", meta: "Checklist Panggung" }
      ]
    }
  ],

  pancavip: [
    {
      letter: "P",
      name: "Pronoun",
      indo: "Kata Ganti",
      desc: "Mengganti nama orang/benda agar tidak mengulang kata yang sama.",
      examples: "We (kami), It (alat ini), This (ini), Our (milik kami), They (mereka)",
      speak: "We use it. This is our hardware."
    },
    {
      letter: "A",
      name: "Adjective",
      indo: "Kata Sifat",
      desc: "Menjelaskan ciri Noun (benda). SELALU ditaruh DI DEPAN benda!",
      examples: "main (utama), brass (kuningan), loud (keras), safe (aman), automatic (otomatis)",
      speak: "main controller, brass solenoid valve, loud alarm"
    },
    {
      letter: "N",
      name: "Noun",
      indo: "Kata Benda",
      desc: "Nama benda fisik, komponen alat, tempat, atau konsep.",
      examples: "sensor, valve, gas, alarm, kitchen, battery, schedule, app",
      speak: "sensor, valve, kitchen, schedule, battery"
    },
    {
      letter: "C",
      name: "Conjunction",
      indo: "Kata Hubung",
      desc: "Menyambung 2 kata atau 2 kalimat agar alur bicara rapi.",
      examples: "and (dan), so (sehingga), because (karena), if (jika), or (atau)",
      speak: "It opens and closes, so the kitchen is safe because gas stops."
    },
    {
      letter: "A",
      name: "Adverb",
      indo: "Kata Keterangan",
      desc: "Menjelaskan cara/waktu/kondisi Verb (sering berakhiran -ly).",
      examples: "instantly (seketika), automatically (otomatis), offline (luring), still (tetap), also (juga)",
      speak: "It closes instantly and still works offline automatically."
    },
    {
      letter: "V",
      name: "Verb",
      indo: "Kata Kerja",
      desc: "Aksi yang dilakukan subjek. Wajib tambah -s jika subjeknya 1 benda (It/SIGAS).",
      examples: "use (pakai), detect (deteksi), open (buka), close (tutup), cut off (memutus), work (bekerja)",
      speak: "We use ESP32. It opens and closes the gas flow."
    },
    {
      letter: "I",
      name: "Interjection",
      indo: "Kata Seru / Pembuka",
      desc: "Ungkapan pendek di awal bicara untuk jeda natural saat Q&A.",
      examples: "Well... (Nah...), Yes! (Ya), Great question! (Pertanyaan bagus), Sorry (Maaf)",
      speak: "Well, that is a great question!"
    },
    {
      letter: "P",
      name: "Preposition",
      indo: "Kata Depan",
      desc: "Menunjukkan posisi atau tujuan. Ingat: to + Verb, for + Noun!",
      examples: "in (di dalam), near (dekat), to (untuk+aksi), for (untuk+benda), without (tanpa)",
      speak: "near the floor, to detect gas, for the loud alarm, without internet"
    }
  ],

  rules: [
    {
      num: "ATURAN 1",
      title: "Bedakan Kalimat AKSI (Verb) vs Kalimat IDENTITAS/KONDISI (is/are)",
      formula: "AKSI: Subjek + Verb (+s jika tunggal)   |   KONDISI: Subjek + is/are + Noun/Adj",
      explain: "Jika ada kata kerja nyata (use, detect, open, close, work), JANGAN tambah is/are. Sebaliknya, jika cuma menyebut nama benda atau sifat (tidak ada aksi), WAJIB pakai is (1 benda) atau are (>1 benda).",
      comparisons: [
        { wrong: "We are use ESP32.", right: "We use ESP32.", note: "Ada aksi 'use', jadi tidak pakai 'are'. Subjek 'We' → Verb polos." },
        { wrong: "It open and close gas.", right: "It opens and closes the gas.", note: "Subjek 'It' (1 benda) → Verb wajib tambah -s/-es!" },
        { wrong: "This the MQ-6 sensor.", right: "This is the MQ-6 sensor.", note: "Tidak ada aksi (hanya identitas benda) → wajib pakai 'is'." },
        { wrong: "All safety rules offline.", right: "All safety rules are offline.", note: "'rules' lebih dari satu → pakai 'are'." }
      ]
    },
    {
      num: "ATURAN 2",
      title: "Benda Inti SELALU di Paling Belakang (Adjective + Noun)",
      formula: "[Penjelas / Sifat (A)] + [Benda Inti (N)]",
      explain: "Urutannya kebalikan dari Bahasa Indonesia. Trik 2 detik: tanya dulu 'Ini sebenarnya BENDA APA?' lalu taruh nama benda itu paling belakang.",
      comparisons: [
        { wrong: "controller main", right: "main controller", note: "Benda intinya: controller (kontroler)." },
        { wrong: "valve solenoid brass", right: "brass solenoid valve", note: "Benda intinya: valve (katup)." },
        { wrong: "battery backup", right: "backup battery", note: "Benda intinya: battery (baterai)." },
        { wrong: "schedule lock night", right: "night lock schedule", note: "Benda intinya: schedule (jadwal)." }
      ]
    },
    {
      num: "ATURAN 3",
      title: "Beda 'to' vs 'for' (Keduanya Artinya 'Untuk')",
      formula: "to + Verb polos (aksi)   |   for + Noun (benda)",
      explain: "Kalau setelah kata 'untuk' kamu mau menyebut AKSI/KEGIATAN, pakai 'to' + kata kerja polos. Kalau setelah 'untuk' adalah NAMA BENDA, pakai 'for'.",
      comparisons: [
        { wrong: "for detect LPG gas", right: "to detect LPG gas", note: "'detect' adalah Verb (aksi) → wajib 'to'." },
        { wrong: "to the loud alarm", right: "for the loud alarm", note: "'loud alarm' adalah Noun (benda) → wajib 'for'." },
        { wrong: "for open and close gas", right: "to open and close gas", note: "'open/close' adalah Verb → pakai 'to'." },
        { wrong: "to real-time alerts", right: "for real-time alerts", note: "'alerts' adalah Noun → pakai 'for'." }
      ]
    },
    {
      num: "ATURAN 4",
      title: "Posisi Adverb (also, still, instantly, automatically, offline)",
      formula: "Subjek + also/still + Verb   |   Kalimat + instantly/automatically/offline",
      explain: "Kata 'also' (juga) dan 'still' (tetap) ditaruh sebelum kata kerja. Kata cara seperti 'instantly', 'automatically', dan 'offline' paling aman ditaruh di akhir kalimat.",
      comparisons: [
        { wrong: "We use also RTC.", right: "We also use RTC.", note: "'also' diletakkan sebelum Verb 'use'." },
        { wrong: "It works still offline.", right: "It still works offline.", note: "'still' sebelum Verb 'works', 'offline' di belakang." }
      ]
    },
    {
      num: "ATURAN 5",
      title: "4 Conjunction (C) Penghubung Kalimat Presentasi & Q&A",
      formula: "and (dan) · so (sehingga) · because (karena) · if (jika)",
      explain: "Jangan bikin kalimat terlalu panjang dan rumit. Sambung dua kalimat pendek yang jelas dengan 4 kata hubung ini saja.",
      comparisons: [
        { wrong: "LPG heavy, put floor.", right: "We put it near the floor because LPG is heavier than air.", note: "Pakai 'because' untuk jawab pertanyaan 'Why?'." },
        { wrong: "No Wi-Fi, cut off yes.", right: "If Wi-Fi is off, SIGAS still cuts off the gas offline.", note: "Pakai 'if' untuk jawab pertanyaan 'What if?'." }
      ]
    }
  ],

  dissectSentences: [
    {
      label: "1. ESP32 (Slide 11)",
      full: "We use ESP32 as the main controller.",
      meaning: "Kami menggunakan ESP32 sebagai kontroler utama.",
      tokens: [
        { w: "We", pos: "Pronoun", id: "Kami", why: "Subjek jamak (kami) → kata kerja setelahnya ('use') tetap polos tanpa -s." },
        { w: "use", pos: "Verb", id: "menggunakan", why: "Kata kerja aksi (Aturan 1) → langsung setelah 'We', tidak pakai 'are'." },
        { w: "ESP32", pos: "Noun", id: "ESP32", why: "Objek benda yang digunakan." },
        { w: "as", pos: "Preposition", id: "sebagai", why: "Menjelaskan peran ESP32." },
        { w: "the main", pos: "Adjective", id: "utama", why: "Aturan 2: kata sifat 'main' ditaruh DI DEPAN benda 'controller'." },
        { w: "controller", pos: "Noun", id: "kontroler", why: "Benda inti ditaruh di belakang kata sifat 'main'." }
      ]
    },
    {
      label: "2. Sensor MQ-6 (Slide 11)",
      full: "This is the MQ-6 sensor to detect LPG gas near the floor.",
      meaning: "Ini adalah sensor MQ-6 untuk mendeteksi gas LPG di dekat lantai.",
      tokens: [
        { w: "This", pos: "Pronoun", id: "Ini", why: "Kata ganti tunjuk untuk 1 benda dekat tanganmu." },
        { w: "is", pos: "Verb", id: "adalah", why: "Aturan 1 (Kalimat Identitas): karena tidak ada aksi utama, wajib pakai 'is'." },
        { w: "the MQ-6", pos: "Adjective", id: "MQ-6 (penjelas)", why: "Aturan 2: tipe 'MQ-6' menjelaskan benda inti 'sensor' di belakangnya." },
        { w: "sensor", pos: "Noun", id: "sensor", why: "Benda inti." },
        { w: "to", pos: "Preposition", id: "untuk (+aksi)", why: "Aturan 3: pakai 'to' (bukan 'for') karena diikuti kata kerja 'detect'." },
        { w: "detect", pos: "Verb", id: "mendeteksi", why: "Verb polos setelah 'to' (jangan tambah -s atau -ing)." },
        { w: "LPG gas", pos: "Noun", id: "gas LPG", why: "Aturan 2: 'LPG' menjelaskan jenis 'gas'." },
        { w: "near", pos: "Preposition", id: "di dekat", why: "Preposition penunjuk posisi." },
        { w: "the floor", pos: "Noun", id: "lantai", why: "Kata benda lokasi." }
      ]
    },
    {
      label: "3. Solenoid Valve (Slide 11)",
      full: "It opens and closes the gas flow instantly.",
      meaning: "Alat ini membuka dan menutup aliran gas secara seketika.",
      tokens: [
        { w: "It", pos: "Pronoun", id: "Ia / Katup ini", why: "Subjek tunggal (1 katup solenoid) → Verb wajib ditambah -s!" },
        { w: "opens", pos: "Verb", id: "membuka", why: "Aturan 1: 'open' + 's' karena subjeknya 'It'." },
        { w: "and", pos: "Conjunction", id: "dan", why: "Aturan 5: menyambung 2 kata kerja ('opens' dan 'closes')." },
        { w: "closes", pos: "Verb", id: "menutup", why: "Aturan 1: 'close' + 's' karena subjeknya tetap 'It'." },
        { w: "the gas", pos: "Adjective", id: "gas (penjelas)", why: "Aturan 2: menjelaskan aliran apa? Aliran gas." },
        { w: "flow", pos: "Noun", id: "aliran", why: "Benda inti di belakang 'gas'." },
        { w: "instantly", pos: "Adverb", id: "secara seketika", why: "Aturan 4: Adverb cara (berakhiran -ly) ditaruh rapi di akhir kalimat." }
      ]
    },
    {
      label: "4. Buzzer 12V (Slide 11)",
      full: "Here is the 12-volt buzzer for the loud alarm in the kitchen.",
      meaning: "Di sini ada buzzer 12 volt untuk alarm keras di dapur.",
      tokens: [
        { w: "Here", pos: "Adverb", id: "Di sini", why: "Menunjuk langsung ke posisi komponen saat tanganmu memegang alat." },
        { w: "is", pos: "Verb", id: "ada / adalah", why: "Aturan 1: kalimat identitas untuk 1 benda ('buzzer')." },
        { w: "the 12-volt", pos: "Adjective", id: "12 volt", why: "Aturan 2: spesifikasi ditaruh di depan benda 'buzzer'." },
        { w: "buzzer", pos: "Noun", id: "buzzer / sirine", why: "Benda inti." },
        { w: "for", pos: "Preposition", id: "untuk (+benda)", why: "Aturan 3: pakai 'for' (bukan 'to') karena diikuti benda 'loud alarm'." },
        { w: "the loud", pos: "Adjective", id: "keras", why: "Aturan 2: sifat suara 'loud' di depan benda 'alarm'." },
        { w: "alarm", pos: "Noun", id: "alarm", why: "Benda inti." },
        { w: "in", pos: "Preposition", id: "di dalam", why: "Preposition posisi tempat." },
        { w: "the kitchen", pos: "Noun", id: "dapur", why: "Kata benda tempat." }
      ]
    },
    {
      label: "5. Offline Mode (Slide 11)",
      full: "It still works even without internet.",
      meaning: "Alat ini tetap bekerja bahkan tanpa internet.",
      tokens: [
        { w: "It", pos: "Pronoun", id: "Alat ini", why: "Subjek tunggal (1 unit SIGAS)." },
        { w: "still", pos: "Adverb", id: "tetap / masih", why: "Aturan 4: 'still' ditaruh tepat sebelum kata kerja 'works'." },
        { w: "works", pos: "Verb", id: "bekerja", why: "Aturan 1: 'work' + 's' karena subjeknya tunggal 'It'." },
        { w: "even", pos: "Adverb", id: "bahkan / meskipun", why: "Penegas keunggulan alat." },
        { w: "without", pos: "Preposition", id: "tanpa", why: "Preposition kondisi ketiadaan." },
        { w: "internet", pos: "Noun", id: "internet", why: "Kata benda." }
      ]
    },
    {
      label: "6. Q&A Listrik Padam",
      full: "Well, if power is off, the valve closes automatically.",
      meaning: "Nah, jika listrik padam, katupnya menutup secara otomatis.",
      tokens: [
        { w: "Well,", pos: "Interjection", id: "Nah, ...", why: "Interjection sopan untuk memberi jeda berpikir 1 detik saat Q&A." },
        { w: "if", pos: "Conjunction", id: "jika / kalau", why: "Aturan 5: pembuka jawaban untuk pertanyaan 'What if...?'" },
        { w: "power", pos: "Noun", id: "listrik / daya", why: "Subjek kondisi (1 konsep tunggal)." },
        { w: "is", pos: "Verb", id: "sedang (dalam kondisi)", why: "Aturan 1: kondisi 'off' butuh penghubung 'is'." },
        { w: "off,", pos: "Adverb", id: "mati / padam", why: "Menjelaskan status listrik." },
        { w: "the valve", pos: "Noun", id: "katupnya", why: "Subjek tunggal (1 katup solenoid)." },
        { w: "closes", pos: "Verb", id: "menutup", why: "Aturan 1: 'close' + 's' karena subjeknya 'the valve' (1 benda)." },
        { w: "automatically", pos: "Adverb", id: "secara otomatis", why: "Aturan 4: Adverb cara di akhir kalimat." }
      ]
    }
  ],

  slide11: [
    {
      step: 1,
      part: "Pembuka",
      gesture: "Pegang / arahkan alat SIGAS ke juri",
      en: "Let me show you our hardware.",
      pron: "Let mi syou yu au-er hard-wer.",
      id: "Izinkan saya menunjukkan perangkat keras kami.",
      cues: ["Show hardware"],
      why: "Kalimat pembuka natural & ramah sebelum mulai menunjuk satu per satu."
    },
    {
      step: 2,
      part: "ESP32 DevKit V1",
      gesture: "Tunjuk board ESP32",
      en: "First, we use ESP32 as the main controller, with built-in Wi-Fi.",
      pron: "Ferst, wi yus i-es-pi ter-ti tu es de mein kon-tro-ler, wid bilt-in wai-fai.",
      id: "Pertama, kami menggunakan ESP32 sebagai kontroler utama, dengan Wi-Fi bawaan.",
      cues: ["ESP32", "main controller", "built-in Wi-Fi"],
      why: "'We use' (tanpa -s), 'main controller' (A + N dibalik)."
    },
    {
      step: 3,
      part: "MQ-6 LPG Sensor",
      gesture: "Tunjuk pod sensor lantai MQ-6",
      en: "Next, this is the MQ-6 sensor to detect LPG gas leaks near the floor.",
      pron: "Nekst, dis is de em-kyu-siks sen-ser tu di-tekt el-pi-ji ges liks nir de flor.",
      id: "Berikutnya, ini sensor MQ-6 untuk mendeteksi kebocoran gas LPG di dekat lantai.",
      cues: ["MQ-6 sensor", "to detect LPG leaks", "near the floor"],
      why: "'This is' (identitas pakai is), 'to detect' (to + Verb polos)."
    },
    {
      step: 4,
      part: "Solenoid Valve",
      gesture: "Tunjuk katup solenoid kuningan",
      en: "Here is the brass solenoid valve. It opens and closes the gas flow instantly.",
      pron: "Hir is de bras so-le-noid valv. It o-pens end klo-sis de ges flou in-sten-tli.",
      id: "Di sini ada katup solenoid kuningan. Alat ini membuka dan menutup aliran gas secara instan.",
      cues: ["brass solenoid valve", "opens & closes", "gas flow instantly"],
      why: "'brass solenoid valve' (A+N), 'It opens and closes' (Verb+s karena It), 'instantly' (Adverb di belakang)."
    },
    {
      step: 5,
      part: "DS3231 RTC",
      gesture: "Tunjuk modul jam RTC DS3231",
      en: "We also use a DS3231 RTC clock with backup battery for the night auto-lock schedule.",
      pron: "Wi ol-so yus e di-es ter-ti-tu ter-ti-wan ar-ti-si klok wid bek-ap be-te-ri for de nait o-to-lok ske-jul.",
      id: "Kami juga memakai jam RTC DS3231 dengan baterai cadangan untuk jadwal kunci otomatis malam.",
      cues: ["DS3231 RTC", "backup battery", "for night schedule"],
      why: "'also' sebelum Verb 'use', 'backup battery' (A+N), 'for + Noun' ('for the schedule')."
    },
    {
      step: 6,
      part: "12V Buzzer",
      gesture: "Tunjuk sirine/buzzer 12V",
      en: "And here is the 12-volt buzzer for the loud alarm in the kitchen.",
      pron: "End hir is de twelf-volt ba-zer for de laud e-larm in de ki-cen.",
      id: "Dan di sini ada buzzer 12 volt untuk alarm keras di dapur.",
      cues: ["12-volt buzzer", "for loud alarm", "in the kitchen"],
      why: "'for the loud alarm' (for + Adj + Noun)."
    },
    {
      step: 7,
      part: "Software (Flutter + Firebase + Offline)",
      gesture: "Tunjuk HP / sisi kanan Slide 11",
      en: "For software, we use a Flutter app and Firebase for real-time alerts and QR pairing. And all safety rules are saved offline inside the ESP32, so it still works even without internet.",
      pron: "For sof-wer, wi yus e fla-ter ep end fai-er-beis for ril-taim e-lerts end kyu-ar pe-ring. End ol seif-ti ruls ar seivd of-lain in-said de i-es-pi ter-ti tu, sou it stil werks i-ven wid-aut in-ter-net.",
      id: "Untuk software, kami memakai aplikasi Flutter dan Firebase untuk notifikasi real-time dan pairing QR. Semua aturan keamanan tersimpan offline di dalam ESP32, sehingga tetap bekerja bahkan tanpa internet.",
      cues: ["Flutter + Firebase", "real-time alerts & QR", "offline without internet"],
      why: "'all safety rules are' (jamak → are), 'so' (Conjunction akibat), 'it still works' (Adverb + Verb+s)."
    }
  ],

  dictionary: [
    // HARDWARE
    { w: "hardware", pos: "Noun", cat: "Hardware", pron: "hard-wer", id: "perangkat keras", ex: "Let me show you our hardware." },
    { w: "controller", pos: "Noun", cat: "Hardware", pron: "kon-tro-ler", id: "pengendali / kontroler", ex: "ESP32 is our main controller." },
    { w: "microcontroller", pos: "Noun", cat: "Hardware", pron: "mai-kro-kon-tro-ler", id: "mikrokontroler", ex: "The microcontroller runs offline." },
    { w: "sensor", pos: "Noun", cat: "Hardware", pron: "sen-ser", id: "sensor", ex: "MQ-6 is our LPG gas sensor." },
    { w: "solenoid valve", pos: "Noun", cat: "Hardware", pron: "so-le-noid valv", id: "katup solenoid", ex: "The solenoid valve stops the gas." },
    { w: "brass", pos: "Adjective", cat: "Hardware", pron: "bras", id: "kuningan (logam)", ex: "We use a brass solenoid valve." },
    { w: "gas flow", pos: "Noun", cat: "Hardware", pron: "ges flou", id: "aliran gas", ex: "It closes the gas flow instantly." },
    { w: "gas hose", pos: "Noun", cat: "Hardware", pron: "ges hous", id: "selang gas", ex: "SIGAS connects to a standard gas hose." },
    { w: "regulator", pos: "Noun", cat: "Hardware", pron: "re-gyu-lei-ter", id: "regulator tabung gas", ex: "It works with any SNI regulator." },
    { w: "cylinder", pos: "Noun", cat: "Hardware", pron: "si-lin-der", id: "tabung gas", ex: "The pod sits near the LPG cylinder." },
    { w: "rubber seal", pos: "Noun", cat: "Hardware", pron: "ra-ber sil", id: "karet seal tabung", ex: "Leaks often come from the rubber seal." },
    { w: "buzzer", pos: "Noun", cat: "Hardware", pron: "ba-zer", id: "sirine / bel alarm", ex: "The 12-volt buzzer sounds loudly." },
    { w: "alarm", pos: "Noun", cat: "Hardware", pron: "e-larm", id: "alarm peringatan", ex: "This buzzer is for the loud alarm." },
    { w: "backup battery", pos: "Noun", cat: "Hardware", pron: "bek-ap be-te-ri", id: "baterai cadangan", ex: "RTC has a backup battery." },
    { w: "UPS system", pos: "Noun", cat: "Hardware", pron: "yu-pi-es sis-tem", id: "sistem catu daya cadangan (UPS)", ex: "In the future, we will add a UPS battery system." },
    { w: "future development", pos: "Noun", cat: "Business", pron: "fyu-cer di-ve-lop-men", id: "pengembangan ke depan", ex: "For future development, we will add battery backup." },
    { w: "enclosure", pos: "Noun", cat: "Hardware", pron: "en-klou-jer", id: "boks / selungkup casing", ex: "We designed a heat-resistant enclosure." },
    { w: "heat barrier", pos: "Noun", cat: "Hardware", pron: "hit be-ri-er", id: "sekat penahan panas", ex: "A 3mm heat barrier protects the PCB." },
    { w: "rotary knob", pos: "Noun", cat: "Hardware", pron: "ro-te-ri nob", id: "kenop putar (timer)", ex: "Turn the rotary knob to set the timer." },
    { w: "display", pos: "Noun", cat: "Hardware", pron: "dis-plei", id: "layar tampilan (OLED)", ex: "The OLED display shows gas PPM." },
    { w: "bracket", pos: "Noun", cat: "Hardware", pron: "bre-ket", id: "braket / dudukan", ex: "One bracket fits a table or wall." },
    { w: "suction cup", pos: "Noun", cat: "Hardware", pron: "sak-syen kap", id: "kop karet tempel", ex: "Suction cups hold the box firmly." },
    { w: "power supply", pos: "Noun", cat: "Hardware", pron: "pau-er se-plai", id: "catu daya / adaptor", ex: "It uses a 12-volt power supply." },
    { w: "spring", pos: "Noun", cat: "Hardware", pron: "spring", id: "pegas (di dalam katup)", ex: "An internal spring locks the valve." },
    { w: "custom PCB", pos: "Noun", cat: "Hardware", pron: "kas-tem pi-si-bi", id: "papan sirkuit khusus", ex: "We designed a custom PCB in KiCad." },
    { w: "built-in", pos: "Adjective", cat: "Hardware", pron: "bilt-in", id: "bawaan / terpasang di dalam", ex: "ESP32 has built-in Wi-Fi." },

    // SOFTWARE & IOT
    { w: "software", pos: "Noun", cat: "Software", pron: "sof-wer", id: "perangkat lunak", ex: "For software, we use Flutter." },
    { w: "mobile app", pos: "Noun", cat: "Software", pron: "mo-bail ep", id: "aplikasi HP", ex: "Owners monitor kitchens via mobile app." },
    { w: "real-time", pos: "Adjective", cat: "Software", pron: "ril-taim", id: "waktu nyata / langsung", ex: "Firebase sends real-time data." },
    { w: "alert", pos: "Noun", cat: "Software", pron: "e-lert", id: "notifikasi peringatan", ex: "The owner gets an instant alert." },
    { w: "schedule", pos: "Noun", cat: "Software", pron: "ske-jul", id: "jadwal (buka/tutup)", ex: "RTC keeps the night schedule." },
    { w: "offline", pos: "Adverb", cat: "Software", pron: "of-lain", id: "luring / tanpa internet", ex: "The gas cut-off still works offline." },
    { w: "storage", pos: "Noun", cat: "Software", pron: "sto-rej", id: "penyimpanan memori", ex: "NVS storage saves schedules offline." },
    { w: "pairing", pos: "Noun", cat: "Software", pron: "pe-ring", id: "penghubungan perangkat", ex: "We use QR pairing for security." },
    { w: "dashboard", pos: "Noun", cat: "Software", pron: "desy-bord", id: "dasbor pemantauan", ex: "One dashboard monitors all branches." },
    { w: "remote control", pos: "Noun", cat: "Software", pron: "ri-mot kon-trol", id: "kendali jarak jauh", ex: "Owners have remote control from home." },
    { w: "database", pos: "Noun", cat: "Software", pron: "dei-te-beis", id: "basis data", ex: "Firebase Realtime Database logs events." },
    { w: "filter", pos: "Noun", cat: "Software", pron: "fil-ter", id: "penyaring sinyal", ex: "A moving average filter prevents false alarms." },
    { w: "latency", pos: "Noun", cat: "Software", pron: "lei-ten-si", id: "jeda waktu kirim", ex: "Cloud latency is under two seconds." },
    { w: "safety log", pos: "Noun", cat: "Software", pron: "seif-ti log", id: "catatan riwayat K3", ex: "Managers can export the safety log to CSV." },

    // SAFETY & TESTING
    { w: "leak", pos: "Noun", cat: "Safety", pron: "lik", id: "kebocoran", ex: "MQ-6 detects LPG gas leaks." },
    { w: "cut-off", pos: "Noun", cat: "Safety", pron: "kat-of", id: "pemutusan (aliran gas)", ex: "SIGAS performs instant gas cut-off." },
    { w: "fail-safe", pos: "Adjective", cat: "Safety", pron: "feil-seif", id: "aman otomatis saat mati listrik", ex: "Our Normally Closed valve is fail-safe." },
    { w: "safety interlock", pos: "Noun", cat: "Safety", pron: "seif-ti in-ter-lok", id: "pengunci keamanan", ex: "Safety interlock blocks opening during danger." },
    { w: "threshold", pos: "Noun", cat: "Safety", pron: "tres-hold", id: "ambang batas (400 PPM)", ex: "The danger threshold is 400 PPM." },
    { w: "false alarm", pos: "Noun", cat: "Safety", pron: "fols e-larm", id: "alarm palsu", ex: "We achieved zero percent false alarm." },
    { w: "cooking steam", pos: "Noun", cat: "Safety", pron: "ku-king stim", id: "uap masakan", ex: "Our filter ignores normal cooking steam." },
    { w: "power outage", pos: "Noun", cat: "Safety", pron: "pau-er au-tej", id: "mati listrik / PLN padam", ex: "During a power outage, the valve closes." },
    { w: "emergency", pos: "Noun", cat: "Safety", pron: "i-mer-jen-si", id: "keadaan darurat", ex: "In an emergency, gas stops in 0.2 seconds." },
    { w: "fire", pos: "Noun", cat: "Safety", pron: "fai-er", id: "kebakaran / api", ex: "SIGAS prevents kitchen fire." },
    { w: "heavy / heavier", pos: "Adjective", cat: "Safety", pron: "he-vi / he-vi-er", id: "berat / lebih berat", ex: "LPG gas is heavier than air." },
    { w: "floor", pos: "Noun", cat: "Safety", pron: "flor", id: "lantai", ex: "We place the sensor pod near the floor." },
    { w: "cooking timer", pos: "Noun", cat: "Safety", pron: "ku-king tai-mer", id: "pengatur waktu masak", ex: "The cooking timer stops burnt food." },
    { w: "auto-lock", pos: "Noun", cat: "Safety", pron: "o-to-lok", id: "kunci otomatis", ex: "Night auto-lock shuts gas after closing." },

    // BUSINESS & APICTA
    { w: "commercial kitchen", pos: "Noun", cat: "Business", pron: "ko-mer-syel ki-cen", id: "dapur komersial (resto/kafe)", ex: "SIGAS is built for commercial kitchens." },
    { w: "branch / outlet", pos: "Noun", cat: "Business", pron: "brenc / aut-let", id: "cabang / gerai", ex: "One app monitors every branch." },
    { w: "retail price", pos: "Noun", cat: "Business", pron: "ri-teil prais", id: "harga jual eceran ($88)", ex: "Our retail price is 88 US dollars." },
    { w: "production cost", pos: "Noun", cat: "Business", pron: "pro-dak-syen kost", id: "biaya produksi / HPP ($25.50)", ex: "The production cost is 25.5 dollars." },
    { w: "gross margin", pos: "Noun", cat: "Business", pron: "gros mar-jin", id: "margin laba kotor (71%)", ex: "We achieve a 71 percent gross margin." },
    { w: "subscription", pos: "Noun", cat: "Business", pron: "sab-skrip-syen", id: "langganan bulanan ($1.99)", ex: "Cloud remote is an optional subscription." },
    { w: "plug-and-play", pos: "Adjective", cat: "Business", pron: "plag en plei", id: "tinggal pasang tanpa rombak", ex: "Installation is plug-and-play." },
    { w: "scalable", pos: "Adjective", cat: "Business", pron: "skei-le-bel", id: "mudah diperluas skalanya", ex: "Our system is scalable for food courts." },
    { w: "partner", pos: "Noun", cat: "Business", pron: "part-ner", id: "rekan tim / mitra", ex: "My partner Fabian handles business." },

    // CORE VERBS / ADJ / ADV / CONJ / PREP
    { w: "use", pos: "Verb", cat: "Core", pron: "yus", id: "menggunakan", ex: "We use ESP32 as the controller." },
    { w: "detect", pos: "Verb", cat: "Core", pron: "di-tekt", id: "mendeteksi", ex: "MQ-6 detects LPG gas leaks." },
    { w: "open", pos: "Verb", cat: "Core", pron: "o-pen", id: "membuka", ex: "The valve opens for cooking." },
    { w: "close", pos: "Verb", cat: "Core", pron: "klous", id: "menutup", ex: "It closes the gas flow instantly." },
    { w: "cut off", pos: "Verb", cat: "Core", pron: "kat of", id: "memutus (aliran)", ex: "SIGAS cuts off gas in 0.2 seconds." },
    { w: "work", pos: "Verb", cat: "Core", pron: "werk", id: "bekerja / berfungsi", ex: "It still works without internet." },
    { w: "prevent", pos: "Verb", cat: "Core", pron: "pri-vent", id: "mencegah", ex: "SIGAS prevents gas explosions." },
    { w: "protect", pos: "Verb", cat: "Core", pron: "pro-tekt", id: "melindungi", ex: "It protects kitchen workers and assets." },
    { w: "send", pos: "Verb", cat: "Core", pron: "send", id: "mengirim", ex: "Firebase sends alerts to the phone." },
    { w: "save", pos: "Verb", cat: "Core", pron: "seiv", id: "menyimpan / menghemat", ex: "Schedules are saved offline in ESP32." },
    { w: "install", pos: "Verb", cat: "Core", pron: "in-stol", id: "memasang", ex: "Users can install it in five minutes." },
    { w: "main", pos: "Adjective", cat: "Core", pron: "mein", id: "utama", ex: "ESP32 is our main controller." },
    { w: "loud", pos: "Adjective", cat: "Core", pron: "laud", id: "keras (suara)", ex: "The buzzer gives a loud alarm." },
    { w: "safe", pos: "Adjective", cat: "Core", pron: "seif", id: "aman", ex: "The kitchen stays safe at night." },
    { w: "instantly", pos: "Adverb", cat: "Core", pron: "in-sten-tli", id: "seketika / langsung", ex: "The solenoid closes instantly." },
    { w: "automatically", pos: "Adverb", cat: "Core", pron: "o-to-me-tik-li", id: "secara otomatis", ex: "Gas locks automatically at closing time." },
    { w: "still", pos: "Adverb", cat: "Core", pron: "stil", id: "tetap / masih", ex: "It still works without Wi-Fi." },
    { w: "without", pos: "Preposition", cat: "Core", pron: "wid-aut", id: "tanpa", ex: "Safe even without internet." },
    { w: "because", pos: "Conjunction", cat: "Core", pron: "bi-koz", id: "karena", ex: "Because LPG is heavier than air." },
    { w: "if", pos: "Conjunction", cat: "Core", pron: "if", id: "jika / apabila", ex: "If power is off, the valve locks." },
    { w: "so", pos: "Conjunction", cat: "Core", pron: "sou", id: "sehingga / jadi", ex: "Rules are offline, so it stays safe." },

    // PRESENTATION & Q&A PHRASES
    { w: "Let me show you...", pos: "Phrase", cat: "Phrase", pron: "Let mi syou yu...", id: "Izinkan saya menunjukkan...", ex: "Let me show you our hardware." },
    { w: "That is a great question.", pos: "Phrase", cat: "Phrase", pron: "Det is e greit kwes-cen.", id: "Itu pertanyaan bagus (beli waktu 2 dtk).", ex: "Well, that is a great question." },
    { w: "Could you repeat slowly, please?", pos: "Phrase", cat: "Phrase", pron: "Kud yu ri-pit slou-li, plis?", id: "Boleh ulangi pelan-pelan?", ex: "Sorry, could you repeat the question slowly, please?" },
    { w: "My partner Fabian will explain...", pos: "Phrase", cat: "Phrase", pron: "Mai part-ner Fa-bi-an wil eks-plein...", id: "Rekan saya Fabian akan menjelaskan...", ex: "For business, my partner Fabian will explain." },
    { w: "Thank you for your question.", pos: "Phrase", cat: "Phrase", pron: "Teng-kyu for yor kwes-cen.", id: "Terima kasih atas pertanyaannya.", ex: "Thank you for your question, judges." }
  ],

  quizzes: [
    {
      q: "Bagaimana cara bilang 'katup solenoid kuningan' yang benar?",
      hint: "Ingat Aturan Emas 2: Benda inti (valve) selalu di paling belakang!",
      options: ["valve solenoid brass", "brass solenoid valve", "solenoid valve brass"],
      correct: 1,
      explain: "Benar! Benda intinya adalah 'valve' (katup), jadi ditaruh paling belakang: brass (A) + solenoid (A/penjelas) + valve (N)."
    },
    {
      q: "Pilih kalimat yang benar untuk: 'Kami menggunakan ESP32.'",
      hint: "Ingat Aturan Emas 1: Ada aksi 'use', subjeknya 'We' (jamak).",
      options: ["We are use ESP32.", "We uses ESP32.", "We use ESP32."],
      correct: 2,
      explain: "Tepat! Karena ada kata kerja aksi 'use', JANGAN pakai 'are'. Dan karena subjeknya 'We', 'use' tetap polos tanpa -s."
    },
    {
      q: "Pilih kalimat yang benar untuk: 'Katup ini menutup aliran gas.'",
      hint: "Subjek 'It' adalah 1 benda tunggal!",
      options: ["It close the gas flow.", "It closes the gas flow.", "It is close the gas flow."],
      correct: 1,
      explain: "Benar! Subjek 'It' (1 benda) wajib membuat Verb ditambah -s → 'closes', tanpa 'is'."
    },
    {
      q: "Lengkapi kalimat: 'This is MQ-6 sensor ___ LPG gas.' (untuk mendeteksi)",
      hint: "Aturan Emas 3: 'detect' itu kata kerja (Verb) atau kata benda (Noun)?",
      options: ["for detect", "to detect", "to detects"],
      correct: 1,
      explain: "Benar! 'detect' adalah Verb (aksi), jadi wajib pakai 'to' + Verb polos: 'to detect'."
    },
    {
      q: "Lengkapi kalimat: 'Here is the 12V buzzer ___ the loud alarm.' (untuk)",
      hint: "'the loud alarm' adalah Noun (kata benda)!",
      options: ["for", "to", "is"],
      correct: 0,
      explain: "Benar! Karena 'the loud alarm' adalah kata benda (Noun), maka pakai 'for'."
    },
    {
      q: "Pilih terjemahan yang benar: 'Ini adalah kontroler utama kami.'",
      hint: "Tidak ada aksi (kalimat identitas) + Aturan 2 (A + N).",
      options: ["This our controller main.", "This is our controller main.", "This is our main controller."],
      correct: 2,
      explain: "Mantap! Kalimat identitas wajib pakai 'is', dan 'main' (A) di depan 'controller' (N)."
    },
    {
      q: "Mana posisi kata 'still' (tetap) yang benar?",
      hint: "Aturan Emas 4: 'still' dan 'also' ditaruh sebelum Verb.",
      options: ["It still works offline.", "It works still offline.", "Still it offline works."],
      correct: 0,
      explain: "Betul! 'still' diletakkan tepat sebelum Verb 'works' → 'It still works offline.'"
    },
    {
      q: "Bagaimana mengatakan 'baterai cadangan' dalam Bahasa Inggris?",
      hint: "Benda intinya apa? Baterai!",
      options: ["battery backup", "backup battery", "battery is backup"],
      correct: 1,
      explain: "Tepat! Benda inti 'battery' di belakang, penjelas 'backup' di depan → 'backup battery'."
    },
    {
      q: "Juri bertanya: 'Why is the sensor on the floor?' — Kata hubung (Conjunction) apa di awal jawaban?",
      hint: "Aturan Emas 5: menjawab 'Why?' (Kenapa?)",
      options: ["If LPG is heavier than air.", "Because LPG is heavier than air.", "So LPG is heavier than air."],
      correct: 1,
      explain: "Benar! Pertanyaan 'Why?' selalu dijawab memakai 'Because' (karena)."
    },
    {
      q: "Juri bertanya: 'What if electricity goes off?' — Pilih jawaban yang benar secara struktur!",
      hint: "Subjek 'the valve' = 1 benda, Adverb di akhir.",
      options: ["If power off, valve close automatic.", "If power is off, the valve closes automatically.", "If power are off, the valve is close automatically."],
      correct: 1,
      explain: "Sempurna! 'power is off' (kondisi pakai is), 'the valve closes' (tunggal pakai -s), 'automatically' (Adverb di belakang)."
    },
    {
      q: "Di kata P-A-N-C-A-V-I-P, kata 'instantly' dan 'automatically' termasuk apa?",
      hint: "Menjelaskan BAGAIMANA cara kata kerja bekerja (sering berakhiran -ly).",
      options: ["Adjective (Kata Sifat)", "Adverb (Kata Keterangan)", "Preposition (Kata Depan)"],
      correct: 1,
      explain: "Betul! 'instantly' dan 'automatically' adalah Adverb (A kedua di PANCAVIP) yang menjelaskan Verb."
    },
    {
      q: "Pilih kalimat yang benar untuk: 'Semua aturan keamanan tersimpan offline.'",
      hint: "'All safety rules' lebih dari satu (jamak).",
      options: ["All safety rules is saved offline.", "All safety rules are saved offline.", "All safety rules saved offline."],
      correct: 1,
      explain: "Tepat! Karena 'rules' jamak (>1), maka kata bantunya pakai 'are' → 'are saved offline'."
    }
  ],

  builders: [
    {
      rule: "Aturan 1 & 2 (S + V + A + N)",
      indo: "Kami menggunakan ESP32 sebagai kontroler utama.",
      answer: ["We", "use", "ESP32", "as", "the", "main", "controller."],
      shuffled: ["controller.", "We", "main", "ESP32", "as", "use", "the"]
    },
    {
      rule: "Aturan 1 & 3 (is + to + Verb)",
      indo: "Ini adalah sensor MQ-6 untuk mendeteksi gas LPG.",
      answer: ["This", "is", "the", "MQ-6", "sensor", "to", "detect", "LPG", "gas."],
      shuffled: ["gas.", "detect", "This", "sensor", "LPG", "is", "to", "the", "MQ-6"]
    },
    {
      rule: "Aturan 1, 2 & 4 (It + V+s + Adverb)",
      indo: "Katup ini menutup aliran gas secara seketika.",
      answer: ["It", "closes", "the", "gas", "flow", "instantly."],
      shuffled: ["flow", "instantly.", "closes", "It", "gas", "the"]
    },
    {
      rule: "Aturan 2 & 3 (for + Adj + Noun)",
      indo: "Di sini ada buzzer 12 volt untuk alarm keras.",
      answer: ["Here", "is", "the", "12-volt", "buzzer", "for", "the", "loud", "alarm."],
      shuffled: ["alarm.", "12-volt", "for", "Here", "loud", "is", "buzzer", "the", "the"]
    },
    {
      rule: "Aturan 4 (still + V+s + Preposition)",
      indo: "Alat ini tetap bekerja tanpa internet.",
      answer: ["It", "still", "works", "without", "internet."],
      shuffled: ["internet.", "works", "It", "without", "still"]
    },
    {
      rule: "Aturan 5 (Q&A 'Why?' → Because)",
      indo: "Karena gas LPG lebih berat daripada udara.",
      answer: ["Because", "LPG", "gas", "is", "heavier", "than", "air."],
      shuffled: ["air.", "is", "LPG", "Because", "than", "heavier", "gas"]
    },
    {
      rule: "Aturan 5 (Q&A 'What if?' → If)",
      indo: "Jika listrik mati, katupnya menutup secara otomatis.",
      answer: ["If", "power", "is", "off,", "the", "valve", "closes", "automatically."],
      shuffled: ["closes", "is", "If", "automatically.", "valve", "power", "the", "off,"]
    },
    {
      rule: "Frasa Penyelamat Q&A",
      indo: "Maaf, bolehkah Anda mengulangi pertanyaannya pelan-pelan?",
      answer: ["Sorry,", "could", "you", "repeat", "the", "question", "slowly,", "please?"],
      shuffled: ["slowly,", "repeat", "Sorry,", "please?", "you", "question", "could", "the"]
    }
  ],

  qna: [
    {
      id: 1,
      pattern: "Pola 'If...' (Offline)",
      qEn: "What if there is no Wi-Fi in the kitchen?",
      qId: "Bagaimana kalau tidak ada Wi-Fi / internet mati di dapur?",
      ansSimple: "No problem. All safety logic runs offline inside the ESP32. So if Wi-Fi is off, SIGAS still detects gas, sounds the alarm, and closes the valve in under 0.2 seconds.",
      pron: "Nou prob-lem. Ol seif-ti lo-jik rans of-lain in-said de i-es-pi ter-ti tu. Sou if wai-fai is of, Si-gas stil di-tekts ges, saunds de e-larm, end klo-sis de valv in an-der zi-ro poin tu se-kens.",
      ansId: "Tidak masalah. Semua logika keamanan berjalan offline di ESP32. Jadi kalau Wi-Fi mati, SIGAS tetap deteksi gas, bunyikan alarm, dan menutup katup di bawah 0,2 detik."
    },
    {
      id: 2,
      pattern: "Pola 'If...' (Listrik Padam)",
      qEn: "What happens during a power outage?",
      qId: "Apa yang terjadi saat listrik PLN padam?",
      ansSimple: "We use a Normally Closed solenoid valve. So if power is off, the internal spring automatically closes and locks the gas flow. It is 100 percent fail-safe.",
      pron: "Wi yus e nor-ma-li klousd so-le-noid valv. Sou if pau-er is of, de in-ter-nal spring o-to-me-tik-li klo-sis end loks de ges flou. It is wan han-dred per-sen feil-seif.",
      ansId: "Kami pakai katup solenoid Normally Closed. Jadi saat listrik mati, pegas di dalamnya otomatis menutup dan mengunci aliran gas. 100% fail-safe."
    },
    {
      id: 3,
      pattern: "Pola Masa Depan (UPS 2–4 Jam)",
      qEn: "What if electricity goes out for hours, and I still want to cook?",
      qId: "Bagaimana kalau lampu mati berjam-jam dan saya tetap ingin memasak?",
      ansSimple: "First, safety comes first, so the valve locks automatically when power is off. For future development, we will add a UPS battery backup system, so users can still cook safely for 2 to 4 hours during a power outage.",
      pron: "Ferst, seif-ti kams ferst, sou de valv loks o-to-me-tik-li wen pau-er is of. For fyu-cer di-ve-lop-men, wi wil ed e yu-pi-es be-te-ri bek-ap sis-tem, sou yu-zers ken stil kuk seif-li for tu tu for au-ers du-ring e pau-er au-tej.",
      ansId: "Pertama, keselamatan yang utama, jadi katup mengunci otomatis saat listrik padam. Untuk pengembangan ke depan, kami akan menambahkan sistem baterai cadangan seperti UPS, sehingga pengguna tetap bisa memasak aman selama 2 sampai 4 jam saat listrik padam."
    },
    {
      id: 4,
      pattern: "Pola 'Why?' (Sensor Lantai)",
      qEn: "Why do you put the MQ-6 sensor near the floor?",
      qId: "Kenapa sensor MQ-6 diletakkan terpisah di dekat lantai?",
      ansSimple: "Because LPG gas is heavier than air. When a leak happens, gas falls to the floor first. So our floor pod detects leaks much earlier before it reaches the stove flame.",
      pron: "Bi-koz el-pi-ji ges is he-vi-er den er. Wen e lik he-pens, ges fols tu de flor ferst. Sou au-er flor pod di-tekts liks mac er-li-er bi-for it ri-cis de stov fleim.",
      ansId: "Karena gas LPG lebih berat dari udara. Saat bocor, gas turun ke lantai dulu. Jadi pod lantai mendeteksi lebih dini sebelum mencapai api kompor."
    },
    {
      id: 5,
      pattern: "Pola 'How?' (Alarm Palsu)",
      qEn: "How do you prevent false alarms from cooking smoke or steam?",
      qId: "Bagaimana mencegah alarm palsu akibat asap atau uap masakan?",
      ansSimple: "First, we use a 10-sample moving average filter at 10 Hz. Second, gas must stay above 400 PPM for 2 seconds before cut-off. In our real kitchen tests, we got zero percent false alarms.",
      pron: "Ferst, wi yus e ten-sem-pel mu-ving e-ve-rej fil-ter et ten herts. Se-ken, ges mast stei e-bav for han-dred pi-pi-em for tu se-kens bi-for kat-of. In au-er ril ki-cen tests, wi got zi-ro per-sen fols e-larms.",
      ansId: "Pertama, kami pakai filter moving average 10 sampel pada 10 Hz. Kedua, gas harus bertahan di atas 400 PPM selama 2 detik sebelum memutus. Di uji dapur nyata, alarm palsunya 0%."
    },
    {
      id: 6,
      pattern: "Pola 'Why?' (Solenoid vs Servo)",
      qEn: "Why did you change from servo motor to solenoid valve?",
      qId: "Kenapa berubah dari motor servo (V1) ke katup solenoid (V2)?",
      ansSimple: "Because the servo motor did not fit all regulator brands, was slow, and stayed open during power outages. The brass solenoid valve is 25 times faster, fits any standard hose, and is 100 percent fail-safe.",
      pron: "Bi-koz de ser-vo mo-ter did not fit ol re-gyu-lei-ter brends, wos slou, end steid o-pen du-ring pau-er au-te-jis. De bras so-le-noid valv is twen-ti faif taims fas-ter, fits e-ni sten-derd hous, end is wan han-dred per-sen feil-seif.",
      ansId: "Karena servo tidak cocok ke semua merek regulator, lambat, dan tetap terbuka saat mati listrik. Solenoid kuningan 25 kali lebih cepat, cocok ke semua selang standar, dan 100% fail-safe."
    },
    {
      id: 7,
      pattern: "Pola Keamanan (Safety Interlock)",
      qEn: "What if someone accidentally opens the valve from the app during a leak?",
      qId: "Bagaimana jika ada yang tidak sengaja menekan buka katup di aplikasi saat gas masih bocor?",
      ansSimple: "Our Safety Interlock blocks that command. The app and ESP32 will reject opening the valve until gas drops below the safe level of 200 PPM.",
      pron: "Au-er seif-ti in-ter-lok bloks det ko-men. De ep end i-es-pi ter-ti tu wil ri-jekt o-pe-ning de valv an-til ges drops bi-lou de seif le-vel of tu han-dred pi-pi-em.",
      ansId: "Safety Interlock kami memblokir perintah itu. Aplikasi dan ESP32 menolak membuka katup sampai kadar gas turun di bawah batas aman 200 PPM."
    },
    {
      id: 8,
      pattern: "Pola 'How?' (Instalasi)",
      qEn: "Is it hard to install SIGAS in an existing restaurant?",
      qId: "Apakah sulit memasang SIGAS di dapur restoran yang sudah ada?",
      ansSimple: "No, it is plug-and-play. You only connect the standard LPG hose to the brass nozzles and mount the bracket on the wall or table. No permanent pipe modification is needed.",
      pron: "Nou, it is plag en plei. Yu on-li ko-nekt de sten-derd el-pi-ji hous tu de bras no-zels end maunt de bre-ket on de wol or tei-bel. Nou per-ma-nen paip mo-di-fi-kei-syen is ni-ded.",
      ansId: "Tidak, tinggal pasang (plug-and-play). Cukup sambung selang LPG standar ke nepel kuningan dan tempel braket ke dinding/meja. Tidak perlu bongkar pipa permanen."
    },
    {
      id: 9,
      pattern: "Pola 'How?' (Panas Solenoid)",
      qEn: "Doesn't the solenoid coil get hot during long cooking hours?",
      qId: "Bukankah koil solenoid menjadi panas jika menyala berjam-jam?",
      ansSimple: "Yes, the coil reaches around 54 degrees Celsius. So we designed a Dual-Zone ABS box with a 3-millimeter heat barrier. Our test shows the electronics side stays cool at 32 degrees Celsius.",
      pron: "Yes, de koil ri-cis e-raun fif-ti for di-gris sel-si-us. Sou wi di-zaind e du-el zoun ei-bi-es boks wid e tri mi-li-mi-ter hit be-ri-er. Au-er test syous de i-lek-tro-niks said steis kul et ter-ti tu di-gris sel-si-us.",
      ansId: "Ya, koil mencapai sekitar 54°C. Jadi kami merancang boks Dual-Zone ABS dengan sekat panas 3 mm. Hasil uji menunjukkan sisi elektronik tetap sejuk di 32°C."
    },
    {
      id: 10,
      pattern: "Pola Bisnis (Harga & HPP)",
      qEn: "How much does it cost to build and sell?",
      qId: "Berapa biaya produksi dan harga jualnya?",
      ansSimple: "Our bill of materials is 25.5 US dollars per kit, and our retail price is 88 US dollars, giving a 71 percent gross margin. Optional cloud remote is 1.99 dollars per month.",
      pron: "Au-er bil of me-te-ri-els is twen-ti faif poin faif yu-es do-lers per kit, end au-er ri-teil prais is eiti eit yu-es do-lers, gi-ving e se-ven-ti wan per-sen gros mar-jin. Op-sye-nel klaud ri-mot is wan poin nain-ti nain do-lers per mant.",
      ansId: "HPP BOM kami $25,50 per kit, harga jual ritel $88, menghasilkan margin kotor 71%. Langganan cloud opsional $1,99 per bulan."
    },
    {
      id: 11,
      pattern: "Pola Ekspansi (Skala Besar)",
      qEn: "Can SIGAS scale to large commercial kitchens or food courts?",
      qId: "Bisakah SIGAS diperluas untuk dapur besar atau pujasera?",
      ansSimple: "Yes. One Flutter app can monitor dozens of stalls in real time. For Phase 2, we are preparing a high-pressure manifold valve for 50-kilogram tanks and 6-month safety audit logs.",
      pron: "Yes. Wan fla-ter ep ken mo-ni-ter da-zens of stols in ril taim. For feis tu, wi ar pri-pe-ring e hai pre-syer me-ni-fold valv for fif-ti ki-lo-grem tengks end siks mant seif-ti o-dit logs.",
      ansId: "Ya. Satu aplikasi Flutter bisa memantau puluhan gerai secara real-time. Untuk Fase 2, kami menyiapkan katup manifold tekanan tinggi untuk tabung 50 kg dan log audit K3 6 bulanan."
    },
    {
      id: 12,
      pattern: "Oper Giliran ke Fabian",
      qEn: "(Jika juri menanyakan detail pasar, bisnis, atau proyeksi keuangan)",
      qId: "Cara sopan dan profesional mengoper pertanyaan bisnis ke Fabian",
      ansSimple: "Thank you for that great question. For the business and market side, my partner Fabian will explain it in detail.",
      pron: "Teng-kyu for det greit kwes-cen. For de bis-nis end mar-ket said, mai part-ner Fa-bi-an wil eks-plein it in di-teil.",
      ansId: "Terima kasih atas pertanyaan bagus itu. Untuk sisi bisnis dan pasar, rekan saya Fabian akan menjelaskannya secara rinci."
    },
    {
      id: 13,
      pattern: "Kalimat Penyelamat Anti-Blank",
      qEn: "(Jika juri bicara terlalu cepat atau aksennya sulit ditangkap)",
      qId: "Jangan panik! Gunakan 1 dari 2 kalimat sopan ini.",
      ansSimple: "Sorry, could you please repeat the question slowly? — (atau saat butuh 2 detik berpikir:) Well, that is a very good question. Let me explain briefly.",
      pron: "So-ri, kud yu plis ri-pit de kwes-cen slou-li? — Wel, det is e ve-ri gud kwes-cen. Let mi eks-plein brif-li.",
      ansId: "Maaf, bolehkah Anda mengulangi pertanyaannya pelan-pelan? — Nah, itu pertanyaan yang sangat bagus. Izinkan saya jelaskan singkat."
    }
  ]
};

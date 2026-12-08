/**
 * Bahasa Indonesia, as English line → Indonesian line. content/locale.ts
 * swaps every string in site.ts that has an entry here; links, images and
 * names come from site.ts, so the two versions can't disagree.
 *
 * - The key must match the English in site.ts exactly. When you change an
 *   English line, change its key here too: `npm run i18n:check` lists every
 *   English line with no entry (and entries no line uses any more).
 * - A line that stays the same in Indonesian (a tool, a product) goes in
 *   `unchanged` below instead.
 * - "TODO:" placeholders are left out: they stay English until they're real.
 * - **Bold** markers and {reply} slots must stay in the translation.
 * - Numbers are written the Indonesian way (7.000+, 99,9%, 4,5): the same
 *   figures as the English, only the separators differ.
 * - Tone: "saya / Anda". Terms Indonesian developers use in English
 *   (codebase, wireframe, design system, fake GPS…) stay in English.
 *
 * Drafted by Claude (2026-11-16) for the owner to review.
 */
export const id: Record<string, string> = {
  /* ---- Site, navigation ---- */
  "Flutter developer, front-end developer and UI/UX designer": "Flutter developer, front-end developer, dan UI/UX designer",
  "Flutter & Front-end Developer, UI/UX Designer": "Developer Flutter & Front-end, Desainer UI/UX",
  "Flutter apps and web front-ends, designed and built by Juliansyah in Pangkalpinang, Indonesia. UI/UX, Flutter, React and Next.js, from first sketch to release.":
    "Aplikasi Flutter dan website, dirancang dan dibangun oleh Juliansyah di Pangkalpinang. Desain UI/UX, Flutter, React, dan Next.js, dari sketsa sampai rilis.",
  Work: "Karya",
  About: "Tentang",
  Playground: "Eksperimen",
  Contact: "Kontak",
  "Hire me": "Hubungi saya",
  "Email me": "Kirim email",
  "Open menu": "Buka menu",
  "Close menu": "Tutup menu",
  Main: "Utama",
  "Accent color": "Warna aksen",
  Language: "Bahasa",

  /* ---- Hero ---- */
  // \u2060 (word joiner) keeps the dash on the line before it, never at the start of one.
  "Hi, I'm Product Engineer": "Hai, saya Product Engineer",
  "{years}+ Years Exp": "Pengalaman {years}+ Tahun",
  "I Design & Build Smart Web and Mobile Apps That Scale Your Business.":
    "Saya Merancang & Membangun Aplikasi Web dan Mobile Cerdas yang Membesarkan Bisnis Anda.",
  "Combining 6 years of frontend, mobile, and UI/UX expertise with modern AI workflows to turn complex ideas into fast, intuitive products—trusted by 12,000+ active users.":
    "Memadukan 6 tahun keahlian frontend, mobile, dan UI/UX dengan alur kerja AI modern untuk mengubah ide yang rumit menjadi produk yang cepat dan intuitif\u2060—dipercaya oleh 12.000+ pengguna aktif.",
  "Let's Work Together": "Mari Bekerja Sama",
  "Explore My Work": "Lihat Karya Saya",
  // The dashboard mock (sample data, hidden from screen readers).
  Dashboard: "Dasbor",
  Projects: "Proyek",
  Components: "Komponen",
  Mobile: "Seluler",
  Customers: "Pelanggan",
  Reports: "Laporan",
  Tokens: "Token",
  Messages: "Pesan",
  New: "Baru",
  "Product tour · 2 min": "Tur produk · 2 mnt",
  Dark: "Gelap",
  Light: "Terang",
  Documentation: "Dokumentasi",
  "Good evening, visitor": "Selamat malam, pengunjung",
  "people use my apps": "orang memakai aplikasi saya",
  "Presensi PKP, PKP Smart and more": "Presensi PKP, PKP Smart, dan lainnya",
  "Organisations I've worked with": "Organisasi yang pernah bekerja sama dengan saya",
  "Conversion rate": "Tingkat konversi",
  "3.8%": "3,8%",
  "Avg. session": "Rata-rata sesi",
  "4m 12s": "4 mnt 12 dtk",
  "Tickets resolved": "Tiket selesai",
  "1,204": "1.204",

  /* ---- Track record ---- */
  "Track record": "Rekam jejak",
  "Proven in Production.": "Teruji di Produksi.",
  "Apps I've built and shipped for government, education and enterprise teams, live with real users. Your project gets the same standard.":
    "Aplikasi yang saya bangun dan rilis untuk tim pemerintahan, pendidikan, dan perusahaan, dipakai oleh pengguna sungguhan. Proyek Anda mendapat standar yang sama.",
  "View work": "Lihat karya",
  "Learn more": "Selengkapnya",
  "App users": "Pengguna aplikasi",
  "99.9%": "99,9%",
  "Crash-free sessions": "Sesi bebas crash",
  "Client organisations": "Organisasi klien",
  "Years of experience": "Tahun pengalaman",

  /* ---- Selected work ---- */
  "Selected work": "Karya pilihan",
  "Case Studies, Not Just Screenshots.": "Studi Kasus, Bukan Sekadar Screenshot.",
  "Mobile apps, web apps and UI/UX projects. Open any card for the full story: the problem, my role, the decisions and the result.":
    "Aplikasi mobile, aplikasi web, dan proyek UI/UX. Buka kartu mana saja untuk cerita lengkapnya: masalahnya, peran saya, keputusan yang diambil, dan hasilnya.",
  "Read the case study": "Baca studi kasusnya",
  "app screens": "layar aplikasi",
  "Pause the screens": "Jeda pergantian layar",
  "Play the screens": "Putar pergantian layar",
  Role: "Peran",
  Year: "Tahun",
  "Built with": "Dibangun dengan",
  on: "di",
  ratings: "penilaian",

  /* ---- PKP Smart ---- */
  "One app and one account for Pangkalpinang's city services.": "Satu aplikasi dan satu akun untuk layanan Kota Pangkalpinang.",
  "PKP Smart is the official super app of the Pangkalpinang city government. Citizens sign in once, verify who they are, and reach the city's services, news and updates from one home screen.":
    "PKP Smart adalah super app resmi Pemerintah Kota Pangkalpinang. Warga cukup masuk sekali, memverifikasi identitasnya, lalu mengakses layanan, berita, dan informasi kota dari satu layar beranda.",
  "Full stack: UI/UX, Flutter and auth backend": "Full stack: UI/UX, Flutter, dan backend autentikasi",
  "registered citizens": "warga terdaftar",
  "PKP Smart screens": "Tampilan PKP Smart",
  "Home screen: a search bar, the city's services as a grid of tiles, news banners and the latest Pangkalpinang news":
    "Layar beranda: kolom pencarian, layanan kota dalam bentuk grid, banner informasi, dan berita Pangkalpinang terbaru",
  "All services, grouped by category: taxes and fees, payments, education and tourism": "Semua layanan, dikelompokkan per kategori: pajak dan retribusi, pembayaran, pendidikan, dan pariwisata",
  "Pangkalpinang news: the latest stories from the city, each with a photo and a bookmark button": "Berita Pangkalpinang: kabar terbaru dari kota, masing-masing dengan foto dan tombol simpan",
  "Profile: the citizen's account, settings for notifications, language and theme, and help": "Profil: akun warga, pengaturan notifikasi, bahasa, dan tema, serta bantuan",
  "The Pangkalpinang city government wanted one official app where citizens handle parking, local taxes and city information without queuing or going to an office.":
    "Pemerintah Kota Pangkalpinang menginginkan satu aplikasi resmi tempat warga mengurus parkir, pajak daerah, dan informasi kota tanpa antre dan tanpa datang ke kantor.",
  "Before PKP Smart, every city service stood on its own, and some were still handled by hand.":
    "Sebelum ada PKP Smart, setiap layanan kota berjalan sendiri-sendiri, dan sebagian masih dilakukan secara manual.",
  "In a team of four, I designed the app, built it in **Flutter** for Android and iPhone, and worked on part of the **auth backend**.":
    "Dalam tim berempat, saya merancang aplikasinya, membangunnya dengan **Flutter** untuk Android dan iPhone, dan ikut mengerjakan sebagian **backend autentikasi**.",
  "A team of four: a project manager, two backend developers, and me on **UI/UX design**, the **Flutter** app and part of the **auth backend**":
    "Tim berempat: seorang project manager, dua backend developer, dan saya di **desain UI/UX**, aplikasi **Flutter**, serta sebagian **backend autentikasi**",
  "**Clean Architecture** with **BLoC**: data, domain and presentation in every feature, with typed errors mapped to friendly messages":
    "**Clean Architecture** dengan **BLoC**: data, domain, dan presentation di setiap fitur, dengan error bertipe yang diterjemahkan menjadi pesan yang mudah dipahami",
  "A home screen run from the city's **CMS**: banners, the service grid and categories, and news": "Layar beranda yang dikelola dari **CMS** kota: banner, grid dan kategori layanan, serta berita",
  "**Guest mode**: browse the home screen, news and services before creating an account": "**Mode tamu**: melihat beranda, berita, dan layanan sebelum membuat akun",
  "**Account verification**: e-mail or WhatsApp **OTP**, then the citizen's ID (NIK) checked against **Dukcapil**, the civil registry":
    "**Verifikasi akun**: **OTP** lewat e-mail atau WhatsApp, lalu NIK warga dicocokkan dengan data **Dukcapil**",
  "Services that stay **locked** until the account is verified, with the missing steps listed in place": "Layanan tetap **terkunci** sampai akun terverifikasi, dengan langkah yang belum selesai ditampilkan di tempat",
  "Update and maintenance notices controlled from the CMS": "Pemberitahuan pembaruan dan pemeliharaan yang diatur dari CMS",
  "An activity feed and a notification inbox, with push through **Firebase Cloud Messaging**": "Riwayat aktivitas dan kotak notifikasi, dengan push lewat **Firebase Cloud Messaging**",
  "Light and dark themes, in Indonesian and English": "Tema terang dan gelap, dalam bahasa Indonesia dan Inggris",
  "I designed the app shell every citizen passes through: onboarding, sign-in, home, services, news, activity, notifications and profile, plus the verification steps.":
    "Saya merancang bagian inti aplikasi yang dilalui setiap warga: onboarding, masuk, beranda, layanan, berita, aktivitas, notifikasi, dan profil, ditambah langkah-langkah verifikasi.",
  "**Flutter** with **Clean Architecture** and **BLoC**, and **Firebase Crashlytics**, **Performance Monitoring**, **Analytics** and **Cloud Messaging**. Every merge request runs the analyzer and the tests; **Codemagic** builds and uploads each release to the stores.":
    "**Flutter** dengan **Clean Architecture** dan **BLoC**, serta **Firebase Crashlytics**, **Performance Monitoring**, **Analytics**, dan **Cloud Messaging**. Setiap merge request menjalankan analyzer dan tes; **Codemagic** membangun dan mengunggah setiap rilis ke store.",
  "1,600+ tests": "1.600+ tes",
  "Browse first, verify when it matters": "Lihat dulu, verifikasi saat dibutuhkan",
  "Anyone can open the app and look around as a guest. Verification is asked for only when a citizen opens a service that needs it, and the lock sheet lists exactly which steps are missing.":
    "Siapa pun bisa membuka aplikasi dan melihat-lihat sebagai tamu. Verifikasi baru diminta saat warga membuka layanan yang membutuhkannya, dan lembar kunci menampilkan langkah mana saja yang belum selesai.",
  "Every paid call is a deliberate tap": "Setiap panggilan berbayar harus lewat ketukan",
  "Each WhatsApp or e-mail code and each **Dukcapil** check costs the city money. A code is sent only when the citizen taps to send it, never on opening a page, and the identity check never retries on its own.":
    "Setiap kode WhatsApp atau e-mail dan setiap pengecekan **Dukcapil** ada biayanya bagi pemerintah kota. Kode hanya dikirim saat warga mengetuk tombol kirim, tidak pernah saat halaman dibuka, dan pengecekan identitas tidak pernah mengulang sendiri.",
  "One extra tap before the code arrives.": "Satu ketukan tambahan sebelum kode dikirim.",
  "Fail open on the small things": "Hal kecil yang gagal tidak menghentikan aplikasi",
  "If the update notice or the banners can't load, the app carries on without them instead of showing an error. Only a real blocking notice, like maintenance, stops the citizen.":
    "Jika pemberitahuan pembaruan atau banner gagal dimuat, aplikasi tetap berjalan tanpanya, bukan menampilkan error. Hanya pemberitahuan yang memang memblokir, seperti pemeliharaan, yang menghentikan warga.",
  "Each feature splits **data, domain and presentation**, and every failure is typed and turned into a clear message, so the rules are tested without a device: **1,600+ tests**.":
    "Setiap fitur dipisah menjadi **data, domain, dan presentation**, dan setiap kegagalan bertipe lalu diubah menjadi pesan yang jelas, sehingga aturannya diuji tanpa perangkat: **1.600+ tes**.",
  "Onboarding: Pangkalpinang's Kilometre Zero monument above “Welcome to Smart App Pangkalpinang”": "Onboarding: Tugu Nol Kilometer Pangkalpinang di atas tulisan “Welcome to Smart App Pangkalpinang”",
  "First launch": "Pertama kali dibuka",
  "Sign-in screen: the city emblem, a sign-in button, an “Explore first” button and account recovery through WhatsApp":
    "Layar masuk: lambang kota, tombol masuk, tombol “Explore first”, dan pemulihan akun lewat WhatsApp",
  "Sign in, or explore first": "Masuk, atau lihat-lihat dulu",
  "The home screen for a guest: services, banners and news, with a lock on the services that need an account":
    "Beranda untuk tamu: layanan, banner, dan berita, dengan ikon kunci pada layanan yang membutuhkan akun",
  "Browsing as a guest": "Melihat-lihat sebagai tamu",
  "A sheet over the home screen: verify first to use Parkir, with two steps to finish, e-mail or WhatsApp and identity (NIK)":
    "Lembar di atas beranda: verifikasi dulu untuk memakai Parkir, dengan dua langkah yang harus diselesaikan, e-mail atau WhatsApp dan identitas (NIK)",
  "A locked service lists what's missing": "Layanan terkunci menampilkan langkah yang kurang",
  "WhatsApp verification: a six-digit code sent to the citizen's number, four digits typed, and a resend timer":
    "Verifikasi WhatsApp: kode enam digit dikirim ke nomor warga, empat digit sudah diketik, dan penghitung waktu kirim ulang",
  "WhatsApp code": "Kode WhatsApp",
  "Identity verified: the citizen's details matched against the civil registry at Dukcapil": "Identitas terverifikasi: data warga cocok dengan data kependudukan di Dukcapil",
  "Identity checked with Dukcapil": "Identitas dicek ke Dukcapil",
  "Citizens of Pangkalpinang now have one verified account and one app for the city's services and news, on Android and iPhone.":
    "Kini warga Pangkalpinang punya satu akun terverifikasi dan satu aplikasi untuk layanan dan berita kota, di Android dan iPhone.",

  /* ---- Presensi PKP ---- */
  "GPS-verified check-ins replaced paper sign-in sheets for a city government.": "Presensi terverifikasi GPS menggantikan daftar hadir kertas di sebuah pemerintah kota.",
  "The official attendance app for the Pangkalpinang city government. Civil servants check in with GPS and a selfie, request leave and review their history. Every late minute is on record, and bonus cuts are based on it.":
    "Aplikasi presensi resmi Pemerintah Kota Pangkalpinang. Pegawai melakukan presensi dengan GPS dan swafoto, mengajukan cuti, dan melihat riwayatnya. Setiap menit keterlambatan tercatat, dan potongan tunjangan dihitung dari catatan itu.",
  "UI/UX designer and Flutter developer": "UI/UX designer dan Flutter developer",
  "Live in production": "Aktif digunakan",
  "7,000+": "7.000+",
  "active employees": "pegawai aktif",
  "4.5": "4,5",
  "Home screen: today's clock, the check-in window and upcoming events": "Layar beranda: jam hari ini, rentang waktu presensi, dan agenda mendatang",
  "Attendance history: the month's totals and each day's check-in and check-out times": "Riwayat presensi: rekap bulan ini serta jam masuk dan jam pulang setiap hari",
  "Sign-in screen: employee ID (NIK or NIP) and password": "Layar masuk: nomor pegawai (NIK atau NIP) dan kata sandi",
  "First launch: choosing Bahasa Indonesia or English": "Pembukaan pertama: memilih Bahasa Indonesia atau English",
  "Attendance used to be signed on paper. Someone who arrived late could still write down an on-time arrival, and some staff filled in the whole five-day week in one go.":
    "Dulu presensi ditandatangani di atas kertas. Pegawai yang datang terlambat tetap bisa menulis jam datang tepat waktu, dan sebagian pegawai mengisi lima hari kerja sekaligus.",
  "The record matters more now: the bonus is cut by how late someone is and by every absence. BKPSDMD, the city's civil service agency, needed attendance it could trust.":
    "Kini catatan itu makin penting: tunjangan dipotong sesuai lamanya keterlambatan dan setiap ketidakhadiran. BKPSDMD, badan kepegawaian kota, membutuhkan data presensi yang bisa dipercaya.",
  "Paper sheet": "Daftar hadir kertas",
  "The time is whatever the person writes down.": "Jamnya sesuai apa pun yang ditulis pegawai.",
  "The time comes from the **server**, so changing the phone's clock does nothing.": "Jamnya diambil dari **server**, jadi mengubah jam di ponsel tidak berpengaruh.",
  "A whole week can be filled in at one sitting.": "Satu minggu penuh bisa diisi sekaligus.",
  "Each check-in happens **on the day**, inside the office geofence, with a selfie. Fake GPS is refused.":
    "Setiap presensi dilakukan **di hari itu juga**, di dalam geofence kantor, dengan swafoto. Fake GPS ditolak.",
  "Nobody can tell how late anyone really was.": "Tidak ada yang tahu seberapa terlambat seseorang sebenarnya.",
  "Lateness is counted **to the minute**, and bonus cuts follow the record.": "Keterlambatan dihitung **sampai ke menit**, dan potongan tunjangan mengikuti catatan itu.",
  "I designed the app and built it in **Flutter** for Android, iPhone and iPad, from one codebase.":
    "Saya merancang aplikasinya dan membangunnya dengan **Flutter** untuk Android, iPhone, dan iPad, dari satu codebase.",
  "A team of six: a project manager, two backend developers, two cyber security specialists, and me on **UI/UX design** and the **Flutter** app":
    "Tim berenam: satu project manager, dua backend developer, dua spesialis keamanan siber, dan saya di **desain UI/UX** serta aplikasi **Flutter**",
  "**Clean Architecture** with **BLoC**: data, domain and presentation in every feature": "**Clean Architecture** dengan **BLoC**: lapisan data, domain, dan presentation di setiap fitur",
  "**Firebase**: **Crashlytics**, **Performance Monitoring**, **Analytics** and **Cloud Messaging**":
    "**Firebase**: **Crashlytics**, **Performance Monitoring**, **Analytics**, dan **Cloud Messaging**",
  "Responsive layouts for **phones and tablets**, iPad included": "Tata letak responsif untuk **ponsel dan tablet**, termasuk iPad",
  "Check-in only inside the office geofence, shown on an OpenStreetMap view": "Presensi hanya di dalam geofence kantor, ditampilkan di peta OpenStreetMap",
  "Fake-GPS and mock-location detection": "Deteksi fake GPS dan mock location",
  "Photo capture at check-in as a second identity check": "Foto saat presensi sebagai pemeriksaan identitas kedua",
  "Leave and permit requests with attachments": "Pengajuan cuti dan izin dengan lampiran",
  "Attendance history on a calendar": "Riwayat presensi dalam kalender",
  "Discovery: listening to BKPSDMD": "Discovery: mendengarkan BKPSDMD",
  "I listened to BKPSDMD, the city's civil service agency, about what the paper sheets got wrong: late arrivals written down as on time, and whole weeks filled in at once.":
    "Saya mendengarkan BKPSDMD, badan kepegawaian kota, tentang kelemahan daftar hadir kertas: kedatangan terlambat ditulis tepat waktu, dan satu minggu diisi sekaligus.",
  Design: "Desain",
  "I designed the check-in, leave and history flows myself, so the screens went straight into the Flutter build with no hand-off.":
    "Saya merancang sendiri alur presensi, cuti, dan riwayat, sehingga layar-layarnya langsung masuk ke build Flutter tanpa serah terima.",
  Development: "Pengembangan",
  "**Flutter** with **Clean Architecture** and **BLoC**, and **Firebase Crashlytics**, **Performance Monitoring**, **Analytics** and **Cloud Messaging**, so problems in the field show up on a dashboard. Released on Google Play and the App Store; version 1.0.9 fixed the four crashes Crashlytics ranked highest.":
    "**Flutter** dengan **Clean Architecture** dan **BLoC**, ditambah **Firebase Crashlytics**, **Performance Monitoring**, **Analytics**, dan **Cloud Messaging**, sehingga masalah di lapangan langsung terlihat di dashboard. Dirilis di Google Play dan App Store; versi 1.0.9 memperbaiki empat crash dengan peringkat tertinggi di Crashlytics.",
  Architecture: "Arsitektur",
  Platforms: "Platform",
  Quality: "Kualitas",
  "104 tests": "104 tes",
  "Server time, not the phone's clock": "Jam server, bukan jam ponsel",
  "Timestamps come from the server, so changing the device clock can't move a check-in.": "Waktu presensi diambil dari server, jadi mengubah jam perangkat tidak bisa menggeser presensi.",
  "Refuse fake GPS": "Tolak fake GPS",
  "Mock-location and spoofing attempts are detected and blocked, so a check-in means the person was really there.":
    "Upaya mock location dan pemalsuan lokasi dideteksi dan diblokir, jadi presensi berarti pegawainya benar-benar ada di sana.",
  "Let Crashlytics set the priorities": "Biarkan Crashlytics menentukan prioritas",
  "**Crashlytics** ranks every crash by how many people it hits. The top one, a Retry button on the location dialog that did nothing, reached up to 64 users on version 1.0.8. Version 1.0.9 fixed the top four.":
    "**Crashlytics** mengurutkan setiap crash berdasarkan jumlah orang yang terdampak. Yang teratas, tombol Retry di dialog lokasi yang tidak berfungsi, dialami hingga 64 pengguna di versi 1.0.8. Versi 1.0.9 memperbaiki empat teratas.",
  "A rare camera crash on Android 13, seen by 2 users, waits for a later release.": "Crash kamera yang jarang terjadi di Android 13, dialami 2 pengguna, menunggu rilis berikutnya.",
  "Clean Architecture with BLoC": "Clean Architecture dengan BLoC",
  "Each feature splits **data, domain and presentation**, and every call returns a result or a typed failure, so the attendance rules are tested without a device: **104 tests**, BLoCs included.":
    "Setiap fitur dipisah menjadi **data, domain, dan presentation**, dan setiap pemanggilan mengembalikan hasil atau kegagalan bertipe, sehingga aturan presensi diuji tanpa perangkat: **104 tes**, termasuk BLoC.",
  "A bounded layout on tablets": "Tata letak yang dibatasi di tablet",
  "On an **iPad**, content stops at a readable width instead of stretching edge to edge, and system text size is capped at 1.3× so large fonts don't break the layout.":
    "Di **iPad**, konten berhenti di lebar yang nyaman dibaca alih-alih melebar dari tepi ke tepi, dan ukuran teks sistem dibatasi 1,3× agar huruf besar tidak merusak tata letak.",
  "The home screen on a tablet: the same cards as on the phone, held to a readable width in the middle of the screen":
    "Layar beranda di tablet: kartu yang sama seperti di ponsel, dijaga pada lebar yang nyaman dibaca di tengah layar",
  "The same home screen on a phone and a tablet, from one codebase": "Layar beranda yang sama di ponsel dan tablet, dari satu codebase",
  "Check-in screen: the work unit, today's check-in time and the latest allowed time, and the button to take a photo and check in":
    "Layar presensi: unit kerja, jam masuk hari ini dan batas waktu terakhir, serta tombol untuk mengambil foto dan presensi",
  "Today's schedule": "Jadwal hari ini",
  "Check-in camera with a frame to line up the face": "Kamera presensi dengan bingkai untuk memosisikan wajah",
  "Selfie at check-in": "Swafoto saat presensi",
  "Check-in successful, with the recorded check-in time": "Presensi berhasil, dengan jam masuk yang tercatat",
  Recorded: "Tercatat",
  "Check-in refused: the phone is 248 metres outside the office radius": "Presensi ditolak: ponsel berada 248 meter di luar radius kantor",
  "Refused outside the radius": "Ditolak di luar radius",
  "Attendance detail: check-in and check-out times, the photo taken at each, and where each was recorded":
    "Detail presensi: jam masuk dan jam pulang, foto yang diambil di masing-masing, dan lokasi pencatatannya",
  "Photos and places on record": "Foto dan lokasi tercatat",
  "Leave request form: leave type, dates, reason and a required supporting document": "Formulir pengajuan cuti: jenis cuti, tanggal, alasan, dan dokumen pendukung yang wajib",
  "Leave with a document": "Cuti dengan dokumen",
  "Attendance is now recorded on the day, where people actually work, with lateness counted **to the minute**, and bonus cuts follow that record.":
    "Kini presensi tercatat di hari itu juga, di tempat pegawai benar-benar bekerja, dengan keterlambatan dihitung **sampai ke menit**, dan potongan tunjangan mengikuti catatan itu.",
  "4.5★": "4,5★",
  "on Google Play, from 28 ratings": "di Google Play, dari 28 penilaian",
  "99.89%": "99,89%",
  "crash-free sessions on Android": "sesi bebas crash di Android",
  "devices from one codebase: Android, iPhone and iPad": "perangkat dari satu codebase: Android, iPhone, dan iPad",

  /* ---- Alindo ---- */
  "Redesigned an IT company's website so visitors see what it does from the first screen.":
    "Mendesain ulang situs perusahaan IT agar pengunjung langsung tahu apa yang dikerjakannya sejak layar pertama.",
  "A redesign of the company website for Alindo, an IT company offering six services and six products, from web and mobile apps to AI and cloud. I worked alone, from UX and visual design in Figma to the HTML, Tailwind and JavaScript build.":
    "Desain ulang situs perusahaan Alindo, perusahaan IT dengan enam layanan dan enam produk, dari aplikasi web dan mobile hingga AI dan cloud. Saya mengerjakannya sendiri, dari desain UX dan visual di Figma hingga build HTML, Tailwind, dan JavaScript.",
  "Alindo company website, homepage": "Situs perusahaan Alindo, halaman beranda",
  "Alindo · HTML and Tailwind": "Alindo · HTML dan Tailwind",
  "Alindo homepage: the headline “Engineering Digital Solutions for a Better Tomorrow” above four reasons to choose Alindo":
    "Beranda Alindo: judul “Engineering Digital Solutions for a Better Tomorrow” di atas empat alasan memilih Alindo",
  "Alindo offers six services and six products, from web and mobile apps to AI, cloud and cyber security. The website had to explain all of that to a first-time visitor, give every service and product its own page, show the clients and partners behind it, and lead to a project enquiry.":
    "Alindo menawarkan enam layanan dan enam produk, dari aplikasi web dan mobile hingga AI, cloud, dan keamanan siber. Situsnya harus menjelaskan semua itu kepada pengunjung baru, memberi setiap layanan dan produk halamannya sendiri, menampilkan klien dan mitra di baliknya, dan mengarahkan ke permintaan proyek.",
  "I worked alone, from UX and visual design in Figma to slicing the design and building it in HTML, CSS and JavaScript.":
    "Saya mengerjakannya sendiri, dari desain UX dan visual di Figma hingga slicing desain dan membangunnya dengan HTML, CSS, dan JavaScript.",
  "Site map and wireframes for every page": "Peta situs dan wireframe untuk setiap halaman",
  "Visual design in Figma, in the brand's navy and orange": "Desain visual di Figma, dengan warna navy dan oranye milik brand",
  "A page for each of the six services and six products, plus about, contact and the portfolio":
    "Satu halaman untuk setiap layanan dan produk (enam dan enam), ditambah halaman tentang, kontak, dan portofolio",
  "Slicing the design into assets: logo, icons and illustrations": "Slicing desain menjadi aset: logo, ikon, dan ilustrasi",
  "Responsive HTML with Tailwind CSS, from phone to desktop": "HTML responsif dengan Tailwind CSS, dari ponsel hingga desktop",
  "A mega menu for the six products, a mobile menu and a navbar that changes on scroll, in plain JavaScript":
    "Mega menu untuk enam produk, menu mobile, dan navbar yang berubah saat di-scroll, dengan JavaScript murni",
  "Scroll animations with GSAP and ScrollTrigger": "Animasi scroll dengan GSAP dan ScrollTrigger",
  "Labelled sections and menus for screen readers, and lazy-loaded images": "Bagian dan menu berlabel untuk pembaca layar, serta gambar yang dimuat secara lazy",
  Structure: "Struktur",
  "Mapped the site around Alindo's offer: a homepage that runs from why choose us through the six services, clients, partners and technology alliance to a call to start a project, then a page for each service and product.":
    "Menyusun peta situs berdasarkan penawaran Alindo: beranda yang mengalir dari alasan memilih Alindo, enam layanan, klien, mitra, dan aliansi teknologi, hingga ajakan memulai proyek, lalu satu halaman untuk setiap layanan dan produk.",
  "Designed every page in Figma in the brand's navy and orange, with the Outfit typeface.": "Mendesain setiap halaman di Figma dengan warna navy dan oranye milik brand, memakai typeface Outfit.",
  Build: "Pengembangan",
  "Sliced the design into HTML with Tailwind, wrote the interactions in plain JavaScript and the motion with GSAP, with Claude as an AI assistant.":
    "Melakukan slicing desain ke HTML dengan Tailwind, menulis interaksinya dengan JavaScript murni dan animasinya dengan GSAP, dibantu Claude sebagai asisten AI.",
  "One message above the fold": "Satu pesan di layar pertama",
  "The headline, both next steps (start a project, see the products) and four reasons to choose Alindo all fit on the first screen, so a visitor knows what the company does without scrolling.":
    "Judul, kedua langkah berikutnya (mulai proyek, lihat produk), dan empat alasan memilih Alindo muat di layar pertama, jadi pengunjung tahu apa yang dikerjakan perusahaan tanpa perlu scroll.",
  "Plain HTML and Tailwind, no framework": "HTML murni dan Tailwind, tanpa framework",
  "Static pages with no build step, so the site can be hosted anywhere and handed over as files.": "Halaman statis tanpa langkah build, jadi situsnya bisa di-hosting di mana saja dan diserahkan dalam bentuk file.",
  "Tailwind's CDN script builds the styles in the browser on every visit. A compiled CSS file would load faster.":
    "Skrip CDN Tailwind menyusun style di browser setiap kali halaman dibuka. File CSS yang sudah dikompilasi akan dimuat lebih cepat.",
  "One shared script for the site chrome": "Satu skrip bersama untuk kerangka situs",
  "The navbar, mobile menu and mega menu live in one file that every page loads, while each page loads only its own animations.":
    "Navbar, menu mobile, dan mega menu ada di satu file yang dimuat semua halaman, sementara setiap halaman hanya memuat animasinya sendiri.",
  "Motion that follows the scroll": "Animasi yang mengikuti scroll",
  "GSAP's ScrollTrigger brings each section in as it reaches the screen: the reasons to choose Alindo, a split reveal for About, a dark reveal for the services and a scatter for the client logos.":
    "ScrollTrigger dari GSAP memunculkan setiap bagian saat masuk ke layar: alasan memilih Alindo, split reveal untuk About, dark reveal untuk layanan, dan efek scatter untuk logo klien.",
  "Lighthouse performance, desktop": "Performa Lighthouse, desktop",
  Performance: "Performa",
  Accessibility: "Aksesibilitas",
  "Best Practices": "Praktik Terbaik",
  "out of 100": "dari 100",

  /* ---- Malinau ---- */
  "Modernised a regency's official portal, from one screen of icon links to a home for its services, news and announcements.":
    "Memodernisasi portal resmi sebuah kabupaten, dari satu layar ikon tautan menjadi rumah bagi layanan, berita, dan pengumumannya.",
  "A new official portal for Malinau Regency in North Kalimantan, in Indonesian and English. It replaced a single screen of icon links with a site for public services, news, announcements, events and documents, in the brand colours the regency asked for, with Dayak patterns through the design.":
    "Portal resmi baru untuk Kabupaten Malinau di Kalimantan Utara, dalam bahasa Indonesia dan Inggris. Portal ini menggantikan satu layar berisi ikon tautan dengan situs untuk layanan publik, berita, pengumuman, kegiatan, dan dokumen, dalam warna brand yang diminta kabupaten, dengan motif Dayak di seluruh desainnya.",
  "public services linked from the homepage": "layanan publik yang ditautkan dari beranda",
  "Malinau Regency Portal, homepage": "Portal Kabupaten Malinau, halaman beranda",
  "Malinau Regency Portal · Next.js": "Portal Kabupaten Malinau · Next.js",
  "Malinau Regency Portal homepage: “Welcome to Malinau Regency Portal” over a photo of a man in Dayak ceremonial dress, above the four values Indah, Tertib, Makmur and Unggul":
    "Beranda Portal Kabupaten Malinau: “Welcome to Malinau Regency Portal” di atas foto seorang pria berpakaian adat Dayak, di atas empat nilai Indah, Tertib, Makmur, dan Unggul",
  "Malinau Regency's old homepage was a single screen of eleven icon links over a photo. In February 2025 one of them still pointed to COVID-19 information, and services, news and data each sat behind an icon of its own.":
    "Beranda lama Kabupaten Malinau hanya satu layar berisi sebelas ikon tautan di atas sebuah foto. Pada Februari 2025 salah satunya masih mengarah ke informasi COVID-19, dan layanan, berita, serta data masing-masing ada di balik ikonnya sendiri.",
  "The aim was to modernise it: one portal where residents find public services, news and announcements, in the brand colours the regency asked for, and recognisably Malinau's.":
    "Tujuannya memodernisasi portal itu: satu portal tempat warga menemukan layanan publik, berita, dan pengumuman, dalam warna brand yang diminta kabupaten, dan langsung terasa khas Malinau.",
  "The old homepage, February 2025": "Beranda lama, Februari 2025",
  "The new portal": "Portal baru",
  "One screen of eleven icon links over a photo": "Satu layar berisi sebelas ikon tautan di atas sebuah foto",
  "A full homepage: main services first, then news, announcements, gallery and video":
    "Beranda lengkap: layanan utama lebih dulu, lalu berita, pengumuman, galeri, dan video",
  "Each service behind its own icon": "Setiap layanan di balik ikonnya sendiri",
  "**13 public services** in one grid, the main ones in a carousel under the hero":
    "**13 layanan publik** dalam satu grid, layanan utamanya dalam carousel di bawah hero",
  "A COVID-19 link still on the front page in 2025": "Tautan COVID-19 masih ada di halaman depan pada 2025",
  "Latest announcements with their dates and documents": "Pengumuman terbaru lengkap dengan tanggal dan dokumennya",
  "The old Malinau homepage: eleven icon links, among them Informasi Covid-19, over a photo of Dayak dancers":
    "Beranda lama Malinau: sebelas ikon tautan, di antaranya Informasi Covid-19, di atas foto penari Dayak",
  "Before: malinau.go.id in February 2025 (Wayback Machine)": "Sebelum: malinau.go.id pada Februari 2025 (Wayback Machine)",
  "The new Malinau Regency Portal homepage": "Beranda baru Portal Kabupaten Malinau",
  "After: the new portal": "Sesudah: portal baru",
  "Indonesian and English versions, switched from the header": "Versi bahasa Indonesia dan Inggris, dipilih dari header",
  "Pages for the profile, news, events, announcements and the document repository":
    "Halaman profil, berita, kegiatan, pengumuman, dan repositori dokumen",
  "The brand colours the regency asked for": "Warna brand yang diminta kabupaten",
  "Navy **#003466** and orange **#FE7700** are set once as brand colours and carry the section titles, the panels and the main buttons, so every page reads as the regency's.":
    "Navy **#003466** dan oranye **#FE7700** ditetapkan sekali sebagai warna brand dan dipakai untuk judul bagian, panel, dan tombol utama, sehingga setiap halaman terasa milik kabupaten.",
  "Dayak patterns, used with restraint": "Motif Dayak, dipakai secukupnya",
  "Dayak ornaments frame the main services, sit in the corners of the regent's welcome and the announcements, and open the footer as a coloured band, so the portal looks like Malinau without getting in the way of the content.":
    "Ornamen Dayak membingkai layanan utama, mengisi sudut sambutan bupati dan pengumuman, serta membuka footer sebagai pita berwarna, sehingga portal terasa khas Malinau tanpa mengganggu konten.",
  "Services before news": "Layanan sebelum berita",
  "The main services sit straight under the hero, so someone who came for a service reaches it without scrolling past the latest news.":
    "Layanan utama berada tepat di bawah hero, sehingga orang yang datang untuk sebuah layanan langsung menemukannya tanpa melewati berita terbaru.",
  "Two languages": "Dua bahasa",
  "Every visitor can switch between Indonesian and English from the header.": "Setiap pengunjung bisa beralih antara bahasa Indonesia dan Inggris dari header.",
  "Main Services on the portal: Dayak ornaments in both top corners, the title in navy, the orange SAGET button in the header":
    "Layanan Utama di portal: ornamen Dayak di kedua sudut atas, judul berwarna navy, tombol SAGET oranye di header",
  "Dayak ornaments frame the main services; navy titles, the orange button in the header.":
    "Ornamen Dayak membingkai layanan utama; judul navy, tombol oranye di header.",
  "The portal's footer, opened by a band of Dayak pattern in yellow, teal and grey": "Footer portal, dibuka oleh pita motif Dayak berwarna kuning, toska, dan abu-abu",
  "A band of Dayak pattern opens the footer.": "Pita motif Dayak membuka footer.",
  "Visit the live site": "Kunjungi situsnya",
  "Brand and pattern": "Brand dan motif",
  "I was the front-end developer: I built what residents see and use, in Next.js, from the homepage to the news, events and document pages.":
    "Saya front-end developer-nya: saya membangun semua yang dilihat dan dipakai warga dengan Next.js, dari beranda hingga halaman berita, kegiatan, dan dokumen.",
  "The homepage in Next.js: main services first, then news, announcements, gallery and video":
    "Beranda dengan Next.js: layanan utama lebih dulu, lalu berita, pengumuman, galeri, dan video",
  "The regency's navy and orange set once as brand colours, and the Dayak ornaments placed in the layout":
    "Navy dan oranye milik kabupaten ditetapkan sekali sebagai warna brand, dan ornamen Dayak ditempatkan di layout",
  "Responsive layouts with Tailwind CSS, from phone to desktop": "Layout responsif dengan Tailwind CSS, dari ponsel hingga desktop",
  "Built the homepage so the main services sit straight under the hero, before news, announcements, the gallery and video.":
    "Membangun beranda sehingga layanan utama berada tepat di bawah hero, sebelum berita, pengumuman, galeri, dan video.",
  "Set the regency's navy and orange once as brand colours and placed the Dayak ornaments where they frame content without competing with it.":
    "Menetapkan navy dan oranye milik kabupaten sekali sebagai warna brand dan menempatkan ornamen Dayak di tempat yang membingkai konten tanpa bersaing dengannya.",
  "Languages and content": "Bahasa dan konten",
  "Indonesian and English routes in Next.js; photos and documents load from the regency's own CDN.":
    "Rute bahasa Indonesia dan Inggris di Next.js; foto dan dokumen dimuat dari CDN milik kabupaten sendiri.",
  "Live since 2025 at malinau.go.id, it's where the regency now publishes its news, announcements and documents, in Indonesian and English, with its services one click from the homepage.":
    "Aktif sejak 2025 di malinau.go.id, portal ini kini menjadi tempat kabupaten menerbitkan berita, pengumuman, dan dokumennya, dalam bahasa Indonesia dan Inggris, dengan layanannya satu klik dari beranda.",
  "Brand navy": "Navy brand",
  "Brand orange": "Oranye brand",

  /* ---- Case study headings ---- */
  "All work": "Semua karya",
  "The problem": "Masalahnya",
  "Before and after": "Sebelum dan sesudah",
  "My role": "Peran saya",
  Screens: "Tampilan layar",
  "Get the app": "Dapatkan aplikasinya",
  Download: "Unduh",
  "the App Store": "App Store",
  Process: "Proses",
  "Key decisions": "Keputusan penting",
  "Trade-off": "Konsekuensinya",
  Result: "Hasil",
  Links: "Tautan",
  "Next project": "Proyek berikutnya",
  "Case study": "Studi kasus",
  "{platforms} case study": "Studi kasus {platforms}",

  /* ---- How I work ---- */
  "How I work": "Cara saya bekerja",
  "From First Sketch to Live App.": "Dari Sketsa Pertama hingga Aplikasi Live.",
  "No hand-off between designer and developer: the person you brief is the person who ships it.":
    "Tanpa serah terima antara desainer dan developer: orang yang Anda beri arahan adalah orang yang merilisnya.",
  "Start a project": "Mulai proyek",
  "See my work": "Lihat karya saya",
  Step: "Langkah",
  Discover: "Riset",
  "A call about your users, your goals and your deadline. You get a written scope before any work starts.":
    "Diskusi tentang pengguna, tujuan, dan tenggat Anda. Anda menerima ruang lingkup tertulis sebelum pekerjaan dimulai.",
  "Wireframes first, then Figma screens built on a design system, so you can click through the app before any code exists.":
    "Wireframe dulu, lalu layar Figma yang dibangun di atas design system, jadi Anda bisa mencoba alur aplikasinya sebelum ada satu baris kode pun.",
  "Flutter for mobile, React and Next.js for the web, built from the same design tokens, with test builds along the way.":
    "Flutter untuk mobile, React dan Next.js untuk web, dibangun dari design token yang sama, dengan build uji coba di sepanjang jalan.",
  Launch: "Rilis",
  "Testing on real devices, release to the stores or the server, and support after go-live.": "Pengujian di perangkat sungguhan, rilis ke store atau server, dan dukungan setelah live.",

  /* ---- About ---- */
  "From Design to Production, Under One Roof.": "Dari Desain hingga Produksi, dalam Satu Atap.",
  "Juliansyah, smiling, in a green batik shirt against an orange background": "Juliansyah tersenyum, mengenakan kemeja batik hijau dengan latar oranye",
  "Find me online": "Temukan saya di internet",
  "Who I am": "Tentang saya",
  "A designer who codes. I design apps, then build them myself, for mobile and the web.":
    "Desainer yang juga menulis kode. Saya merancang aplikasi, lalu membangunnya sendiri, untuk mobile dan web.",
  "Cross-platform mobile apps": "Aplikasi mobile lintas platform",
  "One codebase for Android and iOS, on an architecture your team can keep extending.": "Satu codebase untuk Android dan iOS, dengan arsitektur yang bisa terus dikembangkan tim Anda.",
  "UI/UX and design systems": "UI/UX dan design system",
  "Flows, wireframes and prototypes, plus the tokens and components that keep design and code in sync.":
    "Alur, wireframe, dan prototipe, ditambah token dan komponen yang menjaga desain dan kode tetap selaras.",
  "Type-safe web apps": "Aplikasi web type-safe",
  "Fast, accessible sites and web apps, built straight from the design with no hand-off gap.":
    "Situs dan aplikasi web yang cepat dan aksesibel, dibangun langsung dari desainnya tanpa celah serah terima.",
  "Motion and interaction": "Animasi dan interaksi",
  "Transitions and micro-interactions that explain what just happened.": "Transisi dan micro-interaction yang menjelaskan apa yang baru saja terjadi.",
  "Flutter animations": "Animasi Flutter",
  "Performance and accessibility": "Performa dan aksesibilitas",
  "Core Web Vitals budgets and WCAG AA from the first commit, checked before launch.": "Target Core Web Vitals dan WCAG AA sejak commit pertama, diperiksa sebelum rilis.",

  /* ---- Playground ---- */
  "Small experiments, built for fun.": "Eksperimen kecil, dibuat untuk bersenang-senang.",
  "Motion studies and interface ideas I build between projects. Go ahead and play.": "Studi animasi dan ide antarmuka yang saya buat di sela proyek. Silakan dicoba.",
  Open: "Buka",
  "Load experiment": "Muat eksperimen",
  Source: "Kode sumber",

  /* ---- Kind words ---- */
  "Kind words": "Kata mereka",
  "Trusted by the Teams I've Built For.": "Dipercaya oleh Tim yang Pernah Bekerja dengan Saya.",
  "Clients on what working together was like, quoted with their permission.": "Klien bercerita tentang pengalaman bekerja sama, dikutip dengan izin mereka.",

  /* ---- Contact ---- */
  "Tell me what you're building.": "Ceritakan apa yang sedang Anda bangun.",
  "One message is enough to start: what you're making, who it's for and when you need it.":
    "Satu pesan sudah cukup untuk memulai: apa yang Anda buat, untuk siapa, dan kapan Anda membutuhkannya.",
  "Project enquiry via your portfolio": "Pertanyaan proyek dari portofolio Anda",
  "Hi Juliansyah,\n\nWhat I'm building:\n\nWho it's for:\n\nWhen I need it:\n\n": "Halo Juliansyah,\n\nYang sedang saya bangun:\n\nUntuk siapa:\n\nKapan saya membutuhkannya:\n\n",
  "Copy email address": "Salin alamat email",
  Copy: "Salin",
  Copied: "Tersalin",
  "Email address copied": "Alamat email tersalin",
  "Address selected. Copy it from the menu.": "Alamat sudah dipilih. Salin dari menu.",
  "Address selected. Press ⌘C or Ctrl+C.": "Alamat sudah dipilih. Tekan ⌘C atau Ctrl+C.",
  "WhatsApp me": "Chat via WhatsApp",
  "Chat on WhatsApp": "Chat lewat WhatsApp",
  "Hi Juliansyah, I found you through your portfolio.\n\nWhat I'm building:\nWho it's for:\nWhen I need it:":
    "Halo Juliansyah, saya menemukan Anda lewat portofolio Anda.\n\nYang sedang saya bangun:\nUntuk siapa:\nKapan saya membutuhkannya:",
  "Hiring for a role?": "Sedang merekrut?",
  Résumé: "CV",
  "You talk to me directly.": "Anda langsung berbicara dengan saya.",
  Availability: "Ketersediaan",
  "Taking new projects now · open to remote work": "Menerima proyek baru · terbuka untuk kerja remote",
  "What happens next": "Langkah selanjutnya",
  "You send a few lines by email or WhatsApp, in English or Bahasa Indonesia.": "Anda mengirim beberapa kalimat lewat email atau WhatsApp, dalam bahasa Inggris atau Bahasa Indonesia.",
  "I reply with my questions {reply}.": "Saya membalas dengan pertanyaan saya {reply}.",
  "A short call, then a written scope before any work starts.": "Diskusi singkat, lalu ruang lingkup tertulis sebelum pekerjaan dimulai.",
  "within one working day": "dalam satu hari kerja",
  "Time zone": "Zona waktu",

  /* ---- Footer ---- */
  "About me": "Tentang saya",
  "View my résumé": "Lihat CV saya",
  "PDF on Google Drive": "PDF di Google Drive",
  "View code on": "Lihat kode di",
  "Email me at": "Kirim email ke",
  "Last updated": "Terakhir diperbarui",
  "Built with Next.js, React Three Fiber and GSAP. The particle portrait is generated from a photo of me.":
    "Dibangun dengan Next.js, React Three Fiber, dan GSAP. Potret partikelnya dibuat dari foto saya.",
  "All rights reserved.": "Hak cipta dilindungi.",
  "Visits are counted with Google Analytics. No ads, no cross-site tracking.": "Kunjungan dihitung dengan Google Analytics. Tanpa iklan, tanpa pelacakan lintas situs.",
  "Opt out": "Nonaktifkan",

  /* ---- Interface ---- */
  "Skip to main content": "Langsung ke konten utama",
  "Juliansyah, home": "Juliansyah, beranda",
  "Play video": "Putar video",
  "Pause video": "Jeda video",
};

/** Lines that read the same in Indonesian (tools, product names), so the check doesn't ask for them. */
export const unchanged: string[] = [
  "Pangkalpinang, Indonesia",
  "Pangkalpinang, Bangka Belitung",
  "Pangkalpinang, Indonesia · UTC+7",
  "GitHub",
  "LinkedIn",
  "Dribbble",
  "Email",
  "Flutter developer · Front-end developer · UI/UX designer",
  "Flutter · Front-end · UI/UX",
  "Moondance Design System",
  "Analytics",
  "Hot",
  "AI",
  "12K+",
  "Web, UI/UX & mobile",
  "Platform",
  "Presensi PKP",
  "Presensi PKP · Flutter",
  "PKP Smart",
  "PKP Smart · Flutter",
  "PKP SMART Pangkalpinang",
  "Google Play",
  "Tools",
  // Tools and stack
  "Hive",
  "GitLab CI",
  "Codemagic",
  "Flutter",
  "Dart",
  "BLoC",
  "Riverpod",
  "Firebase",
  "Figma",
  "Prototyping",
  "Design tokens",
  "Component libraries",
  "React",
  "Next.js",
  "TypeScript",
  "GSAP",
  "Rive",
  "Lighthouse",
  "Front end",
  "Front-end developer",
  "UI UX | Front End",
  "Layout",
  "Tailwind CSS",
  "shadcn/ui",
  "SEO",
  "desktop",
  "mobile",
  "Core Web Vitals",
  "WCAG AA",
  "Clean Architecture",
  "GetIt",
  "Dio",
  "GoRouter",
  "Crashlytics",
  "Performance Monitoring",
  "Cloud Messaging",
  "Android",
  "iOS",
  "iPadOS",
  "bloc_test",
  "Codemagic CI",
];

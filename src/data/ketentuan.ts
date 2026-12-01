// Copy for the Syarat dan Ketentuan page (/syarat-ketentuan/, /en/syarat-ketentuan/).
// Register: formal legal drafting (Pasal and ayat in Indonesian, Clause and paragraph in English),
// at Bryan's request (2 Dec 2026). Do not simplify it into plain language.
// Each section body is HTML. `<ol class='ayat'>` renders as (1), (2), …; `<ol type='a'>` as a., b., ….
// Placeholders filled in by KetentuanPage.astro:
//   {email}        the main contact mailbox (MAIN_EMAIL)
//   {url:<path>}   an internal link in the page's language, e.g. {url:kontak/}
// The privacy clause describes only what the site really does (see BaseLayout.astro for
// Google Analytics and Google Fonts, ProdukPage.astro for the YouTube player, Header.astro for
// sessionStorage, PublikasiPage.astro for the in-browser search). If you add a form, a tracker
// or a new embed, update Pasal 7 and Pasal 8 too.
// Keep the Indonesian and English versions in step, and change `updated` on every edit.

export interface Section { id: string; /** HTML allowed (for <em>). */ title: string; body: string }
export interface Terms {
  title: string;
  intro: string;
  updatedLabel: string;
  updated: string;
  sectionLabel: string;
  summaryTitle: string;
  summary: string[];
  tocTitle: string;
  expandAll: string;
  collapseAll: string;
  sections: Section[];
}

const id: Terms = {
  title: 'Syarat dan Ketentuan',
  intro: 'Syarat dan Ketentuan ini mengatur akses dan penggunaan Situs Lexin, Konten yang dimuat di dalamnya, serta Produk Turunan yang dihasilkan dari kegiatan riset Lexin. Kebijakan Privasi diatur dalam Pasal 7.',
  updatedLabel: 'Terakhir diperbarui',
  updated: '2 Desember 2026',
  sectionLabel: 'Pasal',
  summaryTitle: 'Ikhtisar',
  summary: [
    'Seluruh Konten Situs dan setiap keluaran Klaussa, FiskalLink, LexID, maupun Produk Turunan Lexin lainnya <strong>bukan merupakan nasihat hukum</strong> dan tidak menimbulkan hubungan antara advokat dan klien (Pasal 2 dan Pasal 3).',
    'Seluruh Konten dilindungi <strong>hak kekayaan intelektual</strong> yang dipegang oleh Lexin dan Universitas Indonesia, kecuali materi milik pihak ketiga sebagaimana dimaksud dalam Pasal 4 ayat (3).',
    'Pengguna <strong>dilarang menggandakan</strong> Konten dalam bentuk dan dengan cara apa pun tanpa persetujuan tertulis Lexin, termasuk mencerminkan Situs, mengambil Konten secara otomatis, dan menggunakan Konten untuk melatih model kecerdasan artifisial (Pasal 5).',
    'Situs tidak menyediakan akun maupun formulir isian. Lexin memproses Data Pribadi sebatas yang diperlukan, sebagaimana diatur dalam Kebijakan Privasi (Pasal 7).',
    'Ikhtisar ini disediakan semata-mata untuk memudahkan pembacaan dan tidak mengikat. Ketentuan yang mengikat adalah ketentuan dalam Pasal 1 sampai dengan Pasal 18.',
  ],
  tocTitle: 'Daftar isi',
  expandAll: 'Buka semua',
  collapseAll: 'Tutup semua',
  sections: [
    {
      id: 'tentang',
      title: 'Ketentuan Umum',
      body: `
<ol class='ayat'>
<li>Situs web <a href='https://lexin.cs.ui.ac.id'>lexin.cs.ui.ac.id</a>, yang selanjutnya disebut “Situs”, dikelola oleh Lexin, Pusat Informatika Hukum, Fakultas Ilmu Komputer, Universitas Indonesia, yang berkedudukan di Kampus UI Depok, Depok, Jawa Barat 16424.</li>
<li>Lexin merupakan unit di lingkungan Fakultas Ilmu Komputer Universitas Indonesia dan bukan merupakan badan hukum tersendiri. Dalam Syarat dan Ketentuan ini, istilah “Lexin” atau “Kami” mencakup Lexin beserta Universitas Indonesia selaku institusi induknya.</li>
<li>Dalam Syarat dan Ketentuan ini, yang dimaksud dengan:
<ol type='a'>
<li>“Syarat dan Ketentuan” adalah keseluruhan ketentuan yang dimuat dalam halaman ini, termasuk Kebijakan Privasi sebagaimana diatur dalam Pasal 7, beserta segala perubahannya;</li>
<li>“Konten” adalah segala materi yang dimuat, ditampilkan, atau disediakan melalui Situs, termasuk namun tidak terbatas pada teks, artikel Wawasan, profil anggota, daftar publikasi, uraian riset dan produk, foto, video, grafik, ikon, logo, desain visual, susunan halaman, serta kode sumber Situs;</li>
<li>“Produk Turunan” adalah setiap produk, prototipe, demo, model, <em>dataset</em>, perangkat lunak, kajian, <em>policy brief</em>, materi pelatihan, dan bahan presentasi yang dihasilkan dari atau dikembangkan berdasarkan kegiatan riset Lexin, termasuk namun tidak terbatas pada Klaussa, FiskalLink, dan LexID;</li>
<li>“Pengguna” adalah setiap orang perseorangan, badan hukum, instansi, atau pihak lain yang mengakses dan/atau menggunakan Situs; dan</li>
<li>“Data Pribadi” dan “Subjek Data Pribadi” memiliki pengertian sebagaimana dimaksud dalam UU PDP.</li>
</ol></li>
<li>Dengan mengakses dan/atau menggunakan Situs, Pengguna dianggap telah membaca, memahami, dan menyetujui untuk tunduk serta terikat pada Syarat dan Ketentuan ini. Pengguna yang tidak menyetujui Syarat dan Ketentuan ini wajib segera menghentikan akses dan penggunaan Situs.</li>
<li>Syarat dan Ketentuan ini disusun dengan mengacu pada peraturan perundang-undangan Republik Indonesia, antara lain Undang-Undang Nomor 28 Tahun 2014 tentang Hak Cipta (“UU Hak Cipta”), Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (“UU PDP”), serta Undang-Undang Nomor 11 Tahun 2008 tentang Informasi dan Transaksi Elektronik sebagaimana telah beberapa kali diubah, terakhir dengan Undang-Undang Nomor 1 Tahun 2024 (“UU ITE”).</li>
</ol>`,
    },
    {
      id: 'bukan-nasihat-hukum',
      title: 'Penafian Nasihat Hukum',
      body: `
<ol class='ayat'>
<li>Seluruh Konten disediakan semata-mata sebagai informasi umum untuk kepentingan pendidikan dan penelitian. Dalam keadaan apa pun, Konten tidak dapat ditafsirkan sebagai nasihat hukum, pendapat hukum (<em>legal opinion</em>), maupun jasa hukum sebagaimana dimaksud dalam Undang-Undang Nomor 18 Tahun 2003 tentang Advokat.</li>
<li>Akses terhadap Situs, pembacaan Konten, pengiriman surat elektronik kepada Lexin, maupun penggunaan Produk Turunan <strong>tidak menimbulkan hubungan antara advokat dan klien</strong> antara Pengguna dengan Lexin, Universitas Indonesia, atau anggota Lexin mana pun.</li>
<li>Mengingat sifat hukum yang senantiasa berkembang, Konten dapat tidak lengkap, tidak mutakhir, atau mengandung kekeliruan. Setiap artikel mencerminkan keadaan hukum pada tanggal penerbitannya, dan Lexin tidak berkewajiban untuk memperbaruinya.</li>
<li>Pandangan yang dikemukakan oleh anggota Lexin dalam artikel, publikasi, presentasi, wawancara, atau kegiatan merupakan pandangan akademik pribadi yang bersangkutan dan tidak mencerminkan sikap resmi Universitas Indonesia maupun Fakultas Ilmu Komputer.</li>
<li>Setiap tindakan hukum yang diambil, ditunda, atau diurungkan oleh Pengguna semata-mata berdasarkan Konten sepenuhnya menjadi risiko dan tanggung jawab Pengguna. Untuk permasalahan hukum yang bersifat konkret, Pengguna wajib berkonsultasi dengan advokat atau profesional hukum yang berwenang.</li>
<li>Dalam hal terdapat perbedaan antara kutipan peraturan perundang-undangan, putusan pengadilan, atau dokumen resmi dalam Konten dengan naskah resminya, yang berlaku adalah naskah resmi yang diterbitkan oleh instansi yang berwenang, antara lain Lembaran Negara Republik Indonesia, Berita Negara Republik Indonesia, Jaringan Dokumentasi dan Informasi Hukum (JDIH), atau Direktori Putusan Mahkamah Agung Republik Indonesia.</li>
</ol>`,
    },
    {
      id: 'produk-turunan',
      title: 'Produk Turunan dan Keluaran Kecerdasan Artifisial',
      body: `
<ol class='ayat'>
<li>Ketentuan sebagaimana dimaksud dalam Pasal 2 berlaku pula secara <em>mutatis mutandis</em> terhadap seluruh Produk Turunan. Keluaran Klaussa, FiskalLink, LexID, serta model, prototipe, dan demo Lexin, dalam bentuk apa pun, termasuk namun tidak terbatas pada jawaban, ringkasan, analisis regulasi, telaah dokumen, klasifikasi atau prediksi putusan, atribusi anggaran, dan rekomendasi, <strong>bukan merupakan nasihat hukum</strong>.</li>
<li>Pengguna mengakui dan menyadari bahwa Produk Turunan yang memanfaatkan kecerdasan artifisial (<em>artificial intelligence</em>) dapat menghasilkan keluaran yang keliru, antara lain kesalahan pengutipan pasal, rujukan terhadap peraturan yang telah dicabut atau dinyatakan tidak berlaku, pengabaian terhadap ketentuan pengecualian, atau penarikan kesimpulan yang tidak didukung oleh sumbernya.</li>
<li>Sehubungan dengan ketentuan sebagaimana dimaksud pada ayat (2), Pengguna wajib:
<ol type='a'>
<li>memverifikasi setiap keluaran terhadap sumber hukum primer sebelum menggunakannya;</li>
<li>menanggung sendiri segala keputusan yang diambil berdasarkan keluaran tersebut beserta seluruh akibat hukumnya; dan</li>
<li>tidak menjadikan keluaran tersebut sebagai satu-satunya dasar bagi keputusan yang menimbulkan akibat hukum, akibat keuangan, atau yang memengaruhi hak pihak lain.</li>
</ol></li>
<li>Klaussa, FiskalLink, dan Produk Turunan lain yang diselenggarakan sebagai layanan tersendiri tunduk pada syarat penggunaan dan kebijakan privasinya masing-masing. Dalam hal terdapat pertentangan, syarat penggunaan produk yang bersangkutan berlaku terhadap penggunaan produk tersebut, sedangkan Syarat dan Ketentuan ini tetap berlaku terhadap informasi mengenai produk tersebut yang dimuat dalam Situs.</li>
<li>Kajian, rekomendasi kebijakan, atau pendampingan yang diberikan Lexin kepada suatu instansi berdasarkan perjanjian tertulis tunduk pada perjanjian tersebut. Kajian demikian merupakan karya akademik dan tidak dapat dipersamakan dengan nasihat hukum yang diberikan oleh advokat.</li>
</ol>`,
    },
    {
      id: 'kekayaan-intelektual',
      title: 'Hak Kekayaan Intelektual',
      body: `
<ol class='ayat'>
<li>Seluruh Konten dilindungi oleh hak kekayaan intelektual berdasarkan peraturan perundang-undangan, antara lain UU Hak Cipta dan Undang-Undang Nomor 20 Tahun 2016 tentang Merek dan Indikasi Geografis. Kecuali dinyatakan lain secara tegas, hak tersebut dipegang oleh Lexin dan Universitas Indonesia bersama para anggota Lexin selaku pencipta Konten yang bersangkutan.</li>
<li>Hak sebagaimana dimaksud pada ayat (1) meliputi:
<ol type='a'>
<li>teks, artikel, dan uraian riset, beserta terjemahannya;</li>
<li>pemilihan, penyusunan, dan anotasi materi, termasuk kompilasi data serta ringkasan peraturan perundang-undangan atau putusan pengadilan;</li>
<li>desain visual, tata letak, grafik, ilustrasi, foto, dan video yang dibuat oleh tim Lexin;</li>
<li>kode sumber Situs, kecuali bagian yang dirilis berdasarkan lisensi terbuka; dan</li>
<li>nama “Lexin”, logo Lexin, simbol simpul Lexin, serta identitas visual Lexin lainnya.</li>
</ol></li>
<li>Materi sebagai berikut bukan merupakan milik Lexin dan tetap menjadi hak pemiliknya masing-masing:
<ol type='a'>
<li>nama, logo, dan lambang Universitas Indonesia, yang penggunaannya tunduk pada ketentuan Universitas Indonesia;</li>
<li>nama dan logo mitra, pemberi dana, serta lembaga yang ditampilkan dalam Situs, antara lain kementerian, lembaga pemerintah, perusahaan, dan program inkubasi. Nama dan logo tersebut ditampilkan semata-mata untuk menunjukkan adanya kerja sama atau pengakuan, dan tidak dapat ditafsirkan sebagai dukungan pemiliknya terhadap Konten;</li>
<li>nama dan logo Klaussa serta FiskalLink, yang dimiliki oleh pengelola produk masing-masing;</li>
<li>publikasi ilmiah yang tercantum dalam Situs, yang hak ciptanya dapat dipegang oleh penulis, penerbit, atau penyelenggara konferensi; dan</li>
<li>video dan materi lain yang dimuat dari layanan pihak ketiga, termasuk YouTube.</li>
</ol></li>
<li>Sesuai dengan Pasal 42 UU Hak Cipta, tidak ada hak cipta atas peraturan perundang-undangan dan putusan pengadilan. Namun demikian, pemilihan, penyusunan, anotasi, dan analisis yang dilakukan Lexin terhadap materi tersebut tetap dilindungi.</li>
<li>Syarat dan Ketentuan ini tidak memberikan lisensi atau hak apa pun kepada Pengguna atas Konten, selain hak yang bersifat terbatas, noneksklusif, dan tidak dapat dialihkan untuk mengakses dan membaca Konten guna keperluan pribadi yang bersifat nonkomersial, serta penggunaan yang diperkenankan sebagaimana diatur dalam Pasal 6.</li>
</ol>`,
    },
    {
      id: 'larangan',
      title: 'Larangan Penggandaan dan Penggunaan yang Dilarang',
      body: `
<ol class='ayat'>
<li>Kecuali dengan persetujuan tertulis terlebih dahulu dari Lexin, Pengguna <strong>dilarang</strong>:
<ol type='a'>
<li>menyalin, menggandakan, mengumumkan, menerbitkan ulang, mengunggah ulang, mendistribusikan, menjual, menyewakan, atau melisensikan Konten, baik sebagian maupun seluruhnya, dalam bentuk, media, dan dengan cara apa pun;</li>
<li>mencerminkan (<em>mirroring</em>) Situs atau menampilkan Situs di dalam bingkai (<em>framing</em>) situs web atau aplikasi lain;</li>
<li>membuat situs web, produk, publikasi, atau materi yang meniru tampilan, susunan, atau isi Situs, atau yang dapat menimbulkan kesan bahwa materi tersebut berasal dari atau disetujui oleh Lexin;</li>
<li>mengambil Konten secara otomatis atau dalam jumlah besar dengan sarana apa pun, termasuk <em>scraping</em>, <em>crawling</em>, <em>bot</em>, atau skrip, kecuali pengindeksan oleh mesin pencari untuk keperluan penampilan halaman Situs dalam hasil pencarian;</li>
<li>menggunakan Konten untuk melatih, menyetel (<em>fine-tuning</em>), atau mengevaluasi model kecerdasan artifisial atau <em>machine learning</em>, maupun untuk membangun <em>dataset</em>, basis pengetahuan, atau indeks <em>retrieval</em>;</li>
<li>menggunakan nama, logo, atau identitas visual Lexin maupun Universitas Indonesia dengan cara yang menyiratkan adanya kerja sama, dukungan, atau afiliasi yang tidak pernah ada;</li>
<li>menghapus, menyamarkan, atau mengubah pemberitahuan hak cipta, atribusi, keterangan kredit foto, atau keterangan sumber;</li>
<li>mengganggu keamanan, keutuhan, atau kinerja Situs, termasuk melakukan akses tanpa hak, menyebarkan perangkat lunak berbahaya, membebani <em>server</em> secara berlebihan, atau melakukan uji penetrasi tanpa izin; dan/atau</li>
<li>menggunakan Situs atau Konten untuk perbuatan yang melanggar hukum, menyesatkan, atau merugikan pihak lain.</li>
</ol></li>
<li>Setiap pelanggaran terhadap ketentuan sebagaimana dimaksud pada ayat (1) dapat dikenai upaya hukum, baik secara perdata maupun pidana, berdasarkan UU Hak Cipta, UU ITE, dan peraturan perundang-undangan lain yang berlaku.</li>
<li>Tanpa mengurangi ketentuan sebagaimana dimaksud pada ayat (2), Lexin berhak membatasi, menangguhkan, atau memblokir akses pihak yang melakukan pelanggaran terhadap Situs, tanpa pemberitahuan terlebih dahulu.</li>
</ol>`,
    },
    {
      id: 'penggunaan-diizinkan',
      title: 'Penggunaan yang Diperkenankan',
      body: `
<ol class='ayat'>
<li>Ketentuan sebagaimana dimaksud dalam Pasal 5 tidak mengurangi pembatasan hak cipta yang ditentukan oleh undang-undang. Sepanjang memenuhi ketentuan peraturan perundang-undangan, Pengguna diperkenankan untuk:
<ol type='a'>
<li>mengutip sebagian Konten untuk keperluan pendidikan, penelitian, penulisan karya ilmiah, penyusunan laporan, penulisan kritik, atau tinjauan suatu masalah, dengan menyebutkan atau mencantumkan sumbernya secara lengkap dan tanpa merugikan kepentingan yang wajar dari Lexin, sebagaimana dimaksud dalam Pasal 44 ayat (1) UU Hak Cipta. Sumber dicantumkan sekurang-kurangnya dengan memuat judul, “Lexin, Universitas Indonesia”, alamat URL halaman, dan tanggal akses;</li>
<li>membagikan tautan ke halaman Situs, termasuk melalui media sosial, sepanjang tautan tersebut tidak menyiratkan adanya dukungan dari Lexin;</li>
<li>menggunakan data dan kode yang dirilis Lexin secara terbuka, antara lain <em>dataset</em> LexID dan repositori pada <a href='https://github.com/lab-lexin'>github.com/lab-lexin</a>, berdasarkan lisensi yang tercantum pada masing-masing repositori. Terhadap materi tersebut, ketentuan Pasal 5 tidak berlaku dan lisensi yang bersangkutan yang menentukan; dan</li>
<li>mencetak atau menyimpan satu salinan halaman Situs untuk keperluan pribadi yang bersifat nonkomersial.</li>
</ol></li>
<li>Penggunaan di luar ketentuan sebagaimana dimaksud pada ayat (1), termasuk penerbitan ulang artikel, penggunaan foto, atau pemanfaatan Konten dalam bahan ajar maupun produk, wajib didahului dengan permohonan izin tertulis yang disampaikan ke <a href='mailto:{email}'>{email}</a> dengan menyebutkan materi yang akan digunakan, tujuan, dan media penggunaannya.</li>
<li>Izin sebagaimana dimaksud pada ayat (2) hanya sah apabila diberikan secara tertulis oleh Lexin.</li>
</ol>`,
    },
    {
      id: 'privasi',
      title: 'Kebijakan Privasi',
      body: `
<h3>7.1 Ruang Lingkup dan Prinsip</h3>
<ol class='ayat'>
<li>Pasal ini mengatur jenis Data Pribadi yang diproses dalam rangka penggunaan Situs, tujuan pemrosesannya, serta hak Pengguna selaku Subjek Data Pribadi berdasarkan UU PDP.</li>
<li>Lexin menerapkan prinsip pembatasan pemrosesan, yaitu hanya memproses Data Pribadi sebatas yang diperlukan untuk tujuan yang ditetapkan.</li>
<li>Situs tidak menyediakan fitur akun, pendaftaran, formulir isian, kolom komentar, maupun pembayaran. Lexin tidak memperjualbelikan Data Pribadi, tidak menayangkan iklan, dan tidak menggunakan Data Pribadi Pengguna untuk pembentukan profil periklanan.</li>
</ol>
<h3>7.2 Data Pribadi yang Diproses</h3>
<p>Data Pribadi yang diproses melalui Situs meliputi:</p>
<ol type='a'>
<li><strong>Statistik kunjungan.</strong> Situs menggunakan Google Analytics 4 yang hanya diaktifkan pada domain lexin.cs.ui.ac.id. Data yang dicatat meliputi halaman yang diakses, waktu kunjungan, perkiraan lokasi pada tingkat negara dan kota, jenis perangkat, peramban (<em>browser</em>), sistem operasi, situs asal kunjungan (<em>referrer</em>), serta pengenal acak yang disimpan dalam <em>cookie</em>. Berdasarkan keterangan Google, Google Analytics 4 tidak mencatat maupun menyimpan alamat IP. Data tersebut digunakan dalam bentuk agregat untuk mengetahui halaman yang dibaca dan untuk meningkatkan mutu Situs, serta tidak digabungkan dengan data yang dapat mengidentifikasi Pengguna.</li>
<li><strong>Catatan <em>server</em>.</strong> Situs diselenggarakan (<em>hosting</em>) oleh Fakultas Ilmu Komputer Universitas Indonesia. <em>Server</em> web dapat mencatat alamat IP, waktu akses, halaman yang diminta, dan <em>user agent</em> peramban, yang digunakan untuk keperluan keamanan dan penanganan gangguan teknis.</li>
<li><strong>Pemuatan huruf.</strong> Pada saat halaman dibuka, peramban Pengguna memuat berkas huruf dari <em>server</em> Google Fonts, sehingga Google menerima alamat IP dan <em>user agent</em> peramban Pengguna.</li>
<li><strong>Video YouTube.</strong> Pada halaman <a href='{url:produk/}'>Produk</a>, video Klaussa dimuat dari youtube-nocookie.com hanya setelah Pengguna menekan tombol putar. Sejak saat itu, YouTube (Google) dapat memproses Data Pribadi Pengguna berdasarkan kebijakannya sendiri. Video lain pada Situs disimpan pada <em>server</em> Situs.</li>
<li><strong>Surat elektronik.</strong> Dalam hal Pengguna mengirimkan surat elektronik ke alamat kontak Lexin, Lexin menerima alamat surat elektronik, nama, isi pesan, dan lampiran Pengguna, yang digunakan untuk menanggapi dan menindaklanjuti pesan tersebut. Surat elektronik dikelola melalui layanan surat elektronik Universitas Indonesia.</li>
<li><strong>Data anggota dan peserta kegiatan.</strong> Profil anggota, yang memuat nama, foto, jabatan, riwayat pendidikan, dan publikasi, ditampilkan berdasarkan persetujuan anggota yang bersangkutan. Foto kegiatan pada rubrik Wawasan dapat memperlihatkan peserta kegiatan.</li>
</ol>
<p>Kata kunci yang dimasukkan pada kotak pencarian halaman Publikasi diproses di dalam peramban Pengguna dan tidak dikirimkan kepada Lexin.</p>
<h3>7.3 Dasar Pemrosesan</h3>
<p>Sesuai dengan Pasal 20 ayat (2) UU PDP, Lexin memproses Data Pribadi berdasarkan:</p>
<ol type='a'>
<li>pemenuhan kepentingan yang sah sebagaimana dimaksud dalam huruf f, untuk statistik kunjungan, catatan <em>server</em>, pemuatan huruf, dan penanggapan surat elektronik, dengan tujuan menjaga keamanan dan kebermanfaatan Situs serta menanggapi pesan Pengguna; dan</li>
<li>persetujuan yang sah secara eksplisit sebagaimana dimaksud dalam huruf a, untuk pemuatan video YouTube setelah Pengguna menekan tombol putar, serta untuk publikasi profil anggota dan foto.</li>
</ol>
<h3>7.4 Pengungkapan kepada Pihak Lain</h3>
<p>Data Pribadi dapat diakses atau diterima oleh:</p>
<ol type='a'>
<li>Google LLC beserta afiliasinya, selaku penyedia Google Analytics, Google Fonts, dan YouTube, yang dapat memproses Data Pribadi di luar wilayah hukum Negara Republik Indonesia, termasuk di Amerika Serikat, dan yang pemrosesannya tunduk pada <a href='https://policies.google.com/privacy'>Kebijakan Privasi Google</a>;</li>
<li>Fakultas Ilmu Komputer dan Universitas Indonesia, selaku penyelenggara <em>hosting</em> dan layanan surat elektronik; dan</li>
<li>aparat penegak hukum atau pihak lain, semata-mata apabila diwajibkan oleh peraturan perundang-undangan atau berdasarkan perintah pengadilan.</li>
</ol>
<h3>7.5 Jangka Waktu Penyimpanan</h3>
<p>Data statistik kunjungan disimpan selama jangka waktu retensi yang ditetapkan dalam pengaturan Google Analytics, dan selanjutnya dihapus secara otomatis. Catatan <em>server</em> disimpan sesuai dengan kebijakan Fakultas Ilmu Komputer. Surat elektronik disimpan selama diperlukan untuk menindaklanjuti pesan Pengguna dan sesuai dengan kebijakan kearsipan Universitas Indonesia.</p>
<h3>7.6 Keamanan</h3>
<p>Lexin membatasi Data Pribadi yang dikumpulkan serta membatasi pihak yang dapat mengaksesnya. Pengguna memahami bahwa tidak ada sistem elektronik yang sepenuhnya bebas dari risiko. Dalam hal terjadi kegagalan Pelindungan Data Pribadi, Lexin akan menyampaikan pemberitahuan sesuai dengan ketentuan Pasal 46 UU PDP.</p>
<h3>7.7 Hak Subjek Data Pribadi</h3>
<ol class='ayat'>
<li>Berdasarkan Pasal 5 sampai dengan Pasal 13 UU PDP, Pengguna selaku Subjek Data Pribadi berhak:
<ol type='a'>
<li>mendapatkan informasi mengenai pemrosesan Data Pribadi miliknya;</li>
<li>melengkapi, memperbarui, dan/atau memperbaiki kesalahan dan/atau ketidakakuratan Data Pribadi miliknya;</li>
<li>mendapatkan akses dan memperoleh salinan Data Pribadi miliknya;</li>
<li>mengakhiri pemrosesan, menghapus, dan/atau memusnahkan Data Pribadi miliknya;</li>
<li>menarik kembali persetujuan pemrosesan Data Pribadi yang telah diberikan;</li>
<li>mengajukan keberatan atas tindakan pengambilan keputusan yang hanya didasarkan pada pemrosesan secara otomatis;</li>
<li>menunda atau membatasi pemrosesan Data Pribadi secara proporsional sesuai dengan tujuan pemrosesan;</li>
<li>menggugat dan menerima ganti rugi atas pelanggaran pemrosesan Data Pribadi miliknya; dan</li>
<li>mendapatkan dan/atau menggunakan Data Pribadi miliknya dalam bentuk yang sesuai dengan struktur dan/atau format yang lazim digunakan atau dapat dibaca oleh sistem elektronik.</li>
</ol></li>
<li>Permohonan pelaksanaan hak sebagaimana dimaksud pada ayat (1) disampaikan melalui surat elektronik ke <a href='mailto:{email}'>{email}</a> dengan perihal “Lexin · Data Pribadi”. Anggota atau peserta kegiatan yang menghendaki perubahan atau penghapusan profil maupun foto dirinya dapat menyampaikan permohonan melalui alamat yang sama.</li>
<li>Lexin berhak meminta keterangan tambahan yang diperlukan untuk memastikan bahwa permohonan diajukan oleh Subjek Data Pribadi yang bersangkutan.</li>
<li>Terhadap Data Pribadi yang dikuasai oleh Google, Pengguna dapat pula menggunakan pengaturan yang tersedia pada akun Google Pengguna.</li>
</ol>
<h3>7.8 Data Pribadi Anak</h3>
<p>Situs tidak ditujukan bagi anak, dan Lexin tidak secara sengaja memproses Data Pribadi anak. Dalam hal orang tua atau wali mengetahui bahwa anak di bawah perwaliannya telah menyampaikan Data Pribadi kepada Lexin, orang tua atau wali tersebut dapat menghubungi Lexin untuk meminta penghapusan Data Pribadi dimaksud.</p>`,
    },
    {
      id: 'cookie',
      title: '<em>Cookie</em> dan Penyimpanan pada Peramban',
      body: `
<ol class='ayat'>
<li>Situs menggunakan <em>cookie</em> dan penyimpanan pada peramban dalam jumlah terbatas sebagaimana tercantum dalam tabel berikut:
<div class='tbl'><table>
<thead><tr><th>Nama</th><th>Penyedia</th><th>Fungsi</th><th>Masa berlaku</th></tr></thead>
<tbody>
<tr><td><code>_ga</code></td><td>Google Analytics</td><td>Membedakan pengunjung secara acak untuk keperluan statistik</td><td>2 tahun</td></tr>
<tr><td><code>_ga_&lt;ID&gt;</code></td><td>Google Analytics</td><td>Menyimpan status sesi kunjungan</td><td>2 tahun</td></tr>
<tr><td>Penyimpanan sesi</td><td>Situs</td><td>Menyimpan posisi gulir pada saat Pengguna mengganti bahasa, tanpa dikirimkan ke <em>server</em></td><td>Hingga <em>tab</em> peramban ditutup</td></tr>
<tr><td><em>Cookie</em> YouTube</td><td>YouTube</td><td>Hanya dipasang setelah Pengguna memutar video pada halaman Produk</td><td>Sesuai kebijakan YouTube</td></tr>
</tbody></table></div></li>
<li><em>Cookie</em> Google Analytics hanya dipasang pada domain resmi lexin.cs.ui.ac.id.</li>
<li>Pengguna dapat menolak atau menghapus <em>cookie</em> melalui pengaturan peramban, memblokir <em>cookie</em> pihak ketiga, atau memasang <a href='https://tools.google.com/dlpage/gaoptout'>Google Analytics Opt-out Browser Add-on</a>. Penolakan <em>cookie</em> tidak mengurangi fungsi Situs.</li>
</ol>`,
    },
    {
      id: 'pihak-ketiga',
      title: 'Tautan dan Layanan Pihak Ketiga',
      body: `
<ol class='ayat'>
<li>Situs memuat tautan ke situs web dan layanan pihak ketiga, antara lain GitHub, penerbit jurnal, situs web instansi pemerintah, situs web mitra, YouTube, serta situs web Klaussa dan FiskalLink. Tautan tersebut disediakan semata-mata untuk kemudahan Pengguna.</li>
<li>Lexin tidak mengendalikan dan tidak bertanggung jawab atas isi, keamanan, ketersediaan, maupun praktik pelindungan data pribadi pada situs web dan layanan pihak ketiga.</li>
<li>Penggunaan situs web dan layanan pihak ketiga tunduk pada syarat dan ketentuan yang ditetapkan oleh pihak ketiga yang bersangkutan.</li>
</ol>`,
    },
    {
      id: 'akurasi',
      title: 'Keakuratan dan Ketersediaan Konten',
      body: `
<ol class='ayat'>
<li>Konten disediakan “sebagaimana adanya” (<em>as is</em>) dan “sebagaimana tersedia” (<em>as available</em>). Lexin berupaya menjaga kebenaran Konten, tetapi tidak memberikan jaminan, baik tersurat maupun tersirat, bahwa Konten lengkap, akurat, mutakhir, atau sesuai untuk tujuan tertentu.</li>
<li>Informasi mengenai status produk, uji coba, mitra, pendanaan, kegiatan, dan kesempatan partisipasi dapat berubah sewaktu-waktu tanpa pemberitahuan terlebih dahulu.</li>
<li>Lexin berhak mengubah, memindahkan, atau menghapus Konten, serta menghentikan sebagian atau seluruh Situs, baik untuk sementara maupun secara permanen, tanpa pemberitahuan terlebih dahulu dan tanpa kewajiban apa pun kepada Pengguna.</li>
<li>Pengguna yang menemukan kekeliruan dalam Konten dapat menyampaikan laporan ke <a href='mailto:{email}'>{email}</a>.</li>
</ol>`,
    },
    {
      id: 'tanggung-jawab',
      title: 'Pembatasan Tanggung Jawab',
      body: `
<ol class='ayat'>
<li>Sepanjang diperkenankan oleh peraturan perundang-undangan yang berlaku, Lexin, Universitas Indonesia, Fakultas Ilmu Komputer, serta anggota, peneliti, dan mitra Lexin tidak bertanggung jawab atas kerugian dalam bentuk apa pun yang timbul dari atau berkaitan dengan:
<ol type='a'>
<li>penggunaan atau ketidakmampuan menggunakan Situs;</li>
<li>keputusan atau tindakan yang diambil Pengguna berdasarkan Konten atau keluaran Produk Turunan;</li>
<li>kesalahan, kekurangan, atau keterlambatan pembaruan Konten;</li>
<li>gangguan, virus, atau akses tanpa hak terhadap Situs; dan/atau</li>
<li>isi atau tindakan pihak ketiga, termasuk situs web yang ditautkan.</li>
</ol></li>
<li>Pembatasan sebagaimana dimaksud pada ayat (1) mencakup kerugian langsung, tidak langsung, insidental, khusus, maupun konsekuensial, termasuk kehilangan keuntungan, data, kesempatan, atau reputasi, sekalipun Lexin telah diberi tahu mengenai kemungkinan timbulnya kerugian tersebut.</li>
<li>Ketentuan dalam Pasal ini tidak membatasi tanggung jawab yang menurut peraturan perundang-undangan tidak dapat dibatasi.</li>
</ol>`,
    },
    {
      id: 'ganti-rugi',
      title: 'Pembebasan dan Ganti Rugi',
      body: `
<p>Pengguna setuju untuk membebaskan dan melepaskan Lexin, Universitas Indonesia, serta anggota dan peneliti Lexin dari segala tuntutan, gugatan, kerugian, dan biaya, termasuk biaya jasa advokat dalam jumlah yang wajar, serta mengganti kerugian yang timbul sebagai akibat dari pelanggaran Pengguna terhadap Syarat dan Ketentuan ini, pelanggaran terhadap hak pihak lain, atau pelanggaran terhadap peraturan perundang-undangan dalam penggunaan Situs atau Konten.</p>`,
    },
    {
      id: 'kiriman',
      title: 'Masukan dan Materi yang Disampaikan Pengguna',
      body: `
<ol class='ayat'>
<li>Dalam hal Pengguna menyampaikan masukan, gagasan, usulan riset, data, atau materi lain kepada Lexin tanpa didasari perjanjian tertulis, berlaku ketentuan sebagai berikut:
<ol type='a'>
<li>Pengguna menjamin bahwa Pengguna berhak menyampaikan materi tersebut dan bahwa materi tersebut tidak melanggar hak pihak mana pun;</li>
<li>Lexin tidak berkewajiban menjaga kerahasiaan materi tersebut;</li>
<li>Lexin berhak memanfaatkan masukan dan gagasan yang bersifat umum untuk pengembangan Situs, riset, atau Produk Turunan, tanpa kewajiban memberikan imbalan; dan</li>
<li>hak cipta atas ciptaan yang disampaikan Pengguna tetap berada pada Pengguna.</li>
</ol></li>
<li>Pengguna dilarang menyampaikan informasi rahasia, dokumen perkara, atau Data Pribadi pihak lain melalui alamat surat elektronik umum Lexin.</li>
<li>Dalam hal suatu kerja sama memerlukan pertukaran informasi rahasia, para pihak wajib terlebih dahulu menandatangani perjanjian kerahasiaan.</li>
</ol>`,
    },
    {
      id: 'kerja-sama',
      title: 'Kegiatan, Kerja Sama, dan Partisipasi',
      body: `
<ol class='ayat'>
<li>Informasi mengenai kegiatan, program partisipasi, dan peluang kerja sama yang dimuat dalam Situs merupakan ajakan untuk berdiskusi. Informasi tersebut tidak merupakan penawaran yang mengikat.</li>
<li>Kerja sama riset, pelatihan, kajian, atau penggunaan produk baru hanya mengikat setelah dituangkan dalam perjanjian tertulis yang ditandatangani oleh pihak yang berwenang.</li>
<li>Dalam hal terdapat perbedaan antara perjanjian sebagaimana dimaksud pada ayat (2) dan Syarat dan Ketentuan ini, yang berlaku adalah perjanjian tersebut.</li>
</ol>`,
    },
    {
      id: 'hukum',
      title: 'Hukum yang Berlaku dan Penyelesaian Sengketa',
      body: `
<ol class='ayat'>
<li>Syarat dan Ketentuan ini diatur oleh dan ditafsirkan berdasarkan hukum Negara Republik Indonesia.</li>
<li>Setiap sengketa yang timbul dari atau berkaitan dengan Syarat dan Ketentuan ini wajib terlebih dahulu diselesaikan secara musyawarah untuk mufakat. Pihak yang mengajukan sengketa wajib menyampaikan pemberitahuan secara tertulis kepada pihak lainnya.</li>
<li>Dalam hal sengketa tidak dapat diselesaikan dalam jangka waktu 30 (tiga puluh) hari kalender terhitung sejak tanggal pemberitahuan sebagaimana dimaksud pada ayat (2), para pihak sepakat untuk menyelesaikan sengketa tersebut melalui Pengadilan Negeri Depok.</li>
</ol>`,
    },
    {
      id: 'perubahan',
      title: 'Perubahan Syarat dan Ketentuan',
      body: `
<ol class='ayat'>
<li>Lexin berhak mengubah, menambah, atau mencabut sebagian atau seluruh Syarat dan Ketentuan ini sewaktu-waktu.</li>
<li>Versi terbaru Syarat dan Ketentuan senantiasa dimuat pada halaman ini, dengan tanggal pembaruan yang tercantum pada bagian atas halaman. Atas perubahan yang bersifat material, Lexin akan menyampaikan pemberitahuan melalui Situs.</li>
<li>Penggunaan Situs secara berkelanjutan setelah perubahan berlaku dianggap sebagai persetujuan Pengguna terhadap Syarat dan Ketentuan yang telah diubah.</li>
</ol>`,
    },
    {
      id: 'lain-lain',
      title: 'Ketentuan Lain-Lain',
      body: `
<ol class='ayat'>
<li><strong>Bahasa.</strong> Syarat dan Ketentuan ini dibuat dalam bahasa Indonesia dan bahasa Inggris. Dalam hal terdapat perbedaan penafsiran, yang berlaku adalah versi bahasa Indonesia.</li>
<li><strong>Keterpisahan.</strong> Dalam hal suatu ketentuan dalam Syarat dan Ketentuan ini dinyatakan tidak sah, batal, atau tidak dapat dilaksanakan, ketentuan lainnya tetap berlaku dan mengikat.</li>
<li><strong>Pengesampingan.</strong> Tidak dilaksanakannya atau tertundanya pelaksanaan suatu hak atau ketentuan oleh Lexin tidak dapat ditafsirkan sebagai pelepasan atas hak atau ketentuan tersebut.</li>
<li><strong>Pengalihan.</strong> Pengguna dilarang mengalihkan hak dan/atau kewajibannya berdasarkan Syarat dan Ketentuan ini kepada pihak lain tanpa persetujuan tertulis dari Lexin.</li>
<li><strong>Keseluruhan.</strong> Syarat dan Ketentuan ini, bersama dengan syarat penggunaan produk dan perjanjian tertulis sebagaimana dimaksud dalam Pasal 3 dan Pasal 14, merupakan keseluruhan pengaturan antara Pengguna dan Lexin sehubungan dengan Situs.</li>
</ol>`,
    },
    {
      id: 'kontak',
      title: 'Alamat Korespondensi',
      body: `
<p>Pertanyaan mengenai Syarat dan Ketentuan ini, permohonan izin, laporan pelanggaran hak cipta, dan permohonan yang berkaitan dengan Data Pribadi disampaikan kepada:</p>
<p><strong>Lexin, Pusat Informatika Hukum</strong><br />Fakultas Ilmu Komputer, Universitas Indonesia<br />Kampus UI Depok, Depok, Jawa Barat 16424<br />Surat elektronik: <a href='mailto:{email}'>{email}</a></p>
<p>Informasi kontak lebih lanjut tersedia pada halaman <a href='{url:kontak/}'>Kontak</a>.</p>`,
    },
  ],
};

const en: Terms = {
  title: 'Terms and Conditions',
  intro: 'These Terms and Conditions govern access to and use of the Lexin Site, the Content made available on it, and the Derivative Products arising from Lexin research. The Privacy Policy is set out in Clause 7.',
  updatedLabel: 'Last updated',
  updated: 'December 2, 2026',
  sectionLabel: 'Clause',
  summaryTitle: 'Overview',
  summary: [
    'No Content of the Site, and no output of Klaussa, FiskalLink, LexID or any other Lexin Derivative Product, <strong>constitutes legal advice</strong>, and none of it gives rise to an advocate–client relationship (Clauses 2 and 3).',
    'All Content is protected by <strong>intellectual property rights</strong> held by Lexin and Universitas Indonesia, save for the third-party material referred to in Clause 4(3).',
    'Users are <strong>prohibited from reproducing</strong> the Content in any form or by any means without Lexin’s prior written consent, including by mirroring the Site, collecting Content by automated means, or using Content to train artificial intelligence models (Clause 5).',
    'The Site provides no accounts or forms. Lexin processes Personal Data only to the extent necessary, as set out in the Privacy Policy (Clause 7).',
    'This overview is provided for ease of reference only and is not binding. The binding provisions are those of Clauses 1 to 18.',
  ],
  tocTitle: 'Contents',
  expandAll: 'Expand all',
  collapseAll: 'Collapse all',
  sections: [
    {
      id: 'tentang',
      title: 'General Provisions',
      body: `
<ol class='ayat'>
<li>The website <a href='https://lexin.cs.ui.ac.id'>lexin.cs.ui.ac.id</a> (hereinafter the “Site”) is operated by Lexin, the Center for Legal Informatics, Faculty of Computer Science, Universitas Indonesia, domiciled at Kampus UI Depok, Depok, West Java 16424, Indonesia.</li>
<li>Lexin is a unit within the Faculty of Computer Science, Universitas Indonesia, and is not a separate legal entity. In these Terms and Conditions, “Lexin”, “we” and “us” shall include Lexin together with Universitas Indonesia as its parent institution.</li>
<li>In these Terms and Conditions:
<ol type='a'>
<li>“Terms and Conditions” means all provisions set out on this page, including the Privacy Policy in Clause 7, as amended from time to time;</li>
<li>“Content” means any and all material published, displayed or made available through the Site, including without limitation text, Wawasan articles, member profiles, publication lists, research and product descriptions, photographs, videos, graphics, icons, logos, visual design, page layout and the Site’s source code;</li>
<li>“Derivative Products” means any product, prototype, demo, model, dataset, software, study, policy brief, training material or presentation arising from or developed on the basis of Lexin research, including without limitation Klaussa, FiskalLink and LexID;</li>
<li>“User” means any natural person, legal entity, government institution or other party that accesses and/or uses the Site; and</li>
<li>“Personal Data” and “Data Subject” have the meanings given to them in the PDP Law.</li>
</ol></li>
<li>By accessing and/or using the Site, the User is deemed to have read, understood and agreed to be bound by these Terms and Conditions. A User who does not agree to these Terms and Conditions shall immediately cease accessing and using the Site.</li>
<li>These Terms and Conditions have been drawn up with reference to the laws and regulations of the Republic of Indonesia, including Law No. 28 of 2014 on Copyright (the “Copyright Law”), Law No. 27 of 2022 on Personal Data Protection (the “PDP Law”), and Law No. 11 of 2008 on Electronic Information and Transactions as last amended by Law No. 1 of 2024 (the “ITE Law”).</li>
</ol>`,
    },
    {
      id: 'bukan-nasihat-hukum',
      title: 'Disclaimer of Legal Advice',
      body: `
<ol class='ayat'>
<li>All Content is provided solely as general information for educational and research purposes. Under no circumstances shall the Content be construed as legal advice, a legal opinion, or a legal service within the meaning of Law No. 18 of 2003 on Advocates.</li>
<li>Accessing the Site, reading the Content, sending electronic mail to Lexin, or using any Derivative Product <strong>shall not give rise to an advocate–client relationship</strong> between the User and Lexin, Universitas Indonesia, or any member of Lexin.</li>
<li>Given that the law is subject to continual change, the Content may be incomplete, outdated or inaccurate. Each article reflects the state of the law as at its date of publication, and Lexin is under no obligation to update it.</li>
<li>Views expressed by Lexin members in articles, publications, presentations, interviews or events are the personal academic views of the persons concerned and do not represent the official position of Universitas Indonesia or the Faculty of Computer Science.</li>
<li>Any legal action taken, deferred or abandoned by the User in reliance solely on the Content shall be entirely at the User’s own risk and responsibility. For any specific legal matter, the User shall consult a qualified advocate or legal professional.</li>
<li>In the event of any discrepancy between a quotation of a statute, regulation, court decision or official document in the Content and its official text, the official text published by the competent authority shall prevail, including the State Gazette of the Republic of Indonesia, the Official Bulletin of the Republic of Indonesia, the Legal Documentation and Information Network (JDIH), or the Supreme Court Decision Directory of the Republic of Indonesia.</li>
</ol>`,
    },
    {
      id: 'produk-turunan',
      title: 'Derivative Products and Artificial Intelligence Output',
      body: `
<ol class='ayat'>
<li>Clause 2 shall apply <em>mutatis mutandis</em> to all Derivative Products. Output generated by Klaussa, FiskalLink, LexID, or any Lexin model, prototype or demo, in whatever form, including without limitation answers, summaries, regulatory analyses, document reviews, classifications or predictions of court decisions, budget attributions and recommendations, <strong>does not constitute legal advice</strong>.</li>
<li>The User acknowledges that Derivative Products employing artificial intelligence may generate inaccurate output, including misquotation of statutory provisions, reference to regulations that have been revoked or declared invalid, omission of applicable exceptions, or conclusions unsupported by their sources.</li>
<li>In view of paragraph (2), the User shall:
<ol type='a'>
<li>verify all output against primary legal sources prior to any use;</li>
<li>bear sole responsibility for any decision made in reliance on such output and for all legal consequences thereof; and</li>
<li>refrain from using such output as the sole basis for any decision having legal or financial effect or affecting the rights of others.</li>
</ol></li>
<li>Klaussa, FiskalLink and any other Derivative Product operated as a separate service are governed by their own terms of use and privacy policies. In the event of conflict, the terms of the relevant product shall govern the use of that product, whereas these Terms and Conditions shall continue to govern the information about that product published on the Site.</li>
<li>Studies, policy recommendations or assistance provided by Lexin to an institution under a written agreement are governed by that agreement. Such studies constitute academic work and shall not be equated with legal advice rendered by an advocate.</li>
</ol>`,
    },
    {
      id: 'kekayaan-intelektual',
      title: 'Intellectual Property Rights',
      body: `
<ol class='ayat'>
<li>All Content is protected by intellectual property rights under applicable law, including the Copyright Law and Law No. 20 of 2016 on Trademarks and Geographical Indications. Unless expressly stated otherwise, such rights are held by Lexin and Universitas Indonesia together with the Lexin members who authored the relevant Content.</li>
<li>The rights referred to in paragraph (1) extend to:
<ol type='a'>
<li>text, articles and research descriptions, together with their translations;</li>
<li>the selection, arrangement and annotation of material, including data compilations and summaries of statutes, regulations or court decisions;</li>
<li>visual design, layout, graphics, illustrations, photographs and videos produced by the Lexin team;</li>
<li>the Site’s source code, save for any part released under an open licence; and</li>
<li>the name “Lexin”, the Lexin logo, the Lexin knot symbol and all other elements of the Lexin visual identity.</li>
</ol></li>
<li>The following material is not owned by Lexin and remains the property of its respective owners:
<ol type='a'>
<li>the name, logo and emblem of Universitas Indonesia, the use of which is subject to the rules of Universitas Indonesia;</li>
<li>the names and logos of partners, funders and institutions displayed on the Site, including ministries, government agencies, companies and incubation programmes. These are displayed solely to indicate a collaboration or recognition and shall not be construed as an endorsement of the Content by their owners;</li>
<li>the Klaussa and FiskalLink names and logos, which belong to the operators of the respective products;</li>
<li>scientific publications listed on the Site, the copyright in which may be held by their authors, publishers or conference organisers; and</li>
<li>videos and other material loaded from third-party services, including YouTube.</li>
</ol></li>
<li>Pursuant to Article 42 of the Copyright Law, no copyright subsists in statutes, regulations or court decisions. Notwithstanding the foregoing, Lexin’s selection, arrangement, annotation and analysis of such material remain protected.</li>
<li>Nothing in these Terms and Conditions grants the User any licence or right in the Content, other than a limited, non-exclusive and non-transferable right to access and read the Content for personal, non-commercial purposes and the permitted uses set out in Clause 6.</li>
</ol>`,
    },
    {
      id: 'larangan',
      title: 'Prohibition of Reproduction and Prohibited Use',
      body: `
<ol class='ayat'>
<li>Save with Lexin’s prior written consent, the User is <strong>prohibited</strong> from:
<ol type='a'>
<li>copying, reproducing, communicating to the public, republishing, re-uploading, distributing, selling, renting or licensing the Content, in whole or in part, in any form, in any medium and by any means;</li>
<li>mirroring the Site, or displaying the Site within a frame on any other website or application;</li>
<li>creating any website, product, publication or material that imitates the appearance, structure or content of the Site, or that may create the impression that such material originates from or is endorsed by Lexin;</li>
<li>extracting Content by automated means or in bulk by any method, including scraping, crawling, bots or scripts, save for indexing by search engines for the purpose of displaying Site pages in search results;</li>
<li>using the Content to train, fine-tune or evaluate any artificial intelligence or machine learning model, or to build any dataset, knowledge base or retrieval index;</li>
<li>using the name, logo or visual identity of Lexin or Universitas Indonesia in any manner that implies a collaboration, endorsement or affiliation that does not exist;</li>
<li>removing, obscuring or altering any copyright notice, attribution, photo credit or source reference;</li>
<li>interfering with the security, integrity or performance of the Site, including unauthorised access, distribution of malicious software, placing an excessive load on the server, or conducting penetration testing without permission; and/or</li>
<li>using the Site or the Content for any unlawful, misleading or harmful purpose.</li>
</ol></li>
<li>Any breach of paragraph (1) may give rise to civil and/or criminal proceedings under the Copyright Law, the ITE Law and other applicable laws and regulations.</li>
<li>Without prejudice to paragraph (2), Lexin reserves the right to restrict, suspend or block access to the Site by any party in breach, without prior notice.</li>
</ol>`,
    },
    {
      id: 'penggunaan-diizinkan',
      title: 'Permitted Use',
      body: `
<ol class='ayat'>
<li>Clause 5 is without prejudice to the limitations on copyright provided by law. To the extent permitted by applicable law, the User may:
<ol type='a'>
<li>quote part of the Content for the purposes of education, research, scientific writing, the preparation of reports, criticism or the review of an issue, provided that the source is fully cited and the legitimate interests of Lexin are not unreasonably prejudiced, as provided in Article 44(1) of the Copyright Law. The citation shall at a minimum state the title, “Lexin, Universitas Indonesia”, the page URL and the date of access;</li>
<li>share links to Site pages, including on social media, provided that such links do not imply any endorsement by Lexin;</li>
<li>use data and code released openly by Lexin, including the LexID dataset and the repositories at <a href='https://github.com/lab-lexin'>github.com/lab-lexin</a>, in accordance with the licence stated in each repository. Clause 5 shall not apply to such material, which shall be governed by its licence; and</li>
<li>print or save a single copy of a Site page for personal, non-commercial use.</li>
</ol></li>
<li>Any use beyond paragraph (1), including the republication of articles, the use of photographs, or the use of Content in teaching material or products, shall be preceded by a written request for permission sent to <a href='mailto:{email}'>{email}</a>, specifying the material concerned, the purpose and the medium of use.</li>
<li>Permission under paragraph (2) shall be valid only if granted by Lexin in writing.</li>
</ol>`,
    },
    {
      id: 'privasi',
      title: 'Privacy Policy',
      body: `
<h3>7.1 Scope and Principles</h3>
<ol class='ayat'>
<li>This Clause sets out the categories of Personal Data processed in connection with the use of the Site, the purposes of such processing, and the rights of the User as a Data Subject under the PDP Law.</li>
<li>Lexin applies the principle of purpose limitation and processes Personal Data only to the extent necessary for the stated purposes.</li>
<li>The Site does not provide accounts, registration, forms, comment sections or payments. Lexin does not sell Personal Data, display advertising, or use the User’s Personal Data for advertising profiles.</li>
</ol>
<h3>7.2 Personal Data Processed</h3>
<p>The Personal Data processed through the Site comprises:</p>
<ol type='a'>
<li><strong>Visit statistics.</strong> The Site uses Google Analytics 4, which is enabled only on the lexin.cs.ui.ac.id domain. The data recorded comprises the pages accessed, the time of the visit, approximate location at country and city level, device type, browser, operating system, referring site, and a random identifier stored in a cookie. According to Google, Google Analytics 4 does not log or store IP addresses. Such data is used in aggregate form to determine which pages are read and to improve the Site, and is not combined with any data capable of identifying the User.</li>
<li><strong>Server logs.</strong> The Site is hosted by the Faculty of Computer Science, Universitas Indonesia. The web server may record the IP address, time of access, requested page and browser user agent, which are used for security and technical troubleshooting purposes.</li>
<li><strong>Font loading.</strong> When a page is opened, the User’s browser loads font files from Google Fonts servers, as a result of which Google receives the User’s IP address and browser user agent.</li>
<li><strong>YouTube video.</strong> On the <a href='{url:produk/}'>Products</a> page, the Klaussa video is loaded from youtube-nocookie.com only after the User presses play. From that point, YouTube (Google) may process the User’s Personal Data under its own policies. Other videos on the Site are served from the Site’s own server.</li>
<li><strong>Electronic mail.</strong> Where the User sends electronic mail to Lexin’s contact address, Lexin receives the User’s email address, name, message and attachments, which are used to respond to and follow up on the message. Electronic mail is handled through the Universitas Indonesia email service.</li>
<li><strong>Member and participant data.</strong> Member profiles, comprising name, photograph, position, education and publications, are published with the consent of the member concerned. Event photographs in the Wawasan section may depict event participants.</li>
</ol>
<p>Search terms entered in the search box on the Publications page are processed within the User’s browser and are not transmitted to Lexin.</p>
<h3>7.3 Legal Basis for Processing</h3>
<p>Pursuant to Article 20(2) of the PDP Law, Lexin processes Personal Data on the basis of:</p>
<ol type='a'>
<li>the fulfilment of legitimate interests under point f, for visit statistics, server logs, font loading and responding to electronic mail, for the purpose of maintaining the security and usefulness of the Site and responding to the User’s messages; and</li>
<li>valid explicit consent under point a, for loading the YouTube video after the User presses play, and for the publication of member profiles and photographs.</li>
</ol>
<h3>7.4 Disclosure to Other Parties</h3>
<p>Personal Data may be accessed or received by:</p>
<ol type='a'>
<li>Google LLC and its affiliates, as providers of Google Analytics, Google Fonts and YouTube, which may process Personal Data outside the jurisdiction of the Republic of Indonesia, including in the United States, and whose processing is governed by the <a href='https://policies.google.com/privacy'>Google Privacy Policy</a>;</li>
<li>the Faculty of Computer Science and Universitas Indonesia, as operators of the hosting and electronic mail services; and</li>
<li>law enforcement authorities or other parties, solely where required by law or pursuant to a court order.</li>
</ol>
<h3>7.5 Retention Period</h3>
<p>Visit statistics are retained for the retention period configured in Google Analytics and are thereafter deleted automatically. Server logs are retained in accordance with the policy of the Faculty of Computer Science. Electronic mail is retained for as long as necessary to follow up on the User’s message and in accordance with the records management policy of Universitas Indonesia.</p>
<h3>7.6 Security</h3>
<p>Lexin limits the Personal Data it collects and the persons who may access it. The User acknowledges that no electronic system is entirely free from risk. In the event of a failure of Personal Data protection, Lexin shall give notice in accordance with Article 46 of the PDP Law.</p>
<h3>7.7 Rights of the Data Subject</h3>
<ol class='ayat'>
<li>Pursuant to Articles 5 to 13 of the PDP Law, the User as a Data Subject has the right to:
<ol type='a'>
<li>obtain information concerning the processing of their Personal Data;</li>
<li>complete, update and/or rectify errors and/or inaccuracies in their Personal Data;</li>
<li>access and obtain a copy of their Personal Data;</li>
<li>terminate the processing of, delete and/or destroy their Personal Data;</li>
<li>withdraw consent previously given to the processing of their Personal Data;</li>
<li>object to decisions based solely on automated processing;</li>
<li>suspend or restrict the processing of their Personal Data proportionately to the purpose of processing;</li>
<li>sue and receive compensation for violations in the processing of their Personal Data; and</li>
<li>obtain and/or use their Personal Data in a structured and/or commonly used or machine-readable format.</li>
</ol></li>
<li>Requests to exercise the rights referred to in paragraph (1) shall be submitted by electronic mail to <a href='mailto:{email}'>{email}</a> under the subject “Lexin · Personal Data”. Members or event participants wishing to have their profile or photograph amended or removed may submit a request to the same address.</li>
<li>Lexin reserves the right to request such additional information as is necessary to verify that a request has been made by the Data Subject concerned.</li>
<li>In respect of Personal Data held by Google, the User may also use the settings available in the User’s Google account.</li>
</ol>
<h3>7.8 Personal Data of Children</h3>
<p>The Site is not directed at children, and Lexin does not knowingly process the Personal Data of children. Where a parent or guardian becomes aware that a child in their care has provided Personal Data to Lexin, that parent or guardian may contact Lexin to request its deletion.</p>`,
    },
    {
      id: 'cookie',
      title: 'Cookies and Browser Storage',
      body: `
<ol class='ayat'>
<li>The Site uses a limited number of cookies and browser storage items, as set out in the following table:
<div class='tbl'><table>
<thead><tr><th>Name</th><th>Provider</th><th>Purpose</th><th>Duration</th></tr></thead>
<tbody>
<tr><td><code>_ga</code></td><td>Google Analytics</td><td>Distinguishes visitors at random for statistical purposes</td><td>2 years</td></tr>
<tr><td><code>_ga_&lt;ID&gt;</code></td><td>Google Analytics</td><td>Maintains the state of a visit session</td><td>2 years</td></tr>
<tr><td>Session storage</td><td>The Site</td><td>Retains the scroll position when the User switches language, without transmission to any server</td><td>Until the browser tab is closed</td></tr>
<tr><td>YouTube cookies</td><td>YouTube</td><td>Set only after the User plays the video on the Products page</td><td>In accordance with YouTube’s policy</td></tr>
</tbody></table></div></li>
<li>Google Analytics cookies are set only on the official lexin.cs.ui.ac.id domain.</li>
<li>The User may refuse or delete cookies through the browser settings, block third-party cookies, or install the <a href='https://tools.google.com/dlpage/gaoptout'>Google Analytics Opt-out Browser Add-on</a>. Refusing cookies does not impair the functionality of the Site.</li>
</ol>`,
    },
    {
      id: 'pihak-ketiga',
      title: 'Third-Party Links and Services',
      body: `
<ol class='ayat'>
<li>The Site contains links to third-party websites and services, including GitHub, journal publishers, government websites, partner websites, YouTube, and the Klaussa and FiskalLink websites. Such links are provided solely for the User’s convenience.</li>
<li>Lexin neither controls nor accepts responsibility for the content, security, availability or personal data protection practices of third-party websites and services.</li>
<li>The use of third-party websites and services is governed by the terms and conditions of the relevant third party.</li>
</ol>`,
    },
    {
      id: 'akurasi',
      title: 'Accuracy and Availability of Content',
      body: `
<ol class='ayat'>
<li>The Content is provided on an “as is” and “as available” basis. Lexin endeavours to keep the Content accurate but gives no warranty, whether express or implied, that the Content is complete, accurate, current or fit for any particular purpose.</li>
<li>Information concerning product status, pilots, partners, funding, events and participation opportunities is subject to change at any time without prior notice.</li>
<li>Lexin reserves the right to amend, relocate or remove any Content, and to suspend or discontinue all or any part of the Site, whether temporarily or permanently, without prior notice and without any liability to the User.</li>
<li>Any User who identifies an error in the Content may report it to <a href='mailto:{email}'>{email}</a>.</li>
</ol>`,
    },
    {
      id: 'tanggung-jawab',
      title: 'Limitation of Liability',
      body: `
<ol class='ayat'>
<li>To the fullest extent permitted by applicable law, Lexin, Universitas Indonesia, the Faculty of Computer Science, and Lexin’s members, researchers and partners shall not be liable for any loss of any kind arising out of or in connection with:
<ol type='a'>
<li>the use of, or inability to use, the Site;</li>
<li>any decision or action taken by the User in reliance on the Content or on the output of any Derivative Product;</li>
<li>any error, omission or delay in updating the Content;</li>
<li>any disruption, virus or unauthorised access affecting the Site; and/or</li>
<li>the content or conduct of any third party, including linked websites.</li>
</ol></li>
<li>The limitation in paragraph (1) extends to direct, indirect, incidental, special and consequential loss, including loss of profit, data, opportunity or reputation, even where Lexin has been advised of the possibility of such loss.</li>
<li>Nothing in this Clause shall limit any liability that cannot be limited under applicable law.</li>
</ol>`,
    },
    {
      id: 'ganti-rugi',
      title: 'Release and Indemnity',
      body: `
<p>The User agrees to release and hold harmless Lexin, Universitas Indonesia, and Lexin’s members and researchers from and against any and all claims, actions, losses and costs, including reasonable legal fees, and to indemnify them for any loss, arising from the User’s breach of these Terms and Conditions, infringement of the rights of any third party, or breach of any law or regulation in connection with the use of the Site or the Content.</p>`,
    },
    {
      id: 'kiriman',
      title: 'Feedback and Material Submitted by Users',
      body: `
<ol class='ayat'>
<li>Where the User submits feedback, ideas, research proposals, data or other material to Lexin in the absence of a written agreement, the following shall apply:
<ol type='a'>
<li>the User warrants that the User is entitled to submit such material and that it does not infringe the rights of any party;</li>
<li>Lexin shall be under no obligation to keep such material confidential;</li>
<li>Lexin may use general feedback and ideas to develop the Site, its research or Derivative Products, without any obligation to provide compensation; and</li>
<li>copyright in any work submitted by the User shall remain with the User.</li>
</ol></li>
<li>The User is prohibited from submitting confidential information, case files or the Personal Data of third parties through Lexin’s general electronic mail address.</li>
<li>Where a collaboration requires the exchange of confidential information, the parties shall first execute a confidentiality agreement.</li>
</ol>`,
    },
    {
      id: 'kerja-sama',
      title: 'Events, Collaboration and Participation',
      body: `
<ol class='ayat'>
<li>Information concerning events, participation programmes and collaboration opportunities published on the Site constitutes an invitation to enter into discussion. Such information does not constitute a binding offer.</li>
<li>Research collaboration, training, studies or the use of new products shall become binding only upon the execution of a written agreement signed by duly authorised parties.</li>
<li>In the event of any inconsistency between an agreement referred to in paragraph (2) and these Terms and Conditions, that agreement shall prevail.</li>
</ol>`,
    },
    {
      id: 'hukum',
      title: 'Governing Law and Dispute Resolution',
      body: `
<ol class='ayat'>
<li>These Terms and Conditions shall be governed by and construed in accordance with the laws of the Republic of Indonesia.</li>
<li>Any dispute arising out of or in connection with these Terms and Conditions shall first be settled amicably through deliberation to reach consensus. The party raising the dispute shall give written notice thereof to the other party.</li>
<li>Should the dispute not be resolved within 30 (thirty) calendar days of the date of the notice referred to in paragraph (2), the parties agree to submit the dispute to the Depok District Court (Pengadilan Negeri Depok).</li>
</ol>`,
    },
    {
      id: 'perubahan',
      title: 'Amendments to these Terms and Conditions',
      body: `
<ol class='ayat'>
<li>Lexin reserves the right to amend, supplement or revoke all or any part of these Terms and Conditions at any time.</li>
<li>The current version of these Terms and Conditions shall at all times be published on this page, with the date of the latest update shown at the top of the page. In the case of material amendments, Lexin shall give notice through the Site.</li>
<li>Continued use of the Site after an amendment takes effect shall constitute the User’s acceptance of the amended Terms and Conditions.</li>
</ol>`,
    },
    {
      id: 'lain-lain',
      title: 'Miscellaneous',
      body: `
<ol class='ayat'>
<li><strong>Language.</strong> These Terms and Conditions are made in the Indonesian and English languages. In the event of any discrepancy in interpretation, the Indonesian version shall prevail.</li>
<li><strong>Severability.</strong> If any provision of these Terms and Conditions is held to be invalid, void or unenforceable, the remaining provisions shall remain in full force and effect.</li>
<li><strong>Waiver.</strong> No failure or delay by Lexin in exercising any right or enforcing any provision shall operate as a waiver of that right or provision.</li>
<li><strong>Assignment.</strong> The User is prohibited from assigning or transferring any of its rights and/or obligations under these Terms and Conditions to any other party without Lexin’s prior written consent.</li>
<li><strong>Entire Arrangement.</strong> These Terms and Conditions, together with the product terms of use and the written agreements referred to in Clauses 3 and 14, constitute the entire arrangement between the User and Lexin in respect of the Site.</li>
</ol>`,
    },
    {
      id: 'kontak',
      title: 'Correspondence Address',
      body: `
<p>Enquiries concerning these Terms and Conditions, requests for permission, reports of copyright infringement and requests relating to Personal Data shall be addressed to:</p>
<p><strong>Lexin, Center for Legal Informatics</strong><br />Faculty of Computer Science, Universitas Indonesia<br />Kampus UI Depok, Depok, West Java 16424, Indonesia<br />Email: <a href='mailto:{email}'>{email}</a></p>
<p>Further contact details are available on the <a href='{url:kontak/}'>Contact</a> page.</p>`,
    },
  ],
};

export const terms = { id, en };

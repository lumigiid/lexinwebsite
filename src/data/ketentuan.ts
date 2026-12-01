// Copy for the Syarat dan Ketentuan page (/syarat-ketentuan/, /en/syarat-ketentuan/).
// Each section body is HTML. Placeholders filled in by KetentuanPage.astro:
//   {email}        the main contact mailbox (MAIN_EMAIL)
//   {url:<path>}   an internal link in the page's language, e.g. {url:kontak/}
// The privacy section describes only what the site really does (see BaseLayout.astro for
// Google Analytics and Google Fonts, ProdukPage.astro for the YouTube player, Header.astro for
// sessionStorage). If you add a form, a tracker or a new embed, update the privacy section too.
// Keep the Indonesian and English versions in step, and change `updated` on every edit.

export interface Section { id: string; /** HTML allowed (for <em>). */ title: string; body: string }
export interface Terms {
  title: string;
  intro: string;
  updatedLabel: string;
  updated: string;
  summaryTitle: string;
  summary: string[];
  tocTitle: string;
  expandAll: string;
  collapseAll: string;
  sections: Section[];
}

const id: Terms = {
  title: 'Syarat dan Ketentuan',
  intro: 'Ketentuan ini mengatur penggunaan situs Lexin, isinya, dan produk yang lahir dari riset Lexin. Kebijakan privasi ada di bagian 7.',
  updatedLabel: 'Terakhir diperbarui',
  updated: '2 Desember 2026',
  summaryTitle: 'Ringkasan',
  summary: [
    'Semua isi situs ini, dan semua keluaran Klaussa, FiskalLink, LexID, serta produk turunan Lexin lain, <strong>bukan nasihat hukum</strong>. Untuk masalah hukum konkret, hubungi advokat.',
    'Isi situs ini dilindungi <strong>hak kekayaan intelektual</strong> Lexin dan Universitas Indonesia, kecuali materi milik pihak lain yang disebut di bagian 4.',
    '<strong>Dilarang menduplikasi</strong> isi situs ini tanpa izin tertulis, termasuk menyalin, mencerminkan, mengambil data secara otomatis, atau memakainya untuk melatih model AI.',
    'Situs ini tidak punya akun atau formulir. Kami memakai Google Analytics di domain resmi dan menerima data Anda hanya jika Anda mengirim email.',
    'Ringkasan ini membantu membaca. Yang mengikat adalah isi lengkap di bawah.',
  ],
  tocTitle: 'Daftar isi',
  expandAll: 'Buka semua',
  collapseAll: 'Tutup semua',
  sections: [
    {
      id: 'tentang',
      title: 'Tentang ketentuan ini',
      body: `
<p>Situs <a href='https://lexin.cs.ui.ac.id'>lexin.cs.ui.ac.id</a> (“Situs”) dikelola oleh Lexin, Pusat Informatika Hukum, Fakultas Ilmu Komputer Universitas Indonesia, Kampus UI Depok, Depok, Jawa Barat 16424. Lexin adalah unit di bawah Fakultas Ilmu Komputer Universitas Indonesia dan bukan badan hukum tersendiri. Dalam ketentuan ini, “Lexin” atau “kami” berarti Lexin bersama Universitas Indonesia sebagai institusi induknya.</p>
<p>Dengan membuka atau memakai Situs, Anda menyatakan sudah membaca, memahami, dan menyetujui Syarat dan Ketentuan ini (“Ketentuan”). Jika Anda tidak setuju, berhentilah memakai Situs.</p>
<p>Istilah yang dipakai dalam Ketentuan ini:</p>
<ul>
<li><strong>Konten</strong>: semua materi di Situs, termasuk teks, artikel Wawasan, profil anggota, daftar publikasi, deskripsi riset dan produk, foto, video, grafik, ikon, logo, desain visual, susunan halaman, dan kode sumber Situs.</li>
<li><strong>Produk Turunan</strong>: produk, prototipe, demo, model, <em>dataset</em>, perangkat lunak, kajian, <em>policy brief</em>, materi pelatihan, dan presentasi yang lahir dari riset Lexin, termasuk Klaussa, FiskalLink, dan LexID.</li>
<li><strong>Pengguna</strong> atau <strong>Anda</strong>: setiap orang atau lembaga yang membuka atau memakai Situs.</li>
</ul>
<p>Ketentuan ini tunduk pada hukum Republik Indonesia, termasuk Undang-Undang Nomor 28 Tahun 2014 tentang Hak Cipta (“UU Hak Cipta”), Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (“UU PDP”), dan Undang-Undang Nomor 11 Tahun 2008 tentang Informasi dan Transaksi Elektronik beserta perubahannya (“UU ITE”).</p>`,
    },
    {
      id: 'bukan-nasihat-hukum',
      title: 'Bukan nasihat hukum',
      body: `
<p>Semua Konten disediakan sebagai informasi umum untuk keperluan pendidikan dan riset. Konten <strong>bukan</strong> nasihat hukum, pendapat hukum (<em>legal opinion</em>), atau jasa hukum sebagaimana dimaksud Undang-Undang Nomor 18 Tahun 2003 tentang Advokat.</p>
<p>Ketentuan berikut berlaku tanpa kecuali:</p>
<ol>
<li>Membuka Situs, membaca Konten, mengirim email kepada kami, atau memakai Produk Turunan <strong>tidak menimbulkan hubungan advokat dan klien</strong> antara Anda dan Lexin, Universitas Indonesia, atau anggota Lexin.</li>
<li>Hukum terus berubah. Konten dapat tidak lengkap, sudah tidak berlaku, atau keliru. Setiap artikel menggambarkan keadaan pada tanggal terbitnya, dan kami tidak wajib memperbaruinya.</li>
<li>Pandangan anggota Lexin dalam artikel, publikasi, presentasi, wawancara, atau acara adalah pandangan akademik pribadi. Pandangan itu bukan sikap resmi Universitas Indonesia atau Fakultas Ilmu Komputer.</li>
<li>Jangan mengambil, menunda, atau membatalkan tindakan hukum hanya berdasarkan Konten. Untuk masalah hukum konkret, konsultasikan advokat atau profesional hukum yang berwenang.</li>
<li>Kutipan peraturan, putusan, atau dokumen resmi di Situs bisa berbeda dari naskah resminya. Yang berlaku adalah naskah resmi yang diterbitkan instansi berwenang, misalnya Lembaran Negara, Berita Negara, JDIH, atau direktori putusan Mahkamah Agung.</li>
</ol>`,
    },
    {
      id: 'produk-turunan',
      title: 'Produk turunan dan keluaran AI',
      body: `
<p>Penegasan di bagian 2 berlaku juga untuk semua Produk Turunan. Keluaran Klaussa, FiskalLink, LexID, model, prototipe, dan demo Lexin <strong>bukan nasihat hukum</strong>, dalam bentuk apa pun. Ini mencakup jawaban, ringkasan, analisis regulasi, telaah dokumen, klasifikasi atau prediksi putusan, atribusi anggaran, dan rekomendasi.</p>
<p>Banyak Produk Turunan memakai kecerdasan artifisial (AI). Keluaran AI dapat keliru. Contohnya: salah mengutip pasal, merujuk peraturan yang sudah dicabut, melewatkan pengecualian, atau menyimpulkan hal yang tidak ada di sumbernya. Karena itu:</p>
<ul>
<li>periksa setiap keluaran terhadap sumber hukum primer sebelum Anda memakainya;</li>
<li>keputusan dan akibatnya tetap menjadi tanggung jawab Anda;</li>
<li>jangan memakai keluaran sebagai satu-satunya dasar keputusan yang berdampak hukum, keuangan, atau pada hak orang lain.</li>
</ul>
<p>Klaussa, FiskalLink, dan Produk Turunan lain yang dioperasikan sebagai layanan tersendiri memiliki syarat penggunaan dan kebijakan privasi masing-masing. Untuk penggunaan produk tersebut, syarat produk itulah yang berlaku. Ketentuan ini tetap berlaku untuk informasi tentang produk tersebut yang ada di Situs.</p>
<p>Kajian, rekomendasi kebijakan, atau pendampingan yang Lexin berikan kepada instansi berdasarkan perjanjian tertulis tunduk pada perjanjian itu. Kajian tersebut adalah kajian akademik. Kajian itu tidak termasuk nasihat hukum dari advokat.</p>`,
    },
    {
      id: 'kekayaan-intelektual',
      title: 'Hak kekayaan intelektual',
      body: `
<p>Seluruh Konten dilindungi hak kekayaan intelektual, antara lain berdasarkan UU Hak Cipta dan Undang-Undang Nomor 20 Tahun 2016 tentang Merek dan Indikasi Geografis. Kecuali disebutkan lain, hak tersebut dipegang oleh Lexin dan Universitas Indonesia, bersama para anggota Lexin yang menciptakan Konten itu.</p>
<p>Hak tersebut mencakup:</p>
<ul>
<li>teks, artikel, deskripsi riset, dan terjemahannya;</li>
<li>pemilihan, susunan, dan anotasi materi, termasuk kompilasi data dan rangkuman peraturan atau putusan;</li>
<li>desain visual, tata letak, grafik, ilustrasi, foto, dan video karya tim Lexin;</li>
<li>kode sumber Situs, kecuali bagian yang dirilis dengan lisensi terbuka;</li>
<li>nama “Lexin”, logo Lexin, simbol simpul Lexin, dan identitas visual Lexin lainnya.</li>
</ul>
<p>Materi berikut <strong>bukan</strong> milik Lexin dan tetap menjadi hak pemiliknya masing-masing:</p>
<ul>
<li>nama, logo, dan lambang Universitas Indonesia, yang dipakai sesuai ketentuan Universitas Indonesia;</li>
<li>nama dan logo mitra, pemberi dana, dan lembaga yang ditampilkan di Situs, misalnya kementerian, lembaga pemerintah, perusahaan, dan program inkubasi. Logo tersebut ditampilkan untuk menyebut kerja sama atau pengakuan. Penampilan itu tidak berarti pemilik logo mendukung isi Situs;</li>
<li>nama dan logo Klaussa dan FiskalLink, yang dimiliki oleh pengelola produk masing-masing;</li>
<li>publikasi ilmiah yang terdaftar di Situs. Hak ciptanya dapat dipegang penulis, penerbit, atau penyelenggara konferensi;</li>
<li>video dan materi yang dimuat dari layanan pihak ketiga, misalnya YouTube.</li>
</ul>
<p>Teks peraturan perundang-undangan dan putusan pengadilan tidak dilindungi hak cipta (Pasal 42 UU Hak Cipta). Pemilihan, susunan, anotasi, dan analisis Lexin atas teks tersebut tetap dilindungi.</p>
<p>Ketentuan ini tidak memberi Anda lisensi atau hak apa pun atas Konten, selain hak terbatas untuk membuka dan membaca Konten untuk keperluan pribadi yang tidak komersial, serta penggunaan yang diizinkan di bagian 6.</p>`,
    },
    {
      id: 'larangan',
      title: 'Larangan menduplikasi dan penggunaan terlarang',
      body: `
<p>Tanpa izin tertulis dari Lexin, Anda <strong>dilarang</strong>:</p>
<ol>
<li>menyalin, memperbanyak, menerbitkan ulang, mengunggah ulang, mendistribusikan, menjual, menyewakan, atau melisensikan sebagian atau seluruh Konten, dalam media atau format apa pun;</li>
<li>mencerminkan (<em>mirroring</em>) Situs, atau menampilkan Situs di dalam bingkai (<em>framing</em>) situs atau aplikasi lain;</li>
<li>membuat situs, produk, publikasi, atau materi yang meniru tampilan, susunan, atau isi Situs, atau yang dapat membuat orang mengira materi itu berasal dari Lexin;</li>
<li>mengambil Konten secara otomatis atau dalam jumlah besar, misalnya dengan <em>scraping</em>, <em>crawling</em>, <em>bot</em>, atau skrip. Mesin pencari boleh mengindeks halaman Situs agar muncul di hasil pencarian;</li>
<li>memakai Konten untuk melatih, menyetel (<em>fine-tuning</em>), atau mengevaluasi model AI atau <em>machine learning</em>, atau untuk membangun <em>dataset</em>, basis pengetahuan, atau indeks <em>retrieval</em>;</li>
<li>memakai nama, logo, atau identitas visual Lexin atau Universitas Indonesia dengan cara yang menyiratkan kerja sama, dukungan, atau afiliasi yang tidak ada;</li>
<li>menghapus, menyembunyikan, atau mengubah pemberitahuan hak cipta, atribusi, kredit foto, atau keterangan sumber;</li>
<li>mengganggu keamanan atau kinerja Situs, termasuk mencoba masuk ke sistem tanpa hak, menyebarkan perangkat lunak berbahaya, membebani <em>server</em> secara berlebihan, atau melakukan uji penetrasi tanpa izin;</li>
<li>memakai Situs atau Konten untuk perbuatan yang melanggar hukum, menyesatkan, atau merugikan orang lain.</li>
</ol>
<p>Pelanggaran atas larangan ini dapat ditindak dengan upaya hukum perdata maupun pidana sesuai UU Hak Cipta, UU ITE, dan peraturan lain yang berlaku. Kami juga dapat memblokir akses dari pihak yang melanggar.</p>`,
    },
    {
      id: 'penggunaan-diizinkan',
      title: 'Penggunaan yang diizinkan',
      body: `
<p>Larangan di bagian 5 tidak menghapus hak yang diberikan undang-undang. Anda boleh:</p>
<ul>
<li><strong>mengutip sebagian kecil</strong> Konten untuk pendidikan, penelitian, penulisan karya ilmiah, laporan, kritik, atau tinjauan, dengan menyebut sumber secara lengkap dan tanpa merugikan kepentingan yang wajar dari Lexin (Pasal 44 ayat (1) UU Hak Cipta). Sebutkan judul, “Lexin, Universitas Indonesia”, alamat URL halaman, dan tanggal akses;</li>
<li><strong>membagikan tautan</strong> ke halaman Situs, termasuk di media sosial, selama tautan itu tidak menyiratkan dukungan dari Lexin;</li>
<li><strong>memakai data dan kode terbuka</strong> yang Lexin rilis, misalnya <em>dataset</em> LexID dan repositori di <a href='https://github.com/lab-lexin'>github.com/lab-lexin</a>, sesuai lisensi yang tercantum di masing-masing repositori. Untuk materi tersebut, bagian 5 tidak berlaku dan lisensinya yang menentukan;</li>
<li><strong>mencetak atau menyimpan</strong> satu salinan halaman untuk keperluan pribadi yang tidak komersial.</li>
</ul>
<p>Untuk penggunaan lain, misalnya menerbitkan ulang artikel, memakai foto, atau memakai Konten dalam bahan ajar atau produk, kirim permintaan izin ke <a href='mailto:{email}'>{email}</a>. Sebutkan materi yang ingin dipakai, tujuan, dan medianya. Izin hanya sah jika diberikan secara tertulis.</p>`,
    },
    {
      id: 'privasi',
      title: 'Kebijakan privasi',
      body: `
<p>Bagian ini menjelaskan data pribadi apa yang diproses saat Anda memakai Situs, untuk apa, dan apa hak Anda berdasarkan UU PDP. Prinsip kami: kumpulkan sesedikit mungkin.</p>
<h3>7.1 Yang tidak kami lakukan</h3>
<p>Situs tidak punya akun, pendaftaran, formulir, kolom komentar, atau pembayaran. Kami tidak menjual data pribadi, tidak memasang iklan, dan tidak memakai data Anda untuk profil iklan.</p>
<h3>7.2 Data yang diproses</h3>
<ul>
<li><strong>Statistik kunjungan (Google Analytics 4).</strong> Hanya aktif di domain lexin.cs.ui.ac.id. Data yang tercatat: halaman yang dibuka, waktu kunjungan, perkiraan lokasi (negara dan kota), jenis perangkat, peramban (<em>browser</em>), sistem operasi, situs asal kunjungan (<em>referrer</em>), dan pengenal acak yang disimpan dalam <em>cookie</em>. Menurut Google, Google Analytics 4 tidak mencatat atau menyimpan alamat IP. Kami memakai data ini dalam bentuk agregat untuk mengetahui halaman mana yang dibaca dan memperbaiki isi Situs. Kami tidak menggabungkannya dengan data yang dapat mengidentifikasi Anda.</li>
<li><strong>Log <em>server</em>.</strong> Situs di-<em>host</em> oleh Fakultas Ilmu Komputer Universitas Indonesia. <em>Server</em> web dapat mencatat alamat IP, waktu akses, halaman yang diminta, dan <em>user agent</em> peramban. Log ini dipakai untuk keamanan dan pemecahan masalah teknis.</li>
<li><strong>Huruf (Google Fonts).</strong> Saat halaman dibuka, peramban Anda memuat huruf dari <em>server</em> Google. Google menerima alamat IP dan <em>user agent</em> peramban Anda.</li>
<li><strong>Video YouTube.</strong> Di halaman <a href='{url:produk/}'>Produk</a>, video Klaussa dimuat dari youtube-nocookie.com hanya setelah Anda menekan tombol putar. Setelah itu, YouTube (Google) dapat memproses data Anda sesuai kebijakannya. Video lain di Situs disimpan di <em>server</em> Situs sendiri.</li>
<li><strong>Email.</strong> Jika Anda mengirim email ke alamat kontak Lexin, kami menerima alamat email, nama, isi pesan, dan lampiran Anda. Data ini dipakai untuk membalas dan menindaklanjuti pesan Anda. Email dikelola di layanan email Universitas Indonesia.</li>
<li><strong>Data anggota dan peserta.</strong> Profil anggota (nama, foto, jabatan, pendidikan, publikasi) ditampilkan dengan persetujuan anggota yang bersangkutan. Foto kegiatan di Wawasan dapat memperlihatkan peserta acara.</li>
</ul>
<h3>7.3 Dasar pemrosesan</h3>
<p>Sesuai Pasal 20 ayat (2) UU PDP, kami memproses data atas dasar:</p>
<ul>
<li><strong>kepentingan yang sah</strong> (huruf f) untuk statistik kunjungan, log <em>server</em>, pemuatan huruf, dan membalas email yang Anda kirim. Kepentingan itu adalah menjaga Situs tetap aman dan berguna serta menanggapi pesan Anda;</li>
<li><strong>persetujuan</strong> (huruf a) untuk memuat video YouTube setelah Anda menekan tombol putar, serta untuk profil anggota dan foto yang dipublikasikan.</li>
</ul>
<h3>7.4 Pihak yang menerima data</h3>
<ul>
<li>Google LLC dan afiliasinya, untuk Google Analytics, Google Fonts, dan YouTube. Google dapat memproses data di luar wilayah Indonesia, termasuk di Amerika Serikat. Pemrosesan oleh Google tunduk pada <a href='https://policies.google.com/privacy'>Kebijakan Privasi Google</a>.</li>
<li>Fakultas Ilmu Komputer dan Universitas Indonesia, sebagai pengelola <em>hosting</em> dan email.</li>
<li>Instansi penegak hukum atau pihak lain, hanya jika diwajibkan peraturan perundang-undangan atau perintah pengadilan.</li>
</ul>
<h3>7.5 Lama penyimpanan</h3>
<p>Data statistik disimpan sesuai batas retensi yang diatur di Google Analytics, lalu dihapus otomatis. Log <em>server</em> disimpan sesuai kebijakan Fakultas Ilmu Komputer. Email disimpan selama diperlukan untuk menindaklanjuti pesan Anda dan sesuai kebijakan arsip Universitas Indonesia.</p>
<h3>7.6 Keamanan</h3>
<p>Kami membatasi data yang dikumpulkan dan membatasi akses ke data tersebut. Tidak ada sistem yang sepenuhnya aman. Jika terjadi kegagalan pelindungan data pribadi, kami akan memberi tahu sesuai Pasal 46 UU PDP.</p>
<h3>7.7 Hak Anda</h3>
<p>Berdasarkan Pasal 5 sampai Pasal 13 UU PDP, Anda berhak:</p>
<ul>
<li>mendapat informasi tentang pemrosesan data pribadi Anda;</li>
<li>mengakses dan mendapat salinan data pribadi Anda;</li>
<li>melengkapi, memperbarui, dan memperbaiki data yang keliru;</li>
<li>meminta pemrosesan dihentikan, atau data dihapus atau dimusnahkan;</li>
<li>menarik kembali persetujuan yang sudah Anda berikan;</li>
<li>menunda atau membatasi pemrosesan;</li>
<li>mengajukan keberatan atas keputusan yang diambil hanya berdasarkan pemrosesan otomatis;</li>
<li>menggugat dan menerima ganti rugi atas pelanggaran pemrosesan data pribadi Anda;</li>
<li>mendapatkan dan menggunakan data pribadi Anda dalam format yang lazim dipakai atau dapat dibaca sistem elektronik.</li>
</ul>
<p>Untuk memakai hak ini, kirim email ke <a href='mailto:{email}'>{email}</a> dengan subjek “Lexin · Data pribadi”. Anggota atau peserta acara yang ingin profil atau fotonya diubah atau dihapus dapat memakai alamat yang sama. Kami dapat meminta informasi tambahan untuk memastikan permintaan datang dari pemilik data. Untuk data yang dipegang Google, Anda juga dapat memakai pengaturan di akun Google Anda.</p>
<h3>7.8 Anak</h3>
<p>Situs tidak ditujukan untuk anak. Kami tidak dengan sengaja mengumpulkan data pribadi anak. Jika Anda orang tua atau wali dan mengetahui anak Anda mengirim data pribadi kepada kami, hubungi kami agar data itu kami hapus.</p>`,
    },
    {
      id: 'cookie',
      title: '<em>Cookie</em> dan penyimpanan di peramban',
      body: `
<p>Situs memakai sedikit <em>cookie</em> dan penyimpanan peramban:</p>
<div class='tbl'><table>
<thead><tr><th>Nama</th><th>Pemasang</th><th>Fungsi</th><th>Masa berlaku</th></tr></thead>
<tbody>
<tr><td><code>_ga</code></td><td>Google Analytics</td><td>Membedakan pengunjung secara acak untuk statistik</td><td>2 tahun</td></tr>
<tr><td><code>_ga_&lt;ID&gt;</code></td><td>Google Analytics</td><td>Menyimpan status sesi kunjungan</td><td>2 tahun</td></tr>
<tr><td>Penyimpanan sesi</td><td>Situs</td><td>Mengingat posisi gulir saat Anda berganti bahasa. Tidak dikirim ke <em>server</em></td><td>Sampai <em>tab</em> ditutup</td></tr>
<tr><td><em>Cookie</em> YouTube</td><td>YouTube</td><td>Hanya setelah Anda memutar video di halaman Produk</td><td>Menurut kebijakan YouTube</td></tr>
</tbody></table></div>
<p><em>Cookie</em> Google Analytics hanya dipasang di domain resmi lexin.cs.ui.ac.id. Anda dapat menolak atau menghapus <em>cookie</em> lewat pengaturan peramban, memblokir <em>cookie</em> pihak ketiga, atau memasang <a href='https://tools.google.com/dlpage/gaoptout'>Google Analytics Opt-out Browser Add-on</a>. Situs tetap dapat dipakai sepenuhnya tanpa <em>cookie</em>.</p>`,
    },
    {
      id: 'pihak-ketiga',
      title: 'Tautan dan layanan pihak ketiga',
      body: `
<p>Situs memuat tautan ke situs dan layanan pihak lain, misalnya GitHub, penerbit jurnal, situs instansi pemerintah, situs mitra, YouTube, serta situs Klaussa dan FiskalLink. Tautan disediakan untuk memudahkan Anda. Kami tidak mengendalikan dan tidak bertanggung jawab atas isi, keamanan, ketersediaan, atau praktik privasi situs tersebut. Penggunaan situs pihak ketiga tunduk pada ketentuan situs itu sendiri.</p>`,
    },
    {
      id: 'akurasi',
      title: 'Akurasi dan ketersediaan',
      body: `
<p>Konten disediakan “sebagaimana adanya” dan “sebagaimana tersedia”. Kami berusaha menjaga Konten tetap benar, tetapi tidak menjamin Konten lengkap, akurat, terbaru, atau cocok untuk tujuan tertentu.</p>
<p>Informasi tentang status produk, uji coba, mitra, pendanaan, acara, dan kesempatan partisipasi dapat berubah tanpa pemberitahuan. Kami dapat mengubah, memindahkan, atau menghapus Konten, serta menghentikan sebagian atau seluruh Situs sementara atau seterusnya, tanpa pemberitahuan dan tanpa kewajiban kepada Anda.</p>
<p>Jika Anda menemukan kesalahan, beri tahu kami di <a href='mailto:{email}'>{email}</a>.</p>`,
    },
    {
      id: 'tanggung-jawab',
      title: 'Batasan tanggung jawab',
      body: `
<p>Sejauh diizinkan hukum yang berlaku, Lexin, Universitas Indonesia, Fakultas Ilmu Komputer, serta anggota, peneliti, dan mitra Lexin tidak bertanggung jawab atas kerugian apa pun yang timbul dari atau terkait dengan:</p>
<ul>
<li>penggunaan atau ketidakmampuan memakai Situs;</li>
<li>keputusan atau tindakan yang Anda ambil berdasarkan Konten atau keluaran Produk Turunan;</li>
<li>kesalahan, kekurangan, atau keterlambatan pembaruan Konten;</li>
<li>gangguan, virus, atau akses tanpa hak ke Situs;</li>
<li>isi atau tindakan pihak ketiga, termasuk situs yang ditautkan.</li>
</ul>
<p>Batasan ini mencakup kerugian langsung, tidak langsung, insidental, khusus, atau konsekuensial, termasuk kehilangan keuntungan, data, kesempatan, atau reputasi, walaupun kami sudah diberi tahu kemungkinan kerugian tersebut. Batasan ini tidak membatasi tanggung jawab yang menurut hukum tidak boleh dibatasi.</p>`,
    },
    {
      id: 'ganti-rugi',
      title: 'Ganti rugi',
      body: `
<p>Anda setuju membebaskan Lexin, Universitas Indonesia, serta anggota dan peneliti Lexin dari tuntutan, kerugian, dan biaya, termasuk biaya advokat yang wajar, yang timbul karena Anda melanggar Ketentuan ini, melanggar hak pihak lain, atau melanggar hukum saat memakai Situs atau Konten.</p>`,
    },
    {
      id: 'kiriman',
      title: 'Masukan dan materi yang Anda kirim',
      body: `
<p>Jika Anda mengirim masukan, ide, usulan riset, data, atau materi lain kepada kami tanpa perjanjian tertulis:</p>
<ul>
<li>Anda menjamin bahwa Anda berhak mengirim materi itu dan bahwa materi itu tidak melanggar hak pihak lain;</li>
<li>kami tidak wajib menjaga kerahasiaan materi tersebut;</li>
<li>kami boleh memakai masukan dan ide umum untuk memperbaiki Situs, riset, atau Produk Turunan, tanpa kewajiban membayar imbalan;</li>
<li>hak cipta atas karya yang Anda kirim tetap milik Anda.</li>
</ul>
<p>Jangan mengirim informasi rahasia, dokumen perkara, atau data pribadi orang lain melalui email umum. Jika kolaborasi memerlukan pertukaran informasi rahasia, kami akan menandatangani perjanjian kerahasiaan terlebih dahulu.</p>`,
    },
    {
      id: 'kerja-sama',
      title: 'Acara, kerja sama, dan partisipasi',
      body: `
<p>Informasi acara, program partisipasi, dan peluang kerja sama di Situs adalah undangan untuk berdiskusi. Informasi tersebut tidak merupakan penawaran yang mengikat. Kerja sama riset, pelatihan, kajian, atau penggunaan produk baru mengikat setelah ada perjanjian tertulis yang ditandatangani pihak yang berwenang. Jika ada perbedaan antara perjanjian tersebut dan Ketentuan ini, perjanjian tersebut yang berlaku.</p>`,
    },
    {
      id: 'hukum',
      title: 'Hukum yang berlaku dan penyelesaian sengketa',
      body: `
<p>Ketentuan ini diatur dan ditafsirkan berdasarkan hukum Republik Indonesia.</p>
<p>Setiap sengketa yang timbul dari atau terkait Ketentuan ini lebih dulu diselesaikan secara musyawarah. Pihak yang mengajukan sengketa memberi tahu pihak lain secara tertulis. Jika sengketa tidak selesai dalam 30 hari sejak pemberitahuan itu, sengketa diselesaikan melalui Pengadilan Negeri Depok.</p>`,
    },
    {
      id: 'perubahan',
      title: 'Perubahan ketentuan',
      body: `
<p>Kami dapat mengubah Ketentuan ini sewaktu-waktu. Versi terbaru selalu ada di halaman ini, dengan tanggal “Terakhir diperbarui” di bagian atas. Untuk perubahan penting, kami akan menampilkan pemberitahuan di Situs. Jika Anda tetap memakai Situs setelah perubahan berlaku, Anda dianggap menyetujui Ketentuan yang baru.</p>`,
    },
    {
      id: 'lain-lain',
      title: 'Ketentuan lain',
      body: `
<ul>
<li><strong>Bahasa.</strong> Ketentuan ini tersedia dalam bahasa Indonesia dan bahasa Inggris. Jika ada perbedaan tafsir, versi bahasa Indonesia yang berlaku.</li>
<li><strong>Keterpisahan.</strong> Jika satu bagian Ketentuan ini dinyatakan tidak sah atau tidak dapat dilaksanakan, bagian lainnya tetap berlaku.</li>
<li><strong>Tidak ada pengesampingan.</strong> Jika kami tidak menegakkan suatu hak atau ketentuan, itu tidak berarti kami melepaskan hak atau ketentuan tersebut.</li>
<li><strong>Pengalihan.</strong> Anda tidak boleh mengalihkan hak atau kewajiban berdasarkan Ketentuan ini tanpa persetujuan tertulis kami.</li>
<li><strong>Keseluruhan.</strong> Ketentuan ini, bersama syarat produk dan perjanjian tertulis yang disebut di atas, merupakan keseluruhan pengaturan antara Anda dan Lexin mengenai Situs.</li>
</ul>`,
    },
    {
      id: 'kontak',
      title: 'Kontak',
      body: `
<p>Pertanyaan tentang Ketentuan ini, permintaan izin, laporan pelanggaran hak cipta, dan permintaan terkait data pribadi dapat dikirim ke:</p>
<p><strong>Lexin, Pusat Informatika Hukum</strong><br />Fakultas Ilmu Komputer, Universitas Indonesia<br />Kampus UI Depok, Depok, Jawa Barat 16424<br />Email: <a href='mailto:{email}'>{email}</a></p>
<p>Lihat juga halaman <a href='{url:kontak/}'>Kontak</a>.</p>`,
    },
  ],
};

const en: Terms = {
  title: 'Terms and Conditions',
  intro: 'These terms govern the use of the Lexin website, its content, and the products that come from Lexin research. The privacy policy is section 7.',
  updatedLabel: 'Last updated',
  updated: 'December 2, 2026',
  summaryTitle: 'Summary',
  summary: [
    'Nothing on this site, and no output of Klaussa, FiskalLink, LexID or any other Lexin derivative product, is <strong>legal advice</strong>. For a specific legal matter, consult an advocate.',
    'The content of this site is protected by the <strong>intellectual property rights</strong> of Lexin and Universitas Indonesia, except third-party material listed in section 4.',
    '<strong>Do not duplicate</strong> the content of this site without written permission. This includes copying, mirroring, automated collection, and use to train AI models.',
    'The site has no accounts or forms. We use Google Analytics on the official domain, and we receive your data only if you send us an email.',
    'This summary is a reading aid. The full text below is what applies.',
  ],
  tocTitle: 'Contents',
  expandAll: 'Expand all',
  collapseAll: 'Collapse all',
  sections: [
    {
      id: 'tentang',
      title: 'About these terms',
      body: `
<p>The website <a href='https://lexin.cs.ui.ac.id'>lexin.cs.ui.ac.id</a> (the “Site”) is operated by Lexin, the Center for Legal Informatics, Faculty of Computer Science, Universitas Indonesia, Kampus UI Depok, Depok, West Java 16424, Indonesia. Lexin is a unit of the Faculty of Computer Science, Universitas Indonesia, and is not a separate legal entity. In these terms, “Lexin”, “we” and “us” mean Lexin together with Universitas Indonesia as its parent institution.</p>
<p>By opening or using the Site, you confirm that you have read, understood and accepted these Terms and Conditions (the “Terms”). If you do not accept them, stop using the Site.</p>
<p>Defined terms:</p>
<ul>
<li><strong>Content</strong>: all material on the Site, including text, Wawasan articles, member profiles, publication lists, research and product descriptions, photos, videos, graphics, icons, logos, visual design, page layout, and the Site’s source code.</li>
<li><strong>Derivative Products</strong>: products, prototypes, demos, models, datasets, software, studies, policy briefs, training material and presentations that come from Lexin research, including Klaussa, FiskalLink and LexID.</li>
<li><strong>User</strong> or <strong>you</strong>: any person or organisation that opens or uses the Site.</li>
</ul>
<p>These Terms are governed by the laws of the Republic of Indonesia, including Law No. 28 of 2014 on Copyright (the “Copyright Law”), Law No. 27 of 2022 on Personal Data Protection (the “PDP Law”), and Law No. 11 of 2008 on Electronic Information and Transactions as amended (the “ITE Law”).</p>`,
    },
    {
      id: 'bukan-nasihat-hukum',
      title: 'Not legal advice',
      body: `
<p>All Content is general information for education and research. It is <strong>not</strong> legal advice, a legal opinion, or a legal service within the meaning of Law No. 18 of 2003 on Advocates.</p>
<p>The following applies without exception:</p>
<ol>
<li>Opening the Site, reading the Content, emailing us, or using a Derivative Product <strong>does not create an advocate–client relationship</strong> between you and Lexin, Universitas Indonesia, or any Lexin member.</li>
<li>The law changes. Content may be incomplete, out of date, or wrong. Each article reflects the position on its publication date, and we have no duty to update it.</li>
<li>Views of Lexin members in articles, publications, presentations, interviews or events are their personal academic views. They are not the official position of Universitas Indonesia or the Faculty of Computer Science.</li>
<li>Do not take, delay or abandon any legal action on the basis of the Content alone. For a specific legal matter, consult a qualified advocate or legal professional.</li>
<li>Quotations of regulations, court decisions or official documents on the Site may differ from the official text. The official text issued by the competent authority prevails, for example the State Gazette, JDIH legal databases, or the Supreme Court decision directory.</li>
</ol>`,
    },
    {
      id: 'produk-turunan',
      title: 'Derivative products and AI output',
      body: `
<p>Section 2 also applies to every Derivative Product. Output from Klaussa, FiskalLink, LexID, and Lexin models, prototypes and demos is <strong>not legal advice</strong>, in any form. This covers answers, summaries, regulatory analysis, document review, classification or prediction of court decisions, budget attribution, and recommendations.</p>
<p>Many Derivative Products use artificial intelligence (AI). AI output can be wrong. For example, it can misquote an article, cite a revoked regulation, miss an exception, or state something that is not in its source. Therefore:</p>
<ul>
<li>check every output against the primary legal source before you use it;</li>
<li>you remain responsible for your decisions and their consequences;</li>
<li>do not use any output as the only basis for a decision with legal or financial effect, or one that affects the rights of others.</li>
</ul>
<p>Klaussa, FiskalLink and other Derivative Products that run as separate services have their own terms of use and privacy policies. Those terms govern your use of the product. These Terms still apply to the information about those products on the Site.</p>
<p>Studies, policy recommendations or assistance that Lexin provides to an institution under a written agreement are governed by that agreement. Such studies are academic work. They are not legal advice from an advocate.</p>`,
    },
    {
      id: 'kekayaan-intelektual',
      title: 'Intellectual property',
      body: `
<p>All Content is protected by intellectual property rights, including under the Copyright Law and Law No. 20 of 2016 on Trademarks and Geographical Indications. Unless stated otherwise, these rights are held by Lexin and Universitas Indonesia, together with the Lexin members who created the Content.</p>
<p>These rights cover:</p>
<ul>
<li>text, articles, research descriptions and their translations;</li>
<li>the selection, arrangement and annotation of material, including data compilations and summaries of regulations or court decisions;</li>
<li>visual design, layout, graphics, illustrations, photos and videos made by the Lexin team;</li>
<li>the Site’s source code, except parts released under an open licence;</li>
<li>the name “Lexin”, the Lexin logo, the Lexin knot symbol, and other Lexin visual identity.</li>
</ul>
<p>The following material is <strong>not</strong> owned by Lexin and remains the property of its owners:</p>
<ul>
<li>the name, logo and emblem of Universitas Indonesia, used in line with Universitas Indonesia rules;</li>
<li>names and logos of partners, funders and institutions shown on the Site, such as ministries, government agencies, companies and incubation programmes. They are shown to identify a collaboration or recognition. Showing them does not mean their owners endorse the Content;</li>
<li>the Klaussa and FiskalLink names and logos, which belong to the operators of those products;</li>
<li>scientific publications listed on the Site. Their copyright may be held by the authors, publishers or conference organisers;</li>
<li>videos and material loaded from third-party services such as YouTube.</li>
</ul>
<p>The text of statutes, regulations and court decisions is not protected by copyright (Article 42 of the Copyright Law). Lexin’s selection, arrangement, annotation and analysis of that text remain protected.</p>
<p>These Terms grant you no licence or right in the Content, other than a limited right to open and read it for personal, non-commercial purposes and the permitted uses in section 6.</p>`,
    },
    {
      id: 'larangan',
      title: 'No duplication and prohibited use',
      body: `
<p>Without written permission from Lexin, you <strong>must not</strong>:</p>
<ol>
<li>copy, reproduce, republish, re-upload, distribute, sell, rent or license any part of the Content, in any medium or format;</li>
<li>mirror the Site, or display it inside a frame on another site or app;</li>
<li>make a site, product, publication or material that imitates the look, structure or content of the Site, or that could lead people to believe it comes from Lexin;</li>
<li>collect Content automatically or in bulk, for example by scraping, crawling, bots or scripts. Search engines may index Site pages so that they appear in search results;</li>
<li>use Content to train, fine-tune or evaluate AI or machine learning models, or to build datasets, knowledge bases or retrieval indexes;</li>
<li>use the name, logo or visual identity of Lexin or Universitas Indonesia in a way that suggests a collaboration, endorsement or affiliation that does not exist;</li>
<li>remove, hide or alter copyright notices, attributions, photo credits or source notes;</li>
<li>interfere with the security or performance of the Site, including attempting unauthorised access, spreading malicious software, overloading the server, or running penetration tests without permission;</li>
<li>use the Site or Content for anything unlawful, misleading or harmful to others.</li>
</ol>
<p>A breach of these prohibitions may lead to civil and criminal action under the Copyright Law, the ITE Law and other applicable laws. We may also block access from anyone in breach.</p>`,
    },
    {
      id: 'penggunaan-diizinkan',
      title: 'Permitted use',
      body: `
<p>Section 5 does not remove rights given by law. You may:</p>
<ul>
<li><strong>quote small parts</strong> of the Content for education, research, academic writing, reports, criticism or review, with full attribution and without unreasonably harming Lexin’s legitimate interests (Article 44(1) of the Copyright Law). Cite the title, “Lexin, Universitas Indonesia”, the page URL, and the date of access;</li>
<li><strong>share links</strong> to Site pages, including on social media, provided the link does not suggest endorsement by Lexin;</li>
<li><strong>use open data and code</strong> released by Lexin, such as the LexID dataset and the repositories at <a href='https://github.com/lab-lexin'>github.com/lab-lexin</a>, under the licence stated in each repository. For that material, section 5 does not apply and its licence governs;</li>
<li><strong>print or save</strong> one copy of a page for personal, non-commercial use.</li>
</ul>
<p>For any other use, such as republishing an article, using a photo, or using Content in teaching material or a product, email a permission request to <a href='mailto:{email}'>{email}</a>. State the material, the purpose and the medium. Permission is valid only in writing.</p>`,
    },
    {
      id: 'privasi',
      title: 'Privacy policy',
      body: `
<p>This section explains what personal data is processed when you use the Site, why, and your rights under the PDP Law. Our principle is to collect as little as possible.</p>
<h3>7.1 What we do not do</h3>
<p>The Site has no accounts, sign-ups, forms, comments or payments. We do not sell personal data, show advertising, or use your data for advertising profiles.</p>
<h3>7.2 Data we process</h3>
<ul>
<li><strong>Visit statistics (Google Analytics 4).</strong> Active only on the lexin.cs.ui.ac.id domain. It records the pages you open, the time of the visit, approximate location (country and city), device type, browser, operating system, referring site, and a random identifier stored in a cookie. According to Google, Google Analytics 4 does not log or store IP addresses. We use this data in aggregate to see which pages are read and to improve the Site. We do not combine it with data that identifies you.</li>
<li><strong>Server logs.</strong> The Site is hosted by the Faculty of Computer Science, Universitas Indonesia. The web server may record your IP address, time of access, requested page, and browser user agent. These logs are used for security and troubleshooting.</li>
<li><strong>Fonts (Google Fonts).</strong> When a page opens, your browser loads a font from Google’s servers. Google receives your IP address and browser user agent.</li>
<li><strong>YouTube video.</strong> On the <a href='{url:produk/}'>Products</a> page, the Klaussa video loads from youtube-nocookie.com only after you press play. From then on, YouTube (Google) may process your data under its own policies. Other videos on the Site are served from the Site’s own server.</li>
<li><strong>Email.</strong> If you email Lexin’s contact address, we receive your email address, name, message and attachments. We use them to reply to and follow up on your message. Email is handled on the Universitas Indonesia email service.</li>
<li><strong>Members and participants.</strong> Member profiles (name, photo, role, education, publications) are published with the consent of the member. Event photos in Wawasan may show event participants.</li>
</ul>
<h3>7.3 Legal basis</h3>
<p>Under Article 20(2) of the PDP Law, we process data on the basis of:</p>
<ul>
<li><strong>legitimate interest</strong> (point f) for visit statistics, server logs, font loading, and replying to emails you send. That interest is keeping the Site secure and useful and answering your messages;</li>
<li><strong>consent</strong> (point a) for loading the YouTube video after you press play, and for published member profiles and photos.</li>
</ul>
<h3>7.4 Who receives data</h3>
<ul>
<li>Google LLC and its affiliates, for Google Analytics, Google Fonts and YouTube. Google may process data outside Indonesia, including in the United States. Google’s processing is governed by the <a href='https://policies.google.com/privacy'>Google Privacy Policy</a>.</li>
<li>The Faculty of Computer Science and Universitas Indonesia, as operators of the hosting and email.</li>
<li>Law enforcement or other parties, only when required by law or a court order.</li>
</ul>
<h3>7.5 Retention</h3>
<p>Statistics are kept for the retention period set in Google Analytics and then deleted automatically. Server logs are kept under the Faculty of Computer Science’s policy. Emails are kept as long as needed to follow up on your message and under the Universitas Indonesia archive policy.</p>
<h3>7.6 Security</h3>
<p>We limit the data we collect and who can access it. No system is fully secure. If a personal data protection failure occurs, we will give notice as required by Article 46 of the PDP Law.</p>
<h3>7.7 Your rights</h3>
<p>Under Articles 5 to 13 of the PDP Law, you have the right to:</p>
<ul>
<li>be informed about the processing of your personal data;</li>
<li>access and obtain a copy of your personal data;</li>
<li>complete, update and correct inaccurate data;</li>
<li>have processing stopped, or have your data deleted or destroyed;</li>
<li>withdraw consent you have given;</li>
<li>delay or restrict processing;</li>
<li>object to decisions based solely on automated processing;</li>
<li>sue and receive compensation for violations in the processing of your personal data;</li>
<li>obtain and use your personal data in a commonly used or machine-readable format.</li>
</ul>
<p>To use these rights, email <a href='mailto:{email}'>{email}</a> with the subject “Lexin · Personal data”. Members or event participants who want their profile or photo changed or removed can use the same address. We may ask for more information to confirm that the request comes from the data subject. For data held by Google, you can also use the settings in your Google account.</p>
<h3>7.8 Children</h3>
<p>The Site is not directed at children. We do not knowingly collect personal data from children. If you are a parent or guardian and learn that your child has sent us personal data, contact us and we will delete it.</p>`,
    },
    {
      id: 'cookie',
      title: 'Cookies and browser storage',
      body: `
<p>The Site uses a small number of cookies and browser storage:</p>
<div class='tbl'><table>
<thead><tr><th>Name</th><th>Set by</th><th>Purpose</th><th>Duration</th></tr></thead>
<tbody>
<tr><td><code>_ga</code></td><td>Google Analytics</td><td>Distinguishes visitors at random for statistics</td><td>2 years</td></tr>
<tr><td><code>_ga_&lt;ID&gt;</code></td><td>Google Analytics</td><td>Keeps the state of a visit session</td><td>2 years</td></tr>
<tr><td>Session storage</td><td>The Site</td><td>Remembers your scroll position when you switch language. Never sent to a server</td><td>Until the tab closes</td></tr>
<tr><td>YouTube cookies</td><td>YouTube</td><td>Only after you play the video on the Products page</td><td>Per YouTube’s policy</td></tr>
</tbody></table></div>
<p>Google Analytics cookies are set only on the official lexin.cs.ui.ac.id domain. You can refuse or delete cookies in your browser settings, block third-party cookies, or install the <a href='https://tools.google.com/dlpage/gaoptout'>Google Analytics Opt-out Browser Add-on</a>. The Site works fully without cookies.</p>`,
    },
    {
      id: 'pihak-ketiga',
      title: 'Third-party links and services',
      body: `
<p>The Site links to other sites and services, such as GitHub, journal publishers, government websites, partner websites, YouTube, and the Klaussa and FiskalLink websites. These links are provided for convenience. We do not control and are not responsible for their content, security, availability or privacy practices. Your use of a third-party site is governed by that site’s own terms.</p>`,
    },
    {
      id: 'akurasi',
      title: 'Accuracy and availability',
      body: `
<p>Content is provided “as is” and “as available”. We try to keep it correct, but we do not guarantee that it is complete, accurate, current, or fit for any particular purpose.</p>
<p>Information about product status, pilots, partners, funding, events and participation opportunities may change without notice. We may change, move or remove Content, and suspend or discontinue all or part of the Site, temporarily or permanently, without notice and without liability to you.</p>
<p>If you find an error, tell us at <a href='mailto:{email}'>{email}</a>.</p>`,
    },
    {
      id: 'tanggung-jawab',
      title: 'Limitation of liability',
      body: `
<p>To the extent permitted by applicable law, Lexin, Universitas Indonesia, the Faculty of Computer Science, and Lexin’s members, researchers and partners are not liable for any loss arising from or related to:</p>
<ul>
<li>the use of, or inability to use, the Site;</li>
<li>decisions or actions you take based on the Content or on Derivative Product output;</li>
<li>errors, omissions or delayed updates in the Content;</li>
<li>disruption, viruses or unauthorised access to the Site;</li>
<li>third-party content or conduct, including linked sites.</li>
</ul>
<p>This covers direct, indirect, incidental, special and consequential loss, including loss of profit, data, opportunity or reputation, even if we were told such loss was possible. It does not limit any liability that cannot be limited by law.</p>`,
    },
    {
      id: 'ganti-rugi',
      title: 'Indemnity',
      body: `
<p>You agree to hold harmless Lexin, Universitas Indonesia, and Lexin’s members and researchers from claims, losses and costs, including reasonable legal fees, arising from your breach of these Terms, your infringement of the rights of others, or your breach of the law while using the Site or Content.</p>`,
    },
    {
      id: 'kiriman',
      title: 'Feedback and material you send',
      body: `
<p>If you send us feedback, ideas, research proposals, data or other material without a written agreement:</p>
<ul>
<li>you warrant that you have the right to send it and that it does not infringe anyone’s rights;</li>
<li>we have no duty to keep it confidential;</li>
<li>we may use feedback and general ideas to improve the Site, our research or Derivative Products, with no obligation to pay you;</li>
<li>you keep the copyright in any work you send.</li>
</ul>
<p>Do not send confidential information, case files, or other people’s personal data through a general email address. If a collaboration needs an exchange of confidential information, we will sign a confidentiality agreement first.</p>`,
    },
    {
      id: 'kerja-sama',
      title: 'Events, collaboration and participation',
      body: `
<p>Information on events, participation programmes and collaboration opportunities on the Site is an invitation to talk. It is not a binding offer. Research collaboration, training, studies or use of a new product become binding only under a written agreement signed by authorised parties. If that agreement differs from these Terms, the agreement prevails.</p>`,
    },
    {
      id: 'hukum',
      title: 'Governing law and disputes',
      body: `
<p>These Terms are governed by and interpreted under the laws of the Republic of Indonesia.</p>
<p>Any dispute arising from or related to these Terms is first settled by consultation. The party raising the dispute notifies the other party in writing. If the dispute is not settled within 30 days of that notice, it is settled by the Depok District Court (Pengadilan Negeri Depok).</p>`,
    },
    {
      id: 'perubahan',
      title: 'Changes to these terms',
      body: `
<p>We may change these Terms at any time. The latest version is always on this page, with the “Last updated” date at the top. For material changes, we will show a notice on the Site. If you keep using the Site after a change takes effect, you accept the new Terms.</p>`,
    },
    {
      id: 'lain-lain',
      title: 'General',
      body: `
<ul>
<li><strong>Language.</strong> These Terms are available in Indonesian and English. If the two versions differ, the Indonesian version prevails.</li>
<li><strong>Severability.</strong> If any part of these Terms is held invalid or unenforceable, the rest remains in effect.</li>
<li><strong>No waiver.</strong> If we do not enforce a right or provision, we do not waive it.</li>
<li><strong>Assignment.</strong> You may not transfer your rights or obligations under these Terms without our written consent.</li>
<li><strong>Entire terms.</strong> These Terms, together with the product terms and written agreements referred to above, are the entire arrangement between you and Lexin about the Site.</li>
</ul>`,
    },
    {
      id: 'kontak',
      title: 'Contact',
      body: `
<p>Send questions about these Terms, permission requests, copyright infringement reports and personal data requests to:</p>
<p><strong>Lexin, Center for Legal Informatics</strong><br />Faculty of Computer Science, Universitas Indonesia<br />Kampus UI Depok, Depok, West Java 16424, Indonesia<br />Email: <a href='mailto:{email}'>{email}</a></p>
<p>See also the <a href='{url:kontak/}'>Contact</a> page.</p>`,
    },
  ],
};

export const terms = { id, en };

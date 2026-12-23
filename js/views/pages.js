/* Halaman Privasi dan Tentang. */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var ui = Dojo.ui, h = ui.h;

  function section(title, paras) {
    return h('section', { class: 'prose' }, h('h2', null, title), paras.map(function (p) { return h('p', null, p); }));
  }

  Dojo.views.privacy = {
    render: function (el) {
      el.appendChild(h('h1', null, 'Privasi'));
      el.appendChild(h('p', { class: 'lead' }, 'Ringkasnya: tidak ada akun, tidak ada pelacakan, dan data belajarmu tetap di browser ini.'));
      el.appendChild(section('Data belajar', [
        'Kemajuan, kartu, tulisan, dan pengaturan disimpan di localStorage browser dengan kunci "english.v1". Data tidak dikirim ke server mana pun karena aplikasi ini tidak punya server.',
        'Data tersimpan per alamat. Bila kamu membuka aplikasi dari alamat lain, data di sana terpisah. Gunakan Ekspor dan Impor di Pengaturan untuk memindahkan atau mencadangkan data.',
        'Menghapus data situs di browser juga menghapus kemajuanmu.'
      ]));
      el.appendChild(section('Rekaman suara', [
        'Rekaman dari mikrofon hanya disimpan sementara di memori halaman agar bisa kamu putar ulang. Rekaman tidak pernah diunggah, tidak disimpan ke localStorage, dan hilang saat kamu pindah layar atau menutup halaman.',
        'Mikrofon hanya aktif setelah kamu menekan tombol Rekam dan memberi izin di browser.'
      ]));
      el.appendChild(section('Cek ucapan otomatis', [
        'Fitur ini mati secara bawaan. Bila kamu menyalakannya di Pengaturan, aplikasi memakai pengenalan suara bawaan browser. Di Chrome dan Edge, suara untuk fitur ini dikirim ke server penyedia browser agar bisa dikenali. Aplikasi ini tidak menyimpan hasilnya.',
        'Bila tidak ingin suara keluar dari perangkat, biarkan fitur ini mati. Rekam dan bandingkan tetap berjalan sepenuhnya di perangkat.'
      ]));
      el.appendChild(section('Suara sintetis', [
        'Audio latihan dibuat oleh suara sintetis (TTS) di perangkatmu. Beberapa suara yang ditandai online diproses oleh layanan penyedia browser atau sistem operasi.'
      ]));
      el.appendChild(section('Salin untuk dikoreksi', [
        'Tombol ini hanya menyalin teks ke papan klip. Kamu sendiri yang memutuskan apakah dan ke mana teks itu ditempel. Jangan menempelkan data pribadi atau data kantor ke layanan pihak ketiga.'
      ]));
      el.appendChild(section('Tanpa pelacakan', [
        'Tidak ada analitik, cookie pelacak, iklan, atau skrip pihak ketiga. Semua berkas dimuat dari folder aplikasi ini sendiri.'
      ]));
    }
  };

  Dojo.views.about = {
    render: function (el) {
      el.appendChild(h('h1', null, 'Tentang English Dojo'));
      el.appendChild(h('p', { class: 'lead' }, 'Latihan bahasa Inggris untuk developer Indonesia, dari A1 menuju B1 dan B2: membaca dokumentasi, menulis pesan kerja, rapat, dan wawancara.'));
      el.appendChild(section('Cara kerjanya', [
        'Setiap sesi berisi empat bagian dengan waktu kira-kira seimbang: input bermakna (membaca dan mendengar), fokus bahasa (kosakata, tata bahasa, pelafalan), output bermakna (menulis dan berbicara), dan kelancaran (memakai bahasa yang sudah dikenal dengan lebih cepat). Pembagian ini mengikuti gagasan empat untai dari Paul Nation.',
        'Kosakata diulang dengan kartu Leitner tiga kotak (1, 3, dan 7 hari). Kamu diminta mengingat dulu sebelum melihat jawaban, karena mengingat sendiri lebih menguatkan ingatan daripada membaca ulang.'
      ]));
      el.appendChild(section('Batas yang perlu kamu tahu', [
        'Kualitas audio bergantung pada suara TTS di perangkatmu. Sebagian suara terdengar kaku atau salah melafalkan nama dan istilah teknis. Jangan jadikan TTS satu-satunya model pelafalan.',
        'Cek ucapan otomatis hanya petunjuk kasar. Aplikasi ini tidak bisa menilai pelafalan, tata bahasa lisan, atau isi jawaban wawancaramu dengan akurat.',
        'Latihan dengan manusia tetap diperlukan: rekan kerja, guru, kelompok belajar, atau wawancara simulasi dengan orang sungguhan. Aplikasi ini menyiapkan bahan dan kebiasaan, bukan pengganti percakapan nyata.',
        'Isi unit saat ini adalah draf yang ditulis tanpa pemeriksaan pengajar manusia. Bila menemukan kalimat yang janggal, catat dan tanyakan ke penutur yang fasih.',
        'Hasil tes penempatan dan penilaian unit adalah perkiraan, bukan sertifikat CEFR.'
      ]));
      el.appendChild(section('Pasang di HP', [
        '1. Buka alamat English Dojo di Chrome pada HP. Pemasangan hanya tersedia bila alamatnya diawali https (misalnya dari hosting statis), bukan dari berkas yang dibuka langsung.',
        '2. Ketuk menu tiga titik di pojok kanan atas Chrome.',
        '3. Pilih "Instal aplikasi" (pada sebagian versi tertulis "Tambahkan ke layar utama"), lalu konfirmasi.',
        '4. Buka lewat ikon English Dojo di layar utama. Setelah dibuka sekali dengan internet, aplikasi tetap bisa dipakai tanpa internet.',
        'Data belajar disimpan di perangkat dan alamat yang kamu pakai, bukan di server. HP dan laptop punya data terpisah. Untuk memindahkan progres, buka Pengaturan di perangkat lama, pilih Ekspor, lalu pilih Impor di perangkat baru.',
        'Bila ada versi baru, muncul pesan "Versi baru tersedia" dengan tombol "Muat ulang". Aplikasi tidak memuat ulang sendiri saat kamu sedang belajar.'
      ]));
      el.appendChild(section('Teknis', [
        'Situs statis: HTML, CSS, dan JavaScript tanpa framework, tanpa server, tanpa akun. Bisa dibuka langsung dari berkas atau lewat server lokal.'
      ]));
    }
  };
})();

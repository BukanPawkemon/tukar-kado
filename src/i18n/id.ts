export const id = {
  language: {
    flag: '🇮🇩',
    name: 'Bahasa Indonesia',
    id: 'Indonesian',
    switcherLabel: 'Bahasa',
  },
  errors: {
    needMoreParticipants: 'Tambahkan minimal 2 peserta untuk mulai undi.',
    invalidPairs:
      'Belum ada hasil undian yang cocok. Coba longgarkan aturan peserta, lalu undi lagi.',
    multipleMustRules:
      '{{name}} cuma bisa diwajibkan memberi kado ke satu orang. Hapus aturan wajib yang lain.',
    conflictingRules:
      'Ada dua aturan yang bentrok. {{name}} wajib memberi kado ke {{target}}, tapi juga dilarang memberi kado ke orang yang sama. Hapus salah satu aturan.',
    duplicateMustTarget:
      '{{giverA}} dan {{giverB}} sama-sama diatur harus memberi ke {{target}}, padahal cuma satu yang bisa. Hapus salah satu aturannya.',
    noValidReceiverFor:
      'Aturannya terlalu ketat. {{name}} tidak punya siapa pun lagi yang boleh diberi kado.',
    noValidGiverFor:
      'Tidak ada yang boleh memberi kado ke {{name}} dengan aturan yang ada sekarang.',
    emptyName: 'Nama kosong',
    duplicateName: 'Nama {{name}} sudah ada di daftar.',
    invalidRuleFormat: 'Aturan {{rule}} belum bisa dibaca. Cek contoh penulisannya.',
    unknownParticipant: 'Nama {{name}} di aturan belum ada di daftar peserta.',
    noValidReceivers: 'Dengan aturan ini, peserta ini tidak bisa memberi kado ke siapa pun.',
    line: 'Baris {{number}}',
  },
  home: {
    guideLink: 'Panduan dan FAQ Tukar Kado',
    vanity:
      'Berbasis <a href="https://github.com/arcanis/secretsanta" target="_blank" rel="noopener noreferrer" class="underline hover:text-gray-600">Secret Santa</a> oleh Maël Nison',
    viewSource: 'Lihat kode sumber',
    reportIssue: 'Laporkan masalah',
    changelog: 'Changelog',
    sponsor: 'Dukung di Trakteer',
    title: 'Tukar Kado',
    intro:
      'Mau bikin acara tukar kado? Undi nama, lalu bagikan link pribadi supaya tiap peserta tahu siapa yang perlu mereka beri kado.',
    steps: [
      '<strong>Tambah peserta.</strong> Ketik nama satu per satu atau pakai file Excel. Kamu bisa atur supaya pasangan atau anggota keluarga tidak saling memberi kado.',
      '<strong>Undi nama.</strong> Buat link pribadi untuk tiap peserta dengan sekali klik. Kamu juga bisa menambahkan bocoran kado dan info acara.',
      '<strong>Bagikan hasilnya.</strong> Salin link, kirim lewat WhatsApp, tampilkan kode QR, atau cetak hasil undian untuk dibagikan langsung.',
    ],
    privacy:
      'Gratis dan open source. Daftar peserta tetap tersimpan di browser kamu. Kamu bisa langsung mulai tanpa akun atau email.',
  },
  pairing: {
    title: 'Hasil Tukar Kado Kamu',
    explainer:
      'Simpan link ini untuk kamu sendiri, ya. Buka linknya untuk lihat siapa yang perlu kamu beri kado. Hasil undiannya dibuka langsung di browser kamu.',
    greeting: 'Hai, <name/>!',
    tapToOpen: 'Ketuk untuk lihat siapa yang kamu beri kado',
    assignment: 'Hai, <name/>! Ini orang yang akan kamu beri kado.',
    error:
      'Linknya tidak bisa dibuka. Mungkin linknya terpotong saat dikirim. Coba minta panitia kirim ulang.',
    startYourOwn: 'Mulai tukar kado sendiri!',
    address: 'Alamat',
    phone: 'Nomor WhatsApp',
    notes: 'Catatan',
    wishlistLink: 'Lihat wishlist-nya',
    eventInfoTitle: 'Info Acara',
    rulesReminder: '{{instructions}}',
  },
  participants: {
    title: 'Peserta',
    generationWarning:
      'Kalau daftar peserta atau pengaturan berubah, kamu perlu undi ulang. Link yang sudah dibagikan tidak akan otomatis berubah.',
    addPerson: 'Tambah Peserta',
    tryExample: 'Pakai Contoh',
    clearAll: 'Hapus Semua Peserta',
    clearAllConfirm: 'Hapus semua peserta? Ini tidak bisa dibatalkan.',
    uploadSpreadsheet: 'Pilih File Excel atau CSV',
    downloadXlsxTemplate: 'Unduh template Excel',
    generatePairs: 'Undi Nama & Buat Link',
    enterName: 'Tulis nama, tekan Enter',
    editRules: 'Edit aturan',
    removeParticipant: 'Hapus peserta',
    removeConfirm: 'Hapus {{name}} dari daftar peserta?',
    removeConfirmWithLinks:
      'Hapus {{name}}? Hasil undian juga akan terhapus. Kamu perlu undi ulang.',
    rulesCount_one: '{{count}} aturan',
    rulesCount_other: '{{count}} aturan',
    formView: 'Form',
    textView: 'Teks',
    formViewHelp:
      'Tambah peserta satu per satu. Klik ikon roda gigi untuk isi bocoran kado, alamat, atau aturan undian.',
    textViewHelp:
      'Tulis semua peserta sekaligus, satu per baris. Kamu juga bisa menulis bocoran kado, aturan undian, dan grup di tiap baris.',
    textViewPlaceholder: 'Budi\nCitra (suka kopi) #Keluarga\nAni =Budi !Citra',
    textViewLabel: 'Daftar peserta (format teks)',
    textFormatHelp: 'Lihat contoh penulisan',
    textFormatModalTitle: 'Cara Menulis Daftar Peserta',
    textFormatRules: [
      'Satu peserta per baris: <code>Budi</code>',
      'Tambahkan bocoran kado dalam kurung: <code>Budi (suka kopi)</code>',
      'Pakai tanda <code>=</code> kalau Budi wajib memberi kado ke Citra: <code>Budi =Citra</code>',
      'Pakai tanda <code>!</code> kalau Budi tidak boleh memberi kado ke Citra: <code>Budi !Citra</code>',
      'Pakai tanda <code>#</code> untuk grup. Anggota satu grup tidak akan saling memberi kado: <code>Budi #Keluarga</code>',
    ],
    textFormatExample:
      'Semuanya bisa digabung dalam satu baris: <code>Budi (suka kopi) =Citra !Ani #Keluarga</code>',
  },
  rules: {
    title: 'Aturan untuk {{name}}',
    hintLabel: 'Bocoran Kado',
    hintPlaceholder: 'Misalnya suka kopi, ukuran baju M (opsional)',
    addressLabel: 'Alamat',
    addressPlaceholder:
      'Isi kalau kadonya akan dikirim (opsional)',
    phoneLabel: 'Nomor WhatsApp',
    phonePlaceholder: '0812... (opsional)',
    notesLabel: 'Catatan',
    notesPlaceholder: 'Catatan tambahan (opsional)',
    wishlistLabel: 'Link Wishlist',
    wishlistPlaceholder: 'Tempel link wishlist (opsional)',
    groupLabel: 'Grup',
    groupPlaceholder:
      'Misalnya Keluarga Budi. Anggota satu grup tidak akan saling memberi kado.',
    addMustRule: 'Wajib beri kado ke…',
    addMustNotRule: 'Jangan beri kado ke…',
    mustBePairedWith: '{{name}} wajib memberi kado ke',
    mustNotBePairedWith: '{{name}} tidak boleh memberi kado ke',
    selectParticipant: 'Pilih peserta',
    removeRule: 'Hapus aturan',
    cancel: 'Batal',
    saveRules: 'Simpan aturan',
  },
  links: {
    title: 'Link Peserta',
    warningParticipantsChanged:
      'Daftar peserta atau aturan berubah sejak link ini dibuat. Undi ulang untuk membuat link yang baru.',
    resetAssignments: 'Undi Ulang',
    shareInstructions:
      'Kirim tiap link ke orang yang namanya tertera. Saat dibuka, link itu menampilkan siapa yang perlu dia beri kado.',
    selfSpoilWarning:
      'Mau hasil undian tetap jadi kejutan? Langsung salin dan kirim linknya tanpa dibuka dulu.',
    exportCSV: 'Unduh CSV',
    copySecretLink: 'Salin Link',
    linkCopied: 'Sudah disalin!',
    for: 'untuk',
    whatsappMessage:
      'Hai {{name}}! Ini link tukar kadomu, buka untuk lihat kamu kebagian kasih kado ke siapa:\n{{link}}\n\nCuma kamu yang bisa lihat, jangan kasih tahu orang lain ya!',
    sendWhatsApp: 'Kirim lewat WhatsApp',
    copyAll: 'Salin Semua Pesan',
    copyAllCopied: 'Semua pesan sudah disalin!',
    printSlips: 'Cetak Kartu Undian',
    showQr: 'Kode QR',
    qrModalTitle: 'Kode QR untuk {{name}}',
    close: 'Tutup',
    markSent: 'Tandai sudah dikirim',
    sentLabel: 'Terkirim',
    printSlipInstructions:
      'Scan kode QR atau buka link untuk lihat siapa yang kamu beri kado.',
    printSlipFallback: 'Kalau kode QR susah dibaca, buka link ini.',
  },
  settings: {
    title: 'Pengaturan (opsional)',
    optionalHelp:
      'Mau langsung undi? Bagian ini bisa kamu lewati. Isi kalau kamu ingin menambahkan info acara, budget, atau pesan di halaman peserta. Kamu juga bisa pilih temanya.',
    eventName: 'Nama Acara',
    eventNamePlaceholder: 'misal: Tukar Kado Kantor 2026',
    eventDate: 'Tanggal Acara',
    exchangeDeadline: 'Batas Tukar Kado',
    budgetRange: 'Budget Kado',
    budgetMinPlaceholder: 'Min',
    budgetMaxPlaceholder: 'Maks',
    themeLabel: 'Tema',
    themeChristmas: 'Natal',
    themeParty: 'Pesta',
    themeNewYear: 'Tahun Baru',
    instructions: 'Pesan untuk Peserta',
    instructionsPlaceholder:
      'misal: kadonya dibungkus ya, dibawa pas acara kantor tanggal 20',
    instructionsHelp:
      'Pesan ini akan muncul di halaman semua peserta. Singkat saja supaya linknya tidak kepanjangan.',
    backupTitle: 'Simpan & Buka File Acara',
    backupHelp:
      'Simpan file acara supaya kamu bisa buka lagi daftar peserta dan hasil undiannya kalau data browser terhapus.',
    exportEvent: 'Simpan File Acara',
    importEvent: 'Buka File Acara',
    importConfirm:
      'File ini akan mengganti daftar peserta, hasil undian, dan pengaturan saat ini. Tetap buka file?',
    importError:
      'File ini tidak bisa dibuka. Pilih file yang kamu simpan lewat tombol Simpan File Acara.',
  },
  import: {
    title: 'Tambah Peserta dari File',
    loading: 'Membaca file...',
    errorReadingFile:
      'Filenya tidak terbaca. Pastikan formatnya .csv atau .xlsx, dan ada baris judul kolom di paling atas.',
    errorEmptyFile: 'Belum ada data peserta di file ini.',
    mappingTitle: 'Cocokkan kolom dari file',
    selectNameColumn: 'Pilih kolom yang berisi nama peserta.',
    templateHelpTitle: 'Cara mengisi template',
    templateRequired: 'Isi satu peserta per baris di sheet pertama. Cukup isi kolom Nama untuk mulai.',
    templateGroup: 'Isi kolom Grup dengan nama yang sama untuk peserta yang tidak boleh saling memberi kado, misalnya Keluarga Budi. Kalau perlu, atur aturan tiap peserta setelah file dibuka.',
    blankHeader: '(kosong)',
    fieldIgnore: 'Jangan impor',
    fieldName: 'Nama',
    fieldAddress: 'Alamat',
    fieldPhone: 'Telepon',
    fieldHint: 'Bocoran Kado',
    fieldNotes: 'Catatan',
    fieldWishlistUrl: 'URL Wishlist',
    fieldGroupId: 'Grup',
    previewTitle: 'Cek Daftar Peserta',
    rowNumber: 'Baris {{number}}',
    previewGroup: 'Grup · {{group}}',
    morePreviewRows: 'Tampilkan {{count}} lagi',
    largeFileWarning:
      'File ini punya {{count}} baris. Proses undi nama mungkin butuh waktu lebih lama.',
    summary:
      '{{valid}} peserta siap ditambahkan. {{errors}} baris bermasalah dan {{blank}} baris kosong akan dilewati.',
    confirmButton: 'Tambah {{count}} Peserta',
    errorMissingName: 'Nama kosong',
    errorDuplicateName: 'Nama sudah ada',
    warningNumericPhone:
      'Nomor ini tersimpan sebagai angka di file. Cek apakah angka 0 di depannya masih ada.',
  },
  seo: {
    homeTitle: 'Tukar Kado Online | Acak Nama Gratis, Tanpa Akun',
    homeDescription:
      'Undi nama tukar kado gratis tanpa akun. Tambah peserta dari Excel, atur siapa yang boleh saling memberi kado, dan bagikan hasil lewat link pribadi.',
    socialImageAlt: 'Kartu Tukar Kado Online dengan ilustrasi kucing dan hadiah, bertuliskan Undi nama, lalu bagikan link pribadi.',
    guideTitle: 'Cara Membuat Tukar Kado Online | Panduan Lengkap',
    guideDescription:
      'Cara bikin tukar kado online. Tambah peserta dari daftar atau file Excel, undi nama, lalu bagikan link lewat WhatsApp.',
  },
  guide: {
    // Konten tutorial dan FAQ ada di src/content/{lang}/guide.md dan
    // faq.md, bukan di sini — mengeditnya berarti mengedit file markdown,
    // bukan objek TypeScript. Hanya label UI singkat yang tetap di sini.
    backToHome: 'Kembali ke Halaman Utama',
    faqTitle: 'Pertanyaan Umum',
    ctaText: 'Mau bikin tukar kado sendiri?',
    ctaButton: 'Mulai Sekarang',
  },
}

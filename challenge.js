// ===========================
// Challenge Mode Logic
// ===========================

const TOTAL_PERSONS = 147;
let currentPerson = 1;

// State per panel
let state = {
    karakter: { answered: false, correct: false },
    lingkungan: { answered: false, correct: false }
};

// ===========================
// Audio Context (Synthesizer for funny sounds)
// ===========================
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type) {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    const now = audioCtx.currentTime;

    if (type === 'correct') {
        // Cheerful blip
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.1);
        gainNode.gain.setValueAtTime(0.5, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
    } else if (type === 'wrong') {
        // Funny buzzer/fart sound
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.linearRampToValueAtTime(80, now + 0.4);
        gainNode.gain.setValueAtTime(0.5, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
        osc.start(now);
        osc.stop(now + 0.5);
    } else if (type === 'win') {
        // Tada chord
        const osc2 = audioCtx.createOscillator();
        const osc3 = audioCtx.createOscillator();
        osc2.connect(gainNode);
        osc3.connect(gainNode);
        
        osc.type = 'triangle'; osc2.type = 'triangle'; osc3.type = 'triangle';
        osc.frequency.value = 523.25; // C5
        osc2.frequency.value = 659.25; // E5
        osc3.frequency.value = 783.99; // G5
        
        gainNode.gain.setValueAtTime(0.1, now);
        gainNode.gain.linearRampToValueAtTime(0.3, now + 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 1.0);
        
        osc.start(now); osc2.start(now); osc3.start(now);
        osc.stop(now + 1.2); osc2.stop(now + 1.2); osc3.stop(now + 1.2);
    }
}


// ===========================
// Question Generator
// ===========================

// ===========================
// Question Generator (Advanced Diction & Unique)
// ===========================

function expandSpintax(templates, targetCount) {
    let results = [];
    let attempts = 0;
    while(results.length < targetCount && attempts < 10000) {
        let tpl = templates[Math.floor(Math.random() * templates.length)];
        let isNeg = tpl.includes("(Negatif)");
        let clean = tpl.replace(" (Negatif)", "");
        
        let expanded = clean.replace(/\{([^\}]+)\}/g, function(match, options) {
            let opts = options.split('|');
            return opts[Math.floor(Math.random() * opts.length)];
        });
        
        expanded = expanded.replace(/\s+/g, ' ').trim();
        expanded = expanded.charAt(0).toUpperCase() + expanded.slice(1);
        
        if(isNeg) expanded += " (Negatif)";
        
        if(!results.includes(expanded)) {
            results.push(expanded);
        }
        attempts++;
    }
    return results;
}

const karakterStems = [
    "Dalam situasi ujian atau tugas, saya berusaha mengerjakan dengan kemampuan sendiri tanpa menyontek.",
    "Saat merasa kesulitan dalam ujian, saya pernah tergoda untuk melihat jawaban teman agar hasil saya lebih baik. (Negatif)",
    "Ketika saya melakukan kesalahan dalam tugas kelompok, saya berusaha mengakuinya meskipun merasa tidak nyaman.",
    "Dalam situasi tertentu, saya lebih memilih mencari alasan daripada mengakui kesalahan yang saya lakukan. (Negatif)",
    "Ketika menemukan barang milik orang lain di kelas, saya berusaha mencari pemiliknya.",
    "Jika menemukan barang tanpa diketahui pemiliknya, saya pernah berpikir untuk menyimpannya. (Negatif)",
    "Saat berbicara dengan orang lain, saya berusaha menyampaikan hal yang sebenarnya.",
    "Dalam beberapa situasi, saya pernah mengatakan hal yang tidak sepenuhnya benar agar tidak disalahkan. (Negatif)",
    "Ketika dipercaya memegang suatu tugas, saya berusaha menjaganya dengan baik.",
    "Dalam kondisi tertentu, saya pernah mengabaikan tanggung jawab yang sudah diberikan kepada saya. (Negatif)",
    "Ketika mendapat tugas dengan batas waktu tertentu, saya berusaha menyelesaikannya sebelum waktu habis.",
    "Saat tugas terasa sulit, saya cenderung menunda pengerjaannya hingga mendekati batas waktu. (Negatif)",
    "Dalam kegiatan kelompok, saya berusaha menjalankan peran yang diberikan dengan baik.",
    "Ketika bekerja dalam kelompok, saya kadang membiarkan teman lain mengerjakan lebih banyak. (Negatif)",
    "Ketika hasil pekerjaan tidak sesuai harapan, saya tetap menerima konsekuensinya.",
    "Dalam situasi tertentu, saya lebih memilih menyalahkan keadaan daripada mengevaluasi diri. (Negatif)",
    "Saat memiliki banyak tugas, saya berusaha mendahulukan kewajiban sebelum hiburan.",
    "Ketika merasa lelah, saya sering memilih istirahat meskipun tugas belum selesai. (Negatif)",
    "Saat jam sekolah dimulai, saya berusaha datang tepat waktu.",
    "Dalam beberapa kesempatan, saya pernah datang terlambat tanpa alasan yang jelas. (Negatif)",
    "Ketika kegiatan belajar berlangsung, saya berusaha mengikuti dari awal tanpa terlambat.",
    "Saya kadang kurang memperhatikan waktu sehingga tidak disiplin mengikuti jadwal. (Negatif)",
    "Saat berada di lingkungan sekolah, saya berusaha mematuhi aturan yang berlaku.",
    "Dalam kondisi tertentu, saya pernah melanggar aturan karena merasa tidak diawasi. (Negatif)",
    "Ketika pembelajaran berlangsung, saya berusaha menjaga ketertiban kelas.",
    "Saya pernah ikut berbicara atau bercanda saat pelajaran berlangsung. (Negatif)",
    "Saat guru menjelaskan materi, saya berusaha fokus dan tidak melakukan hal lain.",
    "Dalam beberapa situasi, saya lebih tertarik melakukan hal lain daripada memperhatikan pelajaran. (Negatif)",
    "Saat berdiskusi dengan guru, saya berusaha bersikap sopan dan menghargai.",
    "Dalam kondisi tertentu, saya pernah berbicara kurang sopan karena emosi. (Negatif)",
    "Ketika berdiskusi dengan teman, saya berusaha menghargai pendapat yang berbeda.",
    "Saya kadang sulit menerima pendapat yang tidak sesuai dengan pemikiran saya. (Negatif)",
    "Saat bercanda dengan teman, saya berusaha tidak menggunakan kata-kata yang menyakitkan.",
    "Saya pernah tanpa sadar mengejek teman dalam bercanda. (Negatif)",
    "Dalam pergaulan, saya berusaha menerima perbedaan latar belakang teman.",
    "Saya kadang merasa kurang nyaman dengan perbedaan yang ada. (Negatif)",
    "Saat melihat tindakan perundungan, saya berusaha tidak ikut serta.",
    "Dalam beberapa situasi, saya pernah ikut menertawakan teman yang diejek. (Negatif)",
    "Ketika melihat teman kesulitan, saya berusaha memberikan bantuan.",
    "Saya pernah memilih diam meskipun melihat teman membutuhkan bantuan. (Negatif)",
    "Dalam kehidupan sehari-hari, saya berusaha peduli terhadap kondisi orang di sekitar.",
    "Saya kadang lebih fokus pada kepentingan diri sendiri. (Negatif)",
    "Saat memiliki sesuatu yang bisa dibagi, saya bersedia berbagi dengan teman.",
    "Saya merasa sulit berbagi ketika saya juga membutuhkannya. (Negatif)",
    "Ketika teman mengalami masalah, saya mencoba memahami perasaannya.",
    "Saya kadang tidak terlalu memikirkan perasaan orang lain. (Negatif)",
    "Saat berada di lingkungan sekolah, saya ikut menjaga kebersihan.",
    "Saya pernah membuang sampah sembarangan karena terburu-buru. (Negatif)",
    "Dalam kegiatan belajar, saya berusaha memahami materi dengan sungguh-sungguh.",
    "Saya mudah menyerah ketika materi terasa sulit. (Negatif)",
    "Ketika mengalami kegagalan, saya mencoba memperbaiki diri.",
    "Saya sering kehilangan semangat setelah mengalami kegagalan. (Negatif)",
    "Saat mengerjakan tugas, saya berusaha menyelesaikannya sampai selesai.",
    "Saya kadang meninggalkan tugas yang belum selesai karena bosan. (Negatif)",
    "Dalam belajar, saya berusaha memberikan hasil terbaik.",
    "Saya merasa cukup dengan usaha seadanya. (Negatif)",
    "Saat belajar di kelas, saya berusaha tetap fokus.",
    "Saya sering terdistraksi oleh hal lain saat belajar. (Negatif)",
    "Dalam kegiatan belajar, saya berani mencoba hal baru.",
    "Saya takut mencoba hal baru karena khawatir gagal. (Negatif)",
    "Saat menghadapi tantangan, saya berusaha tetap percaya diri.",
    "Saya sering merasa ragu dengan kemampuan saya. (Negatif)",
    "Dalam diskusi, saya berani menyampaikan pendapat.",
    "Saya lebih memilih diam meskipun memiliki pendapat. (Negatif)",
    "Saat diminta tampil di depan kelas, saya berusaha melakukannya.",
    "Saya sering menghindari tampil di depan orang lain. (Negatif)",
    "Dalam kerja kelompok, saya berusaha bekerja sama dengan baik.",
    "Saya kadang kesulitan bekerja sama dengan orang lain. (Negatif)",
    "Saat berdiskusi, saya berusaha mendengarkan pendapat orang lain.",
    "Saya sering memotong pembicaraan orang lain. (Negatif)",
    "Dalam kelompok, saya tidak memaksakan kehendak.",
    "Saya kadang ingin pendapat saya selalu diikuti. (Negatif)",
    "Saat bekerja bersama, saya menghargai hasil kerja kelompok.",
    "Saya pernah merasa hasil kerja saya lebih baik dari yang lain. (Negatif)",
    "Dalam menjaga lingkungan, saya berusaha tidak merusaknya.",
    "Saya pernah melakukan hal yang merusak lingkungan tanpa sadar. (Negatif)",
    "Saat menggunakan fasilitas sekolah, saya berusaha merawatnya.",
    "Saya kadang menggunakan fasilitas tanpa memperhatikan kondisi. (Negatif)",
    "Dalam kehidupan sehari-hari, saya berusaha hemat menggunakan sumber daya.",
    "Saya kadang menggunakan sesuatu secara berlebihan. (Negatif)",
    "Saat beribadah, saya berusaha menjalankannya dengan baik.",
    "Saya kadang lalai menjalankan kewajiban ibadah. (Negatif)",
    "Dalam kehidupan sehari-hari, saya berusaha menghormati perbedaan agama.",
    "Saya pernah merasa kurang nyaman dengan perbedaan tersebut. (Negatif)",
    "Saya berusaha bersikap toleran terhadap orang lain.",
    "Saya kadang sulit menerima perbedaan. (Negatif)",
    "Dalam bertindak, saya berusaha mengikuti nilai moral yang baik.",
    "Saya pernah melakukan hal yang tidak sesuai norma. (Negatif)",
    "Saat berada di tempat umum, saya berusaha menjaga sikap.",
    "Saya kadang lupa menjaga sikap di tempat umum. (Negatif)",
    "Dalam kehidupan sehari-hari, saya merasa bangga dengan budaya sendiri.",
    "Saya kurang tertarik mempelajari budaya sendiri. (Negatif)",
    "Dalam pergaulan, saya berusaha menjaga persatuan.",
    "Saya pernah membeda-bedakan teman. (Negatif)",
    "Saat berinteraksi, saya menghargai keberagaman.",
    "Saya lebih nyaman bergaul dengan kelompok tertentu saja. (Negatif)",
    "Saya berusaha menjaga nama baik sekolah.",
    "Saya pernah melakukan hal yang dapat merugikan nama baik sekolah. (Negatif)",
    "Dalam kegiatan sekolah, saya berusaha berpartisipasi aktif.",
    "Saya jarang terlibat dalam kegiatan sekolah. (Negatif)",
    "Saat menggunakan teknologi, saya memanfaatkannya untuk hal positif.",
    "Saya kadang menggunakan teknologi untuk hal yang kurang bermanfaat. (Negatif)",
    "Dalam menggunakan media sosial, saya berusaha bijak.",
    "Saya pernah menggunakan media sosial secara tidak bijak. (Negatif)",
    "Saat berkomunikasi di dunia digital, saya menjaga etika.",
    "Saya pernah menulis sesuatu yang kurang pantas secara online. (Negatif)",
    "Saya berusaha menghargai privasi orang lain.",
    "Saya pernah membagikan informasi tanpa izin. (Negatif)",
    "Saya berusaha mengatur waktu penggunaan gadget.",
    "Saya sering menggunakan gadget secara berlebihan. (Negatif)",
    "Saat menghadapi situasi sulit, saya berusaha mengendalikan emosi.",
    "Saya mudah terpancing emosi dalam situasi tertentu. (Negatif)",
    "Ketika terjadi konflik, saya berusaha menyelesaikannya dengan baik.",
    "Saya pernah menyelesaikan masalah dengan cara yang kurang tepat. (Negatif)",
    "Dalam kehidupan sehari-hari, saya berusaha bersikap sabar.",
    "Saya sering merasa tidak sabar dalam menghadapi situasi tertentu. (Negatif)",
    "Sebelum bertindak, saya berusaha mempertimbangkan akibatnya.",
    "Saya kadang bertindak tanpa berpikir panjang. (Negatif)",
    "Saat menerima kritik, saya berusaha menerimanya dengan baik.",
    "Saya sulit menerima kritik dari orang lain. (Negatif)",
    "Dalam belajar, saya memiliki tujuan yang ingin dicapai.",
    "Saya belum memiliki tujuan belajar yang jelas. (Negatif)",
    "Saya mulai memikirkan rencana masa depan saya.",
    "Saya jarang memikirkan masa depan. (Negatif)",
    "Saya berusaha mencapai tujuan yang saya miliki.",
    "Saya sering kehilangan motivasi. (Negatif)",
    "Saya berusaha terus belajar hal baru.",
    "Saya jarang mencoba hal baru. (Negatif)",
    "Saya terbuka terhadap perubahan.",
    "Saya sulit menerima perubahan. (Negatif)",
    "Dalam berbagai situasi, saya berusaha tetap berpikir positif.",
    "Saya sering berpikir negatif saat menghadapi masalah. (Negatif)",
    "Di mana pun berada, saya berusaha menjaga perilaku baik.",
    "Saya kadang lupa menjaga sikap di situasi tertentu. (Negatif)",
    "Dalam keseharian, saya berusaha menjadi contoh yang baik.",
    "Saya belum konsisten dalam menunjukkan perilaku baik. (Negatif)",
    "Saya berusaha bertindak sesuai nilai yang saya yakini.",
    "Saya pernah melakukan hal yang bertentangan dengan nilai saya. (Negatif)",
    "Dalam kehidupan sehari-hari, saya berusaha menjadi pribadi yang lebih baik.",
    "Saya sering merasa sulit berubah menjadi lebih baik. (Negatif)",
    "Ketika menghadapi tekanan, saya berusaha tetap tenang.",
    "Saya mudah panik dalam situasi tertentu. (Negatif)",
    "Saat diberi kepercayaan, saya berusaha menjaganya dengan baik.",
    "Saya pernah mengecewakan kepercayaan orang lain. (Negatif)",
    "Dalam keseharian, saya berusaha konsisten dalam berperilaku baik.",
    "Saya kadang berubah sikap tergantung situasi. (Negatif)",
    "Saya berusaha memperbaiki diri dari waktu ke waktu."
];

const lingkunganStems = [
    "Saat guru menjelaskan materi di kelas dengan menggunakan contoh, penjelasan tersebut terasa mudah dipahami.",
    "Dalam beberapa pelajaran tertentu, penjelasan yang diberikan masih terasa sulit diikuti meskipun sudah dijelaskan berulang. (Negatif)",
    "Ketika ada hal yang belum dipahami, suasana kelas memungkinkan untuk mengajukan pertanyaan dengan nyaman.",
    "Dalam situasi tertentu, suasana kelas membuat ragu untuk bertanya karena takut dianggap tidak mengerti. (Negatif)",
    "Ketika mengalami kesulitan dalam memahami materi, guru berusaha memberikan bantuan atau penjelasan tambahan.",
    "Ada kalanya kesulitan belajar yang dialami terasa kurang mendapatkan perhatian dari guru. (Negatif)",
    "Saat menyampaikan pendapat dalam diskusi kelas, pendapat tersebut biasanya dihargai.",
    "Dalam beberapa pengalaman, muncul perasaan bahwa pendapat yang disampaikan kurang diperhatikan. (Negatif)",
    "Contoh yang diberikan guru sering dikaitkan dengan kehidupan sehari-hari sehingga membantu pemahaman.",
    "Terkadang contoh yang diberikan terasa jauh dari pengalaman sehari-hari sehingga sulit dipahami. (Negatif)",
    "Cara mengajar guru, seperti menggunakan media atau variasi metode, membuat pembelajaran terasa menarik.",
    "Dalam beberapa kondisi, pembelajaran terasa monoton karena kurang variasi dalam metode mengajar. (Negatif)",
    "Suasana kelas yang tenang dan tertib membuat proses belajar terasa nyaman.",
    "Ada kalanya suasana kelas menjadi ramai sehingga mengganggu konsentrasi belajar. (Negatif)",
    "Guru hadir tepat waktu sehingga kegiatan belajar dapat dimulai sesuai jadwal.",
    "Pernah terjadi pembelajaran dimulai terlambat sehingga waktu belajar berkurang. (Negatif)",
    "Selama pembelajaran berlangsung, kelas dapat dikelola dengan baik oleh guru.",
    "Dalam beberapa situasi, kelas terasa sulit dikendalikan sehingga mengganggu proses belajar. (Negatif)",
    "Guru memperlakukan semua peserta didik secara adil tanpa membeda-bedakan.",
    "Terkadang muncul kesan adanya perlakuan yang berbeda terhadap peserta didik tertentu. (Negatif)",
    "Saat berada di lingkungan sekolah, aktivitas dapat dilakukan dengan rasa aman.",
    "Dalam situasi tertentu, muncul rasa kurang nyaman atau kurang aman di lingkungan sekolah. (Negatif)",
    "Hubungan antar teman di sekolah berjalan dengan baik dan saling menghargai.",
    "Konflik antar teman terkadang muncul dan memengaruhi suasana belajar. (Negatif)",
    "Lingkungan sekolah memberikan rasa diterima sebagai bagian dari komunitas.",
    "Ada kalanya muncul rasa kurang percaya diri dalam berinteraksi dengan teman. (Negatif)",
    "Kasus perundungan jarang terlihat sehingga suasana sekolah terasa kondusif.",
    "Pernah terlihat atau terdengar adanya perundungan di lingkungan sekolah. (Negatif)",
    "Lingkungan sekolah terlihat bersih dan tertata sehingga nyaman untuk belajar.",
    "Dalam beberapa waktu, kebersihan lingkungan sekolah kurang terjaga dengan baik. (Negatif)",
    "Aturan sekolah disampaikan dengan jelas sehingga mudah dipahami.",
    "Beberapa aturan terasa kurang ditegakkan secara konsisten dalam keseharian. (Negatif)",
    "Ketika terjadi masalah di sekolah, pihak sekolah berusaha menanganinya dengan baik.",
    "Ada pengalaman ketika masalah di sekolah tidak segera ditangani. (Negatif)",
    "Dalam kegiatan belajar, sering diberikan kesempatan untuk berdiskusi dengan teman.",
    "Pembelajaran masih sering didominasi oleh penjelasan satu arah dari guru. (Negatif)",
    "Dalam beberapa kegiatan, kerja kelompok dilakukan sehingga melatih kerja sama.",
    "Kesempatan untuk kerja kelompok masih terbatas dalam beberapa pelajaran. (Negatif)",
    "Pembelajaran mendorong untuk berpikir kritis dan mencari solusi.",
    "Dalam beberapa kondisi, pembelajaran lebih menekankan pada hafalan. (Negatif)",
    "Materi pelajaran sering dikaitkan dengan situasi nyata dalam kehidupan sehari-hari.",
    "Materi pelajaran kadang terasa sulit dikaitkan dengan kehidupan nyata. (Negatif)",
    "Selama pembelajaran berlangsung, keterlibatan dalam kegiatan belajar terasa aktif.",
    "Ada kalanya hanya menjadi pendengar tanpa banyak terlibat dalam pembelajaran. (Negatif)",
    "Pembelajaran memberikan pemahaman baru yang bermanfaat.",
    "Dalam beberapa pelajaran, materi terasa kurang bermakna. (Negatif)",
    "Tantangan dalam belajar membuat lebih terdorong untuk berpikir.",
    "Tingkat kesulitan pembelajaran terkadang tidak sesuai dengan kemampuan. (Negatif)",
    "Fasilitas sekolah seperti ruang kelas dan alat bantu mendukung kegiatan belajar.",
    "Beberapa fasilitas yang tersedia masih dirasa kurang memadai. (Negatif)",
    "Ruang kelas memiliki kondisi yang cukup nyaman untuk digunakan belajar.",
    "Dalam kondisi tertentu, kelas terasa panas atau kurang nyaman. (Negatif)",
    "Pencahayaan dan sirkulasi udara di kelas cukup baik.",
    "Ada kalanya kondisi fisik kelas kurang mendukung kenyamanan belajar. (Negatif)",
    "Perpustakaan tersedia dan dapat digunakan untuk mencari sumber belajar.",
    "Minat untuk mengunjungi perpustakaan masih rendah karena kurang menarik. (Negatif)",
    "Buku dan sumber belajar tersedia untuk mendukung pembelajaran.",
    "Ketersediaan buku atau media belajar masih terbatas. (Negatif)",
    "Akses internet tersedia untuk membantu kegiatan belajar.",
    "Pemanfaatan internet untuk belajar masih belum maksimal. (Negatif)",
    "Teman-teman di kelas saling membantu dalam memahami pelajaran.",
    "Persaingan antar teman kadang membuat suasana belajar kurang nyaman. (Negatif)",
    "Belajar kelompok membantu memahami materi yang sulit.",
    "Dalam beberapa kelompok, kerja sama tidak berjalan dengan baik. (Negatif)",
    "Guru menunjukkan kepedulian terhadap perkembangan belajar.",
    "Ada kalanya merasa kurang mendapatkan perhatian dalam belajar. (Negatif)",
    "Dukungan dari keluarga membantu dalam kegiatan belajar.",
    "Dukungan dari rumah terkadang kurang dirasakan. (Negatif)",
    "Diskusi dengan teman membantu memahami pelajaran lebih baik.",
    "Sulit menemukan teman untuk belajar bersama di luar kelas. (Negatif)",
    "Suasana kelas dapat menumbuhkan motivasi untuk belajar.",
    "Semangat belajar kadang menurun dalam kondisi tertentu. (Negatif)",
    "Partisipasi dalam pembelajaran berjalan aktif.",
    "Dalam beberapa pelajaran, keterlibatan masih rendah. (Negatif)",
    "Tanggung jawab terhadap hasil belajar terasa penting.",
    "Tugas yang diberikan kadang tidak dikerjakan dengan maksimal. (Negatif)",
    "Rasa percaya diri muncul saat mengikuti pembelajaran.",
    "Kepercayaan diri kadang menurun ketika menghadapi kesulitan. (Negatif)",
    "Kegiatan sekolah terasa menyenangkan untuk diikuti.",
    "Rasa jenuh kadang muncul selama berada di sekolah. (Negatif)",
    "Kesempatan mengikuti kegiatan sekolah terbuka bagi semua.",
    "Keterlibatan dalam kegiatan sekolah masih rendah. (Negatif)",
    "Kegiatan sekolah membantu mengembangkan potensi diri.",
    "Beberapa kegiatan terasa kurang menarik. (Negatif)",
    "Sekolah memberikan ruang untuk mengembangkan minat dan bakat.",
    "Kesempatan tersebut belum dimanfaatkan secara maksimal. (Negatif)",
    "Hubungan dengan guru berjalan dengan baik.",
    "Interaksi dengan guru kadang terasa canggung. (Negatif)",
    "Lingkungan sekolah mendukung kerja sama antar siswa.",
    "Dalam beberapa kondisi, kerja sama kurang terlihat. (Negatif)",
    "Menyampaikan pendapat di kelas terasa aman dan nyaman.",
    "Ada rasa takut untuk berbicara karena khawatir salah. (Negatif)",
    "Guru memberikan umpan balik terhadap hasil belajar.",
    "Hasil belajar kadang tidak mendapat penjelasan lebih lanjut. (Negatif)",
    "Pembelajaran membantu meningkatkan rasa percaya diri.",
    "Peningkatan kepercayaan diri belum terasa signifikan. (Negatif)",
    "Nilai-nilai positif diajarkan dalam kegiatan sekolah.",
    "Penerapan nilai tersebut belum sepenuhnya terlihat dalam keseharian. (Negatif)",
    "Pengalaman belajar di sekolah terasa menyenangkan.",
    "Ada pengalaman belajar yang kurang berkesan. (Negatif)",
    "Waktu belajar dimanfaatkan secara efektif.",
    "Waktu belajar kadang terbuang karena hal lain. (Negatif)",
    "Pembelajaran mendorong kemampuan berpikir kritis.",
    "Kemampuan berpikir kritis belum banyak dilatih. (Negatif)",
    "Kesempatan bertanya dan berdiskusi tersedia.",
    "Kesempatan tersebut masih terbatas dalam beberapa pelajaran. (Negatif)",
    "Pembelajaran melatih kemampuan bekerja sama.",
    "Kerja sama belum banyak dilibatkan dalam pembelajaran. (Negatif)",
    "Sekolah mendukung perkembangan karakter.",
    "Perkembangan karakter belum menjadi fokus utama. (Negatif)",
    "Lingkungan sekolah mendorong kedisiplinan.",
    "Kedisiplinan belum sepenuhnya terlihat. (Negatif)",
    "Sekolah memberikan rasa aman secara emosional.",
    "Ada kalanya merasa kurang nyaman secara emosional. (Negatif)",
    "Guru memahami kebutuhan belajar yang berbeda.",
    "Kebutuhan belajar belum sepenuhnya terpenuhi. (Negatif)",
    "Pembelajaran membantu mengenali potensi diri.",
    "Potensi diri belum banyak tergali. (Negatif)",
    "Kesempatan mencoba hal baru diberikan di sekolah.",
    "Kesempatan tersebut masih jarang didapatkan. (Negatif)",
    "Sekolah mendorong perkembangan diri.",
    "Dorongan untuk berkembang kadang kurang terasa. (Negatif)",
    "Pembelajaran relevan dengan kehidupan sehari-hari.",
    "Pembelajaran terasa kurang relevan. (Negatif)",
    "Suasana belajar mendukung kenyamanan.",
    "Suasana belajar kadang kurang kondusif. (Negatif)",
    "Guru memberikan motivasi dalam belajar.",
    "Motivasi belajar kadang kurang terasa. (Negatif)",
    "Merasa dihargai sebagai bagian dari sekolah.",
    "Perasaan kurang dihargai kadang muncul. (Negatif)",
    "Memiliki peran dalam lingkungan sekolah.",
    "Peran tersebut belum terasa jelas. (Negatif)",
    "Sekolah membantu perkembangan secara menyeluruh.",
    "Perkembangan diri belum optimal. (Negatif)",
    "Sekolah memberikan pengalaman positif.",
    "Ada pengalaman kurang menyenangkan di sekolah. (Negatif)",
    "Lingkungan sekolah mendukung keberhasilan.",
    "Dukungan lingkungan belum sepenuhnya terasa. (Negatif)",
    "Belajar di sekolah memberikan manfaat.",
    "Manfaat pembelajaran kadang diragukan. (Negatif)",
    "Sekolah menjadi tempat yang nyaman untuk berkembang.",
    "Rasa nyaman di sekolah kadang berkurang. (Negatif)",
    "Hubungan antar warga sekolah saling menghargai.",
    "Masih terlihat kurangnya sikap saling menghargai. (Negatif)",
    "Budaya sekolah terasa positif dalam keseharian.",
    "Budaya tersebut belum sepenuhnya dirasakan. (Negatif)",
    "Secara keseluruhan, lingkungan belajar di sekolah mendukung perkembangan diri.",
    "Saat guruku menjelaskan materi dengan langkah yang runtut, pemahaman terhadap pelajaran menjadi lebih mudah.",
    "Dalam beberapa pelajaran, penjelasan guruku terasa terlalu cepat sehingga sulit diikuti. (Negatif)",
    "Ketika mengalami kesulitan, guruku berusaha menjelaskan kembali dengan cara yang berbeda.",
    "Ada kalanya guruku kurang memberikan penjelasan ulang ketika materi belum dipahami. (Negatif)",
    "Guruku menggunakan contoh dari kehidupan sehari-hari sehingga materi terasa lebih dekat.",
    "Contoh yang diberikan guruku terkadang kurang relevan dengan pengalaman sehari-hari. (Negatif)",
    "Saat pembelajaran berlangsung, guruku menciptakan suasana kelas yang nyaman.",
    "Dalam beberapa kondisi, suasana kelas yang dipimpin guruku terasa kurang kondusif. (Negatif)",
    "Guruku memberikan kesempatan untuk bertanya tanpa merasa takut atau malu.",
    "Ada kalanya merasa ragu untuk bertanya karena respons guruku kurang mendukung. (Negatif)",
    "Guruku menghargai pendapat yang disampaikan saat diskusi di kelas.",
    "Dalam beberapa situasi, pendapat yang disampaikan terasa kurang diperhatikan oleh guruku. (Negatif)",
    "Guruku memberikan umpan balik terhadap hasil pekerjaan sehingga tahu bagian yang perlu diperbaiki.",
    "Terkadang hasil pekerjaan tidak mendapatkan umpan balik yang jelas dari guruku. (Negatif)",
    "Guruku datang tepat waktu sehingga pembelajaran dapat dimulai dengan baik.",
    "Pernah mengalami guruku datang terlambat sehingga waktu belajar berkurang. (Negatif)",
    "Guruku mempersiapkan pembelajaran dengan baik sebelum masuk kelas.",
    "Dalam beberapa kesempatan, pembelajaran terasa kurang terstruktur. (Negatif)",
    "Guruku bersikap adil kepada semua siswa tanpa membedakan.",
    "Ada kalanya muncul kesan adanya perlakuan berbeda dari guruku. (Negatif)",
    "Guruku mendorong untuk aktif bertanya dan berdiskusi.",
    "Dalam beberapa pelajaran, guruku lebih banyak menjelaskan tanpa melibatkan siswa. (Negatif)",
    "Guruku memberikan motivasi sehingga semangat belajar meningkat.",
    "Motivasi belajar dari guruku kadang kurang terasa. (Negatif)",
    "Guruku membantu membangun rasa percaya diri saat belajar.",
    "Dalam beberapa situasi, rasa percaya diri belum banyak berkembang karena kurang dorongan dari guruku. (Negatif)",
    "Guruku menggunakan berbagai metode atau media agar pembelajaran lebih menarik.",
    "Pembelajaran dari guruku kadang terasa monoton dan kurang bervariasi. (Negatif)",
    "Guruku memperhatikan perkembangan belajar dan memberikan arahan yang jelas.",
    "Ada kalanya perkembangan belajar kurang dipantau secara maksimal oleh guruku. (Negatif)"
];

const optionSets = [
    ["Sangat Sesuai", "Sesuai", "Kurang Sesuai", "Tidak Sesuai"],
    ["Sangat Setuju", "Setuju", "Tidak Setuju", "Sangat Tidak Setuju"],
    ["Selalu", "Sering", "Jarang", "Tidak Pernah"],
    ["Sangat Benar", "Cukup Benar", "Kurang Benar", "Salah Sama Sekali"]
];

function getScaleForStatement(text) {
    const t = text.toLowerCase();
    
    // Fitur / Kondisi Fisik / Aturan -> Sesuai
    const suitKeywords = ["aturan", "kondisi", "fasilitas", "lingkungan", "cukup", "memadai", "bersih", "layak", "tersedia", "terawat", "nyaman", "berfungsi", "jelas", "adil", "ruang", "pencahayaan", "ventilasi", "suasana"];
    for (let w of suitKeywords) {
        if (t.includes(w)) return 0; 
    }
    
    // Perasaan / Sikap / Opini -> Setuju
    const agreeKeywords = ["merasa", "yakin", "optimis", "mampu", "berani", "terbuka", "bangga", "tertarik", "peduli", "mendukung", "bebas dari", "harmonis", "efektif", "menyenangkan", "memiliki", "percaya diri", "ingin", "antusias", "menyerah", "putus asa", "penting", "bermanfaat"];
    for (let w of agreeKeywords) {
        if (t.includes(w)) return 1;
    }

    // Tindakan / Frekuensi -> Selalu/Sering
    const freqKeywords = ["berusaha", "menjaga", "mengikuti", "datang", "menggunakan", "menghargai", "melakukan", "membantu", "menunjukkan", "menyelesaikan", "menunda", "mengerjakan", "mendengarkan", "membuang", "merawat", "mengganggu", "berpartisipasi", "memanfaatkan", "berperilaku", "berinisiatif", "berkata", "menghormati", "mengajak", "berperan", "menyontek", "mengejek", "menjalankan", "terbiasa", "mematuhi", "menjelaskan", "mengaitkan", "memantau", "aktif", "ikut", "mencoba", "membagi", "menyalahgunakan", "menyebarkan", "mencoret", "membuang sampah", "bertindak"];
    for (let w of freqKeywords) {
        if (t.includes(w)) return 2;
    }
    
    // Default to Setuju for general statements
    return 1;
}

function generateQuestions(stemsPool, count) {
    let questions = [];
    // Shuffle pool first to prevent always picking the top N items
    let shuffledPool = [...stemsPool].sort(() => Math.random() - 0.5);
    let limit = Math.min(count, shuffledPool.length);

    for (let i = 0; i < limit; i++) {
        let textRaw = shuffledPool[i];
        let isNegative = textRaw.includes("(Negatif)");
        let cleanText = textRaw.replace(" (Negatif)", "");
        
        let scaleIdx = getScaleForStatement(cleanText);
        let opts = optionSets[scaleIdx];
        
        let correctIdx = isNegative ? 3 : 0; // If negative, pick the most dismissive/negative end option

        questions.push({
            text: cleanText,
            options: opts,
            correct: correctIdx
        });
    }
    
    return questions;
}

const dataKarakter = generateQuestions(karakterStems, TOTAL_PERSONS);
const dataLingkungan = generateQuestions(lingkunganStems, TOTAL_PERSONS);


// ===========================
// Init & Render
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    loadPerson(currentPerson);
});

function loadPerson(num) {
    if (num > TOTAL_PERSONS) {
        document.getElementById('overlayEnd').classList.add('active');
        shootConfetti('confettiCanvasEnd');
        return;
    }

    document.getElementById('personCounter').textContent = `Orang Ke-${num} / ${TOTAL_PERSONS}`;
    document.getElementById('numKarakter').textContent = num;
    document.getElementById('numLingkungan').textContent = num;

    state.karakter = { answered: false, correct: false };
    state.lingkungan = { answered: false, correct: false };

    // Reset UI
    document.getElementById('overlayKarakter').classList.remove('active');
    document.getElementById('overlayLingkungan').classList.remove('active');
    document.getElementById('overlayBoth').classList.remove('active');
    document.getElementById('overlayFail').classList.remove('active');

    // Load data (0-indexed)
    renderPanel('Karakter', dataKarakter[num - 1]);
    renderPanel('Lingkungan', dataLingkungan[num - 1]);
}

function renderPanel(type, qData) {
    const qBox = document.getElementById(`qBox${type}`);
    const optBox = document.getElementById(`opt${type}`);

    qBox.innerHTML = qData.text;
    
    let html = '';
    qData.options.forEach((opt, idx) => {
        html += `
            <button class="option-btn" onclick="selectAnswer('${type}', ${idx}, ${qData.correct}, this)">
                <div class="opt-indicator"></div>
                ${opt}
            </button>
        `;
    });
    optBox.innerHTML = html;
}

// ===========================
// Interaction Logic
// ===========================

function selectAnswer(type, selectedIdx, correctIdx, btnEl) {
    let lowerType = type.toLowerCase();
    
    // Ignore if already answered
    if (state[lowerType].answered) return;

    // Lock panel
    state[lowerType].answered = true;
    
    // Check correct
    let isCorrect = (selectedIdx === correctIdx);
    state[lowerType].correct = isCorrect;

    // UI Update
    const allBtns = document.getElementById(`opt${type}`).querySelectorAll('.option-btn');
    allBtns.forEach(b => b.style.pointerEvents = 'none'); // disable all

    if (isCorrect) {
        btnEl.classList.add('selected-correct');
        document.getElementById(`overlay${type}`).classList.add('active');
        playSound('correct');
        checkGameState();
    } else {
        btnEl.classList.add('selected-wrong');
        playSound('wrong');
        triggerFail();
    }
}

function checkGameState() {
    // If BOTH answered and BOTH correct
    if (state.karakter.answered && state.karakter.correct && 
        state.lingkungan.answered && state.lingkungan.correct) {
        
        setTimeout(() => {
            playSound('win');
            document.getElementById('nextNumVal').textContent = currentPerson + 1;
            document.getElementById('overlayBoth').classList.add('active');
            shootConfetti('confettiCanvas');
        }, 500);
    }
}

function triggerFail() {
    setTimeout(() => {
        document.getElementById('failNumVal').textContent = currentPerson + 1;
        document.getElementById('overlayFail').classList.add('active');
    }, 600);
}

function nextPerson() {
    currentPerson++;
    loadPerson(currentPerson);
}

// ===========================
// Confetti Animation
// ===========================
function shootConfetti(canvasId) {
    const canvas = document.getElementById(canvasId);
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const colors = ['#FFD54F', '#4FC3F7', '#66BB6A', '#EF5350', '#AB47BC', '#FF7043', '#26C6DA', '#FFEE58'];
    const particleCount = 100;

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: canvas.width / 2 + (Math.random() - 0.5) * 50,
            y: canvas.height / 2 + 100,
            vx: (Math.random() - 0.5) * 20,
            vy: (Math.random() - 1) * 20 - 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: Math.random() * 10 + 5,
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 15,
            gravity: 0.4 + Math.random() * 0.2,
            opacity: 1,
            shape: Math.random() > 0.5 ? 'rect' : 'circle'
        });
    }

    let frame = 0;
    const maxFrames = 100;

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            p.x += p.vx;
            p.vy += p.gravity;
            p.y += p.vy;
            p.rotation += p.rotationSpeed;
            p.opacity = Math.max(0, 1 - frame / maxFrames);

            ctx.save();
            ctx.globalAlpha = p.opacity;
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.fillStyle = p.color;

            if (p.shape === 'rect') {
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
            } else {
                ctx.beginPath();
                ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.restore();
        });

        frame++;
        if (frame < maxFrames) {
            requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    animate();
}

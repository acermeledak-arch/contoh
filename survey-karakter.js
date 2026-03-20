// ===========================
// Survey Data - ANBK Karakter
// ===========================

const surveyData = [
    {
        id: 1,
        title: "Soal nomor 1",
        question: "Seberapa sering kamu melakukan tindakan di bawah ini?",
        options: ["Tidak Pernah", "Jarang", "Sering", "Selalu"],
        statements: [
            { text: "Mempersilahkan orang lain menjalankan ibadahnya.", type: "positive", correctIndex: 3 },
            { text: "Menjaga ketenangan saat teman sedang berdoa.", type: "positive", correctIndex: 3 },
            { text: "Membantu sesama dari agama lain yang sedang kesusahan.", type: "positive", correctIndex: 3 },
            { text: "Berbincang bersama teman disamping orang yang sedang berdoa.", type: "negative", correctIndex: 0 },
            { text: "Mengucapkan selamat kepada teman beragama lain yang sedang merayakan hari raya keagamaannya.", type: "positive", correctIndex: 3 }
        ]
    },
    {
        id: 2,
        title: "Soal nomor 2",
        question: "Kamu melihat dari sekian banyak pohon yang ada di halaman sekolahmu, ada satu pohon yang layu. Padahal sekarang musim hujan. Dari ilustrasi tersebut, apakah pernyataan berikut sesuai dengan dirimu?",
        options: ["Sangat Tidak Sesuai dengan Diriku", "Tidak Sesuai dengan Diriku", "Sesuai dengan Diriku", "Sangat Sesuai dengan Diriku"],
        statements: [
            { text: "Membiarkan karena itu bukan urusan kamu.", type: "negative", correctIndex: 0 },
            { text: "Mencari informasi penyebab pohon layu meski hujan.", type: "positive", correctIndex: 3 },
            { text: "Mendiskusikan kejadian tersebut dengan teman atau guru.", type: "positive", correctIndex: 3 },
            { text: "Tertarik menjadikan kejadian tersebut sebagai objek penelitian atau karya tulis ilmiah.", type: "positive", correctIndex: 3 }
        ]
    },
    {
        id: 3,
        title: "Soal nomor 3",
        question: "Seberapa bersedia kamu melakukan hal dibawah ini?",
        options: ["Tidak Pernah Bersedia", "Kadang-Kadang Bersedia", "Selalu Bersedia"],
        statements: [
            { text: "Bersedia ikut dalam kegiatan membersihkan kelas.", type: "positive", correctIndex: 2 },
            { text: "Bersedia memungut sampah di lantai sekolah walau sampah itu bukan milik kamu.", type: "positive", correctIndex: 2 },
            { text: "Memperhatikan kebersihan ruangan kelas.", type: "positive", correctIndex: 2 },
            { text: "Mengingatkan teman untuk membuang sampah pada tempatnya.", type: "positive", correctIndex: 2 },
            { text: "Membantu petugas kebersihan sekolah dalam memelihara kebersihan.", type: "positive", correctIndex: 2 }
        ]
    },
    {
        id: 4,
        title: "Soal nomor 4",
        question: "Kamu ditugaskan guru untuk bekerja kelompok dengan beberapa temanmu, yang diantaranya terkenal malas. Hal ini tentu akan menghambat kerja kelompok. Berdasarkan ilustrasi cerita di atas, apakah pernyataan berikut ini sesuai dengan dirimu?",
        options: ["Sangat Tidak Sesuai dengan Diriku", "Tidak Sesuai dengan Diriku", "Sesuai dengan Diriku", "Sangat Sesuai dengan Diriku"],
        statements: [
            { text: "Aku akan melapor kepada guruku tentang kendala-kendala yang kami hadapi di kelompok.", type: "positive", correctIndex: 3 },
            { text: "Aku akan menegur teman-temanku yang bermasalah dalam kelompok agar mereka mau berubah.", type: "positive", correctIndex: 3 },
            { text: "Aku akan memberdayakan teman-teman yang rajin untuk dapat mendukung kerja kelompok yang lebih cepat.", type: "positive", correctIndex: 3 },
            { text: "Aku akan memasangkan teman yang malas dengan yang rajin dalam kelompok untuk mengoptimalkan kerja.", type: "positive", correctIndex: 3 }
        ]
    },
    {
        id: 5,
        title: "Soal nomor 5",
        question: "Pada saat memutuskan sesuatu, apakah dirimu akan melakukan hal-hal berikut ini?",
        options: ["Tidak Setuju", "Kurang Setuju", "Setuju", "Sangat Setuju"],
        statements: [
            { text: "Menyadari dan menyusun prioritas dari hal-hal yang ingin dicapai.", type: "positive", correctIndex: 3 },
            { text: "Mencari tahu lebih lanjut mengenai pilihan-pilihan yang tersedia.", type: "positive", correctIndex: 3 },
            { text: "Berdiskusi dengan orang terdekat dan meminta pendapat mereka.", type: "positive", correctIndex: 3 },
            { text: "Menunggu detik detik terakhir untuk membuat keputusan.", type: "negative", correctIndex: 0 },
            { text: "Menimbang kelebihan dan kekurangan dari pilihan-pilihan yang dapat dipilih.", type: "positive", correctIndex: 3 }
        ]
    },
    {
        id: 6,
        title: "Soal nomor 6",
        question: "Seberapa sesuaikah pernyataan di bawah ini dengan dirimu?",
        options: ["Sangat Tidak Sesuai", "Tidak Sesuai", "Sesuai", "Sangat Sesuai"],
        statements: [
            { text: "Saya selalu ingin mencoba memasak makanan dari negara lain.", type: "positive", correctIndex: 3 },
            { text: "Saya senang membaca buku atau mencari informasi tentang negara lain.", type: "positive", correctIndex: 3 },
            { text: "Gaya hidup negara lain tidak menarik untuk saya pelajari.", type: "negative", correctIndex: 0 },
            { text: "Saya tertarik untuk memahami perbedaan gaya hidup yang ada di negara lain.", type: "positive", correctIndex: 3 },
            { text: "Saya selalu menikmati melihat film yang menampilkan keindahan alam negara lain.", type: "positive", correctIndex: 3 }
        ]
    }
];

// ===========================
// State
// ===========================
let currentQuestion = 0;
let answers = {}; // { "q0_s0": selectedIndex, ... }

// ===========================
// Init
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    renderQuestion();
});

// ===========================
// Render Question
// ===========================

function renderQuestion() {
    const data = surveyData[currentQuestion];
    const container = document.getElementById('questionContainer');

    // Update title & progress
    document.getElementById('soalTitle').textContent = data.title;
    document.getElementById('progressBar').style.width = `${((currentQuestion + 1) / surveyData.length) * 100}%`;
    document.getElementById('progressText').textContent = `${currentQuestion + 1} / ${surveyData.length}`;

    // Reset status bar
    updateStatusBar();

    // Build table
    let html = `<p class="question-text">${data.question}</p>`;
    html += `<table class="survey-table"><thead><tr><th></th>`;
    data.options.forEach(opt => { html += `<th>${opt}</th>`; });
    html += `</tr></thead><tbody>`;

    data.statements.forEach((stmt, sIndex) => {
        const key = `q${currentQuestion}_s${sIndex}`;
        const selectedVal = answers[key];
        let rowClass = '';
        if (selectedVal !== undefined) {
            rowClass = selectedVal === stmt.correctIndex ? 'answered-correct' : 'answered-wrong';
        }

        html += `<tr id="row_${key}" class="${rowClass}">`;
        html += `<td>
            <div style="display:flex; align-items:center; justify-content:space-between;">
                <span>${stmt.text}</span>
                <span class="row-status">✓</span>
                <span class="row-status-wrong">✗</span>
            </div>
        </td>`;

        data.options.forEach((opt, oIndex) => {
            const checked = selectedVal === oIndex ? 'checked' : '';
            html += `<td>
                <label class="radio-wrapper">
                    <input type="radio" class="radio-input" name="${key}" value="${oIndex}"
                           ${checked} onchange="handleAnswer('${key}', ${oIndex}, ${sIndex})">
                    <span class="radio-custom"></span>
                </label>
            </td>`;
        });
        html += `</tr>`;
    });

    html += `</tbody></table>`;
    container.innerHTML = html;
}

// ===========================
// Handle Answer
// ===========================

function handleAnswer(key, selectedIndex, stmtIndex) {
    const data = surveyData[currentQuestion];
    const stmt = data.statements[stmtIndex];

    answers[key] = selectedIndex;

    const row = document.getElementById(`row_${key}`);
    row.classList.remove('answered-correct', 'answered-wrong');

    const isCorrect = selectedIndex === stmt.correctIndex;
    row.classList.add(isCorrect ? 'answered-correct' : 'answered-wrong');

    if (isCorrect) {
        showCelebration();
    }

    // Check if all correct → auto-advance
    updateStatusBar();
    checkAllCorrect();
}

// ===========================
// Check All Correct
// ===========================

function checkAllCorrect() {
    const data = surveyData[currentQuestion];
    let allCorrect = true;

    for (let i = 0; i < data.statements.length; i++) {
        const key = `q${currentQuestion}_s${i}`;
        if (answers[key] === undefined || answers[key] !== data.statements[i].correctIndex) {
            allCorrect = false;
            break;
        }
    }

    if (allCorrect) {
        // Delay then transition
        setTimeout(() => {
            if (currentQuestion < surveyData.length - 1) {
                showTransition(() => {
                    currentQuestion++;
                    renderQuestion();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                });
            } else {
                showFinal();
            }
        }, 800);
    }
}

// ===========================
// Update Status Bar
// ===========================

function updateStatusBar() {
    const data = surveyData[currentQuestion];
    const statusBar = document.getElementById('statusBar');
    const statusIcon = statusBar.querySelector('.status-icon');
    const statusText = statusBar.querySelector('.status-text');

    let correctCount = 0;
    let answeredCount = 0;

    data.statements.forEach((stmt, i) => {
        const key = `q${currentQuestion}_s${i}`;
        if (answers[key] !== undefined) {
            answeredCount++;
            if (answers[key] === stmt.correctIndex) correctCount++;
        }
    });

    const total = data.statements.length;

    if (correctCount === total) {
        statusBar.classList.add('unlocked');
        statusIcon.textContent = '🔓';
        statusText.textContent = 'Semua jawaban benar! Melanjutkan...';
    } else {
        statusBar.classList.remove('unlocked');
        statusIcon.textContent = '🔒';
        statusText.textContent = `${correctCount} dari ${total} pernyataan dijawab dengan benar`;
    }
}

// ===========================
// Celebration Animation
// ===========================

function showCelebration() {
    const overlay = document.getElementById('celebrationOverlay');
    overlay.classList.remove('show');

    // Force reflow to restart animation
    void overlay.offsetWidth;

    overlay.classList.add('show');
    shootConfetti();

    setTimeout(() => {
        overlay.classList.remove('show');
    }, 1000);
}

// ===========================
// Confetti
// ===========================

function shootConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const colors = ['#FFD54F', '#4FC3F7', '#66BB6A', '#EF5350', '#AB47BC', '#FF7043', '#26C6DA', '#FFEE58'];
    const particleCount = 60;

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: canvas.width / 2 + (Math.random() - 0.5) * 200,
            y: canvas.height / 2,
            vx: (Math.random() - 0.5) * 16,
            vy: (Math.random() - 1) * 14 - 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: Math.random() * 8 + 4,
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 12,
            gravity: 0.3 + Math.random() * 0.2,
            opacity: 1,
            shape: Math.random() > 0.5 ? 'rect' : 'circle'
        });
    }

    let frame = 0;
    const maxFrames = 60;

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

// ===========================
// Transition between questions
// ===========================

function showTransition(callback) {
    const overlay = document.getElementById('transitionOverlay');
    overlay.classList.add('show');

    setTimeout(() => {
        callback();
    }, 900);

    setTimeout(() => {
        overlay.classList.remove('show');
    }, 1800);
}

// ===========================
// Final screen
// ===========================

function showFinal() {
    setTimeout(() => {
        document.getElementById('finalOverlay').classList.add('show');
        // Big confetti burst
        shootConfetti();
        setTimeout(shootConfetti, 300);
        setTimeout(shootConfetti, 600);
    }, 300);
}

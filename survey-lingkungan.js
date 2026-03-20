// ===========================
// Survey Data - ANBK Lingkungan Belajar
// ===========================

const surveyData = [
    {
        id: 1,
        title: "Soal nomor 1",
        question: "Bagaimana Pendapat kamu Tentang Beberapa Pernyataan Berikut Ini?",
        options: ["Sangat Tidak Setuju", "Tidak Setuju", "Setuju", "Sangat Setuju"],
        statements: [
            {
                text: "Guruku memperlakukan semua siswa secara sama, terlepas dari apakah orang tua mereka kaya atau miskin.",
                type: "positive",
                correctIndex: 3
            },
            {
                text: "Guruku memperlakukan semua siswa secara sama meskipun agama mereka berbeda.",
                type: "positive",
                correctIndex: 3
            },
            {
                text: "Guruku seharusnya memberikan soal yang lebih sulit kepada siswa yang lebih pintar di kelas.",
                type: "negative",
                correctIndex: 0
            },
            {
                text: "Para guru yg berasal dari latar belakang budaya, ras, atau etnis yang berbeda bergaul dengan baik di sekolah ini.",
                type: "positive",
                correctIndex: 3
            },
            {
                text: "Ketika waktunya beribadah, guruku memberikan kesempatan kepada siswa untuk menjalankan ibadahnya.",
                type: "positive",
                correctIndex: 3
            }
        ]
    },
    {
        id: 2,
        title: "Soal nomor 2",
        question: "Seberapa kuat kamu setuju atau tidak setuju dengan pernyataan berikut tentang sekolah ini?",
        options: ["Sangat Tidak Setuju", "Tidak Setuju", "Setuju", "Sangat Setuju"],
        statements: [
            {
                text: "Guruku memberikan bantuan kepada teman lain jika mereka tidak lancar berbahasa Indonesia.",
                type: "positive",
                correctIndex: 3
            },
            {
                text: "Guruku seringkali menunjuk siswa yang paling berbeda di kelas kami.",
                type: "negative",
                correctIndex: 0
            },
            {
                text: "Aku merasa bisa bertanya apapun pada guruku tentang hal yang kurang aku mengerti.",
                type: "positive",
                correctIndex: 3
            },
            {
                text: "Guruku mengucapkan selamat hari raya keagamaan kepada siswa yang merayakannya walaupun agama mereka berbeda.",
                type: "positive",
                correctIndex: 3
            },
            {
                text: "Guruku memberikan kesempatan yang sama kepada siswa untuk mengerjakan soal yang sulit, terlepas dari agama atau etnis siswa.",
                type: "positive",
                correctIndex: 3
            }
        ]
    },
    {
        id: 3,
        title: "Soal nomor 3",
        question: "Dalam enam bulan ini, seberapa sering Kamu mendapatkan perlakuan secara lisan dari siswa lain seperti berikut ini?",
        options: ["Jarang", "Kadang-kadang", "Sering", "Selalu"],
        statements: [
            {
                text: "Ancaman akan disakiti (dipukul, dihajar, atau dikeroyok).",
                type: "negative",
                correctIndex: 0
            },
            {
                text: "Panggilan dengan sebutan yang menghina.",
                type: "negative",
                correctIndex: 0
            },
            {
                text: "Ejekan pada penampilan (pakaian, wajah, warna kulit, bentuk tubuh dan lain-lain).",
                type: "negative",
                correctIndex: 0
            },
            {
                text: "Ditertawakan atau dijadikan bahan lelucon.",
                type: "negative",
                correctIndex: 0
            },
            {
                text: "Digosipkan atau dijelek-jelekkan.",
                type: "negative",
                correctIndex: 0
            }
        ]
    },
    {
        id: 4,
        title: "Soal nomor 4",
        question: "Selama enam bulan belakangan ini, seberapa sering gurumu mengatakan hal berikut ini, yang membuat Kamu merasa tidak nyaman?",
        options: ["Jarang", "Kadang-kadang", "Sering", "Selalu"],
        statements: [
            {
                text: "Memanggil siswa dengan sebutan yang menunjukkan kelemahannya (misalnya, si bodoh, anak nakal dan sebagainya).",
                type: "negative",
                correctIndex: 0
            },
            {
                text: "Menjadikan ketidakmampuan siswa sebagai bahan pembicaraan atau contoh di dalam kelas.",
                type: "negative",
                correctIndex: 0
            },
            {
                text: "Mengancam siswa dengan tindakan yang membuat mereka takut.",
                type: "negative",
                correctIndex: 0
            },
            {
                text: "Membentak siswa yang tidak bisa melakukan tugas didepan teman-temannya.",
                type: "negative",
                correctIndex: 0
            },
            {
                text: "Mengatakan sesuatu dengan tujuan membanding-bandingkan siswa (anak pintar dan anak bodoh, anak baik dan anak nakal).",
                type: "negative",
                correctIndex: 0
            }
        ]
    },
    {
        id: 5,
        title: "Soal nomor 5",
        question: "Selama enam bulan terakhir, seberapa sering Kamu mengalami perasaan berikut ini sebagai akibat tindakan temanmu?",
        options: ["Jarang", "Kadang-kadang", "Sering", "Selalu"],
        statements: [
            {
                text: "Merasa tidak mampu karena dibilang bodoh.",
                type: "negative",
                correctIndex: 0
            },
            {
                text: "Merasa malu karena disebarkan kekurangannya.",
                type: "negative",
                correctIndex: 0
            },
            {
                text: "Merasa tidak percaya diri karena dihina penampilannya.",
                type: "negative",
                correctIndex: 0
            },
            {
                text: "Merasa enggan berteman karena dijauhi.",
                type: "negative",
                correctIndex: 0
            },
            {
                text: "Merasa tertekan di sekolah karena bertemu teman yang ditakuti.",
                type: "negative",
                correctIndex: 0
            }
        ]
    },
    {
        id: 6,
        title: "Soal nomor 6",
        question: "Tentukan tingkat persetujuanmu untuk setiap pernyataan yang tersedia.",
        options: ["Sangat Tidak Setuju", "Tidak Setuju", "Setuju", "Sangat Setuju"],
        statements: [
            {
                text: "Sekolah adalah tempat yang menyenangkan bagi saya. (F)",
                type: "positive",
                correctIndex: 3
            },
            {
                text: "Para siswa senang dengan guru-guru di sekolah ini. (F)",
                type: "positive",
                correctIndex: 3
            },
            {
                text: "Guru-guru di sekolah ini mempedulikan siswanya. (F)",
                type: "positive",
                correctIndex: 3
            },
            {
                text: "Saya belajar dengan nyaman di sekolah ini. (F)",
                type: "positive",
                correctIndex: 3
            }
        ]
    },
    {
        id: 7,
        title: "Soal nomor 7",
        question: "Pilihlah jawaban yang menurutmu paling sesuai dengan yang kamu rasakan:",
        options: ["Sangat Tidak Setuju", "Tidak Setuju", "Setuju", "Sangat Setuju"],
        statements: [
            {
                text: "Guru-guru di sekolah ini menerima semua kondisi siswanya.",
                type: "positive",
                correctIndex: 3
            },
            {
                text: "Guru-guru di sekolah ini mempedulikan siswanya tanpa memperhatikan kekurangan siswa. (F)",
                type: "positive",
                correctIndex: 3
            },
            {
                text: "Sikap guru saya membuat saya merasa tidak diterima di kelas. (UF)",
                type: "negative",
                correctIndex: 0
            },
            {
                text: "Guru-guru saya menghargai siswanya sehingga saya merasa nyaman di kelas. (F)",
                type: "positive",
                correctIndex: 3
            },
            {
                text: "Sikap guru saya membuat saya merasa diterima meski memiliki banyak kekurangan. (F)",
                type: "positive",
                correctIndex: 3
            }
        ]
    }
];

// ===========================
// State
// ===========================
let currentQuestion = 0;
let answers = {};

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

    document.getElementById('soalTitle').textContent = data.title;
    document.getElementById('progressBar').style.width = `${((currentQuestion + 1) / surveyData.length) * 100}%`;
    document.getElementById('progressText').textContent = `${currentQuestion + 1} / ${surveyData.length}`;

    updateStatusBar();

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
    data.statements.forEach((stmt, i) => {
        const key = `q${currentQuestion}_s${i}`;
        if (answers[key] !== undefined && answers[key] === stmt.correctIndex) correctCount++;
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
    void overlay.offsetWidth;
    overlay.classList.add('show');
    shootConfetti();
    setTimeout(() => { overlay.classList.remove('show'); }, 1000);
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
    setTimeout(() => { callback(); }, 900);
    setTimeout(() => { overlay.classList.remove('show'); }, 1800);
}

// ===========================
// Final screen
// ===========================

function showFinal() {
    setTimeout(() => {
        document.getElementById('finalOverlay').classList.add('show');
        shootConfetti();
        setTimeout(shootConfetti, 300);
        setTimeout(shootConfetti, 600);
    }, 300);
}

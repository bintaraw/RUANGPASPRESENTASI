const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const slideCounter = document.getElementById('slideCounter');
const progressFill = document.getElementById('progressFill');
const slideDotsContainer = document.getElementById('slideDots');
const navPills = document.querySelectorAll('.nav-pill');
const fullscreenBtn = document.getElementById('fullscreenBtn');

let currentIndex = 0;

// Build Pagination Dots
slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('dot-item');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    slideDotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot-item');

function updateUI() {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentIndex);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
    });

    const formatted = String(currentIndex + 1).padStart(2, '0');
    const totalFormatted = String(totalSlides).padStart(2, '0');
    slideCounter.textContent = `${formatted} / ${totalFormatted}`;
    progressFill.style.width = `${((currentIndex + 1) / totalSlides) * 100}%`;

    prevBtn.disabled = currentIndex === 0;
    prevBtn.style.opacity = currentIndex === 0 ? '0.45' : '1';
    nextBtn.textContent = currentIndex === totalSlides - 1 ? 'Selesai ✓' : 'Next →';

    // Update top nav active state
    navPills.forEach(pill => {
        pill.classList.remove('active');
        const target = parseInt(pill.dataset.slide, 10);
        if (
            (target === 0 && currentIndex <= 1) ||
            (target === 2 && currentIndex >= 2 && currentIndex <= 3) ||
            (target === 4 && currentIndex >= 4 && currentIndex <= 5) ||
            (target === 6 && currentIndex >= 6 && currentIndex <= 7) ||
            (target === 8 && currentIndex >= 8)
        ) {
            pill.classList.add('active');
        }
    });
}

function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;
    currentIndex = index;
    updateUI();
}

prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
nextBtn.addEventListener('click', () => {
    if (currentIndex < totalSlides - 1) goToSlide(currentIndex + 1);
    else goToSlide(0);
});

navPills.forEach(pill => {
    pill.addEventListener('click', () => {
        goToSlide(parseInt(pill.dataset.slide, 10));
    });
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goToSlide(currentIndex + 1);
    } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToSlide(currentIndex - 1);
    } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
    }
});

// Fullscreen Toggle
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
    } else {
        document.exitFullscreen().catch(() => {});
    }
}

fullscreenBtn.addEventListener('click', toggleFullscreen);

// Initialize Charts (Chart.js)
function initCharts() {
    const revCtx = document.getElementById('revenueChart');
    if (revCtx) {
        new Chart(revCtx, {
            type: 'bar',
            data: {
                labels: ['Bln 1','Bln 2','Bln 3','Bln 4','Bln 5','Bln 6','Bln 7','Bln 8','Bln 9','Bln 10','Bln 11','Bln 12'],
                datasets: [
                    {
                        label: 'Pendapatan (Rp Juta)',
                        data: [7.9, 16.85, 21.8, 24.75, 35.7, 39.75, 46.55, 54.35, 61.9, 65.2, 76.5, 80.55],
                        backgroundColor: 'rgba(14, 91, 176, 0.85)',
                        borderRadius: 6
                    },
                    {
                        label: 'Total Biaya (Tetap + Variabel)',
                        data: [17.19, 20.83, 22.71, 23.72, 28.23, 29.60, 32.13, 35.32, 38.11, 39.23, 43.83, 45.20],
                        type: 'line',
                        borderColor: '#1FA65A',
                        backgroundColor: '#1FA65A',
                        borderWidth: 3,
                        tension: 0.35,
                        pointRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#cbd5e1', font: { family: 'Plus Jakarta Sans' } }
                    }
                },
                scales: {
                    x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } },
                    y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.06)' } }
                }
            }
        });
    }

    const fundsCtx = document.getElementById('fundsChart');
    if (fundsCtx) {
        new Chart(fundsCtx, {
            type: 'doughnut',
            data: {
                labels: ['Modal Kerja Awal', 'Website & Dashboard', 'Perangkat Kerja', 'Branding & Promosi', 'Legalitas Usaha'],
                datasets: [{
                    data: [16, 15, 10, 4, 3],
                    backgroundColor: ['#0E5BB0', '#1FA65A', '#38BDF8', '#F59E0B', '#94A3B8'],
                    borderColor: '#07131e',
                    borderWidth: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '64%',
                plugins: {
                    legend: { display: false }
                }
            }
        });
    }
}

updateUI();
initCharts();

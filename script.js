document.addEventListener('DOMContentLoaded', () => {

    /* ---------- Dark / light mode toggle ---------- */
    const themeBtn = document.getElementById('theme-toggle');

    function applyTheme(dark) {
        document.body.classList.toggle('dark', dark);
        themeBtn.textContent = dark ? '☀️' : '🌙';
    }

    let savedTheme = null;
    try { savedTheme = localStorage.getItem('theme'); } catch (e) { /* storage unavailable */ }
    applyTheme(savedTheme === 'dark');

    themeBtn.addEventListener('click', () => {
        const isDark = !document.body.classList.contains('dark');
        applyTheme(isDark);
        try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) { /* ignore */ }
    });

    /* ---------- Animated skill bars (fill when scrolled into view) ---------- */
    const fills = document.querySelectorAll('.fill');

    function fillBar(el) { el.style.width = el.dataset.level + '%'; }

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    fillBar(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        fills.forEach(f => observer.observe(f));
    } else {
        fills.forEach(fillBar);
    }

    /* ---------- Toast notification ---------- */
    const toast = document.getElementById('toast');
    let toastTimer;

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
    }

    /* ---------- Interactive experience timeline ---------- */
    document.querySelectorAll('.timeline-item').forEach(item => {
        item.addEventListener('click', () => {
            showToast(`Learn more about my role at ${item.dataset.company}`);
        });
    });

    /* ---------- Download PDF (html2pdf.js) ---------- */
    document.getElementById('download-pdf').addEventListener('click', () => {
        if (typeof html2pdf === 'undefined') {
            showToast('PDF library is still loading — try again in a moment.');
            return;
        }
        // Make sure all skill bars are full in the PDF
        document.body.classList.add('pdf-mode');
        fills.forEach(fillBar);

        const options = {
            margin: 0.3,
            filename: 'Jacob_Barninger_Resume.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
            pagebreak: { mode: ['css', 'legacy'], avoid: ['.timeline-item', '.project-card', '.card'] }
        };

        html2pdf().set(options).from(document.getElementById('resume')).save()
            .then(() => document.body.classList.remove('pdf-mode'));
    });

    /* ---------- Contact form validation ---------- */
    const form = document.getElementById('contact-form');
    const errorBox = document.getElementById('form-error');

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();
        const errors = [];

        if (name === '') errors.push('Please enter your name.');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email address.');
        if (message.length < 10) errors.push('Message must be at least 10 characters long.');

        if (errors.length > 0) {
            errorBox.textContent = errors.join(' ');
            return;
        }

        errorBox.textContent = '';
        showToast('Message sent successfully!');
        form.reset();
    });
});

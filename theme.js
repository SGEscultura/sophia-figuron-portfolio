// --- THEME TOGGLE LOGIC ---
const themeToggleBtn = document.getElementById('theme-toggle');
const themeText = themeToggleBtn.querySelector('.theme-text');

if (localStorage.getItem('portfolio-theme') === 'dark') {
    document.body.classList.add('dark-theme');
    if (themeText) themeText.textContent = 'DARK MODE';
}

themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    if (document.body.classList.contains('dark-theme')) {
        if (themeText) themeText.textContent = 'DARK MODE';
        localStorage.setItem('portfolio-theme', 'dark');
    } else {
        if (themeText) themeText.textContent = 'LIGHT MODE';
        localStorage.setItem('portfolio-theme', 'light');
    }
});

// --- MOBILE NAV TOGGLE (HAMBURGER MENU) ---
const navToggleBtn = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggleBtn && navLinks) {
    navToggleBtn.addEventListener('click', () => {
        navToggleBtn.classList.toggle('open');
        const isOpen = navLinks.classList.toggle('open');
        navToggleBtn.setAttribute('aria-expanded', String(isOpen));
    });
}

// --- IMAGE FALLBACK (replaces the inline onerror attributes) ---
function useFallback(img) {
    if (!img.getAttribute('src') || img.dataset.fallbackUsed) return; // flag stops an endless retry loop
    img.dataset.fallbackUsed = 'true';
    img.src = 'placeholder.svg';
}
document.addEventListener('error', (e) => {
    if (e.target.tagName === 'IMG') useFallback(e.target);
}, true);
// catch images that already failed before this script ran
document.querySelectorAll('img').forEach((img) => {
    if (img.complete && img.naturalWidth === 0) useFallback(img);
});

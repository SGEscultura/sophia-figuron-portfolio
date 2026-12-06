// --- SCREENSHOT LIGHTBOX MODAL ---
const lightbox = document.getElementById('gallery-lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');

function openLightbox(imgSrc, captionText) {
    lightboxImg.src = imgSrc;
    lightboxCaption.textContent = captionText;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

// Open: every screenshot card carries its image + caption in data attributes
document.querySelectorAll('.apple-card[data-lightbox-src]').forEach((card) => {
    card.addEventListener('click', () => {
        openLightbox(card.dataset.lightboxSrc, card.dataset.lightboxCaption);
    });
});

// Close: click the dark backdrop (but not the image/caption box), or press Escape
lightbox.addEventListener('click', closeLightbox);
lightbox.querySelector('.lightbox-content-wrapper').addEventListener('click', (e) => e.stopPropagation());

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
});

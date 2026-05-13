// ============================================
// PORTFOLIO — Script
// ============================================

// Smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

document.addEventListener('DOMContentLoaded', () => {

    // --- Year auto-update ---
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // --- Dark Mode Toggle ---
    const toggle = document.getElementById('themeToggle');
    const sunIcon = toggle?.querySelector('.sun-icon');
    const moonIcon = toggle?.querySelector('.moon-icon');
    const root = document.documentElement;
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    function setTheme(dark) {
        root.classList.toggle('dark', dark);
        if (sunIcon && moonIcon) {
            sunIcon.style.display = dark ? 'none' : '';
            moonIcon.style.display = dark ? '' : 'none';
        }
        if (metaTheme) {
            metaTheme.content = dark ? '#121212' : '#EDEAE4';
        }
        localStorage.setItem('theme', dark ? 'dark' : 'light');
    }

    // Check saved preference or system preference
    const saved = localStorage.getItem('theme');
    if (saved) {
        setTheme(saved === 'dark');
    } else {
        setTheme(window.matchMedia('(prefers-color-scheme: dark)').matches);
    }

    if (toggle) {
        toggle.addEventListener('click', () => {
            setTheme(!root.classList.contains('dark'));
        });
    }

    // Listen for system preference changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            setTheme(e.matches);
        }
    });

    // --- Scroll-Triggered Reveal Animations ---
    const cards = document.querySelectorAll('.anim-card');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        });

        cards.forEach(card => observer.observe(card));
    } else {
        // Fallback: reveal all immediately
        cards.forEach(card => card.classList.add('revealed'));
    }

});

// ============================================
// PROJECT MODAL
// ============================================
function openProjectModal() {
    const modal = document.getElementById('projectModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeProjectModal(event) {
    // If called from overlay click, only close if clicking the overlay itself
    if (event && event.target !== event.currentTarget) return;

    const modal = document.getElementById('projectModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeProjectModal();
        closeAlbumModal();
    }
});

// ============================================
// ALBUM LIGHTBOX MODAL
// ============================================
// ============================================
// ALBUM LIGHTBOX MODAL
// ============================================
let albumCurrentIndex = 0;

function getAlbumImages() {
    return Array.from(document.querySelectorAll('#albumGrid .album-item img')).map(img => img.src);
}

function openAlbumModal(index) {
    const images = getAlbumImages();
    if (index < 0 || index >= images.length) return;
    albumCurrentIndex = index;
    updateAlbumModal();
    const modal = document.getElementById('albumModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeAlbumModal() {
    const modal = document.getElementById('albumModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function albumNavigate(dir) {
    const images = getAlbumImages();
    if (images.length === 0) return;
    albumCurrentIndex = (albumCurrentIndex + dir + images.length) % images.length;
    updateAlbumModal();
}

function updateAlbumModal() {
    const images = getAlbumImages();
    const img = document.getElementById('albumModalImg');
    const counter = document.getElementById('albumCounter');
    if (img && images.length > 0) img.src = images[albumCurrentIndex];
    if (counter) counter.textContent = `${albumCurrentIndex + 1} / ${images.length}`;
}

// Close album modal on overlay click
document.addEventListener('click', (e) => {
    const modal = document.getElementById('albumModal');
    if (e.target === modal) closeAlbumModal();
});

// Keyboard navigation for album
document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('albumModal');
    if (!modal || !modal.classList.contains('active')) return;
    if (e.key === 'ArrowLeft') albumNavigate(-1);
    if (e.key === 'ArrowRight') albumNavigate(1);
});

// ============================================
// INIT ALBUM ON PAGE LOAD
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('#albumGrid .album-item');
    items.forEach((item, index) => {
        item.addEventListener('click', () => {
            openAlbumModal(index);
        });
    });
});


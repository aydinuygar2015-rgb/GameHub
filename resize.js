// resize.js - Ekran Boyutlandırma Sistemi
function autoResize() {
    const gameUI = document.getElementById('game-ui');
    const board = document.getElementById('board');
    const dock = document.getElementById('dock');
    
    // Ekran genişliğini ve yüksekliğini al
    const screenW = window.innerWidth;
    const screenH = window.innerHeight;

    // Oyunun temel genişliği (8 sütun * 42px + gap/padding ≈ 380px)
    const baseWidth = 400; 
    
    // Eğer ekran çok küçükse (Mobil) her şeyi ölçekle
    if (screenW < baseWidth) {
        const ratio = (screenW / baseWidth) * 0.9; // %10 boşluk bırak
        gameUI.style.transform = `scale(${ratio})`;
        gameUI.style.transformOrigin = 'top center';
    } else {
        gameUI.style.transform = 'scale(1)';
    }

    // Yükseklik kontrolü (Eğer dock ekrandan taşıyorsa)
    const uiRect = gameUI.getBoundingClientRect();
    if (uiRect.bottom > screenH) {
        const heightRatio = (screenH / uiRect.height) * 0.8;
        gameUI.style.transform = `scale(${heightRatio})`;
    }
}

// Hem sayfa açıldığında hem de ekran boyutu değiştiğinde çalıştır
window.addEventListener('load', autoResize);
window.addEventListener('resize', autoResize);

// Dokunmatik cihazlarda zoom yapmayı engelle
document.addEventListener('touchstart', (e) => {
    if (e.touches.length > 1) e.preventDefault();
}, { passive: false });
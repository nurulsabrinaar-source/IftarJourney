// Image data arranged in Iftar journey sequence
const windowData = [
    {
        src: 'images/IMG_20260227_184541_477@1988711311.jpg',
        title: '1. Approaching the Mosque',
        location: 'Masjid Raja Haji Fi Sabilillah, Cyberjaya, Malaysia',
        description: 'Walking towards the mosque entrance as Maghrib approaches'
    },
    {
        src: 'images/IMG_20260227_184647_961@-1954651402.jpg',
        title: '2. Mosque Exterior View',
        location: 'Masjid Raja Haji Fi Sabilillah, Cyberjaya, Malaysia',
        description: 'The beautiful architecture from the parking area'
    },
    {
        src: 'images/IMG_20260227_184808_705@76891845.jpg',
        title: '3. Main Entrance',
        location: 'Masjid Raja Haji Fi Sabilillah, Cyberjaya, Malaysia',
        description: 'The grand entrance with Islamic geometric patterns'
    },
    {
        src: 'images/IMG_20260227_184835_593@-904444622.jpg',
        title: '4. Wudu Area',
        location: 'Masjid Raja Haji Fi Sabilillah, Cyberjaya, Malaysia',
        description: 'Performing ablution before entering the prayer hall'
    },
    {
        src: 'images/IMG_20260227_184914_131@70416116.jpg',
        title: '5. Main Lobby',
        location: 'Masjid Raja Haji Fi Sabilillah, Cyberjaya, Malaysia',
        description: 'The welcoming interior with Islamic calligraphy'
    },
    {
        src: 'images/IMG-20260303-WA0009@2094742208.jpeg',
        title: '6. Inside the Prayer Hall',
        location: 'Masjid Raja Haji Fi Sabilillah, Cyberjaya, Malaysia',
        description: 'Women and children in the prayer area'
    },
    {
        src: 'images/IMG_20260227_195054_537@1668290705.jpg',
        title: '7. Prayer Hall Upper Level',
        location: 'Masjid Raja Haji Fi Sabilillah, Cyberjaya, Malaysia',
        description: 'The spacious upper prayer area'
    },
    {
        src: 'images/IMG_20260227_195048_185@-183795061.jpg',
        title: '8. Upper Level',
        location: 'Masjid Raja Haji Fi Sabilillah, Cyberjaya, Malaysia',
        description: 'Staircase to the upper prayer area'
    },
    {
        src: 'images/IMG_20260227_185923_923@293752540.jpg',
        title: '9. Community Gathering',
        location: 'Masjid Raja Haji Fi Sabilillah, Cyberjaya, Malaysia',
        description: 'People gathering under the tent for iftar'
    },
    {
        src: 'images/IMG_20260227_190529_654@1712249119.jpg',
        title: '10. Evening Bazaar',
        location: 'Masjid Raja Haji Fi Sabilillah, Cyberjaya, Malaysia',
        description: 'Food stalls serving the community'
    },
    {
        src: 'images/IMG_20260227_190519_685@1995573598.jpg',
        title: '11. Food Distribution',
        location: 'Masjid Raja Haji Fi Sabilillah, Cyberjaya, Malaysia',
        description: 'Volunteers serving food to the community'
    },
    {
        src: 'images/IMG_20260227_190904_537@-1282215708.jpg',
        title: '12. Iftar Meal',
        location: 'Masjid Raja Haji Fi Sabilillah, Cyberjaya, Malaysia',
        description: 'Traditional Malaysian iftar spread'
    },
    {
        src: 'images/IMG_20260227_190918_853@-1697504508.jpg',
        title: '13. Dining Hall',
        location: 'Masjid Raja Haji Fi Sabilillah, Cyberjaya, Malaysia',
        description: 'Community breaking fast together'
    },
    {
        src: 'images/IMG_20260227_213414_971@509029484.jpg',
        title: '14. Descending Stairs',
        location: 'Masjid Raja Haji Fi Sabilillah, Cyberjaya, Malaysia',
        description: 'Beautiful marble staircase after iftar'
    },
    {
        src: 'images/IMG_20260303_195208_159@-440424871.jpg',
        title: '15. Courtyard at Night',
        location: 'Masjid Raja Haji Fi Sabilillah, Cyberjaya, Malaysia',
        description: 'The illuminated courtyard with families'
    },
    {
        src: 'images/IMG_20260303_200136_886@-717709489.jpg',
        title: '16. Evening Prayers',
        location: 'Masjid Raja Haji Fi Sabilillah, Cyberjaya, Malaysia',
        description: 'Women performing evening prayers after iftar'
    }
];

// State
let currentIndex = 0;
let isMuted = false;

// DOM Elements
const windowImage = document.getElementById('windowImage');
const loadingOverlay = document.getElementById('loadingOverlay');
const locationText = document.getElementById('locationText');
const viewCount = document.getElementById('viewCount');
const swapBtn = document.getElementById('swapBtn');
const shareBtn = document.getElementById('shareBtn');
const muteBtn = document.getElementById('muteBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const infoToggle = document.getElementById('infoToggle');
const infoContent = document.getElementById('infoContent');
const infoTitle = document.getElementById('infoTitle');
const infoDescription = document.getElementById('infoDescription');
const shareLinkContainer = document.getElementById('shareLinkContainer');
const shareLinkInput = document.getElementById('shareLinkInput');
const copyLinkBtn = document.getElementById('copyLinkBtn');

// Initialize
function init() {
    loadWindow(currentIndex);
    setupEventListeners();
    animateViewCount();
}

// Load window by index (sequential journey)
function loadWindow(index) {
    currentIndex = index;
    const data = windowData[currentIndex];
    
    // Show loading
    loadingOverlay.classList.remove('hidden');
    windowImage.classList.remove('loaded');
    windowImage.classList.add('loading');
    
    // Load image
    const img = new Image();
    img.onload = () => {
        windowImage.src = data.src;
        windowImage.classList.remove('loading');
        windowImage.classList.add('loaded');
        loadingOverlay.classList.add('hidden');
    };
    img.onerror = () => {
        console.error('Failed to load image:', data.src);
        loadingOverlay.classList.add('hidden');
    };
    img.src = data.src;
    
    // Update info
    locationText.textContent = data.location;
    infoTitle.textContent = data.title;
    infoDescription.textContent = data.description;
    
    // Update view count
    viewCount.textContent = formatViewCount(Math.floor(Math.random() * 5000) + 500) + ' views';
}

// Load next window in sequence
function loadNextWindow() {
    const nextIndex = (currentIndex + 1) % windowData.length;
    loadWindow(nextIndex);
}

// Format view count
function formatViewCount(num) {
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
}

// Animate view count
function animateViewCount() {
    setInterval(() => {
        const current = parseInt(viewCount.textContent);
        if (!isNaN(current)) {
            viewCount.textContent = formatViewCount(current + Math.floor(Math.random() * 3)) + ' views';
        }
    }, 5000);
}

// Setup event listeners
function setupEventListeners() {
    // Swap button - now goes to next in sequence
    swapBtn.addEventListener('click', () => {
        swapBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            swapBtn.style.transform = '';
            loadNextWindow();
        }, 100);
    });
    
    // Share button
    shareBtn.addEventListener('click', () => {
        const isVisible = shareLinkContainer.style.display === 'flex';
        if (isVisible) {
            shareLinkContainer.style.display = 'none';
        } else {
            shareLinkContainer.style.display = 'flex';
            shareLinkInput.value = window.location.href;
            shareLinkInput.select();
        }
    });
    
    // Copy link button
    copyLinkBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(shareLinkInput.value);
            showNotification('Link copied to clipboard!');
            shareLinkContainer.style.display = 'none';
        } catch (err) {
            console.log('Copy failed:', err);
        }
    });
    
    // Mute button
    muteBtn.addEventListener('click', () => {
        isMuted = !isMuted;
        muteBtn.textContent = isMuted ? '🔇' : '🔊';
    });
    
    // Fullscreen button
    fullscreenBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log('Fullscreen failed:', err);
            });
        } else {
            document.exitFullscreen();
        }
    });
    
    // Info toggle
    infoToggle.addEventListener('click', () => {
        infoContent.classList.toggle('show');
    });
    
    // Keyboard navigation - space goes to next
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            e.preventDefault();
            loadNextWindow();
        }
    });
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0, 0, 0, 0.8);
        color: #fff;
        padding: 12px 24px;
        border-radius: 25px;
        font-size: 0.9rem;
        z-index: 1000;
        animation: fadeInUp 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Start
init();

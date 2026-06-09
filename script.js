// Videos for each month
const monthsData = {
    1: {
        title: 'Luna 1 - Intâlnirea',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' // Replace with your video URL
    },
    2: {
        title: 'Luna 2 - Cuplul',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' // Replace with your video URL
    },
    3: {
        title: 'Luna 3 - Aventura',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' // Replace with your video URL
    },
    4: {
        title: 'Luna 4 - Iubire',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' // Replace with your video URL
    },
    5: {
        title: 'Luna 5 - Momente',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' // Replace with your video URL
    },
    6: {
        title: 'Luna 6 - Pentru Totdeauna',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' // Replace with your video URL
    }
};

// DOM Elements
const modal = document.getElementById('videoModal');
const closeBtn = document.querySelector('.close-btn');
const videoPlayer = document.getElementById('videoPlayer');
const videoTitle = document.getElementById('videoTitle');
const profileCards = document.querySelectorAll('.profile-card');

// Event Listeners
profileCards.forEach(card => {
    card.addEventListener('click', () => {
        const monthNumber = card.getAttribute('data-month');
        const monthData = monthsData[monthNumber];
        
        if (monthData) {
            openVideoModal(monthData.videoUrl, monthData.title);
        }
    });
});

closeBtn.addEventListener('click', closeVideoModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeVideoModal();
    }
});

// Keyboard event for closing modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeVideoModal();
    }
});

// Functions
function openVideoModal(url, title) {
    videoPlayer.src = url;
    videoTitle.textContent = title;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
    videoPlayer.src = '';
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Photo cards interaction
const photoCards = document.querySelectorAll('.photo-card');
photoCards.forEach(card => {
    card.addEventListener('click', () => {
        const caption = card.querySelector('.photo-caption').textContent;
        console.log('Clicked:', caption);
        // You can add photo zoom functionality here
    });
});

// Add smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Scroll animation for cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

profileCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

photoCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Log for debugging
console.log('Anniversary app loaded successfully! 💑');
console.log('Months data:', monthsData);

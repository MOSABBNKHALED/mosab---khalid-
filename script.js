// Get current time and greeting
function getGreeting() {
    const hour = new Date().getHours();
    
    if (hour >= 5 && hour < 12) {
        return { text: 'صباح الخير', icon: '🌅' };
    } else if (hour >= 12 && hour < 17) {
        return { text: 'مساء الخير', icon: '☀️' };
    } else if (hour >= 17 && hour < 20) {
        return { text: 'مساء الخير', icon: '🌆' };
    } else if (hour >= 20 && hour < 24) {
        return { text: 'مساء الخير', icon: '🌙' };
    } else {
        return { text: 'أهلاً وسهلاً', icon: '⭐' };
    }
}

// Update welcome banner with time-based greeting
function updateWelcomeBanner() {
    const greeting = getGreeting();
    const welcomeContent = document.querySelector('.welcome-content');
    
    const messages = [
        `${greeting.icon} ${greeting.text} - مرحباً بك في سيرتي الذاتية`,
        `${greeting.icon} ${greeting.text} - أهلاً وسهلاً بك`,
        `${greeting.icon} ${greeting.text} - نتمنى لك وقتاً ممتعاً`,
        `${greeting.icon} ${greeting.text} - مصعب خالد الخريشا`
    ];
    
    welcomeContent.innerHTML = '';
    
    // Duplicate messages for seamless loop
    for (let i = 0; i < 2; i++) {
        messages.forEach(message => {
            const item = document.createElement('div');
            item.className = 'welcome-item';
            item.innerHTML = `<span class="welcome-icon">${greeting.icon}</span><span>${message}</span>`;
            welcomeContent.appendChild(item);
        });
    }
}

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animate elements on scroll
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

// Observe all sections
document.addEventListener('DOMContentLoaded', () => {
    // Update welcome banner
    updateWelcomeBanner();
    
    // Update greeting every minute
    setInterval(updateWelcomeBanner, 60000);
    
    // Animate sections on scroll
    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });
    
    // Add hover effect to skill items
    document.querySelectorAll('.skill-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(-5px) scale(1.05) rotate(2deg)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1) rotate(0deg)';
        });
    });
    
    // Add click effect to course items
    document.querySelectorAll('.course-item').forEach(item => {
        item.addEventListener('click', function() {
            this.style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
    });
    
    // Console welcome message
    console.log('%c🎉 مرحباً بك في السيرة الذاتية لمصعب خالد الخريشا!', 
        'color: #667eea; font-size: 20px; font-weight: bold;');
    console.log('%c📧 للتواصل: mm33692325@gmail.com', 
        'color: #764ba2; font-size: 14px;');
    console.log('%c📱 واتساب: +962 78 052 3097', 
        'color: #25D366; font-size: 14px;');
});

// Add pulse animation
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.02);
        }
    }
`;
document.head.appendChild(style);

// Print function
function printCV() {
    window.print();
}

// Add keyboard shortcut for print (Ctrl+P)
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        printCV();
    }
});
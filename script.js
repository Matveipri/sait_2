// House data with descriptions and traits
const houseData = {
    gryffindor: {
        name: 'Гриффиндор',
        logo: '🦁',
        description: 'Дом храбрых и смелых сердцем. Гриффиндорцы известны своей отвагой, рыцарством и решимостью. Они всегда готовы встать на защиту слабых и сражаться за справедливость.',
        traits: ['Храбрость', 'Отвага', 'Рыцарство', 'Решимость', 'Благородство'],
        colors: ['#740001', '#d3a625']
    },
    slytherin: {
        name: 'Слизерин',
        logo: '🐍',
        description: 'Дом амбициозных и хитрых. Слизеринцы отличаются находчивостью, хитростью и сильным желанием достичь своих целей. Они ценят чистоту крови и традиции.',
        traits: ['Амбиции', 'Хитрость', 'Находчивость', 'Лидерство', 'Традиции'],
        colors: ['#1a472a', '#5d5d5d']
    },
    ravenclaw: {
        name: 'Когтевран',
        logo: '🦅',
        description: 'Дом мудрых и творческих. Когтевранцы ценят ум, знания, остроумие и любопытство. Они стремятся к познанию истины и созданию нового.',
        traits: ['Мудрость', 'Творчество', 'Любопытство', 'Остроумие', 'Индивидуальность'],
        colors: ['#0e1a40', '#946b2d']
    },
    hufflepuff: {
        name: 'Пуффендуй',
        logo: '🦡',
        description: 'Дом верных и справедливых. Пуффендуйцы известны своей преданностью, честностью, терпением и трудолюбием. Они ценят справедливость и дружбу превыше всего.',
        traits: ['Преданность', 'Честность', 'Терпение', 'Трудолюбие', 'Справедливость'],
        colors: ['#ecb939', '#372e29']
    }
};

// Audio context for magical sounds
let audioContext = null;

// Initialize AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });

    // Initialize hamburger menu
    initHamburgerMenu();
    
    // Initialize smooth scrolling for navigation links
    initSmoothScrolling();
    
    // Initialize parallax effects
    initParallaxEffects();
    
    // Initialize magical sound effects
    initAudioContext();
    
    // Initialize neon effects
    initNeonEffects();
    
    // Initialize particle system
    initParticleSystem();
    
    // Initialize energy waves
    initEnergyWaves();
});

// Hamburger menu functionality
function initHamburgerMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Smooth scrolling for navigation and CTA button
function initSmoothScrolling() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Parallax effects for hero section
function initParallaxEffects() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.castle-bg');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });

        // Update navbar background opacity
        const navbar = document.querySelector('.navbar');
        const opacity = Math.min(scrolled / 300, 0.95);
        navbar.style.background = `rgba(26, 26, 46, ${opacity})`;
    });
}

// Initialize audio context for magical sounds
function initAudioContext() {
    // Create audio context on first user interaction
    document.addEventListener('click', () => {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    }, { once: true });
}

// Scroll to section function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 70;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// House selection functionality
function selectHouse(houseKey) {
    const house = houseData[houseKey];
    if (!house) return;

    // Play magical sound effect
    playMagicalSound();

    // Get description element
    const descriptionElement = document.getElementById('house-description');
    const logoElement = descriptionElement.querySelector('.description-logo');
    const nameElement = descriptionElement.querySelector('.house-name');
    const infoElement = descriptionElement.querySelector('.house-info');
    const traitsList = descriptionElement.querySelector('.traits-list');

    // Update content
    logoElement.textContent = house.logo;
    nameElement.textContent = house.name;
    infoElement.textContent = house.description;

    // Clear and populate traits
    traitsList.innerHTML = '';
    house.traits.forEach(trait => {
        const li = document.createElement('li');
        li.textContent = trait;
        traitsList.appendChild(li);
    });

    // Apply house colors
    descriptionElement.style.borderColor = house.colors[0];
    descriptionElement.style.boxShadow = `0 10px 30px ${house.colors[0]}40`;

    // Show description with animation
    descriptionElement.style.display = 'block';
    descriptionElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Add selection effect to house card
    document.querySelectorAll('.house-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    const selectedCard = document.querySelector(`.house-card.${houseKey}`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
}

// Play magical sound effect
function playMagicalSound() {
    if (!audioContext) return;

    try {
        // Create a magical chime sound using Web Audio API
        const oscillator1 = audioContext.createOscillator();
        const oscillator2 = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        // Configure oscillators for a magical chime
        oscillator1.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
        oscillator2.frequency.setValueAtTime(659.25, audioContext.currentTime); // E5

        oscillator1.type = 'sine';
        oscillator2.type = 'triangle';

        // Configure gain for fade out effect
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1.5);

        // Connect nodes
        oscillator1.connect(gainNode);
        oscillator2.connect(gainNode);
        gainNode.connect(audioContext.destination);

        // Start and stop oscillators
        oscillator1.start(audioContext.currentTime);
        oscillator2.start(audioContext.currentTime + 0.1);
        oscillator1.stop(audioContext.currentTime + 1.5);
        oscillator2.stop(audioContext.currentTime + 1.6);

    } catch (error) {
        console.log('Audio playback not supported or failed:', error);
    }
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.about-card, .gallery-item, .house-card');
    animatedElements.forEach(el => observer.observe(el));
});

// Gallery hover effects with sound
document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            // Add subtle hover sound
            if (audioContext) {
                try {
                    const oscillator = audioContext.createOscillator();
                    const gainNode = audioContext.createGain();
                    
                    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
                    oscillator.type = 'sine';
                    
                    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                    
                    oscillator.connect(gainNode);
                    gainNode.connect(audioContext.destination);
                    
                    oscillator.start();
                    oscillator.stop(audioContext.currentTime + 0.3);
                } catch (error) {
                    // Silent fail for audio
                }
            }
        });
    });
});

// House icon hover effects with sound
document.addEventListener('DOMContentLoaded', () => {
    const houseIcons = document.querySelectorAll('.house-icon, .house-card');
    
    houseIcons.forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            if (audioContext) {
                try {
                    const oscillator = audioContext.createOscillator();
                    const gainNode = audioContext.createGain();
                    
                    // Different frequencies for different houses
                    let frequency = 400;
                    if (icon.classList.contains('gryffindor')) frequency = 523.25; // C5
                    else if (icon.classList.contains('slytherin')) frequency = 369.99; // F#4
                    else if (icon.classList.contains('ravenclaw')) frequency = 493.88; // B4
                    else if (icon.classList.contains('hufflepuff')) frequency = 440.00; // A4
                    
                    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
                    oscillator.type = 'triangle';
                    
                    gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
                    
                    oscillator.connect(gainNode);
                    gainNode.connect(audioContext.destination);
                    
                    oscillator.start();
                    oscillator.stop(audioContext.currentTime + 0.4);
                } catch (error) {
                    // Silent fail for audio
                }
            }
        });
    });
});

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        const focusedElement = document.activeElement;
        if (focusedElement.classList.contains('house-card')) {
            e.preventDefault();
            focusedElement.click();
        }
    }
});

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll-heavy functions
const debouncedParallax = debounce(initParallaxEffects, 10);
window.addEventListener('scroll', debouncedParallax);

// Loading animation (optional enhancement)
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Start fog animations after page load
    const fogLayers = document.querySelectorAll('.fog-layer');
    fogLayers.forEach((layer, index) => {
        layer.style.animationDelay = `${index * -5}s`;
    });
});

// Error handling for missing elements
function safeQuerySelector(selector) {
    const element = document.querySelector(selector);
    if (!element) {
        console.warn(`Element not found: ${selector}`);
    }
    return element;
}

// Preload critical images for better performance
function preloadImages() {
    const imageUrls = [
        'https://pixabay.com/get/g1295251ef0ec6fb29235fb2545b62d9044846ec530db6a17e66f5884edae2a3eab5972d984bc0d2158782fbabf6f9bfe1bf19fa252d347efa85d441e1767a742_1280.jpg'
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Initialize preloading
document.addEventListener('DOMContentLoaded', preloadImages);

// Initialize neon effects
function initNeonEffects() {
    // Add random glitch effect to title periodically
    setInterval(() => {
        const title = document.querySelector('.hero-title');
        if (title) {
            title.style.animation = 'none';
            setTimeout(() => {
                title.style.animation = 'titleGlow 3s ease-in-out infinite alternate, glitchEffect 0.1s ease-in-out';
                setTimeout(() => {
                    title.style.animation = 'titleGlow 3s ease-in-out infinite alternate';
                }, 100);
            }, 10);
        }
    }, 8000);

    // Add neon cursor trail
    document.addEventListener('mousemove', createNeonTrail);
}

// Create neon particle trail on mouse movement
function createNeonTrail(e) {
    const trail = document.createElement('div');
    trail.className = 'neon-trail';
    trail.style.cssText = `
        position: fixed;
        width: 6px;
        height: 6px;
        background: radial-gradient(circle, #00ffff, transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        left: ${e.clientX - 3}px;
        top: ${e.clientY - 3}px;
        animation: trailFade 1s ease-out forwards;
    `;
    
    document.body.appendChild(trail);
    
    setTimeout(() => {
        if (trail.parentNode) {
            trail.parentNode.removeChild(trail);
        }
    }, 1000);
}

// Initialize particle system
function initParticleSystem() {
    const particleCount = 50;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
        createParticle();
    }

    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        
        const colors = ['#00ffff', '#ff00ff', '#00ff00', '#ffff00', '#ff0000'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 3 + 1;
        
        particle.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            pointer-events: none;
            z-index: 1;
            box-shadow: 0 0 10px ${color};
            left: ${Math.random() * window.innerWidth}px;
            top: ${window.innerHeight + 20}px;
            animation: floatUp ${Math.random() * 10 + 10}s linear infinite;
        `;
        
        document.body.appendChild(particle);
        particles.push(particle);
        
        // Remove particle when animation ends
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
                particles.splice(particles.indexOf(particle), 1);
            }
            // Create new particle
            createParticle();
        }, (Math.random() * 10 + 10) * 1000);
    }
}

// Initialize energy waves on interactions
function initEnergyWaves() {
    const interactiveElements = document.querySelectorAll('.house-card, .about-card, .gallery-item, .cta-button');
    
    interactiveElements.forEach(element => {
        element.addEventListener('click', createEnergyWave);
        element.addEventListener('mouseenter', createSmallEnergyWave);
    });
}

// Create energy wave effect
function createEnergyWave(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    const wave = document.createElement('div');
    wave.style.cssText = `
        position: fixed;
        width: 10px;
        height: 10px;
        border: 2px solid #00ffff;
        border-radius: 50%;
        left: ${x - 5}px;
        top: ${y - 5}px;
        z-index: 9998;
        pointer-events: none;
        animation: energyWave 0.8s ease-out forwards;
        box-shadow: 0 0 20px #00ffff;
    `;
    
    document.body.appendChild(wave);
    
    setTimeout(() => {
        if (wave.parentNode) {
            wave.parentNode.removeChild(wave);
        }
    }, 800);
}

// Create smaller energy wave for hover
function createSmallEnergyWave(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    const wave = document.createElement('div');
    wave.style.cssText = `
        position: fixed;
        width: 5px;
        height: 5px;
        border: 1px solid #ff00ff;
        border-radius: 50%;
        left: ${x - 2.5}px;
        top: ${y - 2.5}px;
        z-index: 9998;
        pointer-events: none;
        animation: energyWave 0.4s ease-out forwards;
        box-shadow: 0 0 10px #ff00ff;
    `;
    
    document.body.appendChild(wave);
    
    setTimeout(() => {
        if (wave.parentNode) {
            wave.parentNode.removeChild(wave);
        }
    }, 400);
}

// Enhanced house selection with neon effects
function selectHouseEnhanced(houseKey) {
    selectHouse(houseKey);
    
    // Add special neon effect for selected house
    const selectedCard = document.querySelector(`.house-card.${houseKey}`);
    if (selectedCard) {
        selectedCard.style.animation = 'neonPulse 0.5s ease-in-out 3';
        
        // Create multiple energy waves
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                createEnergyWave({ currentTarget: selectedCard });
            }, i * 100);
        }
    }
}

// Add additional CSS animations
const neonStyles = document.createElement('style');
neonStyles.textContent = `
    @keyframes trailFade {
        0% { opacity: 1; transform: scale(1); }
        100% { opacity: 0; transform: scale(0); }
    }
    
    @keyframes floatUp {
        0% { 
            transform: translateY(0) rotate(0deg);
            opacity: 0;
        }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { 
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    .house-card.selected {
        transform: translateY(-10px) scale(1.05) !important;
        border-color: var(--neon-pink) !important;
        box-shadow: 0 0 40px var(--neon-pink) !important;
        animation: neonPulse 2s ease-in-out infinite alternate !important;
    }
    
    .floating-particle {
        filter: blur(0.5px);
    }
    
    .neon-trail {
        filter: blur(1px);
    }
    
    /* Enhanced scrollbar with neon effect */
    ::-webkit-scrollbar-thumb {
        background: linear-gradient(45deg, #00ffff, #ff00ff);
        border-radius: 4px;
        box-shadow: 0 0 10px rgba(0, 255, 255, 0.5);
    }
    
    ::-webkit-scrollbar-thumb:hover {
        box-shadow: 0 0 20px rgba(255, 0, 255, 0.8);
    }
    
    /* Neon glow on selection */
    ::selection {
        background: rgba(0, 255, 255, 0.3);
        text-shadow: 0 0 10px #00ffff;
    }
`;
document.head.appendChild(neonStyles);

// Replace original selectHouse calls with enhanced version
document.addEventListener('DOMContentLoaded', () => {
    const houseCards = document.querySelectorAll('.house-card');
    houseCards.forEach(card => {
        const originalOnclick = card.getAttribute('onclick');
        if (originalOnclick) {
            const houseKey = originalOnclick.match(/'(\w+)'/)[1];
            card.setAttribute('onclick', `selectHouseEnhanced('${houseKey}')`);
        }
    });
});

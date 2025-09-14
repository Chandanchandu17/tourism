// Travelix Website JavaScript
// Author: Travel Enthusiast
// Version: 1.0

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initHeroSection();
    initTravelOptions();
    initSearchForm();
    initDestinations();
    initNewsSection();
    initContactForm();
    initMap();
    initScrollEffects();
    initNewsletterForm();
    initMobileMenu();
});

// Navigation functionality
function initNavigation() {
    const header = document.querySelector('header');
    const navLinks = document.querySelectorAll('nav ul li a');
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Remove active class from all links
                navLinks.forEach(l => l.classList.remove('active'));
                // Add active class to clicked link
                this.classList.add('active');
                
                // Smooth scroll to target
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Header background change on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = 'transparent';
            header.style.backdropFilter = 'none';
        }
    });
    
    // Active navigation indicator based on scroll position
    window.addEventListener('scroll', updateActiveNavigation);
}

function updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav ul li a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Hero Section functionality
function initHeroSection() {
    const heroContent = document.querySelector('.hero-content');
    const exploreBtn = document.querySelector('.explore-btn');
    
    // Animate hero content on load
    setTimeout(() => {
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';
    }, 500);
    
    // Explore button scroll effect
    if (exploreBtn) {
        exploreBtn.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector('#destinations').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
    
    // Parallax effect for hero background
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

// Travel Options functionality
function initTravelOptions() {
    const options = document.querySelectorAll('.option');
    
    options.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from all options
            options.forEach(opt => opt.classList.remove('active'));
            // Add active class to clicked option
            this.classList.add('active');
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // Update search form based on selection
            updateSearchForm(this.querySelector('span').textContent);
        });
    });
}

function updateSearchForm(optionType) {
    // This function can be expanded to dynamically update form fields
    // based on the selected travel option (hotels, flights, etc.)
    console.log(`Selected option: ${optionType}`);
}

// Search Form functionality
function initSearchForm() {
    const searchBtn = document.querySelector('.search-btn');
    const form = document.querySelector('.search-form form');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleSearch();
        });
    }
    
    // Date input enhancements
    const checkInDate = document.getElementById('check-in');
    const checkOutDate = document.getElementById('check-out');
    
    if (checkInDate && checkOutDate) {
        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        checkInDate.setAttribute('min', today);
        checkOutDate.setAttribute('min', today);
        
        // Update check-out minimum date when check-in changes
        checkInDate.addEventListener('change', function() {
            checkOutDate.setAttribute('min', this.value);
            if (checkOutDate.value && checkOutDate.value <= this.value) {
                checkOutDate.value = '';
            }
        });
    }
}

function handleSearch() {
    const destination = document.getElementById('destination').value;
    const checkIn = document.getElementById('check-in').value;
    const checkOut = document.getElementById('check-out').value;
    const adults = document.getElementById('adults').value;
    const children = document.getElementById('children').value;
    
    if (!destination || !checkIn || !checkOut) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Simulate search process
    showNotification('Searching for the best deals...', 'info');
    
    setTimeout(() => {
        showNotification(`Found 23 results for ${destination}!`, 'success');
        // Here you would typically redirect to search results page
    }, 2000);
}

// Destinations functionality
function initDestinations() {
    const alphabetList = document.getElementById('alphabet-list');
    const destinationGrid = document.getElementById('destination-grid');
    
    // Sample destinations data
    const destinations = {
        'A': [
            { name: 'Amsterdam, Netherlands', image: '/api/placeholder/300/200', description: 'Canals, museums, and vibrant culture' },
            { name: 'Athens, Greece', image: '/api/placeholder/300/200', description: 'Ancient history and Mediterranean charm' },
            { name: 'Aspen, USA', image: '/api/placeholder/300/200', description: 'Luxury ski resort and mountain views' }
        ],
        'B': [
            { name: 'Bali, Indonesia', image: '/api/placeholder/300/200', description: 'Tropical paradise with stunning beaches' },
            { name: 'Barcelona, Spain', image: '/api/placeholder/300/200', description: 'Architecture, beaches, and vibrant nightlife' },
            { name: 'Bangkok, Thailand', image: '/api/placeholder/300/200', description: 'Street food, temples, and bustling markets' }
        ],
        'C': [
            { name: 'Copenhagen, Denmark', image: '/api/placeholder/300/200', description: 'Scandinavian design and cozy atmosphere' },
            { name: 'Cairo, Egypt', image: '/api/placeholder/300/200', description: 'Ancient pyramids and rich history' },
            { name: 'Cape Town, South Africa', image: '/api/placeholder/300/200', description: 'Stunning landscapes and wine country' }
        ],
        'D': [
            { name: 'Dubai, UAE', image: '/api/placeholder/300/200', description: 'Luxury shopping and modern architecture' },
            { name: 'Dublin, Ireland', image: '/api/placeholder/300/200', description: 'Friendly pubs and green landscapes' },
            { name: 'Delhi, India', image: '/api/placeholder/300/200', description: 'Rich culture and historical monuments' }
        ],
        'E': [
            { name: 'Edinburgh, Scotland', image: '/api/placeholder/300/200', description: 'Medieval castle and festival city' },
            { name: 'Essaouira, Morocco', image: '/api/placeholder/300/200', description: 'Coastal charm and artistic heritage' }
        ],
        'F': [
            { name: 'Florence, Italy', image: '/api/placeholder/300/200', description: 'Renaissance art and architecture' },
            { name: 'Fiji', image: '/api/placeholder/300/200', description: 'Crystal clear waters and coral reefs' }
        ],
        'G': [
            { name: 'Geneva, Switzerland', image: '/api/placeholder/300/200', description: 'Alpine beauty and international flair' },
            { name: 'Goa, India', image: '/api/placeholder/300/200', description: 'Beach paradise and Portuguese heritage' }
        ],
        'H': [
            { name: 'Havana, Cuba', image: '/api/placeholder/300/200', description: 'Colonial architecture and classic cars' },
            { name: 'Hong Kong', image: '/api/placeholder/300/200', description: 'Skyline views and dim sum delights' }
        ],
        'I': [
            { name: 'Istanbul, Turkey', image: '/api/placeholder/300/200', description: 'Where Europe meets Asia' },
            { name: 'Ibiza, Spain', image: '/api/placeholder/300/200', description: 'Party island with beautiful beaches' }
        ],
        'J': [
            { name: 'Jakarta, Indonesia', image: '/api/placeholder/300/200', description: 'Urban energy and cultural diversity' },
            { name: 'Jerusalem, Israel', image: '/api/placeholder/300/200', description: 'Holy city with ancient history' }
        ]
    };
    
    // Alphabet filter functionality
    alphabetList.addEventListener('click', function(e) {
        if (e.target.tagName === 'LI') {
            const letter = e.target.getAttribute('data-letter');
            
            // Update active letter
            document.querySelectorAll('#alphabet-list li').forEach(li => li.classList.remove('active'));
            e.target.classList.add('active');
            
            // Filter destinations
            filterDestinations(letter, destinations);
        }
    });
    
    // Initial load - show all destinations
    filterDestinations('all', destinations);
}

function filterDestinations(letter, destinations) {
    const destinationGrid = document.getElementById('destination-grid');
    destinationGrid.innerHTML = '';
    
    let destinationsToShow = [];
    
    if (letter === 'all') {
        // Show all destinations
        Object.values(destinations).forEach(letterGroup => {
            destinationsToShow.push(...letterGroup);
        });
    } else if (destinations[letter]) {
        destinationsToShow = destinations[letter];
    }
    
    // Create destination cards
    destinationsToShow.forEach((destination, index) => {
        const card = createDestinationCard(destination);
        destinationGrid.appendChild(card);
        
        // Animate card appearance
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    if (destinationsToShow.length === 0) {
        destinationGrid.innerHTML = '<p style="text-align: center; color: #666; grid-column: 1/-1;">No destinations found for this letter.</p>';
    }
}

function createDestinationCard(destination) {
    const card = document.createElement('div');
    card.className = 'destination-card';
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.5s ease';
    
    card.innerHTML = `
        <div class="destination-image">
            <img src="${destination.image}" alt="${destination.name}">
            <div class="destination-overlay">
                <button class="view-details-btn">View Details</button>
            </div>
        </div>
        <div class="destination-content">
            <h3>${destination.name}</h3>
            <p>${destination.description}</p>
            <div class="destination-rating">
                <div class="stars">
                    ${'<i class="fas fa-star"></i>'.repeat(5)}
                </div>
                <span>(4.5/5)</span>
            </div>
            <button class="book-destination-btn">Book Now</button>
        </div>
    `;
    
    // Add hover effects
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
        this.style.boxShadow = '0 15px 30px rgba(0,0,0,0.2)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
    });
    
    return card;
}

// News Section functionality
function initNewsSection() {
    const newsContainer = document.querySelector('.news-container');
    const readMoreBtns = document.querySelectorAll('.read-more-btn');
    
    // Animate news items on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const newsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.news-item').forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = `all 0.5s ease ${index * 0.1}s`;
        newsObserver.observe(item);
    });
    
    // Read more button functionality
    readMoreBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Article will open in a new page', 'info');
        });
    });
}

// Contact Form functionality
function initContactForm() {
    const contactForm = document.querySelector('.contact-form form');
    const sendBtn = document.querySelector('.send-btn');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactSubmission(this);
        });
    }
}

function handleContactSubmission(form) {
    const formData = new FormData(form);
    const name = form.querySelector('input[placeholder="Your Name"]').value;
    const email = form.querySelector('input[placeholder="Your Email"]').value;
    const subject = form.querySelector('input[placeholder="Subject"]').value;
    const message = form.querySelector('textarea').value;
    
    // Validate form
    if (!name || !email || !subject || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate form submission
    const sendBtn = form.querySelector('.send-btn');
    const originalText = sendBtn.textContent;
    sendBtn.textContent = 'SENDING...';
    sendBtn.disabled = true;
    
    setTimeout(() => {
        showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
        form.reset();
        sendBtn.textContent = originalText;
        sendBtn.disabled = false;
    }, 2000);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Map functionality
function initMap() {
    const mapContainer = document.getElementById('map');
    const getLocationBtn = document.getElementById('get-location');
    
    if (mapContainer && typeof L !== 'undefined') {
        // Initialize Leaflet map
        const map = L.map('map').setView([51.505, -0.09], 13);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);
        
        // Add marker for Travelix office
        const marker = L.marker([51.505, -0.09]).addTo(map);
        marker.bindPopup('<b>Travelix Office</b><br>123 Travel Street').openPopup();
        
        // Geolocation functionality
        if (getLocationBtn) {
            getLocationBtn.addEventListener('click', function() {
                if (navigator.geolocation) {
                    this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Getting Location...';
                    this.disabled = true;
                    
                    navigator.geolocation.getCurrentPosition(
                        (position) => {
                            const lat = position.coords.latitude;
                            const lng = position.coords.longitude;
                            
                            map.setView([lat, lng], 13);
                            L.marker([lat, lng]).addTo(map)
                                .bindPopup('Your Location')
                                .openPopup();
                            
                            this.innerHTML = '<i class="fas fa-check"></i> Location Found';
                            setTimeout(() => {
                                this.innerHTML = '<i class="fas fa-map-marker-alt"></i> Share Your Location';
                                this.disabled = false;
                            }, 2000);
                        },
                        (error) => {
                            showNotification('Unable to get your location', 'error');
                            this.innerHTML = '<i class="fas fa-map-marker-alt"></i> Share Your Location';
                            this.disabled = false;
                        }
                    );
                } else {
                    showNotification('Geolocation is not supported by this browser', 'error');
                }
            });
        }
    }
}

// Scroll Effects
function initScrollEffects() {
    // Create intersection observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        fadeObserver.observe(section);
    });
    
    // Scroll to top button
    createScrollToTopButton();
}

function createScrollToTopButton() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(to right, #e67e22, #f39c12);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(scrollBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.visibility = 'visible';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top functionality
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effects
    scrollBtn.addEventListener('mouseenter', () => {
        scrollBtn.style.transform = 'translateY(-5px)';
        scrollBtn.style.boxShadow = '0 10px 25px rgba(0,0,0,0.3)';
    });
    
    scrollBtn.addEventListener('mouseleave', () => {
        scrollBtn.style.transform = 'translateY(0)';
        scrollBtn.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
    });
}

// Newsletter Form functionality
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleNewsletterSubmission(this);
        });
    }
}

function handleNewsletterSubmission(form) {
    const email = form.querySelector('input[type="email"]').value;
    
    if (!email) {
        showNotification('Please enter your email address', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    const button = form.querySelector('button');
    const originalContent = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    button.disabled = true;
    
    setTimeout(() => {
        showNotification('Thank you for subscribing to our newsletter!', 'success');
        form.reset();
        button.innerHTML = originalContent;
        button.disabled = false;
    }, 1500);
}

// Mobile Menu functionality (if needed)
function initMobileMenu() {
    // This function can be expanded if you want to add a mobile hamburger menu
    // For now, the navigation is responsive using CSS
    
    const searchIcon = document.querySelector('.search-icon');
    if (searchIcon) {
        searchIcon.addEventListener('click', function() {
            // Toggle search functionality (can be expanded)
            showNotification('Search feature coming soon!', 'info');
        });
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        color: white;
        border-radius: 5px;
        z-index: 9999;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
        max-width: 300px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    `;
    
    // Set background color based on type
    const colors = {
        success: '#27ae60',
        error: '#e74c3c',
        info: '#3498db',
        warning: '#f39c12'
    };
    
    notification.style.backgroundColor = colors[type] || colors.info;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
    
    // Click to dismiss
    notification.addEventListener('click', () => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    });
}

// Utility functions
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

// Add CSS for fade-in animation
const fadeInCSS = `
    .fade-in {
        animation: fadeInUp 0.8s ease-out forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

// Inject CSS
const styleSheet = document.createElement('style');
styleSheet.textContent = fadeInCSS;
document.head.appendChild(styleSheet);

// Loading animation
window.addEventListener('load', function() {
    // Hide any loading screen if present
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }
});

// Performance optimization: Lazy load images
function initLazyLoading() {
    const images = document.querySelectorAll('img[src^="/api/placeholder"]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.3s ease';
                
                const newImg = new Image();
                newImg.onload = () => {
                    img.src = newImg.src;
                    img.style.opacity = '1';
                };
                newImg.src = img.src;
                
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', initLazyLoading);

// Add some interactive features for offer cards
document.addEventListener('DOMContentLoaded', function() {
    const offerCards = document.querySelectorAll('.offer-card');
    const bookNowBtns = document.querySelectorAll('.book-now-btn');
    
    // Animate offer cards on scroll
    const offerObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 200);
            }
        });
    }, { threshold: 0.1 });
    
    offerCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        offerObserver.observe(card);
    });
    
    // Book now button functionality
    bookNowBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const offerTitle = this.closest('.offer-card').querySelector('h3').textContent;
            showNotification(`Booking process started for ${offerTitle}`, 'success');
        });
    });
});

console.log('Travelix JavaScript loaded successfully! 🌍✈️');
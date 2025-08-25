// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme preference or respect OS preference
if (localStorage.getItem('theme') === 'light' || 
    (window.matchMedia('(prefers-color-scheme: light)').matches && !localStorage.getItem('theme'))) {
    body.classList.remove('dark-theme');
    body.classList.add('light-theme');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
} else {
    body.classList.remove('light-theme');
    body.classList.add('dark-theme');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener('click', () => {
    if (body.classList.contains('dark-theme')) {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        localStorage.setItem('theme', 'light');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
});

// Hero Image Slider
const sliderContainer = document.querySelector('.slider-container');
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;

// Function to show a specific slide
function showSlide(index) {
    // Reset all slides
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Show the selected slide
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
}

// Next slide function
function nextSlide() {
    let nextIndex = (currentSlide + 1) % slides.length;
    showSlide(nextIndex);
}

// Event listeners for dots
dots.forEach(dot => {
    dot.addEventListener('click', () => {
        let slideIndex = parseInt(dot.getAttribute('data-index'));
        showSlide(slideIndex);
    });
});

// Auto slide every 2 seconds
let slideInterval = setInterval(nextSlide, 2000);

// Pause auto slide when user interacts with slider
sliderContainer.addEventListener('mouseenter', () => {
    clearInterval(slideInterval);
});

sliderContainer.addEventListener('mouseleave', () => {
    slideInterval = setInterval(nextSlide, 2000);
});

// FAQ Accordion - Only one item open at a time
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        // Close all other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
            }
        });
        
        // Toggle active class on clicked item
        item.classList.toggle('active');
    });
});

// Pricing Modal
const pricingModal = document.getElementById('pricingModal');
const pricingButtons = document.querySelectorAll('.pricing-btn');
const closeModal = document.querySelector('.close');
const selectedPlan = document.getElementById('selectedPlan');
const pricingForm = document.getElementById('pricingForm');

pricingButtons.forEach(button => {
    button.addEventListener('click', () => {
        const plan = button.getAttribute('data-plan');
        selectedPlan.textContent = plan;
        pricingModal.style.display = 'flex';
    });
});

closeModal.addEventListener('click', () => {
    pricingModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === pricingModal) {
        pricingModal.style.display = 'none';
    }
});

pricingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your interest! We will contact you soon.');
    pricingModal.style.display = 'none';
    pricingForm.reset();
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Animation on scroll
const animatedElements = document.querySelectorAll('.feature-card, .testimonial-card, .pricing-card');

function checkScroll() {
    animatedElements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.classList.add('fade-in');
        }
    });
}

window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Show first slide
    showSlide(0);
    
    // Trigger scroll to initialize animations
    setTimeout(checkScroll, 100);
});
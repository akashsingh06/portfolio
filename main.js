// Smooth scrolling and active nav link highlighting
const navLinks = document.querySelectorAll('.ul-list li a');
const sections = document.querySelectorAll('section');
const backToTop = document.createElement('div');

function removeActive() {
    navLinks.forEach(link => link.parentElement.classList.remove('active'));
}

navLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);

        window.scrollTo({
            top: targetSection.offsetTop - 80,
            behavior: 'smooth'
        });

        removeActive();
        link.parentElement.classList.add('active');
    });
});

// Scroll event listener
window.addEventListener('scroll', () => {
    let scrollPos = window.scrollY + 100;

    // Update active nav link
    sections.forEach(section => {
        if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
            removeActive();
            const activeLink = document.querySelector(`.ul-list li a[href="#${section.id}"]`);
            if (activeLink) activeLink.parentElement.classList.add('active');
        }
    });

    // Show/hide back to top button
    if (window.scrollY > 500) {
        backToTop.style.display = "flex";
    } else {
        backToTop.style.display = "none";
    }

    // Reveal animations
    revealElements.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const revealPoint = 150;

        if (elementTop < windowHeight - revealPoint) {
            el.classList.add('active-reveal');
        }
    });
});

// Initialize reveal elements
const revealElements = document.querySelectorAll('.home-container, .about-container, .experience-container, .projects-container, .skills-container, .contact-content');
revealElements.forEach(el => el.classList.add('reveal'));

// Create back to top button
backToTop.innerHTML = '<i class="fas fa-chevron-up"></i>';
backToTop.id = "back-to-top";
document.body.appendChild(backToTop);

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Card hover effects
const cards = document.querySelectorAll('.c1, .experience-card, .project-card, .skill-category');
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// Typing animation
const typingElement = document.querySelector('.info-home h3');
const words = ["Data Engineer", "Analyst", "Cloud Specialist", "Python Developer", "AWS Expert"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function type() {
    const currentWord = words[wordIndex];
    let displayedText = currentWord.substring(0, charIndex);

    typingElement.innerHTML = displayedText + '<span class="cursor">|</span>';

    if (!isDeleting && charIndex < currentWord.length) {
        charIndex++;
        setTimeout(type, typingSpeed);
    } else if (isDeleting && charIndex > 0) {
        charIndex--;
        setTimeout(type, typingSpeed / 2);
    } else {
        isDeleting = !isDeleting;
        if (!isDeleting) {
            wordIndex = (wordIndex + 1) % words.length;
        }
        setTimeout(type, 1000);
    }
}

// Loading screen animation
document.addEventListener("DOMContentLoaded", () => {
    const loadingText = document.getElementById("loading-text");
    const mainIcon = document.querySelector(".main-icon");
    const subIcons = document.querySelectorAll(".sub-icons i");
    const designerText = document.getElementById("designer-text");
    const loadingScreen = document.getElementById("loading-screen");

    function showElement(element, delay = 0) {
        setTimeout(() => {
            element.classList.remove("hidden");
            element.classList.add("fall");
        }, delay);
    }

    showElement(loadingText, 0);
    showElement(mainIcon, 800);
    subIcons.forEach((icon, idx) => {
        showElement(icon, 1600 + idx * 400);
    });
    showElement(designerText, 2800);

    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 4000);

    // Start typing animation after loading
    setTimeout(type, 4200);
});

// CV Download functionality
document.getElementById('download-cv')?.addEventListener('click', function(e) {
    e.preventDefault();
    
    // Create a temporary link element
    const link = document.createElement('a');
    
    // Here you should link to your actual CV file
    // For now, we'll create a simple PDF download simulation
    const fileName = 'Akash_Singh_Resume.pdf';
    const fileContent = 'This would be your actual CV file content.';
    
    // Create a blob and download link
    const blob = new Blob([fileContent], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(blob);
    
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    // Show download success message
    alert('Downloading CV... In a real implementation, this would download your actual CV file.');
});

// Form submission handling
document.getElementById('contact-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const name = formData.get('user_name');
    const email = formData.get('user_email');
    const message = formData.get('message');
    
    // Here you would typically send this data to a server
    // For now, we'll just show a success message
    alert(`Thank you ${name}! Your message has been sent successfully. I'll get back to you at ${email} soon.`);
    
    // Reset form
    this.reset();
});

// Initialize animations on load
window.addEventListener('load', () => {
    // Trigger initial reveal for elements in viewport
    revealElements.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const revealPoint = 150;

        if (elementTop < windowHeight - revealPoint) {
            el.classList.add('active-reveal');
        }
    });
});

// Mobile menu toggle for very small screens
function createMobileMenuToggle() {
    if (window.innerWidth <= 768) {
        const header = document.querySelector('.header-list');
        const nav = document.querySelector('.ul-list');
        
        // Remove existing toggle if any
        const existingToggle = document.querySelector('.mobile-toggle');
        if (existingToggle) existingToggle.remove();
        
        // Create mobile menu toggle button
        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'mobile-toggle';
        toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
        toggleBtn.style.cssText = `
            display: none;
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 1001;
            background: #474af0;
            color: white;
            border: none;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            font-size: 20px;
            cursor: pointer;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        `;
        
        document.body.appendChild(toggleBtn);
        
        // Only show toggle on very small screens
        if (window.innerWidth <= 480) {
            toggleBtn.style.display = 'flex';
            toggleBtn.style.alignItems = 'center';
            toggleBtn.style.justifyContent = 'center';
            
            // Initially hide nav
            nav.style.cssText = `
                position: fixed;
                top: 80px;
                left: 20px;
                right: 20px;
                background: white;
                padding: 20px;
                border-radius: 15px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                display: none;
                flex-direction: column;
                align-items: center;
                z-index: 1000;
            `;
            
            toggleBtn.addEventListener('click', () => {
                if (nav.style.display === 'flex') {
                    nav.style.display = 'none';
                    toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
                } else {
                    nav.style.display = 'flex';
                    toggleBtn.innerHTML = '<i class="fas fa-times"></i>';
                }
            });
            
            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!nav.contains(e.target) && !toggleBtn.contains(e.target) && nav.style.display === 'flex') {
                    nav.style.display = 'none';
                    toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
                }
            });
        }
    }
}

// Initialize mobile menu
createMobileMenuToggle();
window.addEventListener('resize', createMobileMenuToggle);

// Add scroll progress indicator
function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #474af0, #2c36d9);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";
    });
}

// Initialize scroll progress
createScrollProgress();

// Image lazy loading for performance
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        if (img.dataset.src) {
            imageObserver.observe(img);
        }
    });
});
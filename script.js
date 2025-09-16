// script.js - Enhanced with galaxy animation and interactive elements
document.addEventListener('DOMContentLoaded', function() {
    // Hide preloader after page loads
    window.addEventListener('load', function() {
        const preloader = document.querySelector('.preloader');
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 600);
        }, 1500);
    });

    // Create galaxy background
    function initGalaxy() {
        const canvas = document.getElementById('galaxy-canvas');
        const ctx = canvas.getContext('2d');
        
        // Set canvas size
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        // Star properties
        const stars = [];
        const starCount = 1000;
        const shootingStarFrequency = 0.005; // Chance per frame
        
        // Create stars
        for (let i = 0; i < starCount; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 1.5,
                speed: Math.random() * 0.5,
                opacity: Math.random(),
                direction: Math.random() * Math.PI * 2
            });
        }
        
        // Shooting star
        let shootingStar = null;
        
        // Animation loop
        function animate() {
            // Clear canvas with a slight fade for trailing effect
            ctx.fillStyle = 'rgba(10, 14, 26, 0.2)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // Draw stars
            stars.forEach(star => {
                // Move star
                star.x += Math.cos(star.direction) * star.speed;
                star.y += Math.sin(star.direction) * star.speed;
                
                // Wrap around edges
                if (star.x < 0) star.x = canvas.width;
                if (star.x > canvas.width) star.x = 0;
                if (star.y < 0) star.y = canvas.height;
                if (star.y > canvas.height) star.y = 0;
                
                // Draw star
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
                ctx.fill();
            });
            
            // Randomly create shooting star
            if (!shootingStar && Math.random() < shootingStarFrequency) {
                shootingStar = {
                    x: Math.random() * canvas.width,
                    y: 0,
                    speed: 10 + Math.random() * 10,
                    angle: Math.PI / 4 + Math.random() * Math.PI / 2,
                    length: 20 + Math.random() * 30,
                    life: 1
                };
            }
            
            // Draw and update shooting star
            if (shootingStar) {
                const { x, y, angle, length, life } = shootingStar;
                
                // Draw shooting star
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(
                    x - Math.cos(angle) * length,
                    y - Math.sin(angle) * length
                );
                ctx.strokeStyle = `rgba(255, 255, 255, ${life})`;
                ctx.lineWidth = 2;
                ctx.stroke();
                
                // Add glow
                ctx.beginPath();
                ctx.arc(x, y, 3, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${life})`;
                ctx.fill();
                
                // Update position and life
                shootingStar.x += Math.cos(angle) * shootingStar.speed;
                shootingStar.y += Math.sin(angle) * shootingStar.speed;
                shootingStar.life -= 0.02;
                
                // Remove if dead or off screen
                if (shootingStar.life <= 0 || 
                    shootingStar.x < 0 || 
                    shootingStar.x > canvas.width || 
                    shootingStar.y < 0 || 
                    shootingStar.y > canvas.height) {
                    shootingStar = null;
                }
            }
            
            requestAnimationFrame(animate);
        }
        
        animate();
        
        // Resize handler
        window.addEventListener('resize', function() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }
    
    // Initialize galaxy
    initGalaxy();
    
    // Typing animation
    const typingText = document.querySelector('.typing-text');
    const texts = ['Full-Stack Developer', 'Mobile App Developer', 'UI/UX Designer'];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 100;
    let erasingDelay = 50;
    let newTextDelay = 2000;
    
    function type() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typingText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingDelay = erasingDelay;
        } else {
            typingText.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingDelay = 100;
        }
        
        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typingDelay = newTextDelay;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typingDelay = 500;
        }
        
        setTimeout(type, typingDelay);
    }
    
    // Start typing effect after page loads
    setTimeout(type, 2000);
    
    // Sticky header
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        header.classList.toggle('sticky', window.scrollY > 100);
    });
    
    // Menu toggle
    const menuIcon = document.getElementById('menu-icon');
    const navbar = document.querySelector('.navbar');
    
    menuIcon.addEventListener('click', function() {
        menuIcon.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    });
    
    // Close menu when clicking on nav links
    document.querySelectorAll('.navbar a').forEach(link => {
        link.addEventListener('click', function() {
            menuIcon.classList.remove('bx-x');
            navbar.classList.remove('active');
        });
    });
    
    // Scroll animations
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.navbar a');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop - 300) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === currentSection) {
                link.classList.add('active');
            }
        });
        
        // Animate progress bars
        const progressBars = document.querySelectorAll('.progress');
        progressBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            if (isElementInViewport(bar)) {
                bar.style.width = width;
            }
        });
    });
    
    // Check if element is in viewport
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    // CV Download functionality
    document.getElementById('download-cv').addEventListener('click', function(e) {
        e.preventDefault();
        
        // Create a sample CV content (in a real scenario, this would be a PDF file)
        const cvContent = `
            LEMI TESFAYE
            Full-Stack Developer
            
            CONTACT INFORMATION
            Email: lemitesfaye05@gmail.com
            Phone: +251912321087
            Location: Addis Ababa, Ethiopia
            
            EDUCATION
            BSc in Software Engineering
            Addis Ababa Science and Technology Institute (2020-2024)
            
            SKILLS
            - Frontend: HTML, CSS, JavaScript, React.js, Vite, TailwindCSS
            - Backend: Node.js, Express, Socket.IO, REST APIs
            - Mobile: Flutter, Dart
            - Databases: SQLite, Firebase
            - Other: UI/UX Design, Git, Cyber Security
            
            PROJECTS
            - Naftalem Spicy Website: E-commerce platform for spice products
            - Vente Social Connecting App: Mobile app built with Flutter and Firebase
            - Sheger Bus Tracking Web App: Real-time bus tracking system with React and Node.js
            
            CERTIFICATIONS
            - TEFL Certification (Alison)
            - UI/UX Wireframing (Alison)
            - Cyber Security (Alison)
            - Programming Fundamentals (Udacity)
            - Data Analysis Fundamentals (Udacity)
            - Android Developer Fundamentals (Udacity)
        `;
        
        // Create a blob and download link
        const blob = new Blob([cvContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Lemi_Tesfaye_CV.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });
    
    // Form submission
    const contactForm = document.querySelector('.contact-form');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // In a real application, you would send the form data to a server
        // For this example, we'll just show an alert
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
    
    // Back to top button
    const backToTopBtn = document.querySelector('.back-to-top');
    window.addEventListener('scroll', function() {
        backToTopBtn.classList.toggle('active', window.scrollY > 500);
    });
    
    backToTopBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Initialize animations on page load
    setTimeout(() => {
        document.querySelectorAll('.show-animate').forEach(section => {
            section.classList.add('show-animated');
        });
    }, 500);
    
    // Project card hover effect
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const angleY = (x - centerX) / 25;
            const angleX = (centerY - y) / 25;
            
            this.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });
    });
    
    // Skill progress bar animation on scroll
    const skillSection = document.getElementById('skills');
    const progressBars = document.querySelectorAll('.progress');
    
    function animateProgressBars() {
        progressBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width;
        });
    }
    
    // Intersection Observer for skill section
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateProgressBars();
            }
        });
    }, { threshold: 0.5 });
    
    if (skillSection) {
        observer.observe(skillSection);
    }
    
    // Theme toggle functionality
    const themeToggle = document.createElement('div');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.style.position = 'fixed';
    themeToggle.style.bottom = '30px';
    themeToggle.style.right = '30px';
    themeToggle.style.width = '50px';
    themeToggle.style.height = '50px';
    themeToggle.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
    themeToggle.style.borderRadius = '50%';
    themeToggle.style.display = 'flex';
    themeToggle.style.alignItems = 'center';
    themeToggle.style.justifyContent = 'center';
    themeToggle.style.cursor = 'pointer';
    themeToggle.style.zIndex = '100';
    themeToggle.style.border = '1px solid rgba(255, 255, 255, 0.1)';
    themeToggle.style.transition = 'all 0.3s ease';
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('light-theme');
        if (document.body.classList.contains('light-theme')) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            themeToggle.style.color = '#ffc107';
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            themeToggle.style.color = '#e9eef8';
        }
    });
    
    document.body.appendChild(themeToggle);
    
    // Add light theme styles
    const lightThemeStyles = `
        .light-theme {
            --bg: #f5f7fb;
            --card-bg: rgba(255, 255, 255, 0.8);
            --muted: #223;
            --accent: #6b5cff;
            --accent2: #2fa0e0;
            --glass: rgba(255, 255, 255, 0.6);
            --glass-border: rgba(0, 0, 0, 0.1);
            --backdrop: rgba(245, 247, 251, 0.6);
            --glass-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
            color: #0b1020;
        }
        
        .light-theme .navbar {
            background: rgba(255, 255, 255, 0.7);
        }
        
        .light-theme .navbar a {
            color: #223;
        }
        
        .light-theme .navbar a.active, 
        .light-theme .navbar a:hover {
            background: linear-gradient(90deg, rgba(107, 92, 255, 0.15), rgba(47, 160, 224, 0.1));
            color: #000;
        }
        
        .light-theme .social-icon {
            background: rgba(0, 0, 0, 0.05);
            color: #223;
        }
        
        .light-theme .social-icon:hover {
            background: linear-gradient(90deg, var(--accent), var(--accent2));
            color: #fff;
        }
        
        .light-theme .progress-bar {
            background: rgba(0, 0, 0, 0.1);
        }
        
        .light-theme .project-card,
        .light-theme .education-content,
        .light-theme .certification-card {
            background: rgba(255, 255, 255, 0.7);
        }
        
        .light-theme .input-field input,
        .light-theme .textarea-field textarea {
            background: rgba(255, 255, 255, 0.7);
            color: #223;
            border: 1px solid rgba(0, 0, 0, 0.1);
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = lightThemeStyles;
    document.head.appendChild(styleSheet);
    
    // Particle effect for hero section
    function createParticles() {
        const particlesContainer = document.createElement('div');
        particlesContainer.style.position = 'absolute';
        particlesContainer.style.top = '0';
        particlesContainer.style.left = '0';
        particlesContainer.style.width = '100%';
        particlesContainer.style.height = '100%';
        particlesContainer.style.pointerEvents = 'none';
        particlesContainer.style.zIndex = '1';
        particlesContainer.style.overflow = 'hidden';
        
        const homeSection = document.querySelector('.home');
        homeSection.style.position = 'relative';
        homeSection.appendChild(particlesContainer);
        
        // Create particles
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = Math.random() * 5 + 2 + 'px';
            particle.style.height = particle.style.width;
            particle.style.backgroundColor = i % 2 === 0 ? 'rgba(124, 92, 255, 0.5)' : 'rgba(47, 208, 255, 0.5)';
            particle.style.borderRadius = '50%';
            particle.style.boxShadow = '0 0 10px rgba(255, 255, 255, 0.5)';
            
            // Random position
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            
            particlesContainer.appendChild(particle);
            
            // Animate particle
            animateParticle(particle);
        }
        
        function animateParticle(particle) {
            const duration = Math.random() * 10 + 10;
            
            // Set initial position
            const startX = Math.random() * 100;
            const startY = Math.random() * 100;
            
            // Set keyframes
            const keyframes = [
                { 
                    transform: `translate(${startX}vw, ${startY}vh) scale(1)`,
                    opacity: 0.3
                },
                { 
                    transform: `translate(${startX + Math.random() * 20 - 10}vw, ${startY + Math.random() * 20 - 10}vh) scale(1.5)`,
                    opacity: 0.8
                },
                { 
                    transform: `translate(${startX}vw, ${startY}vh) scale(1)`,
                    opacity: 0.3
                }
            ];
            
            // Animate
            particle.animate(keyframes, {
                duration: duration * 1000,
                iterations: Infinity
            });
        }
    }
    
    createParticles();
});
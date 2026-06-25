// Interactive JavaScript for Behnam Rahimi's Portfolio Website

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // 1. Navigation & Theme Configuration
    // -------------------------------------------------------------
    const body = document.body;
    const langToggle = document.getElementById('lang-toggle');
    const themeToggle = document.getElementById('theme-toggle');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // Language Toggle logic
    langToggle.addEventListener('click', () => {
        if (body.classList.contains('lang-en')) {
            body.classList.remove('lang-en');
            body.classList.add('lang-de');
            document.documentElement.setAttribute('lang', 'de');
            // Update document title dynamically
            document.title = "Behnam Rahimi - Projektingenieur Maschinenbau";
        } else {
            body.classList.remove('lang-de');
            body.classList.add('lang-en');
            document.documentElement.setAttribute('lang', 'en');
            document.title = "Behnam Rahimi - Mechanical Project Engineer";
        }
    });

    // Theme Toggle logic
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-theme');
    });

    // Mobile Hamburger Menu logic
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking a nav link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Active Navigation Highlighting on Scroll (ScrollSpy)
    const highlightNav = () => {
        let scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.add('active');
            } else {
                document.querySelector(`.nav-menu a[href*=${sectionId}]`)?.classList.remove('active');
            }
        });
    };
    
    window.addEventListener('scroll', highlightNav);

    // -------------------------------------------------------------
    // 2. Interactive Galaxy Particle Canvas
    // -------------------------------------------------------------
    const canvas = document.getElementById('galaxy-canvas');
    const ctx = canvas.getContext('2d');

    let particlesArray = [];
    const maxParticles = 90;

    // Mouse position tracker
    const mouse = {
        x: null,
        y: null,
        radius: 120 // Interaction radius
    };

    window.addEventListener('mousemove', (event) => {
        mouse.x = event.x;
        mouse.y = event.y;
    });

    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });

    // Set canvas dimensions
    const setCanvasSize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    // Particle template
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.4; // Drifting velocity x
            this.vy = (Math.random() - 0.5) * 0.4; // Drifting velocity y
            this.radius = Math.random() * 2 + 1; // Star size
        }

        // Draw individual star
        draw() {
            // Adjust star color based on the active theme
            const isLightTheme = body.classList.contains('light-theme');
            ctx.fillStyle = isLightTheme ? 'rgba(15, 44, 89, 0.4)' : 'rgba(255, 255, 255, 0.7)';
            
            // Add subtle glow in dark mode
            if (!isLightTheme) {
                ctx.shadowBlur = this.radius * 2;
                ctx.shadowColor = '#818cf8';
            } else {
                ctx.shadowBlur = 0;
            }

            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0; // Reset shadow for line drawing
        }

        // Update star movement and interactivity
        update() {
            this.x += this.vx;
            this.y += this.vy;

            // Loop edges (bounce or wrap around)
            if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
            if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

            // Interactive mouse hover (gentle push/pull)
            if (mouse.x != null && mouse.y != null) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < mouse.radius) {
                    // Pull stars slowly towards cursor or slide them
                    const force = (mouse.radius - distance) / mouse.radius;
                    this.x -= dx * force * 0.02;
                    this.y -= dy * force * 0.02;
                }
            }
        }
    }

    // Initialize particle array
    const initParticles = () => {
        particlesArray = [];
        for (let i = 0; i < maxParticles; i++) {
            particlesArray.push(new Particle());
        }
    };
    initParticles();

    // Draw lines connecting close particles (constellation effect)
    const connectParticles = () => {
        let maxDistance = 110;
        const isLightTheme = body.classList.contains('light-theme');
        
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let dx = particlesArray[a].x - particlesArray[b].x;
                let dy = particlesArray[a].y - particlesArray[b].y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < maxDistance) {
                    // Line opacity increases when closer
                    let opacity = (1 - (distance / maxDistance)) * 0.15;
                    
                    // Style line based on theme
                    ctx.strokeStyle = isLightTheme 
                        ? `rgba(15, 44, 89, ${opacity})` 
                        : `rgba(129, 140, 248, ${opacity})`;
                        
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    };

    // Animation Loop
    const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        
        connectParticles();
        requestAnimationFrame(animate);
    };
    animate();

    // Re-initialize particles if window is resized to redistribute stars
    window.addEventListener('resize', () => {
        initParticles();
    });
});

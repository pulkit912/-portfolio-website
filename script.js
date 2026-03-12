// Navbar scroll effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Scroll Reveal Animation using Intersection Observer
const revealElements = document.querySelectorAll('.reveal, .reveal-right');

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, revealOptions);

revealElements.forEach(element => {
    revealOnScroll.observe(element);
});

// Fix for page load reveal in view
window.addEventListener('load', () => {
    setTimeout(() => {
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < window.innerHeight) {
                element.classList.add('active');
            }
        });
    }, 100);
});

// --- Space Canvas Animation ---
const canvas = document.getElementById('space-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    
    // Resize canvas
    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }
    
    window.addEventListener('resize', resize);
    resize();
    
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.z = Math.random() * 2 + 0.1; // depth for size and parallax
            this.size = (Math.random() * 1.5 + 0.5) * this.z;
            
            // Slower movement if prefers reduced motion
            const speedMultiplier = prefersReducedMotion ? 0.2 : 1;
            this.speedX = (Math.random() - 0.5) * 0.3 * speedMultiplier;
            this.speedY = (Math.random() - 0.5) * 0.3 * speedMultiplier;
            
            // Randomly assign neon blue, purple, or cyan
            const hue = Math.random() > 0.5 ? 200 : (Math.random() > 0.5 ? 260 : 190);
            this.color = `hsla(${hue}, 100%, 70%, ${Math.random() * 0.6 + 0.2})`;
            
            // Store initial Y considering scroll
            this.baseY = this.y;
        }
    
        update(scrollY) {
            this.x += this.speedX;
            this.baseY += this.speedY;
            
            // Calculate actual Y based on parallax (slower movement for elements seemingly further away)
            this.y = this.baseY - (scrollY * 0.2 * this.z);
    
            // Wrap horizontally
            if (this.x < 0) this.x = width;
            if (this.x > width) this.x = 0;
            
            // Wrap vertically based on relative position to viewport
            if (this.y < 0 - 50) {
                this.baseY = height + 50 + (scrollY * 0.2 * this.z);
                this.x = Math.random() * width;
            }
            if (this.y > height + 50) {
                this.baseY = -50 + (scrollY * 0.2 * this.z);
                this.x = Math.random() * width;
            }
        }
    
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
            
            // Add subtle glow to larger particles
            if (this.size > 1.5) {
                ctx.shadowBlur = 10;
                ctx.shadowColor = this.color;
            } else {
                ctx.shadowBlur = 0;
            }
        }
    }
    
    // Initialize particles
    const particleCount = Math.min(window.innerWidth / 10, 150); // Scale based on screen size
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        const currentScrollY = window.scrollY;
        
        particles.forEach(p => {
            p.update(currentScrollY);
            p.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

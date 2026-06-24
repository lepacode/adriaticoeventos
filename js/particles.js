/**
 * Particle System for Grand Salón
 * Elegant small golden dust falling from the top.
 */
(function() {
    const canvas = document.getElementById('canvas-particles');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let width, height;

    // Configuration - ADJUSTED FOR BETTER VISIBILITY
    const PARTICLE_COLOR = '#ffda85'; // A slightly brighter gold for contrast
    const PARTICLE_COUNT_RATIO = 4000; // Increased density (more particles)

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width || 1920;
        canvas.height = height || 1080;
        createParticles();
    }

    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() {
            this.reset(true);
        }

        reset(isInitial = false) {
            this.x = Math.random() * width;
            this.y = isInitial ? (Math.random() * height) : -20;
            
            // Slightly larger but still small (was 0.5-1.5, now 1.0-2.5)
            this.size = Math.random() * 1.5 + 1; 
            
            this.speedX = Math.random() * 0.4 - 0.2; 
            this.speedY = Math.random() * 1.5 + 0.5; // Slightly faster fall
            
            this.opacity = Math.random() * 0.7 + 0.3; // Much more opaque (was 0.2-0.7)
            this.twinkleFactor = Math.random() * 0.02 + 0.005;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Twinkle/glow effect
            this.opacity -= this.twinkleFactor;
            if (this.opacity <= 0.2 || this.opacity >= 0.9) {
                this.twinkleFactor *= -1;
            }

            if (this.y > height + 20) {
                this.reset(false);
            }
            
            if (this.x < 0) this.x = width;
            if (this.x > width) this.x = 0;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = PARTICLE_COLOR;
            ctx.globalAlpha = Math.max(0, this.opacity);
            ctx.fill();
            
            // Added a subtle glow
            ctx.shadowBlur = 4;
            ctx.shadowColor = PARTICLE_COLOR;
        }
    }

    function createParticles() {
        const count = Math.floor((width * height) / PARTICLE_COUNT_RATIO);
        particles = [];
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }

    animate();
})();

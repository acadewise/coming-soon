const launchDate = new Date('2025-12-31T23:59:59').getTime();
let soundEnabled = true;
let beepAudio;

document.addEventListener('DOMContentLoaded', function() {
    beepAudio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBjKH0fPTgDQGHG7A7+OWSQ0PVKzn77BdGAg+ltr0xnMnBSt+zPLaizsIGGS57OihUhELTKXh8bllHAU2jdXzxnkrBSh6y/HajDsIF2K46+mjUhEKTKPi8rplHAU2jdXz');
    
    const canvas = document.getElementById('particlesCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = 50;
    
    class Particle {
        constructor() {
            this.reset();
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 2;
            this.vy = (Math.random() - 0.5) * 2;
            this.size = Math.random() * 3 + 1;
            this.life = 1;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.life -= 0.001;
            
            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height || this.life <= 0) {
                this.reset();
            }
        }
        
        draw() {
            ctx.fillStyle = `rgba(0, 212, 255, ${this.life * 0.5})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        requestAnimationFrame(animateParticles);
    }
    
    animateParticles();
    
    window.addEventListener('resize', function() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
    
    const soundToggle = document.getElementById('soundToggle');
    soundToggle.addEventListener('click', function() {
        soundEnabled = !soundEnabled;
        this.classList.toggle('muted');
    });
    
    let lastSecond = -1;
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = launchDate - now;
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        
        if (seconds !== lastSecond && soundEnabled && seconds % 5 === 0) {
            try {
                beepAudio.play().catch(e => {});
            } catch (e) {}
        }
        lastSecond = seconds;
        
        const totalTime = launchDate - new Date('2025-11-01').getTime();
        const elapsed = new Date().getTime() - new Date('2025-11-01').getTime();
        const progress = Math.min((elapsed / totalTime) * 100, 99);
        
        document.getElementById('progressFill').style.width = progress + '%';
        document.getElementById('progressPercent').textContent = Math.floor(progress);
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
    
    const notifyForm = document.getElementById('notifyForm');
    const successMessage = document.getElementById('successMessage');
    const subscriberCount = document.getElementById('subscriberCount');
    
    notifyForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = document.getElementById('emailInput');
        const email = emailInput.value;
        
        if (email) {
            notifyForm.style.opacity = '0.5';
            notifyForm.style.pointerEvents = 'none';
            
            setTimeout(() => {
                notifyForm.style.display = 'none';
                successMessage.classList.add('show');
                
                createConfetti();
                
                const currentCount = parseInt(subscriberCount.textContent.replace(/,/g, ''));
                subscriberCount.textContent = (currentCount + 1).toLocaleString();
            }, 1000);
        }
    });
    
    function createConfetti() {
        const confettiCount = 50;
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '1000';
            document.body.appendChild(confetti);
            
            const animation = confetti.animate([
                { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                { transform: `translateY(${window.innerHeight}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
            ], {
                duration: Math.random() * 2000 + 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });
            
            animation.onfinish = () => confetti.remove();
        }
    }
    
    const socialBtns = document.querySelectorAll('.social-btn');
    socialBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const platform = this.classList.contains('twitter') ? 'Twitter' :
                           this.classList.contains('facebook') ? 'Facebook' :
                           this.classList.contains('linkedin') ? 'LinkedIn' : 'Copied!';
            
            if (platform === 'Copied!') {
                navigator.clipboard.writeText(window.location.href);
            }
            
            const originalHTML = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i>';
            this.style.background = '#00ff88';
            
            setTimeout(() => {
                this.innerHTML = originalHTML;
                this.style.background = '';
            }, 1500);
        });
    });
    
    setInterval(() => {
        const currentCount = parseInt(subscriberCount.textContent.replace(/,/g, ''));
        const change = Math.floor(Math.random() * 3) + 1;
        subscriberCount.textContent = (currentCount + change).toLocaleString();
    }, 10000);
});

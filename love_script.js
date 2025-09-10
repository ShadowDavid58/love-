// Efectos especiales y animaciones
document.addEventListener('DOMContentLoaded', function() {
    // Crear corazones adicionales dinámicamente
    createFloatingHearts();
    
    // Efecto de partículas al hacer clic
    document.addEventListener('click', createClickParticles);
    
    // Efecto de cursor personalizado
    createCustomCursor();
    
    // Animación de entrada
    animateEntrance();
});

function createFloatingHearts() {
    const heartsContainer = document.querySelector('.hearts-background');
    
    for (let i = 0; i < 10; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 6 + 's';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heartsContainer.appendChild(heart);
    }
}

function createClickParticles(e) {
    const colors = ['#ff6b9d', '#ff8fab', '#ffb3d1', '#ffd1e3'];
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = e.clientX + 'px';
        particle.style.top = e.clientY + 'px';
        particle.style.width = '6px';
        particle.style.height = '6px';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        
        document.body.appendChild(particle);
        
        // Animación de partícula
        const angle = (Math.PI * 2 * i) / 8;
        const velocity = 50 + Math.random() * 50;
        const x = Math.cos(angle) * velocity;
        const y = Math.sin(angle) * velocity;
        
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${x}px, ${y}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: 'ease-out'
        }).onfinish = () => {
            particle.remove();
        };
    }
}

function createCustomCursor() {
    const cursor = document.createElement('div');
    cursor.style.position = 'fixed';
    cursor.style.width = '20px';
    cursor.style.height = '20px';
    cursor.style.background = 'rgba(255, 107, 157, 0.5)';
    cursor.style.borderRadius = '50%';
    cursor.style.pointerEvents = 'none';
    cursor.style.zIndex = '9999';
    cursor.style.transition = 'transform 0.1s ease';
    cursor.style.mixBlendMode = 'difference';
    
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });
    
    document.addEventListener('mousedown', () => {
        cursor.style.transform = 'scale(0.8)';
    });
    
    document.addEventListener('mouseup', () => {
        cursor.style.transform = 'scale(1)';
    });
}

function animateEntrance() {
    const elements = document.querySelectorAll('.main-content > *');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

function showYesResponse() {
    const yesResponse = document.getElementById('yesResponse');
    const buttons = document.querySelector('.response-buttons');
    
    // Ocultar botones
    buttons.style.display = 'none';
    
    // Mostrar respuesta
    yesResponse.style.display = 'block';
    
    // Efectos especiales
    createFireworks();
    playSuccessSound();
    
    // Cambiar fondo
    document.body.style.background = 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #ffd1e3 100%)';
    
    // Crear más corazones
    createCelebrationHearts();
}

function showNoResponse() {
    const noResponse = document.getElementById('noResponse');
    const buttons = document.querySelector('.response-buttons');
    
    // Ocultar botones originales
    buttons.style.display = 'none';
    
    // Mostrar primera respuesta negativa
    noResponse.style.display = 'block';
    
    // Efecto triste suave
    document.body.style.background = 'linear-gradient(135deg, #ffb3ba 0%, #ffdfba 50%, #ffffba 100%)';
    
    // Crear efecto de lluvia suave
    createSoftRainEffect();
}

function showFinalNoResponse() {
    const noResponse = document.getElementById('noResponse');
    const finalNoResponse = document.getElementById('finalNoResponse');
    
    // Ocultar primera respuesta
    noResponse.style.display = 'none';
    
    // Mostrar respuesta final
    finalNoResponse.style.display = 'block';
    
    // Efecto dramático
    document.body.style.background = 'linear-gradient(135deg, #2c3e50 0%, #34495e 50%, #7f8c8d 100%)';
    
    // Crear efecto de corazón roto
    createBrokenHeartEffect();
    
    // Crear lluvia dramática
    createDramaticRainEffect();
}

function createFireworks() {
    const colors = ['#ff6b9d', '#ff8fab', '#ffb3d1', '#ffd1e3', '#ffd700'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.style.position = 'fixed';
            firework.style.left = Math.random() * window.innerWidth + 'px';
            firework.style.top = Math.random() * window.innerHeight + 'px';
            firework.style.width = '4px';
            firework.style.height = '4px';
            firework.style.background = colors[Math.floor(Math.random() * colors.length)];
            firework.style.borderRadius = '50%';
            firework.style.pointerEvents = 'none';
            firework.style.zIndex = '9999';
            
            document.body.appendChild(firework);
            
            firework.animate([
                { transform: 'scale(0)', opacity: 1 },
                { transform: 'scale(3)', opacity: 0 }
            ], {
                duration: 1000,
                easing: 'ease-out'
            }).onfinish = () => {
                firework.remove();
            };
        }, i * 100);
    }
}

function createCelebrationHearts() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = window.innerHeight + 'px';
            heart.style.fontSize = '20px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9999';
            heart.style.animation = 'heartFloat 4s ease-out forwards';
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 4000);
        }, i * 50);
    }
}

function createSoftRainEffect() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const drop = document.createElement('div');
            drop.style.position = 'fixed';
            drop.style.left = Math.random() * window.innerWidth + 'px';
            drop.style.top = '-10px';
            drop.style.width = '1px';
            drop.style.height = '15px';
            drop.style.background = 'rgba(255, 182, 193, 0.6)';
            drop.style.pointerEvents = 'none';
            drop.style.zIndex = '9999';
            drop.style.animation = 'rainFall 3s linear forwards';
            
            document.body.appendChild(drop);
            
            setTimeout(() => {
                drop.remove();
            }, 3000);
        }, i * 30);
    }
}

function createDramaticRainEffect() {
    for (let i = 0; i < 200; i++) {
        setTimeout(() => {
            const drop = document.createElement('div');
            drop.style.position = 'fixed';
            drop.style.left = Math.random() * window.innerWidth + 'px';
            drop.style.top = '-10px';
            drop.style.width = '3px';
            drop.style.height = '25px';
            drop.style.background = 'rgba(44, 62, 80, 0.7)';
            drop.style.pointerEvents = 'none';
            drop.style.zIndex = '9999';
            drop.style.animation = 'rainFall 2s linear forwards';
            
            document.body.appendChild(drop);
            
            setTimeout(() => {
                drop.remove();
            }, 2000);
        }, i * 10);
    }
}

function createBrokenHeartEffect() {
    // Crear corazones rotos que caen
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const brokenHeart = document.createElement('div');
            brokenHeart.innerHTML = '💔';
            brokenHeart.style.position = 'fixed';
            brokenHeart.style.left = Math.random() * window.innerWidth + 'px';
            brokenHeart.style.top = '-50px';
            brokenHeart.style.fontSize = '30px';
            brokenHeart.style.pointerEvents = 'none';
            brokenHeart.style.zIndex = '9999';
            brokenHeart.style.animation = 'brokenHeartFall 4s ease-in forwards';
            
            document.body.appendChild(brokenHeart);
            
            setTimeout(() => {
                brokenHeart.remove();
            }, 4000);
        }, i * 100);
    }
}

function playSuccessSound() {
    // Crear un sonido simple usando Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
    oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
    oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}

// Agregar estilos CSS para animaciones adicionales
const additionalStyles = `
@keyframes heartFloat {
    0% {
        transform: translateY(0) rotate(0deg);
        opacity: 1;
    }
    100% {
        transform: translateY(-100vh) rotate(360deg);
        opacity: 0;
    }
}

@keyframes rainFall {
    0% {
        transform: translateY(0);
        opacity: 1;
    }
    100% {
        transform: translateY(100vh);
        opacity: 0;
    }
}

@keyframes brokenHeartFall {
    0% {
        transform: translateY(0) rotate(0deg);
        opacity: 1;
    }
    100% {
        transform: translateY(100vh) rotate(360deg);
        opacity: 0;
    }
}
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

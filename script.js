// Simple confetti function for surprise page
function createConfetti() {
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.background = ['#90D5FF', '#b3e0ff', '#5ba3d0', '#cce7ff'][Math.floor(Math.random() * 4)]; /* Blue shades */
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}
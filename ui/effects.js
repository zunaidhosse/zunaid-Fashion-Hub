const toastContainer = document.getElementById('toast-container');
export function showToast(message) {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('hiding');
        toast.addEventListener('animationend', () => toast.remove());
    }, 2500);
}


export function initializeBubbleEffect() {
    const bubblesContainer = document.createElement('div');
    bubblesContainer.id = 'bubbles-container';
    document.body.appendChild(bubblesContainer);

    function createBubble() {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        
        const size = Math.random() * 60 + 20; // 20px to 80px
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        
        bubble.style.left = `${Math.random() * 100}%`;
        
        const duration = Math.random() * 10 + 8; // 8s to 18s
        bubble.style.animationDuration = `${duration}s`;
        bubble.style.animationDelay = `${Math.random() * 2}s`;
        
        bubblesContainer.appendChild(bubble);

        setTimeout(() => {
            bubble.remove();
        }, (duration + 2) * 1000);
    }

    function generateBubbles() {
        const numBubbles = Math.floor(Math.random() * 3) + 3; // 3 to 5 bubbles
        for (let i = 0; i < numBubbles; i++) {
            createBubble();
        }
    }
    
    setInterval(generateBubbles, 30000);
}


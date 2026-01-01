// Select the cursor elements
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

document.addEventListener('mousemove', (e) => {
    
    // --- PART 1: MOVE THE CUSTOM CURSOR ---
    
    // Move the dot instantly
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';

    // Move the ring with a slight delay (smooth animation)
    cursorRing.animate({
        left: e.clientX + "px",
        top: e.clientY + "px"
    }, { duration: 500, fill: "forwards" });


    // --- PART 2: CREATE BUBBLE TRAIL ---
    
    const bubble = document.createElement('div');
    bubble.classList.add('bubble');
    
    // Set position exactly at mouse coordinates
    bubble.style.left = e.pageX + 'px';
    bubble.style.top = e.pageY + 'px';
    
    // Random Size (between 5px and 25px)
    const size = Math.random() * 20 + 5;
    bubble.style.width = size + 'px';
    bubble.style.height = size + 'px';
    
    // Random Neon Color
    bubble.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
    
    // Add to body
    document.body.appendChild(bubble);

    // Remove bubble after 1 second to keep browser fast
    setTimeout(() => {
        bubble.remove();
    }, 1000);
});

// --- PART 3: CLICK EFFECTS ---

// When mouse is pressed down
document.addEventListener('mousedown', () => {
    cursorRing.style.width = '60px';
    cursorRing.style.height = '60px';
    cursorRing.style.backgroundColor = 'rgba(0, 255, 204, 0.2)'; // Faint fill
});

// When mouse is released
document.addEventListener('mouseup', () => {
    cursorRing.style.width = '40px';
    cursorRing.style.height = '40px';
    cursorRing.style.backgroundColor = 'transparent';
});
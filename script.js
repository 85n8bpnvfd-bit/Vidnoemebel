
const sofa = document.getElementById('sofa');

let isDragging = false;
let currentX = 25;
let currentY = -15;

document.addEventListener('mousedown', () => {
isDragging = true;
});

document.addEventListener('mouseup', () => {
isDragging = false;
});

document.addEventListener('mousemove', (e) => {
if(!isDragging) return;

currentX += e.movementX * 0.5;
currentY -= e.movementY * 0.5;

sofa.style.transform =
`rotateX(${currentY}deg) rotateY(${currentX}deg)`;
});

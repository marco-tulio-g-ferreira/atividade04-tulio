const canvas = document.getElementById('meuCanvas');
const ctx = canvas.getContext('2d');

const rangeR = document.getElementById('RangeR');
const rangeG = document.getElementById('RangeG');
const rangeB = document.getElementById('RangeB');

let isDrawing = false;
let lastX = 0;
let lastY = 0;

function updateColor() {
    const r = rangeR.value;
    const g = rangeG.value;
    const b = rangeB.value;
    ctx.strokeStyle = `rgb(${r}, ${g}, ${b})`;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round'; 
}

function startDrawing(e) {
    isDrawing = true;
    [lastX, lastY] = [e.offsetX, e.offsetY]; 
    updateColor();
    draw(e);
}

function draw(e) {
    if (!isDrawing) return;
    ctx.beginPath();
    ctx.moveTo(lastX, lastY); 
    ctx.lineTo(e.offsetX, e.offsetY); 
    ctx.stroke();
    [lastX, lastY] = [e.offsetX, e.offsetY];
}

function stopDrawing() {
    isDrawing = false;
}

canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDrawing);
canvas.addEventListener('mouseout', stopDrawing);

rangeR.addEventListener('input', updateColor);
rangeG.addEventListener('input', updateColor);
rangeB.addEventListener('input', updateColor);

updateColor();

const clearButton = document.createElement('button');
clearButton.textContent = 'Limpar Canvas';
document.querySelector('.container').appendChild(clearButton);

clearButton.addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});

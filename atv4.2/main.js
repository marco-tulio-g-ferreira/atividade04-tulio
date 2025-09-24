let valorR = 0;
let valorG = 0;
let valorB = 0;

function desenhar(centroX, centroY, lados, raio, cor) {
  const canvas = document.getElementById('meuCanvas');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height); // Limpa o canvas
  ctx.beginPath();
  ctx.strokeStyle = cor;

  const anguloInicial = (2 * Math.PI) / lados;

  
  for (let i = 0; i < lados; i++) {
    const x = centroX + raio * Math.cos(i * anguloInicial - Math.PI / 2); // Ajuste de angulo para orientar a figura corretamente 
    const y = centroY + raio * Math.sin(i * anguloInicial - Math.PI / 2);

    
    if (i === 0) {
      ctx.moveTo(x, y);
    } else { 
      ctx.lineTo(x, y);
    }
  }

  
  ctx.closePath();
  ctx.stroke();
}

const rangeR = document.getElementById('RangeR');
const rangeG = document.getElementById('RangeG');    
const rangeB = document.getElementById('RangeB');

function atualizarRetangulo() {
  desenhar(150, 150, 4, 50, `rgb(${valorR}, ${valorG}, ${valorB})`);
}

rangeR.addEventListener('input', function() {
  valorR = rangeR.value;
  atualizarRetangulo();
});
rangeG.addEventListener('input', function() {
  valorG = rangeG.value;
  atualizarRetangulo();
});
rangeB.addEventListener('input', function() {
  valorB = rangeB.value;
  atualizarRetangulo();
});

// Desenha inicialmente
atualizarRetangulo();



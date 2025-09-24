let contador = 0;

let botao = document.getElementById("botaoA");
botao.addEventListener("click", function() {
    contador++;
    document.querySelector("p").innerText = `Você clicou ${contador} vezes`;
});


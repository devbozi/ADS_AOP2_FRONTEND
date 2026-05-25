const musica = document.getElementById("musica-fundo");
const botaoMusica = document.getElementById("botao-musica");

musica.volume = 0.25;

const posicaoSalva = localStorage.getItem("musicaPosicao");
if (posicaoSalva) {
    musica.currentTime = parseFloat(posicaoSalva);
}

if (localStorage.getItem("musicaTocando") === "sim") {
    musica.play().then(() => {
        botaoMusica.innerText = "❚❚ Pausar música";
    }).catch(() => {
        botaoMusica.innerText = "♫ Tocar música";
    });
}

musica.addEventListener("timeupdate", function () {
    localStorage.setItem("musicaPosicao", musica.currentTime);
});

botaoMusica.addEventListener("click", function () {
    if (musica.paused) {
        musica.play();
        localStorage.setItem("musicaTocando", "sim");
        botaoMusica.innerText = "❚❚ Pausar música";
    } else {
        musica.pause();
        localStorage.setItem("musicaTocando", "nao");
        botaoMusica.innerText = "♫ Tocar música";
    }
});

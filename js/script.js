document.addEventListener("DOMContentLoaded", function () {
  let numeroSecreto = Math.floor(Math.random() * 100) + 1;
  let tentativas = 0;

  let campoChute = document.getElementById("chute");
  let mensagem = document.getElementById("mensagem");
  let textoTentativas = document.getElementById("tentativas");
  let botaoChutar = document.getElementById("btnChutar");
  let botaoReiniciar = document.getElementById("btnReiniciar");

  // aqui eu pego o mp3 do jogo
  let musicaFundo = document.getElementById("musicaFundo");

  // então a música começa quando você clicar no botão da primeira vez que realizar um chute
  document.body.addEventListener("click", function () {
    musicaFundo.play();
  }, { once: true });

  //aqui será realizada a verificação do chute do usuário, comparando com o número secreto e dando feedback
  function verificarChute() {
    let chute = Number(campoChute.value);

    if (chute < 1 || chute > 100 || isNaN(chute)) {
      mensagem.textContent = "Digite um número válido entre 1 e 100.";
      return;
    }
    // aqui é onde o número de tentativas é incrementado e exibido na tela
    tentativas++;
    textoTentativas.textContent = tentativas;

    if (chute === numeroSecreto) {
      mensagem.textContent = "Parabéns! Você acertou o número secreto!";
    } else if (chute > numeroSecreto) {
      mensagem.textContent = "Muito alto! Tente um número menor.";
    } else {
      mensagem.textContent = "Muito baixo! Tente um número maior.";
    }

    campoChute.value = "";
  }
  // aqui é onde o jogo é reiniciado, gerando um novo número secreto e zerando as tentativas
  function reiniciarJogo() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativas = 0;

    textoTentativas.textContent = tentativas;
    mensagem.textContent = "Novo jogo iniciado! Tente novamente.";
    campoChute.value = "";
  }
  //
  botaoChutar.addEventListener("click", verificarChute);
  botaoReiniciar.addEventListener("click", reiniciarJogo);
});
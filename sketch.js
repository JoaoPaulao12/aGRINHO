function mostrarMensagem(){

  alert(
    "🌱 Bem-vindo ao projeto Horta Inteligente do Agrinho 2026!"
  );

}

function quiz(){

  let resposta = prompt(

`Qual atitude ajuda a economizar água?

A) Deixar mangueira ligada
B) Irrigação inteligente
C) Desperdiçar água`

  );

  if(resposta.toUpperCase() == "B"){

    alert("✅ Parabéns! Você acertou.");

  } else {

    alert("❌ Resposta incorreta. Tente novamente.");

  }

}
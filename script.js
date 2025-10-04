function selecionarMusica() {
  let opcao = document.getElementById("musica").value;
  let resultado = document.getElementById("resultado");

  switch (opcao) {
    case "1":
      resultado.innerHTML = "Seu gênero musical preferido é: Rock";
      break;
    case "2":
      resultado.innerHTML = "Seu gênero musical preferido é: Pop";
      break;
    case "3":
      resultado.innerHTML = "Seu gênero musical preferido é: Hip Hop";
      break;
    case "4":
      resultado.innerHTML = "Seu gênero musical preferido é: Eletrônica";
      break;
    case "5":
      resultado.innerHTML = "Seu gênero musical preferido é: Jazz";
      break;
    case "6":
      resultado.innerHTML = "Seu gênero musical preferido é: Clássica";
      break;
    default:
      resultado.innerHTML = "Opção inválida! Escolha um número entre 1 e 6.";
      resultado.style.color = "red";
  }
}

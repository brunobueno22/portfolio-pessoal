
function validarFormulario() {

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let assunto = document.getElementById("assunto").value;
    let mensagem = document.getElementById("mensagem").value;

    let resultado = document.getElementById("resultado");

    if (nome == "" || email == "" || assunto == "" || mensagem == "") {

        resultado.textContent = "Preencha todos os campos!";
        resultado.style.color = "red";

    } else if (email.indexOf("@") == -1) {

        resultado.textContent = "Digite um e-mail válido!";
        resultado.style.color = "red";

    } else {

        resultado.textContent = "Obrigado, " + nome + "! Formulário preenchido corretamente.";
        resultado.style.color = "#a3b18a";

    }
}

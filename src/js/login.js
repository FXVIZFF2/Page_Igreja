const form = document.querySelector(".auth-form");
const mensagemStatus = document.querySelector("#mensagem-status");
const btnLogin = document.querySelector("#btn-login");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    mensagemStatus.textContent = "Cadastro concluído!";
    form.reset();
});

btnLogin.addEventListener("click", (event) => {
    event.preventDefault();
    mensagemStatus.textContent = "Função de login ainda não está pronta.";
});
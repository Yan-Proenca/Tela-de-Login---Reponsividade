document.addEventListener("DOMContentLoaded", function () {
        /*esse são os id para os elementos para os a's */
    const linkCadastro = document.getElementById("link-cadastro");  /*link para mostrar o cadastro*/
    const linkLogin = document.getElementById("link-login"); /*link para voltar ao login*/
    const formLogin = document.getElementById("form-login"); /*formulário de login*/
    const formCadastro = document.getElementById("form-cadastro"); /*formulário de cadastro*/

    linkCadastro.addEventListener("click", function (e) {/*none esconde o login, e flex mostra o cadastro*/
    e.preventDefault();
    formLogin.style.display = "none"; 
    formCadastro.style.display = "flex"; /*esse script controla a visibilidade dos dois formulários com display: none e display: flex.*/
  });

  linkLogin.addEventListener("click", function (e) { /*esse o cadastro se esconde, e o login retorna a se mostrar*/
    e.preventDefault();
    formCadastro.style.display = "none";
    formLogin.style.display = "flex";
  });
});


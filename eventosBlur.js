// const email = document.querySelector("#email");
const emailAlerta = document.querySelector("#email-alerta");

email.addEventListener("blur", () => {
  const value = email.value.trim(); //remove os espaçoes em branco.
  const valido = value.includes("@"); //true ou false. Existe um "@" no texto digitado?

  if (!valido && value !== "") {
    email.style.setProperty("background-color", "red"); //so modifica a propriedade de backgroud da classe que que indica o email
    emailAlerta.textContent = "E-mail inválido. Falta o @";
  } else {
    email.style.removeProperty("background-color", "red");
    emailAlerta.textContent = "";
  }
});

const form = document.querySelector("#form");
const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const botaoSalvar = document.querySelector("#botao-salvar");
const cardsConteiner = document.querySelector("#area-cards");
const busca = document.querySelector("#busca");
const operador1 = document.querySelector("#operador-atual");
const cep = document.querySelector("#cep");
const logradouro = document.querySelector("#logradouro");
const bairro = document.querySelector("#bairro");
const localidade = document.querySelector("#localidade");
const uf = document.querySelector("#uf");
//!tratamento da área de resposta da análise do cliente GOLD:
const areaStatus = document.querySelector("#status");

let enderecoDoCep = null; //senão o submit não capta o objeto de retorno da API

//!SESSION STORAGE - USUÁRIO DA SESSÃO
// tenta recuperar da sessão
let operador = sessionStorage.getItem("operador"); //Tem alguma coisa salva com a etiqueta (chave) 'operador'?"

// se não existir nada lá - false, vai pedir pra informar
if (!operador) {
  operador = prompt("Informe o nome do operador(a):");

  //  o usuário cancelar ou deixar vazio
  if (!operador || operador.trim() === "") {
    operador = "Não identificado";
  }

  sessionStorage.setItem("operador", operador); //chave operador e valor -> operador
}

// exibe no dentro da div header , classe "cabeçalho"
operador1.textContent = `Operador(a) atual: ${operador}`;
//!------------------------------------------------------------

// Busca no  localStorage; se não houver nada, inicia/cria array vazio.
let clientes = JSON.parse(localStorage.getItem("clientes_db")) || [];

//! ONBLUR no input -FAZ A REQUISIÇÃO PARA  A API DO CEP

cep.addEventListener("blur", async () => {
  const endereco = await obterDadosCep(cep.value);

  enderecoDoCep = endereco;

  if (endereco.origem === "CEP genérico") {
    // console.log(endereco.origem);

    

    ((enderecoDoCep.logradouro = "Indisponível"),
      (enderecoDoCep.bairro = " Indisponível"),
      (enderecoDoCep.localidade = "Indisponível"),
      (enderecoDoCep.uf = "UF"));
  }
  console.log("requisição feirta");
});



//!FUNÇÃO PARA CRIA O CARD
// Ela recebe um objeto 'cliente' como argumento

function criaCard(cliente) {
  //o argumento dessa função vai ser um objeto "novoCliente"
  const cardCliente = document.createElement("div"); //criaçãio da div
  cardCliente.classList.add("card"); //criação da classe da div

  // Adiciona dados para busca do campo pesquisar clientes
  //ETIQUETANDO o cardCliente com o nome dele de forma invisível e padronizada (minúsculo),
  cardCliente.dataset.nome = (cliente.nome || "").toLowerCase();
  //// cardCliente.dataset.email = (cliente.email || "").toLowerCase();
  //// cardCliente.dataset.plano = (cliente.plano || "").toLowerCase();

  // Define a cor do card com base no plano salvo no objeto. PEGANDO O VALUE do input
  switch (cliente.plano) {
    case "Gold":
      cardCliente.style.backgroundColor = "gold";
      break;
    case "Silver":
      cardCliente.style.backgroundColor = "silver";
      break;
    case "Bronze":
      cardCliente.style.backgroundColor = "peru";
      break;
  }

  cardCliente.innerHTML = `
    <p><strong>ID:</strong> ${cliente.id}</p>
   <img src="${cliente.avatar}" alt="Avatar" style="width:42px;height:42px;border:2px solid white;border-radius:8px;">
    <h3><strong>Nome:</strong> ${cliente.nome}</h3>
    <p><strong>Email:</strong> ${cliente.email}</p>
    <strong>${cliente.plano}</strong>
    <p><strong>CEP:</strong> ${cliente.cep}</p>
    <p><strong>Endereço</strong>: ${cliente.logradouro} - ${cliente.bairro}</p>
    <p>${cliente.localidade} - ${cliente.uf}</p>
    
       
  `;

  // Botão Remover
  const botaoRemover = document.createElement("button");
  botaoRemover.classList.add("botao-remover");
  botaoRemover.innerText = "Remover";

  // LOGICA DE REMOÇÃO (HTML + LOCALSTORAGE)
  botaoRemover.addEventListener("click", () => {
    cardCliente.remove(); // Remove da tela

    // Remove do array comparando o email
    clientes = clientes.filter((c) => c.email !== cliente.email);

    // Atualiza o localStorage com o novo array filtrado
    localStorage.setItem("clientes_db", JSON.stringify(clientes));
  });

  cardCliente.appendChild(botaoRemover);
  cardsConteiner.appendChild(cardCliente);
}

// Renderiza os cards do objeto cliente quando a página é carregada.

clientes.forEach((cliente) => {
  criaCard(cliente);
});

// !SUBMIT do formulário

form.addEventListener("submit", async (e) => {
  e.preventDefault(); //impede o comportamento do form de enviar e atualizar a págiana.

  // botaoSalvar.disabled = true;
  // botaoSalvar.value = "Processando...";

  const selecao = document.querySelector("input[name=plano]:checked"); //tem que capturar o radio aqui. Achei que fosse antes do evento.

  //!teste do resultado da promessa da análise de crédito gold

  // Validação dos campos do formulário
  if (!selecao) {
    // !selecao -> (se for falso, ou seja, se estiver vazio)
    alert("O tipo de plano é obrigatório!");
    form.reset();
    return; // Para a execução
  }
  //! CHAMANDO A PROMESSA DA ANÁLISE DE CRÉDITO

  simularAnaliseCredito(nome.value, selecao.value)
    .then((resposta) => {
      areaStatus.innerText = resposta.motivo;
      criaCard(novoCliente); //vai criar o card  aqui se for GOLD
      return resposta;
    })
    .catch((erro) => {
      areaStatus.innerText = erro.message;
      return erro.message;
    })
    .finally(() => {
      areaStatus.innerText = "";

      form.reset();
      // botaoSalvar.disable = false;
      // botaoSalvar.value = "Salvar";
    });

  //! -------------------------------------------------

  //!GERANDO O AVATAR:

  function gerarAvatar(nome) {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(nome)}`;
  }

  //! CRIANDO O OBJETO NOVO CLIENTE
  const novoCliente = {
    id: Date.now(),
    nome: nome.value.toUpperCase(), //salvar tudo maiúsculo
    email: email.value.toLowerCase(),
    plano: selecao.value,
    cep: cep.value,
    logradouro: enderecoDoCep.logradouro,
    bairro: enderecoDoCep.bairro,
    localidade: enderecoDoCep.localidade,
    uf: enderecoDoCep.uf,
    avatar: gerarAvatar(nome.value.toUpperCase()),
  };

  console.log(novoCliente);

  // Salva no array e atualiza localStorage
  clientes.push(novoCliente);
  localStorage.setItem("clientes_db", JSON.stringify(clientes));

  // Limpa os campos inputs do formulário
});

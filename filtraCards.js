function filtrarCards() {
  const termoDigitado = (busca.value || "").trim().toLowerCase();

  const cards = cardsConteiner.querySelectorAll(".card"); // procura todos os elementos que possuem a classe .card (que são os clientes criados) e os guarda em uma lista chamada cards

  cards.forEach((card) => {
    const nomeCard = card.dataset.nome || "";
    //// const emailCard = card.dataset.email || "";
    //// const planoCard = card.dataset.plano || "";

    const bate = nomeCard.includes(termoDigitado); //resulta um true ou false
    //// emailCard.includes(termoDigitado) ||
    //// planoCard.includes(termoDigitado);

    card.style.display = bate ? "" : "none";
  });
}
busca.addEventListener("input", filtrarCards);

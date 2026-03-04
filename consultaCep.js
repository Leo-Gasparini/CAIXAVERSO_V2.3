async function obterDadosCep(cepDigitado) {
  try {
    const cep = String(cepDigitado).replace(/\D/g, ""); //faz a "limpeza"

    if (cep.length !== 8) {
      // Esse "throw" pula direto para o "catch"
      throw new Error("CEP inválido: informe 8 dígitos!");
    }

    const resposta = await fetch(`http://viacep.com.br/ws/${cep}/json/`);

    if (!resposta.ok) {
      // Esse "throw" pula direto para o "catch"
      throw new Error("Falha ao consultar o CEP (Serviço indisponível).");
    }

    const dados = await resposta.json(); //convertendo os dados para json.

    if (dados.erro) {
      throw new Error("CEP não encontrado na base de dados.");
    }

    return {
      cep: dados.cep,
      logradouro: dados.logradouro,
      bairro: dados.bairro,
      localidade: dados.localidade,
      uf: dados.uf,
      origem: "API ViaCEP",
    };

    // return {
  } catch (erro) {
    alert(
      "Serviço de consulta de CEP indisponível no momento.\n\n" +
        "Seguiremos o cadastro com o endereço padrão.\n\n" +
        "Clique em SALVAR para continuar o cadastro.",
    );
    console.error("Falha ao consultar o CEP:", erro);

    return {
      cep: "00000-000",
      logradouro: "Endereço indisponível",
      bairro: "Bairro indisponível",
      localidade: "Cidade indisponível",
      uf: "UF",
      origem: "CEP genérico",
    };
  }
}

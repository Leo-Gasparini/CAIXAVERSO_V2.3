function simularAnaliseCredito(nome, plano) {
  return new Promise((resolve, reject) => {
    // Silver e Bronze aprovam imediatamente (sem delay)
    
    setTimeout(() =>{
      
      if (plano === "Silver" || plano === "Bronze") {
        resolve({
          motivo: "Clientes Silver e Bronze são pré-aprovados",
        });
        return;
      }

    }), 3000;


    if (plano === "Gold") {
      areaStatus.innerText = "Realizando análise de crédito...";

      setTimeout(() => {
        const sorteio = Math.random(); // valor entre 0 e 1

        // 20% de chance de reprovar
        if (sorteio < 0.2) {
          reject(
            new Error(`Cadastro reprovado para ${nome}! Restrição de crédito.`),
          );
          return;
        }

        // 80% aprova
        resolve({
          motivo: "Crédito aprovado após análise!",
        });
      }, 4000); //precisa de um delay
    }
  });
}

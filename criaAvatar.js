// function gerarAvatar(nome) {

// async function gerarAvatar(nome) {
//   const url = `https://ui-avatars.com/api/?name=${encodeURIComponent(nome)}`;

//   return new Promise((resolve) => {
//     setTimeout(async () => {
//       try {
//         const response = await fetch(url);

//         if (!response.ok) {
//           throw new Error(`Erro ao gerar avatar (HTTP ${response.status})`);
//         }

//         resolve(url);
//       } catch (erro) {
//         console.error("Falha ao acessar a API de avatar:", erro);

//         // Avatar padrão caso falhe a consulta a API
//         resolve("https://ui-avatars.com/api/?name=User&background=cccccc&color=000000");
//       }
//     }, 3000);
//   });
// }

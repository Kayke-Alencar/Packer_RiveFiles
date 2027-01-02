// ==================================================
// 6. ENVIO DOS DADOS PARA O SERVIDOR
// ==================================================

baixarBtn.addEventListener("click", async () => {

    // Verifica se existe um arquivo convertido para Base64
    if (!base64Atual) return;


    // Obtém todas as State Machines marcadas
    const selecionadas = Array.from(
        document.querySelectorAll(".sm-check:checked")
    )
        .map((el) => el.value);


    // Atualiza a mensagem exibida ao usuário
    statusEl.textContent = "Enviando para o servidor...";


    // Envia os dados para o servidor Node.js
    const resp = await fetch("http://localhost:3000/empacotar", {

        // Método HTTP utilizado para enviar os dados
        method: "POST",

        // Informa que o conteúdo enviado será JSON
        headers: {
            "Content-Type": "application/json"
        },

        // Converte os dados em JSON para envio
        body: JSON.stringify({

            // Nome original do arquivo
            fileName: arquivoAtual.name,

            // Conteúdo do arquivo em Base64
            base64: base64Atual,

            // Artboard selecionado
            artboard: document.querySelector("#artboardSelect").value,

            // State Machines selecionadas
            stateMachines: selecionadas
        })
    });

    // Verifica se o servidor respondeu com sucesso
    if (!resp.ok) {
        statusEl.textContent = "Erro ao gerar HTML.";

        return;
    }




    

    // ==================================================
    // 7. RECEBIMENTO E DOWNLOAD DO HTML
    // ==================================================

    // Converte a resposta do servidor em um Blob
    const blob = await resp.blob();

    // Cria uma URL temporária para representar o Blob
    const url = URL.createObjectURL(blob);

    // Cria um elemento de link temporário
    const a = document.createElement("a");

    // Define o endereço do arquivo que será baixado
    a.href = url;

    // Define o nome do arquivo, substituindo .riv por .html
    a.download = arquivoAtual.name.replace(/\.riv$/i, ".html");

    // Simula um clique para iniciar o download
    a.click();

    // Libera a URL temporária da memória
    URL.revokeObjectURL(url);

    // Informa que o download foi iniciado
    statusEl.textContent = "HTML baixado!";

});
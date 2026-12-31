
// ==================================================
// 1. IMPORTAÇÃO DE MÓDULOS
// ==================================================

// Módulo nativo do Node.js responsável pela criação do servidor HTTP
const http = require("http");

// Importa a função responsável por construir o HTML final
const { buildHtml } = require("./pack");


// ==================================================
// 2. CONFIGURAÇÃO DO SERVIDOR
// ==================================================

// Porta em que o servidor ficará disponível
const PORT = 3000;









// ==================================================
// 3. CRIAÇÃO DO SERVIDOR HTTP
// ==================================================

const server = http.createServer((req, res) => {

    // ==================================================
    // 3.1. CONFIGURAÇÕES CORS
    // ==================================================

    // Permite que o navegador realize requisições para este servidor
    res.setHeader("Access-Control-Allow-Origin", "*");

    // Define os métodos HTTP permitidos
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");

    // Define os cabeçalhos permitidos nas requisições
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");


    // ==================================================
    // 3.2. TRATAMENTO DA REQUISIÇÃO OPTIONS
    // ==================================================

    // O navegador pode enviar OPTIONS antes do POST
    // para verificar se a comunicação é permitida pelo CORS
    if (req.method === "OPTIONS") {

        // Retorna 204: requisição atendida, sem conteúdo
        res.writeHead(204);

        return res.end();
    }











    // ==================================================
    // 3.3. ROTA DE EMPACOTAMENTO
    // ==================================================

    // Verifica se a requisição é POST e acessa a rota /empacotar
    if (req.method === "POST" && req.url === "/empacotar") {

        // Variável que armazenará o corpo da requisição
        let corpo = "";


        // ==================================================
        // 3.4. RECEBIMENTO DOS DADOS
        // ==================================================

        // O Node.js recebe os dados em partes (chunks)
        req.on("data", (parte) => {

            // Junta cada parte recebida ao conteúdo anterior
            corpo += parte;

        });



        // ==================================================
        // 3.5. PROCESSAMENTO DOS DADOS RECEBIDOS
        // ==================================================

        // Executado quando todo o corpo da requisição foi recebido
        req.on("end", () => {

            try {

                // Converte o texto JSON recebido em um objeto JavaScript
                const dados = JSON.parse(corpo);


                // ==================================================
                // 3.6. VALIDAÇÃO DOS DADOS
                // ==================================================

                // Verifica se o campo Base64 foi enviado
                if (!dados.base64) {

                    // Informa que a requisição possui dados inválidos
                    res.writeHead(400, {
                        "Content-Type": "application/json"
                    });

                    // Envia uma mensagem de erro em JSON
                    return res.end(
                        JSON.stringify({
                            erro: "Envie o campo base64"
                        })
                    );
                }





























                // ==================================================
                // 3.7. GERAÇÃO DO HTML
                // ==================================================

                // Chama a função importada do pack.js
                // Envia os dados necessários para construir o documento
                const htmlFinal = buildHtml({

                    // Nome original do arquivo
                    fileName: dados.fileName,

                    // Conteúdo do arquivo em Base64
                    base64: dados.base64,

                    // Artboard escolhido pelo usuário
                    artboard: dados.artboard,

                    // State Machines selecionadas
                    stateMachines: dados.stateMachines

                });


                // ==================================================
                // 3.8. PREPARAÇÃO DO NOME DO ARQUIVO
                // ==================================================

                // Converte o nome recebido em string
                // Remove a extensão .riv
                // Substitui caracteres especiais por underline
                // Usa "personagem" caso o resultado fique vazio
                const nomeBase = String(dados.fileName || "personagem")
                    .replace(/\.riv$/i, "")
                    .replace(/[^a-zA-Z0-9_-]/g, "_")
                    || "personagem";


                // ==================================================
                // 3.9. ENVIO DO HTML PARA O NAVEGADOR
                // ==================================================

                // Define o código HTTP 200 e os cabeçalhos da resposta
                res.writeHead(200, {

                    // Informa que a resposta contém um documento HTML
                    "Content-Type": "text/html; charset=utf-8",

                    // Solicita que o navegador trate a resposta como download
                    // Define também o nome do arquivo gerado
                    "Content-Disposition": `attachment; filename="${nomeBase}.html"`

                });

                // Envia o HTML completo ao navegador
                res.end(htmlFinal);


            } catch (erro) {

                // ==================================================
                // 3.10. TRATAMENTO DE ERROS
                // ==================================================

                // Informa que ocorreu um erro durante o processamento
                res.writeHead(400, {
                    "Content-Type": "application/json"
                });

                // Devolve uma mensagem de erro em JSON
                res.end(
                    JSON.stringify({
                        erro: "JSON inválido"
                    })
                );

            }

        });

        // Encerra o processamento desta rota
        return;
    }











    

    // ==================================================
    // 4. TRATAMENTO DE ROTAS NÃO ENCONTRADAS
    // ==================================================

    // Se a requisição não corresponder à rota esperada,
    // o servidor responde com erro 404
    res.writeHead(404, {
        "Content-Type": "text/plain; charset=utf-8"
    });

    res.end("Rota não encontrada");

});




















// ==================================================
// 5. INICIALIZAÇÃO DO SERVIDOR
// ==================================================

// Coloca o servidor em funcionamento na porta configurada
server.listen(PORT, () => {

    // Exibe no terminal o endereço onde o servidor está funcionando
    console.log(`Servidor rodando em http://localhost:${PORT}`);

});

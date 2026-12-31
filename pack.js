const fs = require("fs"); //modulo fileSystem para trabalhar com arquivos pc ou servidor 
const path = require("path"); // complementar ao fs é usado para  trabalhar com caminhos e diretorios

// Lê o arquivo de dependencia do rive, o pacote/biblioteca canvas-single e salva seu conteudo javaScript na variavel riveRuntimeCode
const riveRuntimeCode = fs.readFileSync(path.join(__dirname, "node_modules/@rive-app/canvas-single/rive.js"),"utf8");










// ==================================================
// 1. FUNÇÃO PRINCIPAL DE CONSTRUÇÃO DO HTML
// ==================================================

// Recebe os dados enviados pelo server.js
//
// fileName: nome original do arquivo
// base64: conteúdo do arquivo Rive codificado em Base64
// artboard: Artboard que será utilizado
// stateMachines: State Machines selecionadas
//
// Os valores depois de "=" são valores padrão,
// utilizados quando a propriedade não é fornecida.


function buildHtml({
    fileName = "RUN_TIME.riv",
    base64, //!! IDEIA !! podemos criar uma animação rive padrão para quando a animaçao n for fornecida, codificala e deixarmos aq como padrao
    artboard = "Artboard 1",
    stateMachines = []
})
{


    // ==================================================
    // 2. PREPARAÇÃO DO TÍTULO
    // ==================================================

    // Converte o nome em string
    // Remove a extensão .riv do final
    // Usa um título padrão caso o resultado fique vazio
    const titulo = String(fileName).replace(/\.riv$/i, "") || "Personagem Rive";


    // ==================================================
    // 3. VALIDAÇÃO DO ARRAY DE STATE MACHINES
    // ==================================================

    // Verifica se stateMachines é realmente um array
    //
    // Se for um array, utiliza o valor recebido.
    // Caso contrário, utiliza um array vazio.
    const machines = Array.isArray(stateMachines)? stateMachines: [];


    // ==================================================
    // 4. CONSTRUÇÃO DO DOCUMENTO HTML
    // ==================================================

    // Template literal:
    // Permite escrever HTML em várias linhas dentro do JavaScript
    // e inserir variáveis utilizando ${}.

    return `<!DOCTYPE html>
<html lang="pt-BR">

<head>

    <!-- Configuração da codificação de caracteres -->
    <meta charset="UTF-8">

    <!-- Configuração para adaptação a dispositivos móveis -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- Título dinâmico baseado no nome do arquivo original -->
    <title>${titulo}</title>


    <!-- ==================================================
         4.1. CARREGAMENTO DO RIVE RUNTIME
         ================================================== -->

    <!-- Biblioteca responsável por interpretar e executar o arquivo Rive -->
    <script>${riveRuntimeCode}</script>


    <!-- ==================================================
         4.2. ESTILIZAÇÃO DA PÁGINA FINAL
         ================================================== -->

    <style>

        /* Remove margens e espaçamentos padrão dos elementos */
        *, *::before, *::after {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        /* Faz a página ocupar toda a área disponível */
        html, body {
            width: 100%;
            height: 100%;
            overflow: hidden;
            background: transparent;
        }

        /* Faz o canvas ocupar toda a área da página */
        canvas {
            display: block;
            width: 100%;
            height: 100%;
        }

    </style>

</head>


<body>

    <!-- ==================================================
         4.3. ÁREA DE DESENHO DO PERSONAGEM
         ================================================== -->

    <!-- O Rive Runtime utilizará este canvas para renderizar o personagem -->
    <canvas id="canvas"></canvas>


    <!-- ==================================================
         4.4. LÓGICA DE EXECUÇÃO DO RIVE
         ================================================== -->

    <script>


        // ==================================================
        // 5. RECUPERAÇÃO DO ARQUIVO RIVE
        // ==================================================

        // Recebe o Base64 inserido pelo pack.js
        //
        // JSON.stringify transforma o valor em uma representação
        // válida de string JavaScript.
        const riveBase64 = ${JSON.stringify(base64)};


        // ==================================================
        // 6. CONVERSÃO DE BASE64 PARA DADOS BINÁRIOS
        // ==================================================

        // Decodifica o Base64 e recupera uma string binária
        const binario = atob(riveBase64);

        // Cria um array de bytes com o mesmo tamanho da string binária
        const bytes = new Uint8Array(binario.length);


        // Percorre todos os caracteres da string binária
        for (let i = 0; i < binario.length; i++) {

            // Obtém o código numérico do caractere
            // e armazena o byte na posição correspondente
            bytes[i] = binario.charCodeAt(i);

        }


        // ==================================================
        // 7. PREPARAÇÃO DO CANVAS E DA INSTÂNCIA RIVE
        // ==================================================

        // Recupera o canvas criado no HTML
        const canvas = document.getElementById("canvas");

        // Variável que armazenará a instância Rive
        let personagem = null;


        // ==================================================
        // 8. FUNÇÃO DE REDIMENSIONAMENTO
        // ==================================================

        // Ajusta a superfície de desenho do Rive ao tamanho do canvas
        const handleResize = () => {

            // Verifica se a instância Rive já foi criada
            if (personagem) {

                // Ajusta a superfície de desenho
                personagem.resizeDrawingSurfaceToCanvas();

            }

        };


        // ==================================================
        // 9. DETECÇÃO DE REDIMENSIONAMENTO DA JANELA
        // ==================================================

        // Detecta quando o tamanho da janela do navegador muda
        window.addEventListener("resize", handleResize);


        // ==================================================
        // 10. OBSERVAÇÃO DO TAMANHO DO CANVAS
        // ==================================================

        // Verifica se o navegador possui suporte ao ResizeObserver
        if ("ResizeObserver" in window) {

            // Cria um observador para detectar alterações
            // nas dimensões do próprio canvas
            new ResizeObserver(handleResize).observe(canvas);

        }


        // ==================================================
        // 11. CONFIGURAÇÃO DO RIVE RUNTIME
        // ==================================================

        // Cria um objeto com todas as configurações
        // necessárias para inicializar o personagem
        const config = {

            // ArrayBuffer contendo os dados binários do arquivo Rive
            buffer: bytes.buffer,

            // Canvas onde o personagem será desenhado
            canvas,

            // Inicia a reprodução automaticamente
            autoplay: true,

            // Habilita o data binding automático
            autoBind: true,

            // Define o Artboard selecionado pelo usuário
            // JSON.stringify insere o nome como uma string válida
            artboard: ${JSON.stringify(artboard)},


            // ==================================================
            // 11.1. CALLBACK DE CARREGAMENTO
            // ==================================================

            // Executado quando o Rive termina de carregar
            onLoad: () => {

                // Ajusta a superfície de desenho ao tamanho do canvas
                personagem.resizeDrawingSurfaceToCanvas();

                // Informa o sucesso no console do navegador
                console.log("Personagem carregado!");

            },


            // ==================================================
            // 11.2. CALLBACK DE ERRO
            // ==================================================

            // Executado quando ocorre um erro no carregamento
            onLoadError: (erro) => {

                // Exibe o erro no console para facilitar a identificação
                console.error("Erro ao carregar Rive:", erro);

            }

        };


        // ==================================================
        // 12. CONFIGURAÇÃO DAS STATE MACHINES
        // ==================================================

        // Insere no HTML o array de State Machines selecionadas
        const machines = ${JSON.stringify(machines)};


        // Verifica se pelo menos uma State Machine foi selecionada
        if (machines.length > 0) {

            // Adiciona as State Machines ao objeto de configuração
            config.stateMachines = machines;

        }


        // ==================================================
        // 13. CRIAÇÃO DA INSTÂNCIA RIVE
        // ==================================================

        // Inicializa o Rive Runtime com todas as configurações
        // e começa a execução do personagem
        personagem = new rive.Rive(config);


    </script>

</body>

</html>`;

}






// ==================================================
// 14. EXPORTAÇÃO DA FUNÇÃO
// ==================================================

// Disponibiliza buildHtml para outros arquivos Node.js
//
// O server.js importa essa função utilizando require("./pack")
module.exports = { buildHtml };

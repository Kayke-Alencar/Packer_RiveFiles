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
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${titulo}</title>

      <!-- Rive Runtime -->
      <script>${riveRuntimeCode}</script>

      <style>
        *, *::before, *::after {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
      
      
        body, html {
          overflow: hidden;
          width: 100%;
          height: 100%;
          overflow: hidden;
          background: #171717;
        }
      
        canvas {
          display: block;
          width: 100%;
          height: 100%;
        }
      
        #card {
          width: 290px;
          height: 80px;

          min-width: 290px;
          min-height: 80px;
          

          position: fixed;
          left: 50%;
          transform: translateX(-50%);

          padding: 14px 18px;
          bottom: 70px;
      
          display: flex;
          justify-content: space-between;
          align-items: center;
     
          background: none;
          border-radius: 20px;
          backdrop-filter: blur(5px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
          cursor: grab;
        }
      
        #card:hover {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(30px);
      
        }

        .section{
          display: flex;
          justify-content: space-between;

          width: 205px;
        }

        .control-button {
            width: 34px;
            height: 34px;

            display: flex;
            align-items: center;
            justify-content: center;

            border: none;
            border-radius: 50%;

            background: transparent;
            color: rgba(255, 255, 255, 0.75);

            cursor: pointer;

            transition:
                background 0.2s ease,
                color 0.2s ease,
                transform 0.2s ease;
        }
        
        .control-button:hover {
            background: rgba(255, 255, 255, 0.12);
            color: white;

            transform: scale(1.1);
        }

        .control-button.active-button {
            width: 38px;
            height: 38px;
            background: rgba(255, 255, 255, 0.08);
            color: rgba(255, 255, 255, 0.85);
        }

        .control-button:active {
            transform: scale(0.92);
        }

        .control-button svg {
            width: 25px;
            height: 25px;

            fill: none;
            stroke: currentColor;

            stroke-width: 0.8;
            stroke-linecap: round;
            stroke-linejoin: round;
        }

        .control-button[title="Play"]{
          display: none;
        }

        .control-button[title="Pause"] svg{
          stroke-width: 5;
        }

        #menu{
          font-size: 30px;
        }

      </style>
    </head>


    <canvas id="canvas"></canvas>



    <body>
      <div id="card">
      
        <div class="section">
          <!-- Voltar -->
          <button class="control-button" title="Voltar">
      
            <svg viewBox="0 0 24 24">
              <path d="M11 19L2 12L11 5V19Z"></path>
              <path d="M22 19L13 12L22 5V19Z"></path>
            </svg>
      
          </button>
      
          <div>
      
            <button class="control-button active-button play-button" title="Play">
              <svg viewBox="0 0 24 24">
                <path d="M7 4L20 12L7 20V4Z" fill="currentColor" stroke="none">
                </path>
              </svg>
            </button>
      
            <button class="control-button active-button" title="Pause">
              <svg viewBox="0 0 24 24">
                <path d="M8 5V19"></path>
                <path d="M16 5V19"></path>
              </svg>
            </button>
      
          </div>
      
      
          <!-- Avançar -->
          <button class="control-button" title="Avançar">
      
            <svg viewBox="0 0 24 24">
              <path d="M13 5L22 12L13 19V5Z"></path>
              <path d="M2 5L11 12L2 19V5Z"></path>
            </svg>
      
          </button>

          <!-- Volume -->
          <button class="control-button" title="Som" aria-label="Som">
            <svg viewBox="0 0 24 24">
              <path d="M4 10V14H7L12 18V6L7 10H4Z"></path>
              <path d="M16 9C17.3 10.3 17.3 13.7 16 15"></path>
              <path d="M19 6C21.7 8.7 21.7 15.3 19 18"></path>
            </svg>
          </button>
      
        </div>
      
      
        <button class="control-button" id="menu">
          ⠿
        </button>
      
      
      
      </div>
      
      <script>
            const card = document.querySelector('#card')
            let differenceX = 0, differenceY = 0, startX = 0, startY = 0;

            card.addEventListener('mousedown', mouseDown)

            function mouseDown(e) {
                console.log(card)
                startX = e.clientX
                startY = e.clientY

                document.addEventListener('mousemove', mouseMove)
                document.addEventListener('mouseup', mouseUp)
            }

            function mouseMove(e) {
                differenceX = startX - e.clientX
                differenceY = startY - e.clientY

                startX = e.clientX
                startY = e.clientY

                card.style.top =  (card.offsetTop - differenceY) + 'px'
                card.style.left = (card.offsetLeft - differenceX) + 'px'
            }

            function mouseUp(e) {
                document.removeEventListener('mousemove', mouseMove)
            }
      </script>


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

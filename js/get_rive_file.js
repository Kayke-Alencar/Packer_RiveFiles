// ==================================================
// 1. REFERÊNCIAS AOS ELEMENTOS HTML
// ==================================================

// Campo responsável pela seleção do arquivo .riv
const rivInput = document.querySelector("#rivInput");

// Canvas utilizado na visualização do personagem
const preview = document.querySelector("#preview");


// Botão responsável por iniciar o empacotamento
const baixarBtn = document.querySelector("#baixarBtn");

// Elemento utilizado para exibir mensagens ao usuário
const statusEl = document.querySelector("#status");


// ==================================================
// 2. VARIÁVEIS DO PROJETO
// ==================================================

// Guarda o objeto File do arquivo selecionado
let arquivoAtual = null;

// Guarda o conteúdo do arquivo convertido para Base64
let base64Atual = "";

// Guarda a instância Rive utilizada na visualização
let rivePreview = null;


// ==================================================
// 3. CONVERSÃO DE ARRAYBUFFER PARA BASE64
// ==================================================

function bufferParaBase64(buffer) {

    // divide o ArrayBuffer em octetos agr cada indidice do array é um byte represebtado por um numero de 0 a 255
    const ArrayBytes = new Uint8Array(buffer);

    // String que armazenará os caracteres binários
    let binario = "";

    // Percorre todos os bytes do arquivo
    for (let i = 0; i < ArrayBytes.length; i++) {

        // Converte cada byte em um caractere
        binario += String.fromCharCode(ArrayBytes[i]);
    }

    //  btoa() Codifica a string binária em Base64, 
    //  Base64 evita que bytes do arquivo sejam lidos como comandos ou pontuação 
    // (como aspas ou fim de texto), o que quebraria o código.

    return btoa(binario);
}

// ==================================================
// 5. CARREGAMENTO DO ARQUIVO RIVE
// ==================================================

// Detecta quando o usuário seleciona um arquivo
rivInput.addEventListener("change", async (e) => {

    // Obtém o primeiro arquivo selecionado
    const file = e.target.files[0];
    // Interrompe a execução caso nenhum arquivo tenha sido selecionado
    if (!file) return;



    // Guarda o arquivo selecionado
    arquivoAtual = file;

    // Lê o conteúdo do arquivo como ArrayBuffer (ArrayBuffer trasnforma o arquivo em um grande bloco de bytes sem separação)
    const buffer = await file.arrayBuffer();

    // Converte o conteúdo binário para Base64
    base64Atual = bufferParaBase64(buffer);


    // Remove a instância anterior, caso exista
    if (rivePreview) {
        rivePreview.cleanup();
    }


    // Cria uma nova instância Rive para visualização
    rivePreview = new rive.Rive({

        // Dados binários do arquivo Rive
        buffer,

        // Canvas onde o personagem será desenhado
        canvas: preview,

        // Inicia a animação automaticamente
        autoplay: true,

        // Habilita o data binding automático
        autoBind: true,


        // Executado quando o arquivo termina de carregar
        onLoad: () => {

            // Ajusta a superfície de desenho ao tamanho do canvas
            rivePreview.resizeDrawingSurfaceToCanvas();

            // Identifica e exibe Artboards e State Machines
            renderizarInfo(rivePreview);

            // Libera o botão de empacotamento
            baixarBtn.disabled = false;

            // Informa que o arquivo foi carregado
            statusEl.textContent = "Arquivo lido com sucesso.";
        }
    });

});
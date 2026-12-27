const fs = require("fs");
const path = require("path");

const inputPath = path.resolve("ghost.riv");
const outputPath = path.resolve("RunTimeGhost.html");

console.log("Preparando personagem Rive...");

// 1. Ler o arquivo Rive
if (!fs.existsSync(inputPath)) {
  throw new Error(`Arquivo não encontrado: ${inputPath}`);
}

const riveFile = fs.readFileSync(inputPath);

// 2. Converter para Base64
const base64 = riveFile.toString("base64");

// 3. Criar o HTML
const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Personagem Rive</title>

  <!-- Rive Runtime -->
  <script src="https://unpkg.com/@rive-app/webgl2@latest"></script>

  <style>
    *, *::before, *::after {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html, body {
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: transparent;
    }

    canvas {
      display: block;
      width: 100%;
      height: 100%;
    }
  </style>
</head>
<body>
  <canvas id="canvas"></canvas>

  <script>
    // 4. Recuperar o Base64
    const riveBase64 = "${base64}";

    // 5. Base64 -> Uint8Array (buffer)
    const binary = atob(riveBase64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }

    // 6. Preparar Canvas
    const canvas = document.getElementById("canvas");

    // 7. Inicializar Rive
    const personagem = new rive.Rive({
      buffer: bytes.buffer,
      canvas,
      autoplay: true,
      autoBind: true,
      artboard: "Artboard 1",
      stateMachine: "main",
      onLoad: () => {
        personagem.resizeDrawingSurfaceToCanvas();
        console.log("Personagem carregado!");
      },
      onLoadError: (error) => {
        console.error("Erro ao carregar Rive:", error);
      }
    });

    // 8. Ajustar o Canvas ao redimensionar janela ou elemento
    const handleResize = () => {
      personagem.resizeDrawingSurfaceToCanvas();
    };

    window.addEventListener("resize", handleResize);

    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(handleResize);
      observer.observe(canvas);
    }
  </script>
</body>
</html>
`;

// 9. Salvar HTML
fs.writeFileSync(outputPath, html, "utf8");

console.log(`personagem.html criado com sucesso em: ${outputPath}`);
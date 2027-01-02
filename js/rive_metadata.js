
const artboardSelect = document.querySelector("#artboardSelect");
const machinesList = document.querySelector("#machinesList");



// ==================================================
// 4. IDENTIFICAÇÃO DE ARTBOARDS E STATE MACHINES
// ==================================================
function renderizarInfo(instancia) {

    console.log(artboardSelect)

    // Obtém os nomes dos Artboards disponíveis
    const artboards = instancia.artboardNames || [];
    // Cria uma opção HTML para cada Artboard encontrado
    artboardSelect.innerHTML = artboards.map((nome) => `<option value="${nome}">${nome}</option>`).join("");


    // Obtém os nomes das State Machines disponíveis
    const machines = instancia.stateMachineNames || [];

    // Verifica se o arquivo possui State Machines
    if (machines.length === 0) {
        machinesList.textContent = "Nenhuma state machine encontrada.";
                return;
            }

    // Cria uma checkbox para cada State Machine
    machinesList.innerHTML = machines.map((nome, i) => `
                    <label>
                        <input
                            type="checkbox"
                            class="sm-check"
                            value="${nome}"
                            ${i === 0 ? "checked" : ""}
                        >
                        ${nome}
                    </label>
                `).join("");
        }




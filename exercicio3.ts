import * as readline from "readline";

const leia = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function perguntar(pergunta) {
    return new Promise((resolve) => {
        leia.question(pergunta, resolve);
    });
}

function calcularNiveisConquistados(experiencia) {
    return Math.floor(experiencia / 100);
}

function calcularExperienciaRestante(experiencia) {
    return experiencia % 100;
}

function calcularNovoNivel(nivelAtual, niveis) {
    return nivelAtual + niveis;
}

function calcularNovaVida(vidaAtual, niveis) {
    return vidaAtual + (niveis * 20);
}

function calcularNovaForca(forcaAtual, niveis) {
    return forcaAtual + (niveis * 5);
}

function exibirFicha(nome, nivel, experiencia, vida, forca, niveis) {
    console.log("\n===== FICHA ATUALIZADA =====");
    console.log("Nome:", nome);
    console.log("Nível:", nivel);
    console.log("Experiência:", experiencia + " / 100");
    console.log("Vida:", vida);
    console.log("Força:", forca);
    console.log("Níveis conquistados:", niveis);
}

async function main() {

    const nome = await perguntar("Nome do personagem: ");
    const nivelAtual = Number(await perguntar("Nível atual: "));
    const experienciaAtual = Number(await perguntar("Experiência atual: "));
    const vidaAtual = Number(await perguntar("Pontos de vida atuais: "));
    const forcaAtual = Number(await perguntar("Pontos de força atuais: "));
    const experienciaRecebida = Number(await perguntar("Experiência recebida: "));

    if (experienciaRecebida < 0) {
        console.log("A experiência recebida não pode ser negativa.");
        leia.close();
        return;
    }

    const niveisConquistados =
        calcularNiveisConquistados(experienciaRecebida);

    const experienciaRestante =
        calcularExperienciaRestante(experienciaRecebida);

    const novoNivel =
        calcularNovoNivel(nivelAtual, niveisConquistados);

    const novaVida =
        calcularNovaVida(vidaAtual, niveisConquistados);

    const novaForca =
        calcularNovaForca(forcaAtual, niveisConquistados);

    exibirFicha(
        nome,
        novoNivel,
        experienciaRestante,
        novaVida,
        novaForca,
        niveisConquistados
    );

    leia.close();
}

main();
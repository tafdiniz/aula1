import * read as readline from "readline";

const leia = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function perguntar(pergunta) {
    return new Promise((resolve) => {
        rl.question(pergunta, resolve);
    });
}

// Calcula os pontos da equipe
function calcularPontos(vitorias, empates) {
    return (vitorias * 3) + empates;
}

// Calcula o saldo de gols
function calcularSaldo(golsMarcados, golsSofridos) {
    return golsMarcados - golsSofridos;
}

// Define a situação da equipe
function verificarSituacao(pontos) {
    if (pontos >= 10) {
        return "Classificada";
    } else if (pontos >= 6) {
        return "Ainda tem chances";
    } else {
        return "Eliminada";
    }
}

// Encontra a equipe com mais pontos
function encontrarMelhorPontuacao(equipes) {
    let melhor = equipes[0];

    for (let equipe of equipes) {
        if (equipe.pontos > melhor.pontos) {
            melhor = equipe;
        }
        // Em caso de empate, ganha quem tem melhor saldo
        else if (
            equipe.pontos === melhor.pontos &&
            equipe.saldo > melhor.saldo
        ) {
            melhor = equipe;
        }
    }

    return melhor;
}

// Encontra a equipe com melhor saldo
function encontrarMelhorSaldo(equipes) {
    let melhor = equipes[0];

    for (let equipe of equipes) {
        if (equipe.saldo > melhor.saldo) {
            melhor = equipe;
        }
    }

    return melhor;
}

// Encontra a equipe que marcou mais gols
function encontrarMaisGols(equipes) {
    let melhor = equipes[0];

    for (let equipe of equipes) {
        if (equipe.golsMarcados > melhor.golsMarcados) {
            melhor = equipe;
        }
    }

    return melhor;
}

// Exibe a tabela
function exibirTabela(equipes) {

    console.log("\n==============================================");
    console.log("              TABELA DO CAMPEONATO");
    console.log("==============================================");

    console.log(
        "Equipe".padEnd(15) +
        "Pontos".padEnd(10) +
        "Saldo".padEnd(10) +
        "Situação"
    );

    console.log("----------------------------------------------");

    for (let equipe of equipes) {
        console.log(
            equipe.nome.padEnd(15) +
            String(equipe.pontos).padEnd(10) +
            String(equipe.saldo).padEnd(10) +
            equipe.situacao
        );
    }

    console.log("==============================================");
}

// Programa principal
async function main() {

    let equipes = [];

    // Cadastro das 4 equipes
    for (let i = 0; i < 4; i++) {

        console.log("\n===== EQUIPE " + (i + 1) + " =====");

        const nome = await perguntar("Nome da equipe: ");

        const vitorias = Number(
            await perguntar("Número de vitórias: ")
        );

        const empates = Number(
            await perguntar("Número de empates: ")
        );

        const derrotas = Number(
            await perguntar("Número de derrotas: ")
        );

        const golsMarcados = Number(
            await perguntar("Gols marcados: ")
        );

        const golsSofridos = Number(
            await perguntar("Gols sofridos: ")
        );

        // Calculando os dados
        const pontos = calcularPontos(vitorias, empates);

        const saldo = calcularSaldo(
            golsMarcados,
            golsSofridos
        );

        const situacao = verificarSituacao(pontos);

        // Criando a equipe
        const equipe = {
            nome: nome,
            vitorias: vitorias,
            empates: empates,
            derrotas: derrotas,
            golsMarcados: golsMarcados,
            golsSofridos: golsSofridos,
            pontos: pontos,
            saldo: saldo,
            situacao: situacao
        };

        equipes.push(equipe);
    }

    // Mostra a tabela
    exibirTabela(equipes);

    // Encontra os destaques
    const melhorEquipe = encontrarMelhorPontuacao(equipes);
    const melhorSaldo = encontrarMelhorSaldo(equipes);
    const maisGols = encontrarMaisGols(equipes);

    // Exibe os destaques
    console.log("\n========== DESTAQUES DO CAMPEONATO ==========");

    console.log(
        "Melhor equipe: " +
        melhorEquipe.nome +
        " (" +
        melhorEquipe.pontos +
        " pontos)"
    );

    console.log(
        "Melhor saldo: " +
        melhorSaldo.nome +
        " (" +
        melhorSaldo.saldo +
        ")"
    );

    console.log(
        "Mais gols marcados: " +
        maisGols.nome +
        " (" +
        maisGols.golsMarcados +
        ")"
    );

    console.log("=============================================");

    rl.close();
}

main();
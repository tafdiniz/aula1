import * read as readline from "readline";

const leia = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function perguntar(pergunta) {
    return new Promise((resolve) => {
        leia.question(pergunta, resolve);
    });
}

function calcularPontos(vitorias, empates) {
    return (vitorias * 3) + empates;
}

function calcularSaldo(golsMarcados, golsSofridos) {
    return golsMarcados - golsSofridos;
}

function verificarSituacao(pontos) {
    if (pontos >= 10) {
        return "Classificada";
    } else if (pontos >= 6) {
        return "Ainda tem chances";
    } else {
        return "Eliminada";
    }
}

function encontrarMelhorPontuacao(equipes) {
    let melhor = equipes[0];

    for (let equipe of equipes) {
        if (equipe.pontos > melhor.pontos) {
            melhor = equipe;
        }
        else if (
            equipe.pontos === melhor.pontos &&
            equipe.saldo > melhor.saldo
        ) {
            melhor = equipe;
        }
    }

    return melhor;
}

function encontrarMelhorSaldo(equipes) {
    let melhor = equipes[0];

    for (let equipe of equipes) {
        if (equipe.saldo > melhor.saldo) {
            melhor = equipe;
        }
    }

    return melhor;
}

function encontrarMaisGols(equipes) {
    let melhor = equipes[0];

    for (let equipe of equipes) {
        if (equipe.golsMarcados > melhor.golsMarcados) {
            melhor = equipe;
        }
    }

    return melhor;
}

function exibirTabela(equipes) {

    console.log("\n======== TABELA DO CAMPEONATO ========");

    console.log(
        "Equipe".padEnd(15) +
        "Pontos".padEnd(10) +
        "Saldo".padEnd(10) +
        "Situação"
    );

    for (let equipe of equipes) {
        console.log(
            equipe.nome.padEnd(15) +
            String(equipe.pontos).padEnd(10) +
            String(equipe.saldo).padEnd(10) +
            equipe.situacao
        );
    }

}

async function main() {

    let equipes = [];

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

        const pontos = calcularPontos(vitorias, empates);

        const saldo = calcularSaldo(
            golsMarcados,
            golsSofridos
        );

        const situacao = verificarSituacao(pontos);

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

    exibirTabela(equipes);

    const melhorEquipe = encontrarMelhorPontuacao(equipes);
    const melhorSaldo = encontrarMelhorSaldo(equipes);
    const maisGols = encontrarMaisGols(equipes);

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
    
    leia.close();
}

main();
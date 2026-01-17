const transacoes = [];

function adicionarTransacao(descricao, valor, tipo) {

    // 1. validar tipo 
    if (tipo !== "entrada" && tipo !== "saida") {
        console.log("Tipo inválido. Use 'entrada' ou 'saida'.")
        return;
    }

    // 2. validar valor
    if (valor <= 0) {
        console.log("Valor deve ser positivo.")
    }

    //3. Gerar ID automatico
    const id = transacoes.length + 1;

    //4. Criar objeto transação
    const novaTransacao = {
        id: id,
        descricao: descricao,
        valor: valor,
        tipo: tipo
    };

    //5. Salva no sistema
    transacoes.push(novaTransacao);

    console.log("Transação adicionada com sucesso");
}

// Listar Transacoes 
function listarTransacoes() {

    if (transacoes.length === 0) {
        console.log("Nenhuma transação cadastrada.");
        return;
    }

    console.log("=== LISTA DE TRANSAÇÕES ===");
    
    for (let transacao of transacoes) {

        const sinal = transacao.tipo === "entrada" ? "+" : "-";

        console.log(
            `[${transacao.id}] ${transacao.descricao} ${sinal}${transacao.valor}`
        );
    }
}

// 👇 TESTES FICAM AQUI DENTRO DO ARQUIVO
adicionarTransacao("Salário", 2500, "entrada");
adicionarTransacao("Aluguel", 1200, "saida");

listarTransacoes();

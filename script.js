const btn = document.getElementById("btn");
const lista = document.getElementById("lista");

const saldo = document.getElementById("saldo");
const entradas = document.getElementById("entradas");
const saidas = document.getElementById("saidas");

let transacoes = JSON.parse(localStorage.getItem("transacoes")) || [];

function salvarDados() {
    localStorage.setItem("transacoes", JSON.stringify(transacoes));
}

function removerTransacao(indice) {
    transacoes.splice(indice, 1);

    salvarDados();

    atualizarTela();
}

function atualizarTela() {

    lista.innerHTML = "";

    let total = 0;
    let totalEntradas = 0;
    let totalSaidas = 0;

    transacoes.forEach((item, indice) => {

        if (item.tipo === "entrada") {
            total += item.valor;
            totalEntradas += item.valor;
        } else {
            total -= item.valor;
            totalSaidas += item.valor;
        }

        const div = document.createElement("div");

        div.classList.add("item");
        div.classList.add(item.tipo);

        div.innerHTML = `
            <span>${item.descricao}</span>

            <div>
                <span>R$ ${item.valor}</span>
                <button onclick="removerTransacao(${indice})">❌</button>
            </div>
        `;

        lista.appendChild(div);
    });

    entradas.innerText = `R$ ${totalEntradas}`;
    saidas.innerText = `R$ ${totalSaidas}`;
    saldo.innerText = `R$ ${total}`;
}

btn.addEventListener("click", () => {

    const descricao = document.getElementById("descricao").value;
    const valor = Number(document.getElementById("valor").value);
    const tipo = document.getElementById("tipo").value;

    if (descricao === "" || valor === 0) {
        alert("Preencha todos os campos");
        return;
    }

    const transacao = {
        descricao,
        valor,
        tipo
    };

    transacoes.push(transacao);

    salvarDados();

    atualizarTela();

    document.getElementById("descricao").value = "";
    document.getElementById("valor").value = "";
});

atualizarTela();
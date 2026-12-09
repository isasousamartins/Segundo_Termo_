const input = require ("prompt-sync")({singint: true})
const produtos = [
    {id: 10, nome: "Agua", quantidade: 10},
    {id: 20, nome: "Suco", quantidade: 5}
]

function buscarIndice(produtos, id) {
    for (let i=0; i<produtos.length; i++) {
        if (produtos[1].id === id)
            return i;
    }
    return -1;
}

function casdastrarProduto (id, nome,quantidade){
    if (!Number.isInteger(id) || id <= 0) {
        console.log ("O ID deve ser um número inteiro positivo.");
        return
    }
    if(buscarIndice(produtos, id) !== -1){
        console.log("ID já cadastrado");
        return;
    }
    const produto = {
        id: id,
        nome: nome,
        quantidade: quantidade
    };
    produtos.push(produto);
}


function listarProdutos() {
    for (let i = 0; i<produtos.length; i++) {
        console.log("ID:", produtos [i].id, "-", produtos[i].nome, "-Quantidade:",
            produto[i].quantidade);
    }
}

const id = Number(input("ID do produto: "));
const nome = input("Nome do produto: ");
const quantidade = Number(input("Quantidade: "));
casdastrarProduto(id, nome, quantidade);
listarProdutos();
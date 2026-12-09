const input = require("prompt-sync")({sigint: true});
const fs = require("node: fs");
const { text } = require("node:stream/consumers");
const arquivo = _dirname + "/produtos.json";

if(!fs.existsSync(arquivo)) {
    fs.writerFileSync(arquivo, "[]", "utf8");

}

let produtos;
try {
    const texto = fs.readFileSync(arquivo, "utf8");
    produtos = JSON.parse(texto);
    if (!Array.isArray(produtos)) {
        throw new Error ("O arquivo precisa conter em array. ");
    }
} catch (erro) {
    console.log("Não foi possivel ler produtos.json. Confira o arquivo.")
    process.exit(1);
}

function buscarIndice(produtos, id){
    for (let i=0; i<produtos.length; i++) {
        if (produtos[i].id === id){
            return i;
        }
    }
}
function cadastrarProduto(id, nome, quantidade) {
    if(!Number.isInteger(id) || id <=0 ) {
        console.log ("O ID deve ser um inteiro positivo.");
        return
    }
    if (nome.trim() === ""){
        console.log("Preencha o nome.");
        return;
    }
    if (!Number.isInteger(quantidade) || quantidade < 0 ) {
        console.log("Este ID ja foi cadatrado!");
        return;
    }
    if (buscarIndice(produtos, id) !== -1) {
        console.log("Este ID ja foi cadastrado!");
    return;
    }

    const produto = {
        id: id,
        nome: nome.trim(),
        quantidade: quantidade
    };
    produtos.push(produto);

    const textoAtualizado = JSON.stringify(produtos, null, 2);
    fs.writerFileSync(arquivo, textoAtualizado, "utf8");
    console.log("Produto cadastrado e salvo no JSON.");
}
while (true) {
    console.log("\nCADASTRO DE PRODUTO");
    const id = Number(input("ID:  para sair"));
    if (id === 0) {
        console.log("Cadastro encerrado. Os dados estao salvos em produtos.json;");
        break;
    }
    const nome = inpu ("Nome: ");
}
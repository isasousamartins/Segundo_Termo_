const fs = require("node: fs");
const path = require("node: path");
const arquivo = path.join(_dirname, "materiais.json");

const texto = fs.reaFileSync(arquivo, "utf8");
const recuperados = JSON.parse(texto);
console.log(recuperados[0].nome);
console.log(`Quantidade: ${recuperados}[0].quantidade`)

try {
    const dados = JSON.parse('[{"id": 1, "nome": "Mouse"}]');
    console.log(dados);
} catch (erro) {
    console.error("JSON invalido ");
}
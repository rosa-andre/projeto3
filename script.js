// 1. Criar a lista com os 4 filmes escolhidos
let filmes = ["Mentalista", "Notebook", "Ted Lasso", "Harry Potter"];

// 2. Pedir um novo filme ao utilizador e adicionar com .push()
let novoFilme = prompt("Escreve o nome de mais um filme favorito:");
if (novoFilme) {
    filmes.push(novoFilme);
}

// Função para mostrar a lista e o total no ecrã
function mostrarLista() {
    document.getElementById("resultado").innerHTML =
        "<p><strong>Lista:</strong> " + filmes.join(", ") + "</p>" +
        "<p class='total'>Total de filmes (.length): " + filmes.length + "</p>";
}

// 3. Função para remover o último filme com .pop()
function removerUltimo() {
    if (filmes.length > 0) {
        let removido = filmes.pop();
        alert("Filme removido com .pop(): " + removido);
        mostrarLista();
    } else {
        alert("A lista já está vazia!");
    }
}

// Mostrar os dados assim que a página abre
mostrarLista();
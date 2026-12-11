function adicionarTarefa() {

    //recebe valor do input do usuário
    const inputTarefa = document.getElementById("inputTarefa") // pegar o input
    let tarefa = inputTarefa.value.trim() // pegar o valor do input
    const mensagem = document.getElementById("mensagem") // pegar a div de mensagem

    if (tarefa === "") {
        //mensagem de erro caso o input esteja vazio
        let mensagemErro = "Por favor, digite uma tarefa!" // variável para armazenar a mensagem de erro
        mensagem.textContent = mensagemErro // exibe a mensagem de erro na tela
        mensagem.style.color = "#A34743"
    } else {
        //mensagem de tarefa adicionada com sucesso
    let mensagemSucesso = "Tarefa adicionada com sucesso!" // variável para armazenar a mensagem de sucesso
    mensagem.textContent = mensagemSucesso // exibe a mensagem de sucesso na tela
    mensagem.style.color = "#28A745"

    //cria novo item (li) e insere na (lista ul)
    const listaTarefas = document.getElementById("listaTarefas") // pegar a lista de tarefas (ul ou tabela)
    let novaTarefa = document.createElement("li") // cria um novo elemento li (linha)
    novaTarefa.textContent = tarefa // adiciona o valor do input como conteúdo do novo elemento li
    listaTarefas.appendChild(novaTarefa) // adiciona o novo elemento li como filho da lista de tarefas
    }

    //limpa o input do usuário
    inputTarefa.value = ""

}
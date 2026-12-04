var tarefas = [];

var filtro = "todas";

var guardado = localStorage.getItem("tarefas");
if (guardado != null) {
    tarefas = JSON.parse(guardado);
}

function salvar() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function adicionar() {
    var titulo = document.getElementById("titulo").value;
    var data = document.getElementById("data").value;
    var prioridade = document.getElementById("prioridade").value;
    var erro = document.getElementById("erro");

    var hoje = new Date().toLocaleDateString("sv-SE");

    if (titulo.trim().length < 3) {
        erro.textContent = "Digite pelo menos 3 letras.";
        return;
    }
    if (data == "") {
        erro.textContent = "Escolha uma data.";
        return;
    }
    if (data < hoje) {
        erro.textContent = "A data não pode ser antes de hoje.";
        return;
    }

    erro.textContent = "";

    tarefas.push({
        titulo: titulo.trim(),
        data: data,
        prioridade: prioridade,
        feita: false
    });

    document.getElementById("titulo").value = "";
    document.getElementById("data").value = "";
    document.getElementById("prioridade").value = "media";

    salvar();
    mostrar();
}

function concluir(numero) {
    tarefas[numero].feita = !tarefas[numero].feita;
    salvar();
    mostrar();
}

function excluir(numero) {
    if (confirm("Quer excluir esta tarefa?")) {
        var novaLista = [];
        for (var i = 0; i < tarefas.length; i++) {
            if (i != numero) {
                novaLista.push(tarefas[i]);
            }
        }
        tarefas = novaLista;

        salvar();
        mostrar();
    }
}

function filtrar(tipo) {
    filtro = tipo;
    mostrar();
}

function mostrar() {
    var lista = document.getElementById("lista");
    var feitas = 0;
    var aparecendo = 0;

    var html = "";

    for (var i = 0; i < tarefas.length; i++) {
        if (tarefas[i].feita) {
            feitas++;
        }

        var aparece = true;
        if (filtro == "pendentes" && tarefas[i].feita) {
            aparece = false;
        }
        if (filtro == "concluidas" && !tarefas[i].feita) {
            aparece = false;
        }

        if (aparece) {
            aparecendo++;

            var nomePrioridade = "Média";
            if (tarefas[i].prioridade == "alta") {
                nomePrioridade = "Alta";
            }
            if (tarefas[i].prioridade == "baixa") {
                nomePrioridade = "Baixa";
            }

            var classe = "";
            if (tarefas[i].feita) {
                classe = "feita";
            }

            html = html +
                '<li class="' + classe + '">' +
                '<span class="texto">' + tarefas[i].titulo + ' - ' + tarefas[i].data + '</span>' +
                '<span class="prioridade ' + tarefas[i].prioridade + '">' + nomePrioridade + '</span>' +
                '<button onclick="concluir(' + i + ')">✓</button>' +
                '<button onclick="excluir(' + i + ')">✕</button>' +
                '</li>';
        }
    }

    if (aparecendo == 0) {
        html = '<li class="vazio">Nenhuma tarefa por aqui.</li>';
    }

    lista.innerHTML = html;

    document.getElementById("total").textContent = tarefas.length;
    document.getElementById("concluidas").textContent = feitas;
    document.getElementById("pendentes").textContent = tarefas.length - feitas;

    document.getElementById("filtro-todas").className = "";
    document.getElementById("filtro-pendentes").className = "";
    document.getElementById("filtro-concluidas").className = "";
    document.getElementById("filtro-" + filtro).className = "ativo";
}

mostrar();
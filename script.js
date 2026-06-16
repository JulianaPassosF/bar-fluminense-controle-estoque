// Lista principal de produtos.
// Primeiro o sistema tenta buscar dados salvos no navegador.
// Se não encontrar, usa uma lista inicial de exemplo.
let produtos = [];

function iniciarSistema() {
    let dadosSalvos = localStorage.getItem("produtosBarFluminenseBootstrap");

    if (dadosSalvos) {
        produtos = JSON.parse(dadosSalvos);
    } else {
        produtos = [
            { nome: "Lata Brahma 473ML", categoria: "Cerveja", quantidade: 32, minimo: 10 },
            { nome: "Lata Corona 473ML", categoria: "Cerveja", quantidade: 18, minimo: 8 },
            { nome: "Lata Budweiser 473ML", categoria: "Cerveja", quantidade: 25, minimo: 10 },
            { nome: "Lata Skol 473ML", categoria: "Cerveja", quantidade: 9, minimo: 10 },
            { nome: "Brahma 1L", categoria: "Cerveja", quantidade: 14, minimo: 6 },
            { nome: "Budweiser 1L", categoria: "Cerveja", quantidade: 10, minimo: 6 },
            { nome: "Longneck Corona", categoria: "Cerveja", quantidade: 20, minimo: 10 },
            { nome: "Longneck Spaten", categoria: "Cerveja", quantidade: 15, minimo: 10 },
            { nome: "Coca-Cola 2L", categoria: "Refrigerante", quantidade: 16, minimo: 8 },
            { nome: "UAI Laranja 2L", categoria: "Refrigerante", quantidade: 7, minimo: 8 },
            { nome: "UAI Uva 2L", categoria: "Refrigerante", quantidade: 8, minimo: 8 },
            { nome: "UAI Guaraná 2L", categoria: "Refrigerante", quantidade: 12, minimo: 8 },
            { nome: "UAI Cola 2L", categoria: "Refrigerante", quantidade: 6, minimo: 8 },
            { nome: "Lata Coca Cola", categoria: "Refrigerante", quantidade: 22, minimo: 10 },
            { nome: "Lata Fanta Laranja", categoria: "Refrigerante", quantidade: 13, minimo: 10 },
            { nome: "Lata Fanta Uva", categoria: "Refrigerante", quantidade: 11, minimo: 10 },
            { nome: "Juninho Guaraná", categoria: "Refrigerante", quantidade: 30, minimo: 12 },
            { nome: "Juninho Uva", categoria: "Refrigerante", quantidade: 28, minimo: 12 },
            { nome: "Juninho Laranja", categoria: "Refrigerante", quantidade: 26, minimo: 12 },
            { nome: "Manda Brasa", categoria: "Cachaça", quantidade: 5, minimo: 4 },
            { nome: "Flor do Brasil", categoria: "Cachaça", quantidade: 4, minimo: 4 },
            { nome: "Dreher", categoria: "Destilado", quantidade: 3, minimo: 4 },
            { nome: "Campari", categoria: "Destilado", quantidade: 0, minimo: 3 }
        ];

        salvarNoNavegador();
    }

    mostrarCadastro();
    atualizarTabela();
    carregarProdutosNoSelect();
}

function salvarNoNavegador() {
    localStorage.setItem("produtosBarFluminenseBootstrap", JSON.stringify(produtos));
}

function mostrarCadastro() {
    document.getElementById("cadastro").style.display = "block";
    document.getElementById("estoque").style.display = "none";
    document.getElementById("movimentacao").style.display = "none";
}

function mostrarEstoque() {
    document.getElementById("cadastro").style.display = "none";
    document.getElementById("estoque").style.display = "block";
    document.getElementById("movimentacao").style.display = "none";

    atualizarTabela();
}

function mostrarMovimentacao() {
    document.getElementById("cadastro").style.display = "none";
    document.getElementById("estoque").style.display = "none";
    document.getElementById("movimentacao").style.display = "block";

    carregarProdutosNoSelect();
}

function salvarProduto() {
    let indiceEdicao = document.getElementById("indiceEdicao").value;
    let nome = document.getElementById("nome").value.trim();
    let categoria = document.getElementById("categoria").value;
    let quantidade = Number(document.getElementById("quantidade").value);
    let minimo = Number(document.getElementById("minimo").value);

    if (nome === "") {
        mostrarMensagem("Informe o nome do produto.", "danger");
        return;
    }

    if (categoria === "") {
        mostrarMensagem("Selecione uma categoria.", "danger");
        return;
    }

    if (isNaN(quantidade) || quantidade < 0) {
        mostrarMensagem("Informe uma quantidade válida.", "danger");
        return;
    }

    if (isNaN(minimo) || minimo < 0) {
        mostrarMensagem("Informe um estoque mínimo válido.", "danger");
        return;
    }

    let produto = {
        nome: nome,
        categoria: categoria,
        quantidade: quantidade,
        minimo: minimo
    };

    if (indiceEdicao === "") {
        produtos.push(produto);
        mostrarMensagem("Produto cadastrado com sucesso!", "success");
    } else {
        produtos[indiceEdicao] = produto;
        mostrarMensagem("Produto editado com sucesso!", "success");
    }

    salvarNoNavegador();
    limparCampos();
    atualizarTabela();
    carregarProdutosNoSelect();
}

function editarProduto(indice) {
    mostrarCadastro();

    document.getElementById("indiceEdicao").value = indice;
    document.getElementById("nome").value = produtos[indice].nome;
    document.getElementById("categoria").value = produtos[indice].categoria;
    document.getElementById("quantidade").value = produtos[indice].quantidade;
    document.getElementById("minimo").value = produtos[indice].minimo;

    mostrarMensagem("Altere as informações e clique em Salvar Produto.", "warning");
}

function excluirProduto(indice) {
    let confirmar = confirm("Deseja realmente excluir este produto?");

    if (confirmar) {
        produtos.splice(indice, 1);

        salvarNoNavegador();
        atualizarTabela();
        carregarProdutosNoSelect();

        mostrarMensagem("Produto excluído com sucesso!", "success");
    }
}

function limparCampos() {
    document.getElementById("indiceEdicao").value = "";
    document.getElementById("nome").value = "";
    document.getElementById("categoria").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("minimo").value = "";
}

function atualizarTabela() {
    let tabela = document.getElementById("tabelaProdutos");
    tabela.innerHTML = "";

    if (produtos.length === 0) {
        tabela.innerHTML = `
            <tr>
                <td colspan="5" class="text-center">Nenhum produto cadastrado.</td>
            </tr>
        `;
        return;
    }

    for (let i = 0; i < produtos.length; i++) {
        let status = "Normal";
        let classeStatus = "status-normal";

        if (produtos[i].quantidade <= produtos[i].minimo) {
            status = "Estoque baixo";
            classeStatus = "status-baixo";
        }

        tabela.innerHTML += `
            <tr>
                <td>${produtos[i].nome}</td>
                <td>${produtos[i].categoria}</td>
                <td>${produtos[i].quantidade}</td>
                <td class="${classeStatus}">${status}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editarProduto(${i})">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="excluirProduto(${i})">Excluir</button>
                </td>
            </tr>
        `;
    }
}

function carregarProdutosNoSelect() {
    let select = document.getElementById("produtoMovimento");
    select.innerHTML = "";

    if (produtos.length === 0) {
        select.innerHTML = `<option value="">Nenhum produto cadastrado</option>`;
        return;
    }

    for (let i = 0; i < produtos.length; i++) {
        select.innerHTML += `
            <option value="${i}">
                ${produtos[i].nome} - Estoque: ${produtos[i].quantidade}
            </option>
        `;
    }
}

function registrarMovimento() {
    let indice = document.getElementById("produtoMovimento").value;
    let tipo = document.getElementById("tipoMovimento").value;
    let quantidade = Number(document.getElementById("quantidadeMovimento").value);

    if (indice === "") {
        mostrarMensagem("Selecione um produto.", "danger");
        return;
    }

    if (isNaN(quantidade) || quantidade <= 0) {
        mostrarMensagem("Informe uma quantidade válida.", "danger");
        return;
    }

    if (tipo === "compra") {
        produtos[indice].quantidade = produtos[indice].quantidade + quantidade;
        mostrarMensagem("Compra registrada com sucesso!", "success");
    } else {
        if (quantidade > produtos[indice].quantidade) {
            mostrarMensagem("Não é possível vender mais do que existe em estoque.", "danger");
            return;
        }

        produtos[indice].quantidade = produtos[indice].quantidade - quantidade;
        mostrarMensagem("Venda registrada com sucesso!", "success");
    }

    salvarNoNavegador();
    atualizarTabela();
    carregarProdutosNoSelect();

    document.getElementById("quantidadeMovimento").value = "";
}

function mostrarMensagem(texto, tipo) {
    let mensagem = document.getElementById("mensagem");

    mensagem.className = "alert mt-3 alert-" + tipo;
    mensagem.innerHTML = texto;
    mensagem.classList.remove("d-none");
}

iniciarSistema();

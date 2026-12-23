var CONFIG;
var setores = [];
var modalSetor;

function mensagemErro(xhr, padrao) {
    const mensagem = xhr && xhr.responseJSON && xhr.responseJSON.message;
    alert(mensagem || padrao || "Não foi possível concluir a operação.");
}

function carregarSetores() {
    $("#tabelaSetores").html("<tr><td colspan='3' class='empty-state'>Carregando setores...</td></tr>");
    $.ajax({
        method: "GET",
        url: CONFIG.URL_API + "/setores",
        success: (resultado) => {
            setores = Array.isArray(resultado) ? resultado : (resultado && resultado.data) || [];
            renderizarSetores();
        },
        error: (xhr) => {
            setores = [];
            $("#tabelaSetores").html("<tr><td colspan='3' class='empty-state'>Não foi possível carregar os setores. Verifique a conexão com a API.</td></tr>");
            mensagemErro(xhr, "Falha ao consultar os setores.");
        }
    });
}

function renderizarSetores() {
    const $tabela = $("#tabelaSetores").empty();
    if (!setores.length) {
        $tabela.append("<tr><td colspan='3' class='empty-state'>Nenhum setor cadastrado. Clique em ‘Novo setor’ para começar.</td></tr>");
    } else {
        setores.forEach((setor) => {
            const $linha = $("<tr>");
            $("<td>").text(setor.id).appendTo($linha);
            $("<td>").text(setor.descricao).appendTo($linha);
            const $acoes = $("<td>");
            $("<button>", { type: "button", class: "btn btn-sm btn-primary", title: "Editar", html: "<i class='fa fa-edit'></i>" })
                .on("click", () => editarSetor(setor.id)).appendTo($acoes);
            $("<button>", { type: "button", class: "btn btn-sm btn-danger", title: "Excluir", html: "<i class='fa fa-trash'></i>" })
                .on("click", () => excluirSetor(setor.id)).appendTo($acoes);
            $linha.append($acoes);
            $tabela.append($linha);
        });
    }
    $("#sTotalSetores").text(setores.length);
}

function novoSetor() {
    $("#modalSetorTitulo").text("Novo setor");
    $("#idSetorEditar").val("");
    $("#iDescricaoSetor").val("");
    modalSetor.show();
    setTimeout(() => $("#iDescricaoSetor").trigger("focus"), 150);
}

function editarSetor(id) {
    const setor = setores.find(item => String(item.id) === String(id));
    if (!setor) return;
    $("#modalSetorTitulo").text("Editar setor");
    $("#idSetorEditar").val(setor.id);
    $("#iDescricaoSetor").val(setor.descricao);
    modalSetor.show();
    setTimeout(() => $("#iDescricaoSetor").trigger("focus"), 150);
}

function salvarSetor() {
    const id = $("#idSetorEditar").val();
    const descricao = String($("#iDescricaoSetor").val() || "").trim();
    if (!descricao) {
        alert("A descrição do setor é obrigatória.");
        $("#iDescricaoSetor").trigger("focus");
        return;
    }
    const $botao = $("#bSalvarSetor").prop("disabled", true);
    $.ajax({
        method: id ? "PUT" : "POST",
        url: CONFIG.URL_API + "/setores" + (id ? "/" + id : ""),
        data: { descricao },
        success: (resultado) => {
            if (resultado && (resultado.id || resultado.success)) {
                alert(id ? "Setor alterado com sucesso!" : "Setor cadastrado com sucesso!");
                modalSetor.hide();
                carregarSetores();
            } else {
                alert("A API não confirmou a gravação do setor.");
            }
        },
        error: (xhr) => mensagemErro(xhr, "Não foi possível salvar o setor."),
        complete: () => $botao.prop("disabled", false)
    });
}

function excluirSetor(id) {
    const setor = setores.find(item => String(item.id) === String(id));
    if (!setor || !confirm("Deseja realmente excluir o setor ‘" + setor.descricao + "’?")) return;
    $.ajax({
        method: "DELETE",
        url: CONFIG.URL_API + "/setores/" + id,
        success: (resultado) => {
            if (resultado && resultado.success) {
                alert("Setor excluído com sucesso!");
                carregarSetores();
            } else {
                alert("A API não confirmou a exclusão do setor.");
            }
        },
        error: (xhr) => mensagemErro(xhr, "Não foi possível excluir o setor.")
    });
}

$(async () => {
    document.documentElement.dataset.theme = localStorage.getItem("sistema-vendas-theme") === "dark" ? "dark" : "light";
    const zoomKey = "sistema-vendas-zoom";
    const niveisZoom = [90, 100, 110, 120, 130, 140];
    let zoomAtual = Number(localStorage.getItem(zoomKey)) || 100;
    if (!niveisZoom.includes(zoomAtual)) zoomAtual = 100;
    const aplicarZoom = () => {
        document.body.style.zoom = zoomAtual + "%";
        $("#bZoomReset").text(zoomAtual + "%");
        $("#bZoomMenos").prop("disabled", zoomAtual === niveisZoom[0]);
        $("#bZoomMais").prop("disabled", zoomAtual === niveisZoom[niveisZoom.length - 1]);
        localStorage.setItem(zoomKey, String(zoomAtual));
    };
    $("#bZoomMenos").on("click", () => { zoomAtual = niveisZoom[Math.max(0, niveisZoom.indexOf(zoomAtual) - 1)]; aplicarZoom(); });
    $("#bZoomMais").on("click", () => { zoomAtual = niveisZoom[Math.min(niveisZoom.length - 1, niveisZoom.indexOf(zoomAtual) + 1)]; aplicarZoom(); });
    $("#bZoomReset").on("click", () => { zoomAtual = 100; aplicarZoom(); });
    aplicarZoom();

    $("#bFechar").on("click", () => window.electronAPI.fecharTelaAtual());
    $("#bNovoSetor").on("click", novoSetor);
    $("#bSalvarSetor").on("click", salvarSetor);
    $("#iDescricaoSetor").on("keydown", (event) => { if (event.key === "Enter") salvarSetor(); });
    modalSetor = new bootstrap.Modal(document.getElementById("modalSetor"));

    try {
        const resposta = await fetch("../js/config.json");
        if (!resposta.ok) throw new Error("Falha ao carregar config.json");
        CONFIG = await resposta.json();
        carregarSetores();
    } catch (error) {
        console.error(error);
        $("#tabelaSetores").html("<tr><td colspan='3' class='empty-state'>Não foi possível carregar a configuração da API.</td></tr>");
        alert("Não foi possível carregar a configuração de conexão com a API.");
    }
});

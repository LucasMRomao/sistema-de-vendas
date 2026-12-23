var CONFIG;

var setores = null;
var produtos = null;
var contPaginas = 0;
var paginaAtual = 0;

function excluir(i){
    if(confirm("Deseja realmente excluir o produto " + produtos[i].descricao + "?")){
        $.ajax({
            method: "DELETE",
            url: CONFIG.URL_API + "/produtos/" + produtos[i].id,
            success: (result) => {
                if(result){
                    alert("Produto excluído com sucesso!");
                    getProdutos();
                }
            }
        });
    }
}

function editar(i){
    $("#modalEditarProdutoTitulo").text("Editar produto");

    let produto = produtos[i];
    $("#idProdutoEditar").val(produto.id);
    $("#iDescricaoEditar").val(produto.descricao);
    $("#iCustoEditar").val(produto.preco_custo);
    $("#iVendaEditar").val(produto.preco_venda);
    $("#iLucroEditar").val(produto.porcentagem_lucro);
    $("#iEstoqueEditar").val(produto.quantidade_estoque);
    $("#iSetorEditar").val(produto.id_setor);
}

function carregarSetores(){
    $("#sSetorEditar").html("<option value='0'>Selecione um setor</option>");
    $("#iBuscarSetor").html("<option value='0'>Todos</option>");
    $("#iSetorEditar").html("<option value='0'>Selecione um setor</option>");

    return $.ajax({
        method: "GET",
        url: CONFIG.URL_API + "/setores"
    }).done((result) => {
        setores = Array.isArray(result) ? result : [];
        setores.forEach((setor) => {
            const descricao = escaparHtmlProduto(setor.descricao);
            $("#iBuscarSetor").append(`<option value='${setor.id}'>${descricao}</option>`);
            $("#iSetorEditar").append(`<option value='${setor.id}'>${descricao}</option>`);
        });
    }).fail(() => {
        setores = [];
        alert("Não foi possível carregar os setores. Verifique a conexão com a API.");
    });
}

function changeBuscar(){
    let buscar = $("#sBuscarPor option:selected").val();
    $("[id^=iBuscar]").each((index, element) => {
        $(element).hide();
    });

    $("#iBuscar" + buscar).show();

    $("#iBuscarDescricao").val("");
    $("#iBuscarSetor").val("0");
}

function escaparHtmlProduto(valor){
    return String(valor == null ? "" : valor)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/\"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function montarSelectSetor(id_setor){
    const setor = Array.isArray(setores)
        ? setores.find(s => String(s.id) === String(id_setor))
        : null;

    if(!setor){
        return "<span class='text-muted' title='Produto sem setor válido'>Setor não informado</span>";
    }

    const descricao = escaparHtmlProduto(setor.descricao);
    return `<select class='form-control' disabled title='${descricao}'><option value='${setor.id}' selected>${descricao}</option></select>`;
}

function listarProdutos(pagina){
    const lista = Array.isArray(produtos) ? produtos : [];
    const limite = Number(CONFIG.MAX_RESULT_PRODUCTS) || 10;
    const indexInicial = (pagina - 1) * limite;
    $("#tableProdutos>tbody").html("");

    if(!lista.length){
        $("#tableProdutos>tbody").html("<tr><td colspan='8' class='text-center'>Nenhum produto cadastrado.</td></tr>");
    }

    const fim = Math.min(indexInicial + limite, lista.length);
    for(let i = indexInicial; i < fim; i++){
        const produto = lista[i];
        const descricao = escaparHtmlProduto(produto.descricao);
        let linha = `<tr>
            <td style='display:none'>${escaparHtmlProduto(produto.id)}</td>
            <td class='toogle-visibility-descricao'><input type='text' class='form-control' value='${descricao}' disabled title='${descricao}'></td>
            <td class='toogle-visibility-custo'><input type='text' class='form-control' value='${escaparHtmlProduto(produto.preco_custo)}' disabled></td>
            <td class='toogle-visibility-venda'><input type='text' class='form-control' value='${escaparHtmlProduto(produto.preco_venda)}' disabled></td>
            <td class='toogle-visibility-lucro'><input type='text' class='form-control' value='${escaparHtmlProduto(produto.porcentagem_lucro)}%' disabled></td>
            <td class='toogle-visibility-estoque'><input type='text' class='form-control' value='${escaparHtmlProduto(produto.quantidade_estoque)}' disabled></td>
            <td class='toogle-visibility-setor'>${montarSelectSetor(produto.id_setor)}</td>
            <td class='toogle-visibility-acoes'>
                <div class='btn-group' role='group'>
                    <button type='button' class='btn btn-primary' onclick='editar(${i})' data-bs-toggle='modal' data-bs-target='#modalEditarProduto' title='Editar'><i class='fa fa-edit'></i></button>
                    <button type='button' class='btn btn-danger' onclick='excluir(${i})' title='Excluir'><i class='fa fa-trash'></i></button>
                </div>
            </td>
        </tr>`;
        $("#tableProdutos>tbody").append(linha);
    }

    const init = lista.length ? indexInicial + 1 : 0;
    $("#sInitCont").text(init);
    $("#sFinalCont").text(fim);
    $("#sTotalResultados").text(lista.length);
    $("#aPaginaAnterior").toggleClass("disabled", pagina <= 1 || !lista.length);
    $("#aPaginaPosterior").toggleClass("disabled", pagina >= contPaginas || !lista.length);
}

function atribuirClique(pagina){
    return $(pagina).click(() => {
        let numeroPagina = $($(pagina).children()[0]).attr("numero-pagina");
        paginaAtual = numeroPagina;

        $("#dPaginacaoResultados>li.active").removeClass("active");
        $($("#dPaginacaoResultados>li")[numeroPagina - 1]).addClass("active");

        listarProdutos(numeroPagina);
    });
}

function gerarPaginacao(contResultados){
    $("#dPaginacaoResultados").html("");
    contPaginas = Math.ceil(Number(contResultados / CONFIG.MAX_RESULT_PRODUCTS));
    paginaAtual = 1;

    for(var i = 0; i<contPaginas; i++){
        let pagina = `<li class='page-item'><a class='page-link' href='#' numero-pagina='${i+1}'>${i+1}</a></li>`;
        $("#dPaginacaoResultados").append(atribuirClique(pagina));
    }

    $($("#dPaginacaoResultados>li")[0]).addClass("active");
}

function getProdutos(){
    $("#tableProdutos>tbody").html("<tr><td colspan='8' class='text-center'><b>Carregando produtos...</b></td></tr>");
    return $.ajax({
        method: "GET",
        url: CONFIG.URL_API + "/produtos"
    }).done((result) => {
        produtos = Array.isArray(result) ? result : [];
        gerarPaginacao(produtos.length);
        listarProdutos(1);
    }).fail((xhr) => {
        produtos = [];
        gerarPaginacao(0);
        $("#tableProdutos>tbody").html("<tr><td colspan='8' class='text-center text-danger'>Não foi possível carregar os produtos.</td></tr>");
        alert((xhr.responseJSON && xhr.responseJSON.message) || "Falha ao consultar produtos na API.");
    });
}

function cadastrarProduto(){
    $("#modalEditarProdutoTitulo").text("Cadastrar novo produto");
}

function limparEdicao(){
    $("#idProdutoEditar").val("");
    $("#iDescricaoEditar").val("");
    $("#iCustoEditar").val("");
    $("#iVendaEditar").val("");
    $("#iLucroEditar").val("");
    $("#iEstoqueEditar").val("");
    $("#iSetorEditar").val("0");
}

function numeroCampo(valor){
    if(valor === null || valor === undefined || String(valor).trim() === "") return NaN;
    const texto = String(valor).trim().replace(/\s/g, "");
    const normalizado = texto.includes(",") ? texto.replace(/\./g, "").replace(",", ".") : texto;
    return Number(normalizado);
}

function fecharModalProduto(){
    const modalEl = document.getElementById("modalEditarProduto");
    if(window.bootstrap && bootstrap.Modal){
        bootstrap.Modal.getOrCreateInstance(modalEl).hide();
    }
}

function salvarEdicao(){
    const idProdutoEditar = $("#idProdutoEditar").val();
    const descricao = $("#iDescricaoEditar").val().trim();
    const custo = numeroCampo($("#iCustoEditar").val());
    const venda = numeroCampo($("#iVendaEditar").val());
    const estoqueTexto = $("#iEstoqueEditar").val().trim();
    const estoque = Number(estoqueTexto);
    const idSetor = Number($("#iSetorEditar").val());

    if(!descricao){ alert("Informe a descrição do produto."); $("#iDescricaoEditar").focus(); return; }
    if(!$("#iCustoEditar").val().trim() || !Number.isFinite(custo) || custo < 0){ alert("Informe um preço de custo válido, maior ou igual a zero."); $("#iCustoEditar").focus(); return; }
    if(!$("#iVendaEditar").val().trim() || !Number.isFinite(venda) || venda < 0){ alert("Informe um preço de venda válido, maior ou igual a zero."); $("#iVendaEditar").focus(); return; }
    if(!estoqueTexto || !Number.isInteger(estoque) || estoque < 0){ alert("Informe uma quantidade em estoque válida: um número inteiro maior ou igual a zero."); $("#iEstoqueEditar").focus(); return; }
    if(!idSetor || !Array.isArray(setores) || !setores.some(s => Number(s.id) === idSetor)){ alert("Selecione um setor válido para o produto."); $("#iSetorEditar").focus(); return; }

    const lucro = custo > 0 ? ((venda - custo) / custo) * 100 : 0;
    const data = {
        descricao,
        preco_custo: custo.toFixed(2),
        preco_venda: venda.toFixed(2),
        porcentagem_lucro: lucro.toFixed(2),
        quantidade_estoque: estoque,
        id_setor: idSetor
    };

    if(!confirm("Deseja realmente salvar os dados informados?")) return;

    $.ajax({
        method: idProdutoEditar ? "PUT" : "POST",
        url: CONFIG.URL_API + (idProdutoEditar ? "/produtos/" + idProdutoEditar : "/produtos"),
        data,
        success: (result) => {
            if(result && result.id){
                alert(idProdutoEditar ? "Produto alterado com sucesso!" : "Produto cadastrado com sucesso!");
                limparEdicao();
                fecharModalProduto();
                getProdutos();
            }else{
                alert("A API não confirmou a gravação do produto.");
            }
        },
        error: (xhr) => {
            const mensagem = xhr.responseJSON && xhr.responseJSON.message;
            alert(mensagem || "Não foi possível salvar o produto. Verifique os dados e tente novamente.");
        }
    });
}

function calcularLucro(custo, venda){
    const valorCusto = numeroCampo(custo);
    const valorVenda = numeroCampo(venda);
    if(!Number.isFinite(valorCusto) || !Number.isFinite(valorVenda) || valorCusto <= 0) return 0;
    return ((valorVenda - valorCusto) / valorCusto) * 100;
}


function escaparHtmlRelatorioProdutos(valor){
    return String(valor == null ? "" : valor)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function formatarMoedaRelatorioProdutos(valor){
    if(valor === null || valor === undefined || valor === "") return "—";
    let numero = Number(String(valor).replace(",", "."));
    if(!Number.isFinite(numero)) return escaparHtmlRelatorioProdutos(valor);
    return numero.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function obterSetorRelatorioProduto(produto){
    if(!produto) return "Não informado";
    let setor = Array.isArray(setores) ? setores.find(s => String(s.id) === String(produto.id_setor)) : null;
    return setor && setor.descricao ? setor.descricao : "Não informado";
}

function obterCamposRelatorioProdutos(){
    const campos = [
        { id: "cVisivelDescricao", titulo: "Descrição", valor: p => escaparHtmlRelatorioProdutos(p.descricao || "—") },
        { id: "cVisivelCusto", titulo: "Custo", valor: p => formatarMoedaRelatorioProdutos(p.preco_custo) },
        { id: "cVisivelVenda", titulo: "Venda", valor: p => formatarMoedaRelatorioProdutos(p.preco_venda) },
        { id: "cVisivelLucro", titulo: "Lucro (%)", valor: p => {
            if(p.porcentagem_lucro === null || p.porcentagem_lucro === undefined || p.porcentagem_lucro === "") return "—";
            return escaparHtmlRelatorioProdutos(p.porcentagem_lucro) + "%";
        }},
        { id: "cVisivelEstoque", titulo: "Estoque", valor: p => escaparHtmlRelatorioProdutos(p.quantidade_estoque ?? "—") },
        { id: "cVisivelSetor", titulo: "Setor", valor: p => escaparHtmlRelatorioProdutos(obterSetorRelatorioProduto(p)) }
    ];
    return campos.filter(campo => $("#" + campo.id).is(":checked"));
}

function exportarProdutos(){
    if(!Array.isArray(produtos)){
        alert("Aguarde o carregamento dos produtos antes de exportar.");
        return;
    }

    const campos = obterCamposRelatorioProdutos();
    if(!campos.length){
        alert("Selecione pelo menos uma coluna para gerar o relatório.");
        return;
    }

    const linhas = produtos.map(produto => {
        return "<tr>" + campos.map(campo => "<td>" + campo.valor(produto) + "</td>").join("") + "</tr>";
    }).join("");

    const agora = new Date().toLocaleString("pt-BR");
    const htmlRelatorio = `
      <section class="report">
        <header class="report-header">
          <div>
            <span class="report-eyebrow">GESTÃO COMERCIAL INTELIGENTE</span>
            <h1>Sistema de Vendas</h1>
            <p>Relatório de produtos</p>
          </div>
          <div class="report-date"><span>Gerado em</span><strong>${agora}</strong></div>
        </header>
        <div class="report-rule"></div>
        <section class="report-summary">
          <div class="summary-card"><span>Registros encontrados</span><strong>${produtos.length}</strong></div>
          <div class="summary-card"><span>Tipo de relatório</span><strong>Cadastro de produtos</strong></div>
        </section>
        <table class="report-table">
          <thead><tr>${campos.map(campo => "<th>" + campo.titulo + "</th>").join("")}</tr></thead>
          <tbody>${linhas || `<tr><td colspan="${campos.length}">Nenhum produto cadastrado.</td></tr>`}</tbody>
        </table>
        <footer class="report-footer">
          <span>Sistema de Vendas · Gestão Comercial</span>
          <span>${produtos.length} registro(s)</span>
        </footer>
      </section>
      <style>
        *{box-sizing:border-box}
        .report{width:100%;color:#334155;font-family:Arial,Helvetica,sans-serif;font-size:11px}
        .report-header{display:flex;justify-content:space-between;align-items:flex-start;gap:20px}
        .report-eyebrow{color:#2563eb;font-size:9px;font-weight:800;letter-spacing:1.4px}
        .report-header h1{margin:8px 0 3px;color:#0f172a;font-size:25px}
        .report-header p{margin:0;color:#64748b;font-size:13px}
        .report-date{text-align:right;color:#64748b;font-size:10px}
        .report-date strong{display:block;margin-top:5px;color:#334155}
        .report-rule{height:4px;margin:22px 0;background:#2563eb}
        .report-summary{display:flex;gap:12px;margin-bottom:20px}
        .summary-card{min-width:150px;padding:12px 14px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc}
        .summary-card span{display:block;color:#64748b;font-size:9px}
        .summary-card strong{display:block;margin-top:5px;color:#0f172a;font-size:15px}
        .report-table{width:100%;border-collapse:collapse;table-layout:auto}
        .report-table th{padding:9px 10px;border:1px solid #cbd5e1;background:#eff4f9;color:#334155;text-align:left;font-size:9px;text-transform:uppercase;letter-spacing:.3px}
        .report-table td{padding:8px 10px;border:1px solid #dbe1e8;color:#334155;overflow-wrap:anywhere}
        .report-table tbody tr:nth-child(even){background:#f8fafc}
        .report-footer{display:flex;justify-content:space-between;gap:15px;margin-top:22px;padding-top:10px;border-top:1px solid #cbd5e1;color:#64748b;font-size:9px}
        @media print{.report-table thead{display:table-header-group}.report-table tr{break-inside:avoid}}
      </style>`;

    if(!window.electronAPI || typeof window.electronAPI.abrirPreVisualizacaoRelatorio !== "function"){
        alert("A pré-visualização de relatórios não está disponível nesta janela. Verifique a integração do Electron.");
        return;
    }
    window.electronAPI.abrirPreVisualizacaoRelatorio(htmlRelatorio, 'Relatorio-de-produtos');
}

$(async () => {
    // Mantém o tema sincronizado com a preferência definida no Dashboard.
    const temaSalvo = localStorage.getItem("sistema-vendas-theme");
    document.documentElement.dataset.theme = temaSalvo === "dark" ? "dark" : "light";

    // Compartilha a preferência de zoom com o Dashboard e demais telas.
    const zoomKey = "sistema-vendas-zoom";
    const zoomLevels = [90, 100, 110, 120, 130, 140];
    let zoomAtual = Number(localStorage.getItem(zoomKey)) || 100;
    if (!zoomLevels.includes(zoomAtual)) zoomAtual = 100;

    const aplicarZoom = (salvar = true) => {
        document.body.style.zoom = `${zoomAtual}%`;
        $("#bZoomReset").text(`${zoomAtual}%`);
        $("#bZoomMenos").prop("disabled", zoomAtual === zoomLevels[0]);
        $("#bZoomMais").prop("disabled", zoomAtual === zoomLevels[zoomLevels.length - 1]);
        if (salvar) localStorage.setItem(zoomKey, String(zoomAtual));
    };

    const alterarZoom = (direcao) => {
        const indice = zoomLevels.indexOf(zoomAtual);
        const proximo = Math.max(0, Math.min(zoomLevels.length - 1, indice + direcao));
        zoomAtual = zoomLevels[proximo];
        aplicarZoom();
    };

    aplicarZoom(false);
    $("#bZoomMenos").on("click", () => alterarZoom(-1));
    $("#bZoomMais").on("click", () => alterarZoom(1));
    $("#bZoomReset").on("click", () => { zoomAtual = 100; aplicarZoom(); });

    $(document).on("keydown", (event) => {
        if (!event.ctrlKey) return;
        if (["+", "=", "Add"].includes(event.key) || event.code === "NumpadAdd") {
            event.preventDefault(); alterarZoom(1);
        } else if (["-", "_", "Subtract"].includes(event.key) || event.code === "NumpadSubtract") {
            event.preventDefault(); alterarZoom(-1);
        } else if (event.key === "0" || event.code === "Numpad0") {
            event.preventDefault(); zoomAtual = 100; aplicarZoom();
        }
    });

    document.addEventListener("wheel", (event) => {
        if (!event.ctrlKey) return;
        event.preventDefault();
        alterarZoom(event.deltaY < 0 ? 1 : -1);
    }, { passive: false });

    await fetch("../js/config.json").then(response => response.text()).then(text => {
        CONFIG = JSON.parse(text);
    });

    try {
        await carregarSetores();
        await getProdutos();
    } catch (erro) {
        console.error("Falha ao inicializar cadastro de produtos:", erro);
    }

    $("[id^=cVisivel]").each((index, element) => {
        $(element).attr("checked", true);

        $(element).on("change", (e) => {
            let visible = $(element).is(":checked");
            let el = $(element).attr("toogle-visibility");

            visible ? $(".toogle-visibility-" + el).show() : $(".toogle-visibility-" + el).hide();
        });
    });

    $("#bCadastrarProduto").click(() => {
        limparEdicao();
        cadastrarProduto();
    });

    $("#bExportarDadosProdutos").on("click", exportarProdutos);

    $("#bFechar").click(() => {
        window.electronAPI.fecharTelaAtual();
    });

    $("#iCustoEditar").keyup((event) => {
        let custo = $("#iCustoEditar").val();
        let venda = $("#iVendaEditar").val();
        
        if(custo.trim() !== "" && venda.trim() !== ""){
            let porcLucro = calcularLucro(custo, venda);
            $("#iLucroEditar").val(Number(porcLucro).toFixed(2));
        }else{
            $("#iLucroEditar").val("");
        }
    });

    $("#iVendaEditar").keyup((event) => {
        let custo = $("#iCustoEditar").val();
        let venda = $("#iVendaEditar").val();
        
        if(custo.trim() !== "" && venda.trim() !== ""){
            let porcLucro = calcularLucro(custo, venda);
            $("#iLucroEditar").val(Number(porcLucro).toFixed(2));
        }else{
            $("#iLucroEditar").val("");
        }
    });

    $("#iLucroEditar").keyup((event) => {
        let custo = $("#iCustoEditar").val();
        let porcLucro = $("#iLucroEditar").val();
        
        if(custo && porcLucro){
            let venda = Number(Number(custo) + Number(Number(custo) * Number(porcLucro))/100).toFixed(2);
            $("#iVendaEditar").val(venda);
        }else{
            $("#iVendaEditar").val("");
        }
    });

    $("#aPaginaAnterior").click(() => {
        if(paginaAtual > 1) paginaAtual--;
        $("#dPaginacaoResultados>li.active").removeClass("active");
        $($("#dPaginacaoResultados>li")[paginaAtual - 1]).addClass("active");
        listarProdutos(paginaAtual);
    });

    $("#aPaginaPosterior").click(() => {
        if(paginaAtual < contPaginas) paginaAtual++;
        $("#dPaginacaoResultados>li.active").removeClass("active");
        $($("#dPaginacaoResultados>li")[paginaAtual - 1]).addClass("active");
        listarProdutos(paginaAtual);
    });
})
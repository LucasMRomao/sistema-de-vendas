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

    $("#sSetorEditar").html("<option></option>");
    $("#iBuscarSetor").html("<option value='0'>Todos</option>");
    $("#iSetorEditar").html("<option value='0'></option>")

    $.ajax({
        method: "GET",
        url: CONFIG.URL_API + "/setores",
        success: (result) => {
            setores = result;
            for(var i in result){
                $("#iBuscarSetor").append("<option value='" + result[i].id + "'>" + result[i].descricao + "</option>");
                $("#iSetorEditar").append("<option value='" + result[i].id + "'>" + result[i].descricao + "</option>");
            }
        }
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

function montarSelectSetor(id_setor){
    let setor = setores.find(s => s.id == id_setor);

    let $select = "<select class='form-control' disabled data-toggle='tooltip' data-placement='top' title='";
    $select += setor.descricao;
    $select += "'>"
    $select += "<option value='";
    $select += setor.id;
    $select += "' selected>";
    $select += setor.descricao;
    $select += "</option>";

    $select += "</select>"
    return $select;
}

function listarProdutos(pagina){
    $("#tableProdutos>tbody").html("");

    indexInicial = (pagina - 1) * CONFIG.MAX_RESULT_PRODUCTS;
    
    let contShow = 0;

    for(var i = indexInicial; i < indexInicial + CONFIG.MAX_RESULT_PRODUCTS; i++){
        if(!produtos[i]) break; //Se não tiver o produto, encerra o loop

        let linha = "<tr>";
        linha += "<td style='display:none;'>";
        linha += produtos[i].id;
        linha += "</td>";
        linha += "<td class='toogle-visibility-descricao'>";
        linha += "<input type='text' class='form-control' value='" + produtos[i].descricao + "' disabled disabled data-toggle='tooltip' data-placement='top' title='" + produtos[i].descricao + "'/>";
        linha += "</td>";
        linha += "<td class='toogle-visibility-custo'>";
        linha += "<input type='text' class='form-control' value='" + produtos[i].preco_custo + "' disabled />";
        linha += "</td>";
        linha += "<td class='toogle-visibility-venda'>";
        linha += "<input type='text' class='form-control' value='" + produtos[i].preco_venda + "' disabled />";
        linha += "</td>";
        linha += "<td class='toogle-visibility-lucro'>";
        linha += "<input type='text' class='form-control' value='" + produtos[i].porcentagem_lucro + "%' disabled/>";
        linha += "</td>";
        linha += "<td class='toogle-visibility-estoque'>";
        linha += "<input type='text' class='form-control' value='" + produtos[i].quantidade_estoque + "' disabled/>";
        linha += "</td>";
        linha += "<td class='toogle-visibility-setor'>";
        linha += montarSelectSetor(produtos[i].id_setor);
        linha += "</td>";
        linha += "<td class='toogle-visibility-acoes'>";
        linha += "<div class='btn-group' role='group' aria-label='Basic example'><button type='button' class='btn btn-primary' onclick='editar(" + i + ");' data-bs-toggle='modal' data-bs-target='#modalEditarProduto' data-toggle='tooltip' data-placement='top' title='Editar'><i class='fa fa-edit'></i></button>&nbsp;<button type='button' class='btn btn-danger' onclick='excluir(" + i + ")' data-toggle='tooltip' data-placement='top' title='Excluir'><i class='fa fa-trash'></i></button></div>";
        linha += "</td>";
        linha += "</tr>";

        $("#tableProdutos>tbody").append(linha);
        contShow++;
    }

    let init = produtos.length ? indexInicial + 1 : 0;
    $("#sInitCont").text(init);
    $("#sFinalCont").text(indexInicial + contShow);
    $("#sTotalResultados").text(produtos.length);

    pagina == 1 ? $("#aPaginaAnterior").addClass("disabled") : $("#aPaginaAnterior").removeClass("disabled");
    pagina == contPaginas ? $("#aPaginaPosterior").addClass("disabled") : $("#aPaginaPosterior").removeClass("disabled");
    if(!init) $("#aPaginaPosterior").addClass("disabled");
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
    $("#tableProdutos>tbody").html("<tr><td colspan='7' class='text-center'><b>Carregando produtos...<b></td></tr>");

    $.ajax({
        method: "GET",
        url: CONFIG.URL_API + "/produtos",
        success: (result) => {
            produtos = result;
            gerarPaginacao(produtos.length);
            listarProdutos(1);
        }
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

function salvarEdicao(){
    if(confirm("Deseja realmente salvar os dados informados?")){
        
        let idProdutoEditar = $("#idProdutoEditar").val();
        let data = {
            descricao: $("#iDescricaoEditar").val(),
            preco_custo: $("#iCustoEditar").val(),
            preco_venda: $("#iVendaEditar").val(),
            porcentagem_lucro: $("#iLucroEditar").val(),
            quantidade_estoque: $("#iEstoqueEditar").val(),
            id_setor: $("#iSetorEditar option:selected").val()
        };

        if(idProdutoEditar){
            $.ajax({
                method: "PUT",
                url: CONFIG.URL_API + "/produtos/" + idProdutoEditar,
                data: data,
                success: (result) => {
                    if(result.id){
                        alert("Produto alterado com sucesso!");
                        getProdutos();
                    }
                }
            });
        }else{
            $.ajax({
                method: "POST",
                url: CONFIG.URL_API + "/produtos/" + idProdutoEditar,
                data: data,
                success: (result) => {
                    if(result.id){
                        alert("Produto cadastrado com sucesso!");
                        getProdutos();
                    }
                }
            });
        }

    }
}

function calcularLucro(custo, venda){
    let lucroEmDinheiro = Number(Number(venda) - Number(custo)).toFixed(2);
    let porcLucro = (lucroEmDinheiro / Number(custo)) * 100;
    return porcLucro;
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

    carregarSetores();
    getProdutos();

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
        
        if(custo && venda){
            let porcLucro = calcularLucro(custo, venda);
            $("#iLucroEditar").val(Number(porcLucro).toFixed(2));
        }else{
            $("#iLucroEditar").val("");
        }
    });

    $("#iVendaEditar").keyup((event) => {
        let custo = $("#iCustoEditar").val();
        let venda = $("#iVendaEditar").val();
        
        if(custo && venda){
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
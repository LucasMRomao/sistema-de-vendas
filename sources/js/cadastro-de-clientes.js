var CONFIG;

let clientes = null;
let contPaginas = 0;
let paginaAtual = 0;

function listarClientes(pagina){

    $("#tableClientes>tbody").html("");

    let indexInicial = (pagina - 1) * CONFIG.MAX_RESULT_CLIENTS;

    let contShow = 0;

    for(var i = indexInicial; i < indexInicial + CONFIG.MAX_RESULT_CLIENTS; i++){
        if(!clientes[i]) break; //Se não tiver o cliente, encerra o loop

        let linha = "<tr>";
        linha += "<td style='display:none;'>";
        linha += clientes[i].id;
        linha += "</td>";
        linha += "<td class='toogle-visibility-nome'>";
        linha += "<input type='text' class='form-control' value='" + (clientes[i].nome ?? "") + "' disabled />";
        linha += "</td>";
        linha += "<td class='toogle-visibility-cpf'>";
        linha += "<input type='text' class='form-control' value='" + (clientes[i].cpf ?? "") + "' disabled />";
        linha += "</td>";
        linha += "<td class='toogle-visibility-endereco'>";
        linha += "<input type='text' class='form-control' value='" + (clientes[i].endereco ?? "") + "' disabled />";
        linha += "</td>";
        linha += "<td class='toogle-visibility-telefone'>";
        linha += "<input type='text' class='form-control' value='" + (clientes[i].telefone ?? "") + "' disabled />";
        linha += "</td>";
        linha += "<td class='toogle-visibility-email'>";
        linha += "<input type='text' class='form-control' value='" + (clientes[i].email ?? "" ) + "' disabled/>";
        linha += "</td>";
        linha += "<td class='toogle-visibility-limite'>";
        linha += "<input type='text' class='form-control' value='" + (clientes[i].limite ?? "") + "' disabled/>";
        linha += "</td>";
        linha += "<td class='toogle-visibility-ativo'>";
        linha += "<input type='checkbox' class='form-check-input'" + (clientes[i].ativo == 1 ? 'checked' : '') + " disabled/>";
        linha += "</td>";
        linha += "<td class='toogle-visibility-acoes'>";
        linha += "<div class='btn-group' role='group' aria-label='Basic example'><button type='button' class='btn btn-primary' onclick='editar(" + i + ");' data-bs-toggle='modal' data-bs-target='#modalEditarCliente' data-toggle='tooltip' data-placement='top' title='Editar'><i class='fa fa-edit'></i></button>&nbsp;<button type='button' class='btn btn-danger' onclick='excluir(" + i + ")' data-toggle='tooltip' data-placement='top' title='Excluir'><i class='fa fa-trash'></i></button></div>";
        linha += "</td>";
        linha += "</tr>";

        $("#tableClientes>tbody").append(linha);
        contShow++;
    }

    let init = clientes.length ? indexInicial + 1 : 0;
    $("#sInitCont").text(init);
    $("#sFinalCont").text(indexInicial + contShow);
    $("#sTotalResultados").text(clientes.length);

    pagina == 1 ? $("#aPaginaAnterior").addClass("disabled") : $("#aPaginaAnterior").removeClass("disabled");
    pagina == contPaginas ? $("#aPaginaPosterior").addClass("disabled") : $("#aPaginaPosterior").removeClass("disabled");
    if(!init) $("#aPaginaPosterior").addClass("disabled");

    // Aplica todas as opções de visibilidade, inclusive CPF, limite e ações.
    ["nome", "cpf", "endereco", "telefone", "email", "limite", "ativo", "acoes"].forEach((campo) => {
        const visivel = $("#cVisivel" + campo.charAt(0).toUpperCase() + campo.slice(1)).is(":checked");
        $(".toogle-visibility-" + campo).toggle(visivel);
    });
}

function getClientes(){
    $("#tableClientes>tbody").html("<tr><td colspan='6' class='text-center'><b>Carregando clientes...<b></td></tr>");

    $.ajax({
        method: "GET",
        url: CONFIG.URL_API + "/clientes",
        success: (result) => {
            clientes = result;
            gerarPaginacao(clientes.length);
            listarClientes(1);
        }
    })
}

function limparEdicao(){
    $("#idClienteEditar").val('');
    $("#iNomeEditar").val('');
    $("#iCpfEditar").val('')
    $("#iEnderecoEditar").val('');
    $("#iTelefoneEditar").val('');
    $("#iEmailEditar").val('');
    $("#iLimiteEditar").val('');
    $("#cAtivoEditar").prop("checked", true);
}

function salvarEdicao(){
    let idCliente = $("#idClienteEditar").val();

    if(confirm("Deseja realmente salvar os dados informados?")){
        if(idCliente){
            $.ajax({
                url: CONFIG.URL_API + "/clientes/" + idCliente,
                method: "PUT",
                data: {
                    nome: $("#iNomeEditar").val(),
                    cpf: $("#iCpfEditar").val(),
                    endereco: $("#iEnderecoEditar").val(),
                    telefone: $("#iTelefoneEditar").val(),
                    email: $("#iEmailEditar").val(),
                    limite: $("#iLimiteEditar").val(),
                    ativo: $("#cAtivoEditar").prop("checked") ? 1 : 0
                },
                success: (result) => {
                    if(result.id){
                        alert("Alteração realizada com sucesso.");
                        getClientes();
                    }else{
                        alert("Erro ao salvar alteração. Tente novamente.")
                    }
                }
            });
        }else{
            $.ajax({
                url: CONFIG.URL_API + "/clientes",
                method: "POST",
                data: {
                    nome: $("#iNomeEditar").val(),
                    cpf: $("#iCpfEditar").val(),
                    endereco: $("#iEnderecoEditar").val(),
                    telefone: $("#iTelefoneEditar").val(),
                    email: $("#iEmailEditar").val(),
                    limite: $("#iLimiteEditar").val(),
                    ativo: $("#cAtivoEditar").prop("checked") ? 1 : 0
                },
                success: (result) => {
                    if(result.id){
                        alert("Cliente criado com sucesso!");
                        getClientes();
                    }else{
                        alert("Erro ao cadastrar cliente. Tente novamente.");
                    }
                }
            })
        }
    }
}

function editar(i){
    $("#modalEditarClienteTitulo").text("Editar cliente");
    //$("#btnToogleAlterarCliente").show();

    let cliente = clientes[i];
    //$("#btnToogleAlterarCliente").prop("indice-usuario", i);
    $("#idClienteEditar").val(cliente.id);
    $("#iNomeEditar").val(cliente.nome);
    $("#iCpfEditar").val(cliente.cpf);
    $("#iEnderecoEditar").val(cliente.endereco);
    $("#iTelefoneEditar").val(cliente.telefone);
    $("#iEmailEditar").val(cliente.email);
    $("#iLimiteEditar").val(cliente.limite);
    $("#cAtivoEditar").prop("checked", cliente.ativo == 1);
}


function excluir(i){
    const cliente = clientes[i];

    if(!cliente){
        alert("Cliente não encontrado.");
        return;
    }

    if(confirm("Deseja realmente excluir o cliente " + cliente.nome + "?")){
        $.ajax({
            url: CONFIG.URL_API + "/clientes/" + cliente.id,
            method: "DELETE",

            success: (result) => {
                if(result && result.success){
                    alert("Cliente excluído com sucesso!");
                    getClientes();
                }else{
                    alert("Não foi possível excluir o cliente.");
                }
            },

            error: (xhr) => {
                console.error("Erro ao excluir cliente:", xhr.responseText);
                alert("Erro ao excluir cliente. Verifique a API.");
            }
        });
    }
}


function cadastrarCliente(){
    $("#modalEditarClienteTitulo").text("Cadastrar novo cliente");
    $("#btnToogleAlterarCliente").hide();
    $("#iNomeEditar").removeAttr("disabled");
}


function getClientesByName(nome){
    if(nome.trim() !== ''){
        $.ajax({
            method: "POST",
            url: CONFIG.URL_API + "/getclientesbyname",
            data: {
                nome: nome
            },
            success: (result) => {
                clientes = result;
                gerarPaginacao(clientes.length);
                listarClientes(1);
            },
            error: (xhr) => {
                console.error("Erro ao pesquisar clientes:", xhr.responseText);
                alert("Não foi possível pesquisar os clientes.");
            }
        });
    }else{
        getClientes();
    }
}


function escaparHtmlRelatorio(valor){
    return String(valor ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function obterCamposRelatorioClientes(){
    return [
        { chave: "nome", titulo: "Nome", checkbox: "#cVisivelNome" },
        { chave: "cpf", titulo: "CPF", checkbox: "#cVisivelCpf" },
        { chave: "endereco", titulo: "Endereço", checkbox: "#cVisivelEndereco" },
        { chave: "telefone", titulo: "Telefone", checkbox: "#cVisivelTelefone" },
        { chave: "email", titulo: "Email", checkbox: "#cVisivelEmail" },
        { chave: "limite", titulo: "Limite", checkbox: "#cVisivelLimite" },
        { chave: "ativo", titulo: "Ativo", checkbox: "#cVisivelAtivo" }
    ].filter(campo => $(campo.checkbox).is(":checked"));
}

function formatarLimiteRelatorio(valor){
    if (valor === null || valor === undefined || valor === "") return "—";
    const numero = Number(String(valor).replace(",", "."));
    if (!Number.isFinite(numero)) return escaparHtmlRelatorio(valor);
    return numero.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function montarRelatorioClientesHtml(){
    const campos = obterCamposRelatorioClientes();
    const dados = Array.isArray(clientes) ? clientes : [];

    if (!campos.length) {
        alert("Selecione pelo menos uma coluna para incluir no relatório.");
        return null;
    }

    const cabecalho = campos.map(campo => `<th>${campo.titulo}</th>`).join("");
    const linhas = dados.map(cliente => {
        const celulas = campos.map(campo => {
            let valor;
            if (campo.chave === "ativo") {
                valor = Number(cliente.ativo) === 1 ? "ATIVO" : "INATIVO";
            } else if (campo.chave === "limite") {
                valor = formatarLimiteRelatorio(cliente.limite);
            } else {
                valor = escaparHtmlRelatorio(cliente[campo.chave] ?? "—");
            }
            return `<td>${valor || "—"}</td>`;
        }).join("");
        return `<tr>${celulas}</tr>`;
    }).join("");

    const dataGeracao = new Date().toLocaleString("pt-BR");
    const termoBusca = $("#iBuscarNome").val().trim();
    const descricaoBusca = termoBusca
        ? `<p class="report-filter">Filtro aplicado: nome contém <strong>${escaparHtmlRelatorio(termoBusca)}</strong></p>`
        : "";

    return `
      <article class="sales-report">
        <header class="report-header">
          <div class="report-brand">
            <span class="report-eyebrow">GESTÃO COMERCIAL INTELIGENTE</span>
            <h1>Sistema de Vendas</h1>
            <p>Relatório de clientes</p>
          </div>
          <div class="report-meta">
            <span>Gerado em</span>
            <strong>${dataGeracao}</strong>
          </div>
        </header>
        <section class="report-summary">
          <div><span>Registros encontrados</span><strong>${dados.length}</strong></div>
          <div><span>Tipo de relatório</span><strong>Cadastro de clientes</strong></div>
        </section>
        ${descricaoBusca}
        <div class="report-table-wrap">
          <table class="report-table">
            <thead><tr>${cabecalho}</tr></thead>
            <tbody>${linhas || `<tr><td colspan="${campos.length}" class="report-empty">Nenhum cliente encontrado.</td></tr>`}</tbody>
          </table>
        </div>
        <footer class="report-footer">
          <span>Sistema de Vendas · Gestão Comercial</span>
          <span>${dados.length} registro(s)</span>
        </footer>
      </article>
      <style>
        .sales-report{color:#172033;font-family:Arial,Helvetica,sans-serif;font-size:12px}
        .report-header{display:flex;justify-content:space-between;align-items:flex-start;gap:24px;padding-bottom:22px;border-bottom:3px solid #2563eb}
        .report-eyebrow{color:#2563eb;font-size:9px;font-weight:700;letter-spacing:1.4px}
        .report-brand h1{margin:7px 0 3px;font-size:24px;color:#0f172a}
        .report-brand p{margin:0;color:#64748b;font-size:13px}
        .report-meta{display:flex;flex-direction:column;gap:5px;text-align:right;color:#64748b;font-size:10px}
        .report-meta strong{color:#334155;font-size:11px}
        .report-summary{display:flex;gap:12px;margin:20px 0}
        .report-summary div{min-width:180px;padding:12px 15px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc}
        .report-summary span{display:block;margin-bottom:5px;color:#64748b;font-size:10px}
        .report-summary strong{color:#0f172a;font-size:17px}
        .report-filter{margin:0 0 14px;color:#475569;font-size:10px}
        .report-table-wrap{width:100%;overflow:visible}
        .report-table{width:100%;border-collapse:collapse;table-layout:auto}
        .report-table th{padding:10px 8px;border:1px solid #dbe3ef;background:#eff4fb;color:#334155;text-align:left;font-size:9px;text-transform:uppercase;letter-spacing:.35px}
        .report-table td{padding:9px 8px;border:1px solid #e2e8f0;color:#334155;font-size:10px;overflow-wrap:anywhere}
        .report-table tbody tr:nth-child(even){background:#f8fafc}
        .report-empty{text-align:center;color:#64748b;padding:24px!important}
        .report-footer{display:flex;justify-content:space-between;gap:16px;margin-top:22px;padding-top:10px;border-top:1px solid #cbd5e1;color:#64748b;font-size:9px}
        @media print{.report-table thead{display:table-header-group}.report-table tr{break-inside:avoid;page-break-inside:avoid}}
      </style>`;
}

function atribuirClique(pagina){
    return $(pagina).click(() => {
        let numeroPagina = $($(pagina).children()[0]).attr("numero-pagina");
        paginaAtual = numeroPagina;

        $("#dPaginacaoResultados>li.active").removeClass("active");
        $($("#dPaginacaoResultados>li")[numeroPagina - 1]).addClass("active");

        listarClientes(numeroPagina);
    });
}

function gerarPaginacao(contResultados){
    $("#dPaginacaoResultados").html("");
    contPaginas = Math.ceil(Number(contResultados / CONFIG.MAX_RESULT_CLIENTS));
    paginaAtual = 1;

    for(var i = 0; i<contPaginas; i++){
        let pagina = `<li class='page-item'><a class='page-link' href='#' numero-pagina='${i+1}'>${i+1}</a></li>`;
        $("#dPaginacaoResultados").append(atribuirClique(pagina));
    }

    $($("#dPaginacaoResultados>li")[0]).addClass("active");
}

$(async () => {

    // Sincroniza tema e zoom com o Dashboard.
    const temaSalvo = localStorage.getItem("sistema-vendas-theme");
    document.documentElement.dataset.theme = temaSalvo === "dark" ? "dark" : "light";

    const niveisZoom = [90, 100, 110, 120, 130, 140];
    const zoomSalvo = Number(localStorage.getItem("sistema-vendas-zoom"));
    const aplicarZoom = (nivel) => {
        document.body.style.zoom = `${nivel}%`;
        document.documentElement.dataset.zoom = String(nivel);
        localStorage.setItem("sistema-vendas-zoom", String(nivel));
    };
    aplicarZoom(niveisZoom.includes(zoomSalvo) ? zoomSalvo : 100);

    $(document).on("keydown", (event) => {
        if (!event.ctrlKey && !event.metaKey) return;
        if (!["+", "=", "-", "_", "0"].includes(event.key)) return;
        event.preventDefault();
        const atual = Number(document.documentElement.dataset.zoom || 100);
        const indice = niveisZoom.indexOf(atual);
        const proximo = event.key === "0" ? 100 :
            niveisZoom[Math.max(0, Math.min(niveisZoom.length - 1, indice + (["-", "_"].includes(event.key) ? -1 : 1)))];
        aplicarZoom(proximo);
    });

    document.addEventListener("wheel", (event) => {
        if (!event.ctrlKey && !event.metaKey) return;
        event.preventDefault();
        const atual = Number(document.documentElement.dataset.zoom || 100);
        const indice = niveisZoom.indexOf(atual);
        const proximoIndice = Math.max(0, Math.min(niveisZoom.length - 1, indice + (event.deltaY < 0 ? 1 : -1)));
        aplicarZoom(niveisZoom[proximoIndice]);
    }, { passive: false });


    await fetch("../js/config.json").then(response => response.text()).then(text => {
        CONFIG = JSON.parse(text);
    });

    getClientes();

    $("[id^=cVisivel]").each((index, element) => {
        $(element).attr("checked", true);

        $(element).on("change", (e) => {
            let visible = $(element).is(":checked");
            let el = $(element).attr("toogle-visibility");

            visible ? $(".toogle-visibility-" + el).show() : $(".toogle-visibility-" + el).hide();
        });
    });

    $("#bFechar").click(() => {
        window.electronAPI.fecharTelaAtual();
    });

    $("#bCadastrarCliente").click(() => {
        limparEdicao();
        cadastrarCliente();
    });

    $("#iBuscarNome").keyup((event) => {
        if($("#iBuscarNome").val() == ''){
            getClientes();
        }else{
            getClientesByName($("#iBuscarNome").val());
        }
    });

    $("#bExportarDadosClientes").click(() => {
        if (!Array.isArray(clientes)) {
            alert("Aguarde o carregamento dos clientes antes de exportar.");
            return;
        }

        const htmlRelatorio = montarRelatorioClientesHtml();
        if (!htmlRelatorio) return;

        window.electronAPI.abrirPreVisualizacaoRelatorio(htmlRelatorio);
    });

    $("#aPaginaAnterior").click(() => {
        if(paginaAtual > 1) paginaAtual--;
        $("#dPaginacaoResultados>li.active").removeClass("active");
        $($("#dPaginacaoResultados>li")[paginaAtual - 1]).addClass("active");
        listarClientes(paginaAtual);
    });

    $("#aPaginaPosterior").click(() => {
        if(paginaAtual < contPaginas) paginaAtual++;
        $("#dPaginacaoResultados>li.active").removeClass("active");
        $($("#dPaginacaoResultados>li")[paginaAtual - 1]).addClass("active");
        listarClientes(paginaAtual);
    });
});
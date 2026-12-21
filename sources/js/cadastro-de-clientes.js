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

    let ativos = {
        nome: $("#cVisivelNome").is(":checked"),
        endereco: $("#cVisivelEndereco").is(":checked"),
        telefone: $("#cVisivelTelefone").is(":checked"),
        email: $("#cVisivelEmail").is(":checked"),
        ativo: $("#cVisivelAtivo").is(":checked")
    }

    if(!ativos.nome) $(".toogle-visibility-nome").hide()
    if(!ativos.endereco) $(".toogle-visibility-endereco").hide()
    if(!ativos.telefone) $(".toogle-visibility-telefone").hide()
    if(!ativos.email) $(".toogle-visibility-email").hide()
    if(!ativos.ativo) $(".toogle-visibility-ativo").hide()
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


function montarCabecalhoTabela(ativos){
    let retorno = '';
    if(ativos.nome){retorno += '<th>Nome</th>';}
    if(ativos.cpf){retorno += '<th>CPF</th>';}
    if(ativos.endereco){retorno += '<th>Endereço</th>';}
    if(ativos.telefone){retorno += '<th>Telefone</th>';}
    if(ativos.email){retorno += '<th>Email</th>';}
    if(ativos.limite){retorno += '<th>Limite</th>';}
    if(ativos.ativo){retorno += '<th>Ativo</th>';}
    return retorno;
}

function montarCorpoTabela(ativos){
    let retorno = '';

    $("#tableClientes>tbody>tr").each((index, element) => {
        retorno += '<tr>';
        if(ativos.nome){
            retorno += '<td>' + $(element).find("td.toogle-visibility-nome").find("input").val() + '</td>';
        }
        if(ativos.cpf){
            retorno += '<td>' + $(element).find("td.toogle-visibility-cpf").find("input").val() + '</td>';
        }
        if(ativos.endereco){
            retorno += '<td>' + $(element).find("td.toogle-visibility-endereco").find("input").val() + '</td>';
        }
        if(ativos.telefone){
            retorno += '<td>' + $(element).find("td.toogle-visibility-telefone").find("input").val() + '</td>';
        }
        if(ativos.email){
            retorno += '<td>' + $(element).find("td.toogle-visibility-email").find("input").val() + '</td>';
        }
        if(ativos.limite){
            retorno += '<td>' + $(element).find("td.toogle-visibility-limite").find("input").val() + '</td>';
        }
        if(ativos.ativo){
            retorno += '<td>' + ($(element).find("td.toogle-visibility-ativo").find("input").prop("checked") ? '<span>ATIVO</span>' : '<span>INATIVO</span>') + '</td>';
        }
        retorno += '</tr>';
    });

    return retorno;
}

function montarTabelaClientesExportar(){
    let ativos = {
        nome: $("#cVisivelNome").is(":checked"),
        cpf: $("#cVisivelCpf").is(":checked"),
        endereco: $("#cVisivelEndereco").is(":checked"),
        telefone: $("#cVisivelTelefone").is(":checked"),
        email: $("#cVisivelEmail").is(":checked"),
        limite: $("#cVisivelLimite").is(":checked"),
        ativo: $("#cVisivelAtivo").is(":checked")
    }

    let tabela = "<table>";
    tabela += "<thead><tr>";
    tabela += montarCabecalhoTabela(ativos);
    tabela += "</tr></thead>";
    tabela += "<tbody>";
    tabela += montarCorpoTabela(ativos);
    tabela += "</tbody>";
    tabela += "</table>";

    return tabela;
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
        let tabelasClientes = montarTabelaClientesExportar();
        console.log(tabelasClientes);
        let style = "<style>";
        style += "table {width: 100%;font: 20px Calibri;}";
        style += "table, th, td {border: solid 1px #DDD; border-collapse: collapse;";
        style += "padding: 2px 3px;text-align: center;}";
        style += "</style>";

        let win = window.open("", "", "height=700, width=700");
        win.document.write("<html><head>");
        win.document.write("<title>Lista de clientes</title>");
        win.document.write(style);
        //win.document.write("<link rel='stylesheet' href='../css/bootstrap.min.css' />");
        win.document.write("</head>");
        win.document.write("<body>");
        win.document.write(tabelasClientes);
        win.document.write("</body></html>");

        win.document.close();
        win.print();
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
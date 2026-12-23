var MD5 = function(d){var r = M(V(Y(X(d),8*d.length)));return r.toLowerCase()};function M(d){for(var _,m="0123456789ABCDEF",f="",r=0;r<d.length;r++)_=d.charCodeAt(r),f+=m.charAt(_>>>4&15)+m.charAt(15&_);return f}function X(d){for(var _=Array(d.length>>2),m=0;m<_.length;m++)_[m]=0;for(m=0;m<8*d.length;m+=8)_[m>>5]|=(255&d.charCodeAt(m/8))<<m%32;return _}function V(d){for(var _="",m=0;m<32*d.length;m+=8)_+=String.fromCharCode(d[m>>5]>>>m%32&255);return _}function Y(d,_){d[_>>5]|=128<<_%32,d[14+(_+64>>>9<<4)]=_;for(var m=1732584193,f=-271733879,r=-1732584194,i=271733878,n=0;n<d.length;n+=16){var h=m,t=f,g=r,e=i;f=md5_ii(f=md5_ii(f=md5_ii(f=md5_ii(f=md5_hh(f=md5_hh(f=md5_hh(f=md5_hh(f=md5_gg(f=md5_gg(f=md5_gg(f=md5_gg(f=md5_ff(f=md5_ff(f=md5_ff(f=md5_ff(f,r=md5_ff(r,i=md5_ff(i,m=md5_ff(m,f,r,i,d[n+0],7,-680876936),f,r,d[n+1],12,-389564586),m,f,d[n+2],17,606105819),i,m,d[n+3],22,-1044525330),r=md5_ff(r,i=md5_ff(i,m=md5_ff(m,f,r,i,d[n+4],7,-176418897),f,r,d[n+5],12,1200080426),m,f,d[n+6],17,-1473231341),i,m,d[n+7],22,-45705983),r=md5_ff(r,i=md5_ff(i,m=md5_ff(m,f,r,i,d[n+8],7,1770035416),f,r,d[n+9],12,-1958414417),m,f,d[n+10],17,-42063),i,m,d[n+11],22,-1990404162),r=md5_ff(r,i=md5_ff(i,m=md5_ff(m,f,r,i,d[n+12],7,1804603682),f,r,d[n+13],12,-40341101),m,f,d[n+14],17,-1502002290),i,m,d[n+15],22,1236535329),r=md5_gg(r,i=md5_gg(i,m=md5_gg(m,f,r,i,d[n+1],5,-165796510),f,r,d[n+6],9,-1069501632),m,f,d[n+11],14,643717713),i,m,d[n+0],20,-373897302),r=md5_gg(r,i=md5_gg(i,m=md5_gg(m,f,r,i,d[n+5],5,-701558691),f,r,d[n+10],9,38016083),m,f,d[n+15],14,-660478335),i,m,d[n+4],20,-405537848),r=md5_gg(r,i=md5_gg(i,m=md5_gg(m,f,r,i,d[n+9],5,568446438),f,r,d[n+14],9,-1019803690),m,f,d[n+3],14,-187363961),i,m,d[n+8],20,1163531501),r=md5_gg(r,i=md5_gg(i,m=md5_gg(m,f,r,i,d[n+13],5,-1444681467),f,r,d[n+2],9,-51403784),m,f,d[n+7],14,1735328473),i,m,d[n+12],20,-1926607734),r=md5_hh(r,i=md5_hh(i,m=md5_hh(m,f,r,i,d[n+5],4,-378558),f,r,d[n+8],11,-2022574463),m,f,d[n+11],16,1839030562),i,m,d[n+14],23,-35309556),r=md5_hh(r,i=md5_hh(i,m=md5_hh(m,f,r,i,d[n+1],4,-1530992060),f,r,d[n+4],11,1272893353),m,f,d[n+7],16,-155497632),i,m,d[n+10],23,-1094730640),r=md5_hh(r,i=md5_hh(i,m=md5_hh(m,f,r,i,d[n+13],4,681279174),f,r,d[n+0],11,-358537222),m,f,d[n+3],16,-722521979),i,m,d[n+6],23,76029189),r=md5_hh(r,i=md5_hh(i,m=md5_hh(m,f,r,i,d[n+9],4,-640364487),f,r,d[n+12],11,-421815835),m,f,d[n+15],16,530742520),i,m,d[n+2],23,-995338651),r=md5_ii(r,i=md5_ii(i,m=md5_ii(m,f,r,i,d[n+0],6,-198630844),f,r,d[n+7],10,1126891415),m,f,d[n+14],15,-1416354905),i,m,d[n+5],21,-57434055),r=md5_ii(r,i=md5_ii(i,m=md5_ii(m,f,r,i,d[n+12],6,1700485571),f,r,d[n+3],10,-1894986606),m,f,d[n+10],15,-1051523),i,m,d[n+1],21,-2054922799),r=md5_ii(r,i=md5_ii(i,m=md5_ii(m,f,r,i,d[n+8],6,1873313359),f,r,d[n+15],10,-30611744),m,f,d[n+6],15,-1560198380),i,m,d[n+13],21,1309151649),r=md5_ii(r,i=md5_ii(i,m=md5_ii(m,f,r,i,d[n+4],6,-145523070),f,r,d[n+11],10,-1120210379),m,f,d[n+2],15,718787259),i,m,d[n+9],21,-343485551),m=safe_add(m,h),f=safe_add(f,t),r=safe_add(r,g),i=safe_add(i,e)}return Array(m,f,r,i)}function md5_cmn(d,_,m,f,r,i){return safe_add(bit_rol(safe_add(safe_add(_,d),safe_add(f,i)),r),m)}function md5_ff(d,_,m,f,r,i,n){return md5_cmn(_&m|~_&f,d,_,r,i,n)}function md5_gg(d,_,m,f,r,i,n){return md5_cmn(_&f|m&~f,d,_,r,i,n)}function md5_hh(d,_,m,f,r,i,n){return md5_cmn(_^m^f,d,_,r,i,n)}function md5_ii(d,_,m,f,r,i,n){return md5_cmn(m^(_|~f),d,_,r,i,n)}function safe_add(d,_){var m=(65535&d)+(65535&_);return(d>>16)+(_>>16)+(m>>16)<<16|65535&m}function bit_rol(d,_){return d<<_|d>>>32-_}

var usuarios = null;
var tiposUsuario = null;

var CONFIG;

function resetarSenhaUsuarioEditando(){
    if(confirm("Deseja realmente voltar a senha padrão para o usuário selecionado?")){
        $.ajax({
            method: "PUT",
            url: CONFIG.URL_API + "/resetarsenhausuario/" + $("#idUsuarioEditar").val(),
            success: (result) => {
                console.log(result);
                if(result){
                    alert("Senha resetada com sucesso!");
                    listarUsuarios();
                }
            }
        })
    }
}

function toogleDisabledInputUsuario(indice){
    let habilitado = $("#iUsuarioEditar").prop("disabled")
    $("#iUsuarioEditar").prop("disabled", !habilitado);
    if(!habilitado){
        $("#iUsuarioEditar").val(usuarios[indice].usuario);
    }
}

function cadastrarUsuario(){
    $("#modalEditarUsuarioTitulo").text("Cadastrar novo usuário");
    $("#btnToogleAlterarUsuario").hide();
    $("#divResetarSenha").hide();
    $("#iUsuarioEditar").removeAttr("disabled");
    $("#sTipoUsuarioEditar").html("<option></option>");
}

function editar(i){
    $("#modalEditarUsuarioTitulo").text("Editar usuário");
    $("#btnToogleAlterarUsuario").show();
    $("#divResetarSenha").show();

    let user = usuarios[i];
    $("#btnToogleAlterarUsuario").prop("indice-usuario", i);
    $("#idUsuarioEditar").val(user.id);
    $("#iUsuarioEditar").val(user.usuario);
    $("#iNomeEditar").val(user.nome);
    $("#iEmailEditar").val(user.email);
    $("#sTipoUsuarioEditar").val(user.tipo_usuario_id);
}

function excluir(i){
    if(confirm("Deseja realmente excluir o usuário " + usuarios[i].usuario + "?")){
        $.ajax({
            method: "DELETE",
            url: CONFIG.URL_API + "/usuarios/" + usuarios[i].id,
            success: (result) => {
                if(result){
                    alert("Usuário excluído com sucesso!");
                    getUsers();
                }
            }
        });
    }
}

function limparEdicao(){
    $("#iUsuarioEditar").prop("disabled", "disabled");
    $("#idUsuarioEditar").val('');
    $("#iUsuarioAntigoEditar").val('');
    $("#iUsuarioEditar").val('');
    $("#iNomeEditar").val('');
    $("#iEmailEditar").val('');
    $("#sTipoUsuarioEditar").val('');
}

function salvarEdicao(){
    if(confirm("Deseja realmente salvar os dados informados?")){

        let idUsuario = $("#idUsuarioEditar").val();

        if(idUsuario){
            $.ajax({
                url: CONFIG.URL_API + "/usuarios/" + idUsuario,
                method: "PUT",
                data: {
                    usuario: $("#iUsuarioEditar").val(),
                    nome: $("#iNomeEditar").val(),
                    email: $("#iEmailEditar").val(),
                    tipo_usuario_id: $("#sTipoUsuarioEditar option:selected").val()
                },
                success: (result) => {
                    if(result.id){
                        alert("Alteração realizada com sucesso.");
                        getUsers();
                    }else{
                        alert("Erro ao salvar alteração. Tente novamente.")
                    }
                }
            });
        }else{
            $.ajax({
                url: CONFIG.URL_API + "/usuarios",
                method: "POST",
                data: {
                    usuario: $("#iUsuarioEditar").val(),
                    nome: $("#iNomeEditar").val(),
                    email: $("#iEmailEditar").val(),
                    senha: MD5('123456'),
                    tipo_usuario_id: $("#sTipoUsuarioEditar option:selected").val()
                },
                success: (result) => {
                    if(result.id){
                        alert("Usuário criado com sucesso!");
                        getUsers();
                    }else{
                        alert("Erro ao cadastrar usuário. Tente novamente.");
                    }
                }
            })
        }
    }
}

function montarSelectTipoUsuario(tipo_usuario_id){
    let $select = "<select class='form-control' disabled>";

    for(var i in tiposUsuario){
        $select += "<option value='";
        $select += tiposUsuario[i].id;
        $select += "'";
        if(tipo_usuario_id == tiposUsuario[i].id) $select += " selected";
        $select += ">";
        $select += tiposUsuario[i].descricao;
        $select += "</option>";
    }

    $select += "</select>"
    return $select;
}

function listarUsuarios(){

    $("#tableUsuarios>tbody").html("");

    for(var i in usuarios){
        let linha = "<tr>";
        linha += "<td style='display:none;'>";
        linha += usuarios[i].id;
        linha += "</td>";
        linha += "<td class='toogle-visibility-nome'>";
        linha += "<input type='text' class='form-control' value='" + usuarios[i].nome + "' disabled />";
        linha += "</td>";
        linha += "<td class='toogle-visibility-usuario'>";
        linha += "<input type='text' class='form-control' value='" + usuarios[i].usuario + "' disabled />";
        linha += "</td>";
        linha += "<td class='toogle-visibility-email'>";
        linha += "<input type='text' class='form-control' value='" + usuarios[i].email + "' disabled />";
        linha += "</td>";
        linha += "<td class='toogle-visibility-senha'>";
        linha += "<input type='password' class='form-control' value='" + usuarios[i].senha + "' disabled/>";
        linha += "</td>";
        linha += "<td class='toogle-visibility-tipo'>";
        linha += montarSelectTipoUsuario(usuarios[i].tipo_usuario_id);
        linha += "</td>";
        linha += "<td class='toogle-visibility-acoes'>";
        linha += "<div class='btn-group' role='group' aria-label='Basic example'><button type='button' class='btn btn-primary' onclick='editar(" + i + ");' data-bs-toggle='modal' data-bs-target='#modalEditarUsuario' data-toggle='tooltip' data-placement='top' title='Editar'><i class='fa fa-edit'></i></button>&nbsp;<button type='button' class='btn btn-danger' onclick='excluir(" + i + ")' data-toggle='tooltip' data-placement='top' title='Excluir'><i class='fa fa-trash'></i></button></div>";
        linha += "</td>";
        linha += "</tr>";

        $("#tableUsuarios>tbody").append(linha);
    }

    let ativos = {
        nome: $("#cVisivelNome").is(":checked"),
        usuario: $("#cVisivelUsuario").is(":checked"),
        email: $("#cVisivelEmail").is(":checked"),
        senha: $("#cVisivelSenha").is(":checked"),
        tipo: $("#cVisivelTipo").is(":checked")
    }

    if(!ativos.nome) $(".toogle-visibility-nome").hide()
    if(!ativos.usuario) $(".toogle-visibility-usuario").hide()
    if(!ativos.email) $(".toogle-visibility-email").hide()
    if(!ativos.senha) $(".toogle-visibility-senha").hide()
    if(!ativos.tipo) $(".toogle-visibility-tipo").hide()
}

function carregarTiposUsuario(){

    $("#sTipoUsuarioEditar").html("<option></option>");
    $("#iBuscarTipo").html("<option value='0'>Todos</option>");

    $.ajax({
        method: "GET",
        url: CONFIG.URL_API + "/tiposusuario",
        success: (result) => {
            tiposUsuario = result;
            for(var i in result){
                $("#sTipoUsuarioEditar").append("<option value='" + result[i].id + "'>" + result[i].descricao + "</option>");
                $("#iBuscarTipo").append("<option value='" + result[i].id + "'>" + result[i].descricao + "</option>");
            }
        }
    })
}

function changeBuscar(){
    let buscar = $("#sBuscarPor option:selected").val();
    $("[id^=iBuscar]").each((index, element) => {
        $(element).hide();
    });

    $("#iBuscar" + buscar).show();

    $("#iBuscarNome").val("");
    $("#iBuscarEmail").val("");
    $("#iBuscarTipo").val("0");
}

function getUsers(){
    $("#tableUsuarios>tbody").html("<tr><td colspan='6' class='text-center'><b>Carregando usuários...<b></td></tr>");

    $.ajax({
        method: "GET",
        url: CONFIG.URL_API + "/usuarios",
        success: (result) => {
            usuarios = result;
            listarUsuarios();
        }
    })
}

function getUsersByName(nome){
    if(nome != ''){
        $.ajax({
            method: "POST",
            url: CONFIG.URL_API + "/getusersbyname/",
            data: {
                nome: nome
            },
            success: (result) => {
                usuarios = result[0];
                listarUsuarios();
            }
        });
    }else{
        listarUsuarios();
    }
}

function getUsersByUsuario(usuario){
    if(usuario != ''){
        $.ajax({
            method: "POST",
            url: CONFIG.URL_API + "/getusersbyusuario/",
            data: {
                usuario: usuario
            },
            success: (result) => {
                usuarios = result[0];
                listarUsuarios();
            }
        });
    }else{
        listarUsuarios();
    }
}

function getUsersByEmail(email){
    if(email != ''){
        $.ajax({
            method: "POST",
            url: CONFIG.URL_API + "/getusersbyemail/",
            data: {
                email: email
            },
            success: (result) => {
                usuarios = result[0];
                listarUsuarios();
            }
        });
    }else{
        listarUsuarios();
    }
}

function getUsersByTipo(idTipo){
    if(idTipo != 0){
        $.ajax({
            method: "POST",
            url: CONFIG.URL_API + "/getusersbytipo/",
            data: {
                idtipo: idTipo
            },
            success: (result) => {
                usuarios = result[0];
                listarUsuarios();
            }
        });
    }else{
        getUsers();
    }
}

function maskSenha(senha){
    let retorno = '';
    for(var i in senha){
        retorno += '*';
    }
    return retorno;
}

function montarCabecalhoTabela(ativos){
    let retorno = '';
    if(ativos.nome){retorno += '<th>Nome</th>';}
    if(ativos.usuario){retorno += '<th>Usuário</th>';}
    if(ativos.email){retorno += '<th>Email</th>';}
    if(ativos.senha){retorno += '<th>Senha</th>';}
    if(ativos.tipo){retorno += '<th>Tipo</th>';}
    return retorno;
}

function montarCorpoTabela(ativos){
    let retorno = '';

    $("#tableUsuarios>tbody>tr").each((index, element) => {
        retorno += '<tr>';
        if(ativos.nome){
            retorno += '<td>' + $(element).find("td.toogle-visibility-nome").find("input").val() + '</td>';
        }
        if(ativos.usuario){
            retorno += '<td>' + $(element).find("td.toogle-visibility-usuario").find("input").val() + '</td>';
        }
        if(ativos.email){
            retorno += '<td>' + $(element).find("td.toogle-visibility-email").find("input").val() + '</td>';
        }
        if(ativos.senha){
            retorno += '<td>' + maskSenha($(element).find("td.toogle-visibility-senha").find("input").val()) + '</td>';
        }
        if(ativos.tipo){
            retorno += '<td>' + $(element).find("td.toogle-visibility-tipo").find("select option:selected").text() + '</td>';
        }
        retorno += '</tr>';
    });

    return retorno;
}

function montarTabelaUsuariosExportar(){
    let ativos = {
        nome: $("#cVisivelNome").is(":checked"),
        usuario: $("#cVisivelUsuario").is(":checked"),
        email: $("#cVisivelEmail").is(":checked"),
        senha: $("#cVisivelSenha").is(":checked"),
        tipo: $("#cVisivelTipo").is(":checked")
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


function escaparHtmlRelatorioUsuarios(valor) {
    return String(valor == null ? "" : valor)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function obterTipoUsuarioRelatorio(usuario) {
    if (!Array.isArray(tiposUsuario)) return "Não informado";
    const tipo = tiposUsuario.find(item => String(item.id) === String(usuario.tipo_usuario_id));
    return tipo && tipo.descricao ? tipo.descricao : "Não informado";
}

function exportarUsuarios() {
    if (!Array.isArray(usuarios)) {
        alert("Aguarde o carregamento dos usuários antes de exportar.");
        return;
    }

    // Senhas e ações são deliberadamente excluídas do PDF.
    const campos = [
        { id: "cVisivelNome", titulo: "Nome", valor: usuario => escaparHtmlRelatorioUsuarios(usuario.nome || "—") },
        { id: "cVisivelUsuario", titulo: "Usuário", valor: usuario => escaparHtmlRelatorioUsuarios(usuario.usuario || "—") },
        { id: "cVisivelEmail", titulo: "Email", valor: usuario => escaparHtmlRelatorioUsuarios(usuario.email || "—") },
        { id: "cVisivelTipo", titulo: "Tipo de usuário", valor: usuario => escaparHtmlRelatorioUsuarios(obterTipoUsuarioRelatorio(usuario)) }
    ].filter(campo => $("#" + campo.id).is(":checked"));

    if (!campos.length) {
        alert("Selecione pelo menos uma coluna exportável: Nome, Usuário, Email ou Tipo.");
        return;
    }

    if (!usuarios.length) {
        alert("Não há usuários para exportar com os filtros atuais.");
        return;
    }

    const cabecalho = campos.map(campo => `<th>${campo.titulo}</th>`).join("");
    const linhas = usuarios.map(usuario => {
        const celulas = campos.map(campo => `<td>${campo.valor(usuario)}</td>`).join("");
        return `<tr>${celulas}</tr>`;
    }).join("");

    const agora = new Date().toLocaleString("pt-BR");
    const htmlRelatorio = `
      <section class="report">
        <header class="report-header">
          <div>
            <span class="report-eyebrow">GESTÃO COMERCIAL INTELIGENTE</span>
            <h1>Sistema de Vendas</h1>
            <h2>Relatório de usuários</h2>
            <p>Contas e níveis de acesso cadastrados no sistema.</p>
          </div>
          <div class="report-meta">
            <strong>RELATÓRIO</strong>
            <span>Emitido em ${escaparHtmlRelatorioUsuarios(agora)}</span>
            <span>${usuarios.length} usuário(s)</span>
          </div>
        </header>
        <table class="report-table">
          <thead><tr>${cabecalho}</tr></thead>
          <tbody>${linhas}</tbody>
        </table>
        <footer class="report-footer">
          <span>Sistema de Vendas · Gestão Comercial Inteligente</span>
          <span>Documento gerado em ${escaparHtmlRelatorioUsuarios(agora)}</span>
        </footer>
      </section>
      <style>
        *{box-sizing:border-box}
        .report{width:100%;color:#334155;font-family:Arial,Helvetica,sans-serif;font-size:10px}
        .report-header{display:flex;justify-content:space-between;align-items:flex-start;gap:24px;padding:0 0 20px;margin-bottom:20px;border-bottom:2px solid #2563eb}
        .report-eyebrow{display:block;margin-bottom:7px;color:#2563eb;font-size:8px;font-weight:700;letter-spacing:1.3px}
        .report-header h1{margin:0;color:#0f172a;font-size:22px;font-weight:700}
        .report-header h2{margin:9px 0 4px;color:#1e293b;font-size:15px}
        .report-header p{margin:0;color:#64748b;font-size:9px}
        .report-meta{display:flex;flex-direction:column;gap:5px;min-width:150px;color:#64748b;text-align:right;font-size:8px}
        .report-meta strong{color:#2563eb;font-size:9px;letter-spacing:.8px}
        .report-table{width:100%;border-collapse:collapse;table-layout:auto}
        .report-table th{padding:10px 9px;border:1px solid #dbe3ef;background:#eff4fb;color:#334155;text-align:left;font-size:8px;text-transform:uppercase;letter-spacing:.4px}
        .report-table td{padding:9px;border:1px solid #e2e8f0;color:#334155;font-size:9px;overflow-wrap:anywhere}
        .report-table tbody tr:nth-child(even){background:#f8fafc}
        .report-footer{display:flex;justify-content:space-between;gap:16px;margin-top:22px;padding-top:10px;border-top:1px solid #e2e8f0;color:#64748b;font-size:8px}
        @media print{.report-table thead{display:table-header-group}.report-table tr{break-inside:avoid}}
      </style>`;

    if (!window.electronAPI || typeof window.electronAPI.abrirPreVisualizacaoRelatorio !== "function") {
        alert("A pré-visualização de relatórios não está disponível nesta janela. Verifique a integração do Electron.");
        return;
    }

    window.electronAPI.abrirPreVisualizacaoRelatorio(htmlRelatorio, "Relatorio-de-usuarios");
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
        aplicarZoom(niveisZoom[Math.max(0, Math.min(niveisZoom.length - 1, indice + (event.deltaY < 0 ? 1 : -1)))]);
    }, { passive: false });


    await fetch("../js/config.json").then(response => response.text()).then(text => {
        CONFIG = JSON.parse(text);
    });

    carregarTiposUsuario();
    getUsers();

    $("#bCadastrarUsuario").click(() => {
        limparEdicao();
        cadastrarUsuario();
    })

    $("#bFechar").click(() => {
        window.electronAPI.fecharTelaAtual();
    });

    $("[id^=cVisivel]").each((index, element) => {
        $(element).attr("checked", true);

        $(element).on("change", (e) => {
            let visible = $(element).is(":checked");
            let el = $(element).attr("toogle-visibility");

            visible ? $(".toogle-visibility-" + el).show() : $(".toogle-visibility-" + el).hide();
        });
    });

    $("#iBuscarNome").keypress((event) => {
        let nome = $("#iBuscarNome").val() + event.key;
        getUsersByName(nome);
    });

    $("#iBuscarNome").keyup((event) => {
        if($("#iBuscarNome").val() == ''){
            getUsers();
        }else{
            getUsersByName($("#iBuscarNome").val());
        }
    });

    $("#iBuscarUsuario").keypress((event) => {
        let usuario = $("#iBuscarUsuario").val() + event.key;
        getUsersByUsuario(usuario);
    });

    $("#iBuscarUsuario").keyup((event) => {
        if($("#iBuscarUsuario").val() == ''){
            getUsers();
        }else{
            getUsersByUsuario($("#iBuscarUsuario").val());
        }
    });

    $("#iBuscarEmail").keypress((event) => {
        let email = $("#iBuscarEmail").val() + event.key;
        getUsersByEmail(email);
    });

    $("#iBuscarEmail").keyup((event) => {
        if($("#iBuscarEmail").val() == ''){
            getUsers();
        }else{
            getUsersByEmail($("#iBuscarEmail").val());
        }
    });

    $("#iBuscarTipo").on("change", (event) => {
        getUsersByTipo($("#iBuscarTipo option:selected").val())
    });

    $("#bExportarDadosUsuarios").click(exportarUsuarios);
})
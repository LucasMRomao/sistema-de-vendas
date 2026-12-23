const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
    logar : (user) => ipcRenderer.send('logar'),
    setUsuarioLogado: (idUsuario) => ipcRenderer.send('set-usuario-logado', idUsuario),
    getUsuarioLogado: () => ipcRenderer.invoke('get-usuario-logado'),
    setTitle: (title) => ipcRenderer.send('set-title', title),
    minimizarJanela: () => ipcRenderer.send('minimize-window'),
    alternarMaximizarJanela: () => ipcRenderer.send('toggle-maximize-window'),
    fecharSistema: () => ipcRenderer.send('sair-do-sistema'),
    logout: () => ipcRenderer.send('logout'),
    abrirCadastroUsuarios: () => ipcRenderer.send('abrir-cadastro-usuarios'),
    abrirCadastroProdutos: () => ipcRenderer.send('abrir-cadastro-produtos'),
    abrirCadastroClientes: () => ipcRenderer.send('abrir-cadastro-clientes'),
    abrirTelaConfiguracoes: () => ipcRenderer.send('abrir-tela-configuracoes'),
    abrirCadastroSetores: () => ipcRenderer.send('abrir-cadastro-setores'),
    fecharTelaAtual: () => ipcRenderer.send('fechar-tela-atual'),
    abrirPreVisualizacaoRelatorio: (html, nomeArquivo = 'Relatorio-de-clientes') => ipcRenderer.send('abrir-previsualizacao-relatorio', html, nomeArquivo),
    onCarregarConteudoRelatorio: (callback) => {
        const listener = (_event, html) => callback(html);
        ipcRenderer.on('carregar-conteudo-relatorio', listener);
        return () => ipcRenderer.removeListener('carregar-conteudo-relatorio', listener);
    },
    gerarPdfRelatorio: (nomeArquivo) => ipcRenderer.invoke('gerar-pdf-relatorio', nomeArquivo)
})
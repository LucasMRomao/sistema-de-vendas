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
    fecharTelaAtual: () => ipcRenderer.send('fechar-tela-atual')
})
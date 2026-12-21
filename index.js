const {app, BrowserWindow, ipcMain} = require('electron')
const path = require('path')

let idUsuarioLogado;

function createWindow () {

  let cadastroUsuariosWindow = null;
  let cadastroProdutosWindow = null;
  let cadastroClientesWindow = null;
  let configuracoesWindow = null;
  let loginWindow = null;
  let mainWindow = null;

  const abrirLogin = () => {
    loginWindow = new BrowserWindow({
      show: false,
      frame: false,
      webPreferences: { preload: path.join(__dirname, 'preload.js') }
    });
    loginWindow.loadFile(path.join(__dirname, 'sources/screens/login.html'));
    loginWindow.once('ready-to-show', () => loginWindow && loginWindow.show());
  };

  abrirLogin();

  ipcMain.on('logar', (event) => {
    if (mainWindow && !mainWindow.isDestroyed()) return;
    mainWindow = new BrowserWindow({
      frame: false,
      movable: true,
      webPreferences: {
          preload: path.join(__dirname, 'preload.js')
      }
    })

    mainWindow.loadFile(path.join(__dirname, 'sources/screens/index.html'));
    if (loginWindow && !loginWindow.isDestroyed()) loginWindow.close();
    loginWindow = null;
  })

  ipcMain.on('logout', (event) => {
    const senderWindow = BrowserWindow.fromWebContents(event.sender);
    if (!mainWindow || senderWindow !== mainWindow) return;

    idUsuarioLogado = undefined;

    [cadastroUsuariosWindow, cadastroProdutosWindow, cadastroClientesWindow, configuracoesWindow]
      .forEach((win) => { if (win && !win.isDestroyed()) win.close(); });
    cadastroUsuariosWindow = null;
    cadastroProdutosWindow = null;
    cadastroClientesWindow = null;
    configuracoesWindow = null;

    const janelaAnterior = mainWindow;

    // Abre a tela de login antes de fechar o Dashboard. Isso evita que o
    // evento window-all-closed encerre o Electron durante a transição.
    loginWindow = new BrowserWindow({
      show: false,
      frame: false,
      webPreferences: { preload: path.join(__dirname, 'preload.js') }
    });

    loginWindow.once('ready-to-show', () => {
      if (!loginWindow || loginWindow.isDestroyed()) return;
      loginWindow.show();
      mainWindow = null;
      if (janelaAnterior && !janelaAnterior.isDestroyed()) janelaAnterior.close();
    });

    loginWindow.loadFile(path.join(__dirname, 'sources/screens/login.html'));
  });

  ipcMain.on('set-usuario-logado', (event, idUsuario) => {
    idUsuarioLogado = idUsuario;
  })

  ipcMain.handle('get-usuario-logado', (event) => {
    return idUsuarioLogado;
  });

  ipcMain.on('abrir-cadastro-usuarios', () => {
    if(cadastroUsuariosWindow == null){
      cadastroUsuariosWindow = new BrowserWindow({
        frame: false,
        webPreferences: {
          preload: path.join(__dirname, 'preload.js')
        }
      })
  
      cadastroUsuariosWindow.loadURL(`file://${__dirname}/sources/screens/cadastro-de-usuarios.html`)
  
      cadastroUsuariosWindow.on("closed", () => {
        cadastroUsuariosWindow = null
      })
    }else{
      cadastroUsuariosWindow.show()
    }
  })

  ipcMain.on('abrir-cadastro-clientes', () => {
    if(cadastroClientesWindow == null){
      cadastroClientesWindow = new BrowserWindow({
        frame: false,
        webPreferences: {
          preload: path.join(__dirname, 'preload.js')
        }
      })
  
      cadastroClientesWindow.loadURL(`file://${__dirname}/sources/screens/cadastro-de-clientes.html`)
  
      cadastroClientesWindow.on("closed", () => {
        cadastroClientesWindow = null
      })
    }else{
      cadastroClientesWindow.show()
    }
  })

  ipcMain.on('abrir-cadastro-produtos', () => {
    if(cadastroProdutosWindow == null){
      cadastroProdutosWindow = new BrowserWindow({
        frame: false,
        webPreferences: {
          preload: path.join(__dirname, 'preload.js')
        }
      })

      cadastroProdutosWindow.loadURL(`file://${__dirname}/sources/screens/cadastro-de-produtos.html`)
  
      cadastroProdutosWindow.on("closed", () => {
        cadastroProdutosWindow = null
      })
    }else{
      cadastroProdutosWindow.show()
    }
  })

  ipcMain.on('abrir-tela-configuracoes', () => {
    if(configuracoesWindow == null){
      configuracoesWindow = new BrowserWindow({
        frame: false,
        webPreferences: {
          preload: path.join(__dirname, 'preload.js')
        }
      })

      configuracoesWindow.loadURL(`file://${__dirname}/sources/screens/configuracoes.html`)
  
      configuracoesWindow.on("closed", () => {
        configuracoesWindow = null
      })
    }else{
      configuracoesWindow.show()
    }
  });

  ipcMain.on('fechar-tela-atual', (event) => {
    event.sender.close()
  })

  ipcMain.on('sair-do-sistema', () => {
    app.quit()
  })

  ipcMain.on('minimize-window', (event) => {
    BrowserWindow.fromWebContents(event.sender)?.minimize()
  })

  ipcMain.on('toggle-maximize-window', (event) => {
    const win = BrowserWindow.fromWebContents(event.sender)
    if (!win) return
    if (win.isMaximized()) win.unmaximize()
    else win.maximize()
  })

  ipcMain.on('set-title', (event, title) => {
    const webContents = event.sender
    const win = BrowserWindow.fromWebContents(webContents)
    win.setTitle(title)
  })

}

app.whenReady().then(() => {
  createWindow()
  
  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit()
})
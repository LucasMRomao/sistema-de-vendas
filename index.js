const {app, BrowserWindow, ipcMain, dialog} = require('electron')
const path = require('path')
const fs = require('fs').promises

let idUsuarioLogado;

function createWindow () {

  let cadastroUsuariosWindow = null;
  let cadastroProdutosWindow = null;
  let cadastroClientesWindow = null;
  let configuracoesWindow = null;
  let cadastroSetoresWindow = null;
  let loginWindow = null;
  let mainWindow = null;
  const janelasRelatorio = new Set();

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
    mainWindow.maximize();
    if (loginWindow && !loginWindow.isDestroyed()) loginWindow.close();
    loginWindow = null;
  })

  ipcMain.on('logout', (event) => {
    const senderWindow = BrowserWindow.fromWebContents(event.sender);
    if (!mainWindow || senderWindow !== mainWindow) return;

    idUsuarioLogado = undefined;

    [cadastroUsuariosWindow, cadastroProdutosWindow, cadastroClientesWindow, configuracoesWindow, cadastroSetoresWindow]
      .forEach((win) => { if (win && !win.isDestroyed()) win.close(); });
    cadastroUsuariosWindow = null;
    cadastroProdutosWindow = null;
    cadastroClientesWindow = null;
    configuracoesWindow = null;
    cadastroSetoresWindow = null;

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
        width: 1400,
        height: 950,
        minWidth: 960,
        minHeight: 680,
        center: true,
        resizable: true,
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
        width: 1400,
        height: 950,
        minWidth: 960,
        minHeight: 680,
        center: true,
        resizable: true,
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
        width: 1400,
        height: 950,
        minWidth: 960,
        minHeight: 680,
        center: true,
        resizable: true,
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
        width: 1000,
        height: 760,
        minWidth: 760,
        minHeight: 620,
        center: true,
        resizable: true,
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

  ipcMain.on('abrir-cadastro-setores', () => {
    if (cadastroSetoresWindow == null) {
      cadastroSetoresWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        minWidth: 800,
        minHeight: 600,
        center: true,
        resizable: true,
        frame: false,
        webPreferences: { preload: path.join(__dirname, 'preload.js') }
      });
      cadastroSetoresWindow.loadFile(path.join(__dirname, 'sources/screens/cadastro-de-setores.html'));
      cadastroSetoresWindow.on('closed', () => { cadastroSetoresWindow = null; });
    } else {
      cadastroSetoresWindow.show();
      cadastroSetoresWindow.focus();
    }
  });

  // Abre a pré-visualização para as telas de clientes e produtos.
  ipcMain.on('abrir-previsualizacao-relatorio', (event, htmlRelatorio, nomeArquivo = 'Relatorio-de-clientes') => {
    const senderWindow = BrowserWindow.fromWebContents(event.sender);
    const janelasAutorizadas = [cadastroClientesWindow, cadastroProdutosWindow, cadastroUsuariosWindow];

    if (!senderWindow || !janelasAutorizadas.includes(senderWindow)) return;
    if (typeof htmlRelatorio !== 'string' || htmlRelatorio.length > 10_000_000) return;

    const nomeArquivoSeguro = String(nomeArquivo || 'Relatorio-de-clientes')
      .replace(/[\\/:*?"<>|]/g, '_')
      .trim() || 'Relatorio-de-clientes';

    const relatorioWindow = new BrowserWindow({
      width: 1100,
      height: 850,
      minWidth: 800,
      minHeight: 600,
      parent: senderWindow,
      modal: false,
      show: false,
      title: 'Pré-visualização do relatório',
      webPreferences: {
        preload: path.join(__dirname, 'preload.js')
      }
    });

    janelasRelatorio.add(relatorioWindow);
    relatorioWindow.once('closed', () => janelasRelatorio.delete(relatorioWindow));

    relatorioWindow.once('ready-to-show', () => relatorioWindow.show());
    relatorioWindow.webContents.once('did-finish-load', () => {
      relatorioWindow.webContents.send('carregar-conteudo-relatorio', { html: htmlRelatorio, nomeArquivo: nomeArquivoSeguro });
    });

    relatorioWindow.loadFile(path.join(__dirname, 'sources/screens/relatorio-preview.html'));
  });

  // Gera o PDF a partir do conteúdo exibido na própria janela de prévia.
  ipcMain.handle('gerar-pdf-relatorio', async (event, nomeArquivo) => {
    const senderWindow = BrowserWindow.fromWebContents(event.sender);
    if (!senderWindow || !janelasRelatorio.has(senderWindow)) {
      throw new Error('Janela de relatório não autorizada.');
    }

    const nomeSeguro = String(nomeArquivo || 'relatorio')
      .replace(/[\\/:*?"<>|]/g, '_')
      .trim() || 'relatorio';

    const resultado = await dialog.showSaveDialog(senderWindow, {
      title: 'Salvar relatório em PDF',
      defaultPath: `${nomeSeguro}.pdf`,
      buttonLabel: 'Salvar',
      filters: [{ name: 'Documento PDF', extensions: ['pdf'] }]
    });

    if (resultado.canceled || !resultado.filePath) {
      return { cancelado: true };
    }

    const pdf = await senderWindow.webContents.printToPDF({
      printBackground: true,
      pageSize: 'A4',
      margins: { top: 0.4, bottom: 0.4, left: 0.4, right: 0.4 }
    });

    await fs.writeFile(resultado.filePath, pdf);
    return { cancelado: false, caminho: resultado.filePath };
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
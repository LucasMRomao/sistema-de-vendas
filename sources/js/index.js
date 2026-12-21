const THEME_KEY = "sistema-vendas-theme";
const ZOOM_KEY = "sistema-vendas-zoom";
const ZOOM_LEVELS = [90, 100, 110, 120, 130, 140];

$(() => {
  const savedTheme = localStorage.getItem(THEME_KEY);
  applyTheme(savedTheme === "dark" ? "dark" : "light");

  const savedZoom = Number(localStorage.getItem(ZOOM_KEY));
  applyZoom(ZOOM_LEVELS.includes(savedZoom) ? savedZoom : 100);

  $("#navUsuarios, #cardUsuarios").on("click", () => window.electronAPI.abrirCadastroUsuarios());
  $("#navProdutos, #cardProdutos").on("click", () => window.electronAPI.abrirCadastroProdutos());
  $("#navClientes, #cardClientes").on("click", () => window.electronAPI.abrirCadastroClientes());
  $("#navConfiguracoes, #cardConfiguracoes").on("click", () => window.electronAPI.abrirTelaConfiguracoes());

  $("#zoomOut").on("click", () => changeZoom(-1));
  $("#zoomIn").on("click", () => changeZoom(1));
  $("#zoomReset").on("click", () => applyZoom(100));

  $(document).on("keydown", (event) => {
    if (!event.ctrlKey && !event.metaKey) return;

    const key = event.key;
    if (["+", "=", "-", "_", "0"].includes(key)) {
      event.preventDefault();
      if (key === "0") applyZoom(100);
      else if (key === "-" || key === "_") changeZoom(-1);
      else changeZoom(1);
    }
  });

  // Permite ajustar o zoom com Ctrl + roda do mouse sem acionar o zoom nativo.
  document.addEventListener("wheel", (event) => {
    if (!event.ctrlKey && !event.metaKey) return;

    event.preventDefault();
    if (event.deltaY < 0) changeZoom(1);
    else if (event.deltaY > 0) changeZoom(-1);
  }, { passive: false });

  $("#themeToggle").on("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem(THEME_KEY, nextTheme);
  });

  $("#logoutButton").on("click", () => {
    if (confirm("Deseja realmente encerrar sua sessão?")) {
      window.electronAPI.logout();
    }
  });

  $("#minimizeWindow").on("click", () => window.electronAPI.minimizarJanela());
  $("#maximizeWindow").on("click", () => window.electronAPI.alternarMaximizarJanela());
  $("#closeWindow").on("click", () => {
    if (confirm("Deseja realmente sair do sistema?")) window.electronAPI.fecharSistema();
  });
});

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  $("#themeIcon").text(isDark ? "☀" : "☾");
  $("#themeLabel").text(isDark ? "Tema claro" : "Tema escuro");
}


function changeZoom(direction) {
  const current = Number(document.documentElement.dataset.zoom || 100);
  const currentIndex = ZOOM_LEVELS.indexOf(current);
  const nextIndex = Math.max(0, Math.min(ZOOM_LEVELS.length - 1, currentIndex + direction));
  applyZoom(ZOOM_LEVELS[nextIndex]);
}

function applyZoom(level) {
  document.documentElement.dataset.zoom = String(level);
  document.body.style.zoom = `${level}%`;
  $("#zoomReset").text(`${level}%`);
  $("#zoomOut").prop("disabled", level === ZOOM_LEVELS[0]);
  $("#zoomIn").prop("disabled", level === ZOOM_LEVELS[ZOOM_LEVELS.length - 1]);
  localStorage.setItem(ZOOM_KEY, String(level));
}

// Referencias a los elementos que mostraremos o modificaremos desde JavaScript.
const serverPill = document.querySelector('#serverPill');
const serverPillText = document.querySelector('#serverPillText');
const terminalState = document.querySelector('#terminalState');
const metricStatus = document.querySelector('#metricStatus');
const metricStatusDetail = document.querySelector('#metricStatusDetail');
const metricNode = document.querySelector('#metricNode');
const metricNodeDetail = document.querySelector('#metricNodeDetail');
const metricTime = document.querySelector('#metricTime');
const copyEndpointButton = document.querySelector('#copyEndpoint');
const themeToggle = document.querySelector('#themeToggle');
const themeIcon = document.querySelector('#themeIcon');
const toast = document.querySelector('#toast');

// Consulta nuestro propio endpoint /status para comprobar que el backend responde.
async function refreshServerStatus() {
  try {
    const response = await fetch('/status', { cache: 'no-store' });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const payload = await response.json();
    const { data } = payload;

    // Actualiza los indicadores visuales con datos reales recibidos desde Express.
    serverPill.classList.add('is-online');
    serverPill.classList.remove('is-error');
    serverPillText.textContent = 'Servidor operativo';
    terminalState.textContent = '● ONLINE';

    metricStatus.textContent = 'ONLINE';
    metricStatus.classList.add('online');
    metricStatusDetail.textContent = payload.message;

    metricNode.textContent = data.nodeVersion;
    metricNodeDetail.textContent = data.application;

    const timestamp = new Date(data.timestamp);
    metricTime.textContent = timestamp.toLocaleTimeString('es-CL', { hour12: false });
  } catch (error) {
    // Si la petición falla, la interfaz lo informa sin romper el resto de la página.
    serverPill.classList.remove('is-online');
    serverPill.classList.add('is-error');
    serverPillText.textContent = 'Servidor no disponible';
    terminalState.textContent = '● OFFLINE';

    metricStatus.textContent = 'OFFLINE';
    metricStatus.classList.remove('online');
    metricStatusDetail.textContent = 'No fue posible consultar /status';
    metricNode.textContent = '—';
    metricNodeDetail.textContent = error.message;
    metricTime.textContent = '--:--:--';
  }
}

// Muestra una notificación breve en pantalla para acciones pequeñas de la interfaz.
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');

  window.setTimeout(() => {
    toast.classList.remove('show');
  }, 1700);
}

// Copia una URL completa del endpoint para facilitar pruebas desde navegador o Postman.
copyEndpointButton.addEventListener('click', async () => {
  const endpoint = copyEndpointButton.dataset.endpoint;
  const fullUrl = `${window.location.origin}${endpoint}`;

  try {
    await navigator.clipboard.writeText(fullUrl);
    showToast('Endpoint copiado');
  } catch {
    showToast(fullUrl);
  }
});

// Cambia entre tema oscuro y claro, guardando la elección en localStorage.
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeIcon.textContent = theme === 'dark' ? '☾' : '☀';
  themeToggle.setAttribute(
    'aria-label',
    theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'
  );
}

const savedTheme = localStorage.getItem('tp-theme');
const preferredTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
applyTheme(savedTheme || preferredTheme);

themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.dataset.theme;
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

  localStorage.setItem('tp-theme', nextTheme);
  applyTheme(nextTheme);
});

// Ejecuta la consulta al cargar la página y luego cada 10 segundos.
refreshServerStatus();
window.setInterval(refreshServerStatus, 30000);

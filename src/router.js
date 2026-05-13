// Importar renders
import { renderHome } from './views/home.js';
import { renderChat } from './views/chatview.js';
import { renderAbout } from './views/about.js';
import { renderNotFound } from './views/notFound.js';

// Tabla de rutas
const routes = { 
  '/src/index.html': renderHome, 
  '/': renderHome,
  '/chat': renderChat,
  '/about': renderAbout,
};

// Router: lee pathname y renderiza
export function router() {
  const path = window.location.pathname;
  const render = routes[path] || renderNotFound;
  render();
}

export function navigateTo(path) {
  history.pushState(null, '', path);
  router(); // CRÍTICO: pushState NO dispara popstate
}
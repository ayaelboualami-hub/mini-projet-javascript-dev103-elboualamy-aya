
const API = 'https://670ed5b73e7151861655eaa3.mockapi.io/Stagiaire';

function getUser() {
  const data = sessionStorage.getItem('currentUser');
  if (!data) { window.location.href = 'login.html'; return null; }
  return JSON.parse(data);
}

function setUser(user) {
  sessionStorage.setItem('currentUser', JSON.stringify(user));
}

function logout() {
  sessionStorage.removeItem('currentUser');
  window.location.href = 'login.html';
}


function applyUserColor() {
  const user = getUser();
  if (user && user.couleur) {
    document.documentElement.style.setProperty('--user-color', user.couleur);
    document.body.style.setProperty('--primary', user.couleur);
  }
}


function renderLayout(activeMenu) {
  const user = getUser();
  if (!user) return;

  applyUserColor();

  // Header
  const header = document.getElementById('header');
  if (header) {
    header.innerHTML = `
      <div class="header-logo">
        <div class="logo-icon">JS</div>
        <div class="logo-text">ISTA Hay Salam</div>
      </div>
      <div class="header-user">
        <span class="user-name">👤 ${user.prenom} ${user.nom}</span>
        <button class="btn btn-outline btn-sm" onclick="logout()">Se Déconnecter</button>
      </div>
    `;
  }

  
  const visitorMenu = [
    { href: 'layout.html?page=accueil', label: '🏠 Accueil', key: 'accueil' },
    { href: 'layout.html?page=profil', label: '👤 Mon Profil', key: 'profil' },
    { href: 'layout.html?page=couleur', label: '🎨 Ma Couleur', key: 'couleur' },
    { href: 'layout.html?page=demandes', label: '📋 Mes Demandes', key: 'demandes' },
  ];

  const adminMenu = [
    ...visitorMenu,
    { href: 'layout.html?page=utilisateurs', label: '👥 Utilisateurs', key: 'utilisateurs' },
    { href: 'layout.html?page=ajouter', label: '➕ Ajouter', key: 'ajouter' },
    { href: 'layout.html?page=admin-demandes', label: '📂 Gestion Demandes', key: 'admin-demandes' },
  ];

  const menuItems = user.admin ? adminMenu : visitorMenu;

 
  const navbar = document.getElementById('navbar');
  if (navbar) {
    navbar.innerHTML = menuItems.map(item =>
      `<a href="${item.href}" class="${activeMenu === item.key ? 'active' : ''}">${item.label}</a>`
    ).join('');
  }

  
  const sidebar = document.getElementById('sidebar');
  if (sidebar) {
    const section = user.admin ? 'Menu Admin' : 'Menu Visiteur';
    sidebar.innerHTML = `<div class="menu-section">${section}</div>` +
      menuItems.map(item =>
        `<a href="${item.href}" class="${activeMenu === item.key ? 'active' : ''}">${item.label}</a>`
      ).join('');
  }

  
  const footer = document.getElementById('footer');
  if (footer) {
    footer.innerHTML = `
      <div class="footer-address">
        📍 Hay Salam, Rabat, Maroc | ISTA – Module M105 JavaScript
      </div>
      <div class="social-links">
        <a href="#" class="social-link" title="Facebook">f</a>
        <a href="#" class="social-link" title="Instagram">📷</a>
        <a href="#" class="social-link" title="Twitter">𝕏</a>
        <a href="#" class="social-link" title="LinkedIn">in</a>
      </div>
    `;
  }
}
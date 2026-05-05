/* =============================================
   HUESO BLANCO - Shared Components
   ============================================= */

// ---- Determine active page ----
function setActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

// ---- Hamburger menu ----
function initHamburger() {
  const btn = document.querySelector('.nav-hamburger');
  const links = document.querySelector('.nav-links');
  if (!btn || !links) return;
  btn.addEventListener('click', () => {
    links.classList.toggle('open');
    btn.setAttribute('aria-expanded', links.classList.contains('open'));
  });
  // Close on link click
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
}

// ---- Toast notification ----
function showToast(msg, duration = 3000) {
  let toast = document.getElementById('global-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'global-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<span>✓</span> ${msg}`;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}

// ---- Scroll animations ----
function initScrollAnims() {
  const els = document.querySelectorAll('[data-animate]');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('animate-fadeup');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => io.observe(el));
}

// ---- Auth state (simulated) ----
const auth = {
  isLoggedIn: () => sessionStorage.getItem('hb_user') !== null,
  getUser: () => JSON.parse(sessionStorage.getItem('hb_user') || 'null'),
  login: (user) => { sessionStorage.setItem('hb_user', JSON.stringify(user)); updateNavAuth(); },
  logout: () => { sessionStorage.removeItem('hb_user'); updateNavAuth(); window.location.href = 'index.html'; },
};

function updateNavAuth() {
  const cta = document.querySelector('.nav-cta');
  if (!cta) return;
  const user = auth.getUser();
  if (user) {
    cta.innerHTML = `
      <span style="font-size:.85rem;color:var(--mid);font-weight:500">Hola, ${user.name.split(' ')[0]} 👋</span>
      <button class="btn-nav-login" onclick="auth.logout()">Salir</button>
      <a href="perfil-mascota.html" class="btn-nav-primary">Mi mascota 🐾</a>
    `;
  } else {
    cta.innerHTML = `
      <a href="login.html" class="btn-nav-login">Iniciar sesión</a>
      <a href="planes.html" class="btn-nav-primary">Ver planes</a>
    `;
  }
}

// ---- Pet state (simulated) ----
const petStore = {
  save: (pet) => localStorage.setItem('hb_pet', JSON.stringify(pet)),
  get: () => JSON.parse(localStorage.getItem('hb_pet') || 'null'),
  clear: () => localStorage.removeItem('hb_pet'),
};

// ---- Init on DOM ready ----
document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  initHamburger();
  initScrollAnims();
  updateNavAuth();
});

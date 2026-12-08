// ============================================================
//  MediConnect — shared.js
// ============================================================

const MC = {
  session: (() => {
    try { return JSON.parse(localStorage.getItem('mc_session') || 'null'); } catch { return null; }
  })(),

  setSession(data) {
    localStorage.setItem('mc_session', JSON.stringify(data));
    MC.session = data;
  },

  clearSession() {
    localStorage.removeItem('mc_session');
    MC.session = null;
  },

  root: (() => {
    const p = window.location.pathname;
    return p.includes('/html/') ? '../' : './';
  })(),

  page: window.location.pathname.split('/').pop().replace('.html', ''),
};

// ── NAV LINKS per role ────────────────────────────────────
const NAV_LINKS = {
  patient: [
    { href: 'patient-dashboard.html', label: 'Dashboard',   icon: '⊞' },
    { href: 'upload-tests.html',      label: 'Upload Tests', icon: '🧪' },
    { href: 'upload-xray.html',       label: 'Upload X-Ray', icon: '🩻' },
    { href: 'doctors.html',           label: 'Find Doctors', icon: '🩺' },
  ],
 doctor: [
    { href: 'doctor-dashboard.html', label: 'Dashboard',  icon: '⊞' },
    { href: 'doctors.html',          label: 'All Doctors', icon: '🩺' },
    { href: 'doctor-my-profile.html', label: 'My Profile',  icon: '👤' }, 
 ],
  admin: [
    { href: 'admin-dashboard.html', label: 'Dashboard', icon: '⊞' },
    { href: 'admin-doctors.html',   label: 'Doctors',   icon: '🩺' },
    { href: 'admin-tests.html',     label: 'Lab Tests', icon: '🧪' },
    { href: 'admin-patients.html',  label: 'Patients',  icon: '👥' },
  ],
  public: [
    { href: 'index.html', label: 'Home', icon: '🏠' },
  ],
};

// ── RENDER NAVBAR ─────────────────────────────────────────
function renderNavbar(activePage) {
  activePage = activePage || '';
  var s    = MC.session;
  var role = s ? s.role : 'public';
  var root = MC.root;
  var links = NAV_LINKS[role] || NAV_LINKS.public;

  var linkHTML = links.map(function(l) {
    var isActive = activePage && (l.href.indexOf(activePage) !== -1 || activePage === l.href.replace('.html',''));
    return '<li><a href="' + root + 'html/' + l.href + '" class="' + (isActive ? 'active' : '') + '">' + l.icon + ' ' + l.label + '</a></li>';
  }).join('');

  var rightHTML = '';
  if (s) {
    var initials = s.initials || (s.name ? s.name.split(' ').map(function(w){return w[0];}).join('').slice(0,2).toUpperCase() : '?');
    rightHTML =
      '<div class="nav-avatar" id="navAvatar" onclick="this.classList.toggle(\'open\')" title="' + s.name + '">' +
        initials +
        '<div class="nav-avatar-menu">' +
          '<div style="padding:.6rem .8rem .4rem;font-size:.8rem;font-weight:700;color:var(--gray-400)">' + s.name + '</div>' +
          '<hr/>' +
          (role === 'patient' ? '<a href="' + root + 'html/patient-dashboard.html">⊞ Dashboard</a>' : '') +
          (role === 'doctor'  ? '<a href="' + root + 'html/doctor-dashboard.html">⊞ Dashboard</a>' : '') +
          (role === 'admin'   ? '<a href="' + root + 'html/admin-dashboard.html">⊞ Dashboard</a>' : '') +
          '<hr/>' +
          '<a href="#" class="danger" onclick="mcLogout(event)">↩ Logout</a>' +
        '</div>' +
      '</div>';
  } else {
    rightHTML =
      '<a href="' + root + 'html/login.html" class="nav-btn nav-btn-ghost">Sign In</a>' +
      '<a href="' + root + 'html/choose-role.html" class="nav-btn nav-btn-solid">Get Started</a>';
  }

  return '<nav class="navbar">' +
    '<a href="' + root + 'html/index.html" class="nav-logo">' +
      '<div class="nav-logo-mark">🏥</div>' +
      '<span class="nav-logo-text">Medi<b>Connect</b></span>' +
    '</a>' +
    '<div class="nav-gap"></div>' +
    '<ul class="nav-links">' + linkHTML + '</ul>' +
    rightHTML +
  '</nav>';
}

// ── RENDER FOOTER ─────────────────────────────────────────
function renderFooter() {
  var root = MC.root;
  return '<footer class="footer">' +
    '<div class="footer-grid">' +
      '<div class="footer-brand">' +
        '<a href="' + root + 'html/index.html" class="footer-brand-logo">' +
          '<span style="font-size:1.3rem">🏥</span>' +
          '<span>Medi<b>Connect</b></span>' +
        '</a>' +
        '<p>Your trusted health companion. Upload tests, analyze results, and connect with top doctors across Lebanon.</p>' +
      '</div>' +
      '<div class="footer-col">' +
        '<h4>For Patients</h4>' +
        '<ul>' +
          '<li><a href="' + root + 'html/signup-patient.html">Join as Patient</a></li>' +
          '<li><a href="' + root + 'html/login.html">Patient Login</a></li>' +
          '<li><a href="' + root + 'html/doctors.html">Find Doctors</a></li>' +
        '</ul>' +
      '</div>' +
      '<div class="footer-col">' +
        '<h4>For Doctors</h4>' +
        '<ul>' +
          '<li><a href="' + root + 'html/signup-doctor.html">Join as Doctor</a></li>' +
          '<li><a href="' + root + 'html/login.html">Doctor Login</a></li>' +
          '<li><a href="' + root + 'html/doctor-dashboard.html">Dashboard</a></li>' +
        '</ul>' +
      '</div>' +
      //'<div class="footer-col">' +
       // '<h4>Support</h4>' +
       // '<ul>' +
       //   '<li><a href="#">Help Center</a></li>' +
         // '<li><a href="#">Privacy Policy</a></li>' +
          //'<li><a href="#">Terms of Service</a></li>' +
         // '<li><a href="#">Contact Us</a></li>' +
       // '</ul>' +
      //'</div>' +
    '</div>' +
    '<div class="footer-bottom">' +
      '<span>© 2025 MediConnect. All rights reserved.</span>' +
      //'<div class="footer-bottom-links">' +
      //  '<a href="#">Privacy</a>' +
        //'<a href="#">Terms</a>' +
       //'<a href="#">Contact</a>' +
     // '</div>' +
    '</div>' +
  '</footer>';
}

// ── BACK BUTTON ───────────────────────────────────────────
function renderBackBtn(label, href) {
  label = label || 'Back';
  var target = href || 'javascript:history.back()';
  return '<a href="' + target + '" class="back-btn" ' + (!href ? 'onclick="history.back();return false;"' : '') + '>' +
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>' +
    label +
  '</a>';
}

// ── LOGOUT ────────────────────────────────────────────────
function mcLogout(e) {
  e.preventDefault();
  MC.clearSession();
  window.location.href = MC.root + 'html/login.html';
}

// ── GUARD: redirect if not logged in ─────────────────────
function requireAuth(role) {
  var s = MC.session;
  if (!s) { window.location.href = MC.root + 'html/login.html'; return false; }
  if (role && s.role !== role) { window.location.href = MC.root + 'html/login.html'; return false; }
  return true;
}

// ── INIT ON DOM READY ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
  var navRoot    = document.getElementById('nav-root');
  var footRoot   = document.getElementById('foot-root');
  var navHolder  = document.getElementById('navbar-placeholder');
  var footHolder = document.getElementById('footer-placeholder');
  var activePage = MC.page;

  if (navRoot)   navRoot.innerHTML   = renderNavbar(activePage);
  if (footRoot)  footRoot.innerHTML  = renderFooter();
  if (navHolder) navHolder.innerHTML = renderNavbar(activePage);
  if (footHolder)footHolder.innerHTML= renderFooter();

  document.addEventListener('click', function(e) {
    var av = document.getElementById('navAvatar');
    if (av && !av.contains(e.target)) av.classList.remove('open');
  });
});

// ── TOAST ─────────────────────────────────────────────────
function showToast(msg, type) {
  type = type || 'success';
  var t = document.getElementById('mc-toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'mc-toast';
    t.style.cssText = 'position:fixed;bottom:1.5rem;right:1.5rem;z-index:9999;padding:.75rem 1.25rem;border-radius:12px;font-size:.875rem;font-weight:600;font-family:DM Sans,sans-serif;box-shadow:0 8px 32px rgba(0,0,0,.2);transition:opacity .3s;max-width:320px;';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.background = type === 'error' ? '#e85d4a' : type === 'warn' ? '#f59e0b' : '#059669';
  t.style.color = '#fff';
  t.style.opacity = '1';
  clearTimeout(t._tid);
  t._tid = setTimeout(function() { t.style.opacity = '0'; }, 3200);
}


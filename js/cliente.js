// Login simulado com localStorage
const loginForm = document.getElementById('login-form');
const loginBox = document.getElementById('login-box');
const portal = document.getElementById('portal');
const logoutBtn = document.getElementById('logout');

function checkLogin() {
  if (localStorage.getItem('onix_logged') === 'true') {
    loginBox.style.display = 'none';
    portal.style.display = 'block';
  }
}

if (loginForm) {
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    localStorage.setItem('onix_logged', 'true');
    loginBox.style.display = 'none';
    portal.style.display = 'block';
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener('click', function() {
    localStorage.removeItem('onix_logged');
    portal.style.display = 'none';
    loginBox.style.display = 'block';
  });
}

checkLogin();
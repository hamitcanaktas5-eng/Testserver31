const ADMIN_EMAIL    = 'hamitcanaktas5@gmail.com';
const ADMIN_PASSWORD = 'Roxyzirve';

function handleKey(e) {
    if (e.key === 'Enter') handleLogin();
}

function togglePw() {
    var input = document.getElementById('adminPassword');
    var icon  = document.getElementById('pwEyeIcon');
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

function hideError() {
    document.getElementById('errorBox').classList.remove('show');
}

function showError(msg) {
    var box = document.getElementById('errorBox');
    document.getElementById('errorText').textContent = msg;
    box.classList.remove('show');
    setTimeout(function() { box.classList.add('show'); }, 10);
}

function setLoading(loading) {
    var btn     = document.getElementById('btnLogin');
    var spinner = document.getElementById('loginSpinner');
    var icon    = document.getElementById('loginIcon');
    var text    = document.getElementById('loginText');
    btn.disabled          = loading;
    spinner.style.display = loading ? 'block' : 'none';
    icon.style.display    = loading ? 'none'  : 'inline';
    text.textContent      = loading ? 'Giriş yapılıyor...' : 'Giriş Yap';
}

async function handleLogin() {
    var email    = document.getElementById('adminEmail').value.trim();
    var password = document.getElementById('adminPassword').value;

    if (!email || !password) {
        showError('E-posta ve şifre alanları boş bırakılamaz.');
        return;
    }

    setLoading(true);
    await new Promise(function(r) { setTimeout(r, 900); });

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        sessionStorage.setItem('roxy_admin', 'true');
        sessionStorage.setItem('roxy_admin_email', email);
        document.getElementById('loginText').textContent = '✓ Yönlendiriliyor...';
        await new Promise(function(r) { setTimeout(r, 400); });
        window.location.href = 'admin-dashboard.html';
    } else {
        setLoading(false);
        showError('Hatalı e-posta veya şifre. Lütfen tekrar deneyin.');
        document.getElementById('adminPassword').value = '';
    }
}

window.addEventListener('DOMContentLoaded', function() {
    document.getElementById('adminEmail').focus();
    if (sessionStorage.getItem('roxy_admin') === 'true') {
        window.location.href = 'admin-dashboard.html';
    }
});

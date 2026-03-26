/*
   localStorage-based
*/

const STORAGE_KEY = 'yokai_users';
const SESSION_KEY = 'yokai_session';

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function hashSimple(str) {
  // Hash simples pra aula
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(36);
}

function setSession(user) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify({ username: user.username, email: user.email }));
}

function getSession() {
  try {
    return JSON.parse(sessionStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}

function showError(el, msg) {
  el.textContent = msg;
  el.style.display = 'block';
}

function hideError(el) {
  el.style.display = 'none';
}

function showSuccess(el, msg) {
  el.textContent = msg;
  el.style.display = 'block';
}

//  Cadastro
function initRegister() {
  const form = document.getElementById('form-cadastro');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const email    = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirm  = document.getElementById('confirm').value;

    const errUsername = document.getElementById('err-username');
    const errEmail    = document.getElementById('err-email');
    const errPassword = document.getElementById('err-password');
    const errConfirm  = document.getElementById('err-confirm');
    const successMsg  = document.getElementById('success-msg');

    [errUsername, errEmail, errPassword, errConfirm].forEach(hideError);

    let valid = true;

    if (username.length < 3) {
      showError(errUsername, 'Usuário deve ter pelo menos 3 caracteres.');
      valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError(errEmail, 'Insira um e-mail válido.');
      valid = false;
    }

    if (password.length < 6) {
      showError(errPassword, 'Senha deve ter pelo menos 6 caracteres.');
      valid = false;
    }

    if (password !== confirm) {
      showError(errConfirm, 'As senhas não coincidem.');
      valid = false;
    }

    if (!valid) return;

    const users = getUsers();

    if (users.find(u => u.username === username)) {
      showError(errUsername, 'Este nome de usuário já existe.');
      return;
    }

    if (users.find(u => u.email === email)) {
      showError(errEmail, 'Este e-mail já está cadastrado.');
      return;
    }

    // salvar usuario JSon
    const newUser = {
      username,
      email,
      password: hashSimple(password),
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    saveUsers(users);

    // Settar sessao
    setSession(newUser);

    // sucesso redirecionamento 
    showSuccess(successMsg, `✓ Conta criada! Redirecionando...`);
    document.getElementById('btn-submit').disabled = true;

    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1200);
  });
}

//  Login 
function initLogin() {
  const form = document.getElementById('form-login');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const identifier = document.getElementById('identifier').value.trim();
    const password   = document.getElementById('password').value;

    const errIdentifier = document.getElementById('err-identifier');
    const errPassword   = document.getElementById('err-password');
    const errGlobal     = document.getElementById('err-global');

    [errIdentifier, errPassword, errGlobal].forEach(hideError);

    let valid = true;

    if (!identifier) {
      showError(errIdentifier, 'Informe seu usuário ou e-mail.');
      valid = false;
    }
    if (!password) {
      showError(errPassword, 'Informe sua senha.');
      valid = false;
    }
    if (!valid) return;

    const users = getUsers();
    const hashed = hashSimple(password);

    const user = users.find(u =>
      (u.username === identifier || u.email === identifier) &&
      u.password === hashed
    );

    if (!user) {
      showError(errGlobal, 'Usuário ou senha incorretos.');
      // Shake animation
      form.style.animation = 'shake 0.4s ease';
      setTimeout(() => form.style.animation = '', 400);
      return;
    }

    // login valido
    setSession(user);
    window.location.href = 'manutencao.html';
  });
}

// inciando
document.addEventListener('DOMContentLoaded', () => {
  initRegister();
  initLogin();
});

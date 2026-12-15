/* Pequeños Cuidados - lógica demostrativa del frontend */
const STORAGE_KEY = "pc_users";
const SESSION_KEY = "pc_session";

function getUsers() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch { return []; }
}
function saveUsers(users) { localStorage.setItem(STORAGE_KEY, JSON.stringify(users)); }
function showMessage(element, message, isError=false) {
    if (!element) return;
    element.textContent = message;
    element.style.color = isError ? "#b54747" : "#477c78";
}

// Registro
const registerForm = document.getElementById("registerForm");
if (registerForm) {
    registerForm.addEventListener("submit", event => {
    event.preventDefault();
    const fullName = document.getElementById("fullName").value.trim();
    const documentId = document.getElementById("documentId").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const username = document.getElementById("registerUser").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmation = document.getElementById("confirmPassword").value;
    const feedback = document.getElementById("registerFeedback");
    if (password !== confirmation) return showMessage(feedback, "Las contraseñas no coinciden.", true);
    const users = getUsers();
    if (users.some(u => u.email === email || u.username.toLowerCase() === username.toLowerCase() || u.documentId === documentId)) {
        return showMessage(feedback, "Ya existe una cuenta con ese correo, usuario o documento.", true);
    }
    users.push({fullName, documentId, email, username, password});
    saveUsers(users);
    showMessage(feedback, "¡Registro exitoso! Ahora puedes iniciar sesión.");
    registerForm.reset();
    });
}

// Inicio de sesión
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", event => {
    event.preventDefault();
    const identifier = document.getElementById("loginUser").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const user = getUsers().find(u => (u.username.toLowerCase() === identifier || u.email === identifier) && u.password === password);
    const feedback = document.getElementById("loginMessage");
    if (!user) return showMessage(feedback, "Usuario o contraseña incorrectos. Verifica tus datos o regístrate.", true);
    localStorage.setItem(SESSION_KEY, JSON.stringify({username:user.username, fullName:user.fullName}));
    window.location.href = "dashboard.html";
});
}

// Panel protegido de demostración
const usersTable = document.getElementById("usersTable");
if (usersTable) {
const session = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    if (!session) window.location.replace("index.html");
else {
    const welcome = document.getElementById("welcomeText");
    if (welcome) welcome.textContent = `Bienvenido/a, ${session.fullName}. Aquí está el listado de usuarios registrados.`;
    const users = getUsers();
    if (!users.length) usersTable.innerHTML = '<tr><td colspan="4" class="text-center text-secondary">No hay usuarios registrados.</td></tr>';
    else usersTable.innerHTML = users.map(u => `<tr><td>${escapeHTML(u.fullName)}</td><td>${escapeHTML(u.documentId)}</td><td>${escapeHTML(u.email)}</td><td>${escapeHTML(u.username)}</td></tr>`).join("");
}
}
function escapeHTML(value) {
return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
const logoutButton = document.getElementById("logoutButton");
if (logoutButton) logoutButton.addEventListener("click", () => {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = "index.html";
});

// Formulario de contacto: validación y confirmación local (no envía correos).
const contactForm = document.getElementById("contactForm");
if (contactForm) contactForm.addEventListener("submit", event => {
    event.preventDefault();
    showMessage(document.getElementById("contactFeedback"), "¡Gracias! Tu mensaje fue validado. Para recibirlo realmente debes conectar un backend o servicio de formularios.");
    contactForm.reset();
});

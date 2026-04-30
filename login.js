const formulario = document.getElementById('loginForm');

formulario.addEventListener('submit', (e) => {
    e.preventDefault();

    const u = document.getElementById('user').value;
    const p = document.getElementById('pass').value;

    if (u === "RAFAEL" && p === "12345") {
        alert("HOLA RAFITA!");
    } else {
        alert("CONTRASEÑA O USUARIO MAL, INTENTA OTRA VEZ");
    }
});
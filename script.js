document.addEventListener("DOMContentLoaded", function() {
    
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault(); 
            navLinks.forEach(nav => nav.classList.remove('active'));
            
            this.classList.add('active');
        });
    });

    const btnIdioma = document.getElementById('btn-idioma');
    if (btnIdioma) {
        btnIdioma.addEventListener('click', function(event) {
            event.preventDefault();
            console.log("Menu de idiomas acionado!");
        });
    }

    // Interação do Botão de Login
    const btnLogin = document.getElementById('btn-login');
    if (btnLogin) {
        btnLogin.addEventListener('click', function(event) {
            event.preventDefault();
            console.log("Redirecionando para a página de Login...");
        });
    }
});
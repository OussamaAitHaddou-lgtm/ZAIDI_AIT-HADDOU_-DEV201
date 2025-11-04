document.getElementById("inscriptionForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let nom = document.getElementById("nom").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    let erreurNom = document.getElementById("erreurNom");
    let erreurEmail = document.getElementById("erreurEmail");
    let erreurPassword = document.getElementById("erreurPassword");

    // Réinitialiser les messages
    erreurNom.textContent = "";
    erreurEmail.textContent = "";
    erreurPassword.textContent = "";

    let valide = true;

    // Vérification du nom
    if (nom.length < 3) {
        erreurNom.textContent = "Veuillez entrer un nom d'au moins 3 caractères.";
        valide = false;
    }

    // Vérification de l'email
    let regexEmail = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!regexEmail.test(email)) {
        erreurEmail.textContent = "Veuillez entrer une adresse email valide.";
        valide = false;
    }

    // Vérification du mot de passe
    if (password === "") {
        erreurPassword.textContent = "Veuillez entrer un mot de passe.";
        valide = false;
    }

    if (valide) {
        alert("Inscription réussie !");
        document.getElementById("inscriptionForm").reset();
    }
});

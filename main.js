// Vérifie si Identity est chargé
if (window.netlifyIdentity) {
  window.netlifyIdentity.on("init", user => {
    const loginBtn = document.getElementById("loginBtn");

    if (!user) {
      // Si pas connecté → bouton ouvre la popup login
      loginBtn.addEventListener("click", () => {
        window.netlifyIdentity.open();
      });
    } else {
      // Si connecté → bouton devient "Logout"
      loginBtn.textContent = "Logout";
      loginBtn.addEventListener("click", () => {
        window.netlifyIdentity.logout();
      });
    }
  });

  // Quand l’utilisateur se connecte
  window.netlifyIdentity.on("login", user => {
    console.log("Connecté :", user);
    location.reload();
  });

  // Quand il se déconnecte
  window.netlifyIdentity.on("logout", () => {
    console.log("Déconnecté");
    location.reload();
  });
}

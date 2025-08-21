function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Simule la notification de confirmation/annulation
document.getElementById('rdvForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const nom = this.nom.value;
  const prestation = this.prestation.value;
  const date = this.date.value;
  const heure = this.heure.value;

  // Ici, tu pourrais envoyer la demande à un serveur
  // Pour la démo, on affiche une notification
  document.getElementById('rdvNotification').textContent =
    `Merci ${nom}, votre demande pour "${prestation}" le ${date} à ${heure} a été envoyée. Vous recevrez une notification de confirmation ou d'annulation.`;
});
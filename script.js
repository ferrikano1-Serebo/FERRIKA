function commanderWhatsApp(nomProduit) {
    // Ton numéro WhatsApp configuré avec l'indicatif de la Côte d'Ivoire
    const numeroTelephone = "2250445012672"; 

    // Message attractif automatique qui arrive directement dans ta discussion
    const message = "Bonjour Ferrika ! Je suis très intéressé par l'outil suivant : *" + nomProduit + "*. Pouvez-vous me donner son prix actuel ainsi que les modalités de livraison sur chantier ? Merci !";

    // Encodage du message pour WhatsApp
    const messageEncode = encodeURIComponent(message);

    // Lien de redirection automatique
    const lienWhatsApp = "https://wa.me/" + numeroTelephone + "?text=" + messageEncode;

    // Ouvre WhatsApp directement
    window.open(lienWhatsApp, '_blank');
}

// Gestion du formulaire de contact en bas de page (renvoie aussi vers ton WhatsApp)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nom = document.getElementById('nom').value;
        const messageForm = document.getElementById('message').value;
        const numeroTelephone = "2250445012672"; 
        
        const texteForm = "Bonjour Ferrika, je m'appelle " + nom + ". " + messageForm;
        window.open("https://wa.me/" + numeroTelephone + "?text=" + encodeURIComponent(texteForm), '_blank');
    });
}

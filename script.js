// Initialiser EmailJS avec ta clé publique
(function () {
  emailjs.init("NQTh2lrYXrapks783");
})();

const form = document.getElementById("invitationForm");
const confirmation = document.getElementById("confirmationMessage");
const downloadBtn = document.getElementById("downloadBtn");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = {
    recipient: document.getElementById("recipient").value,
    phone: document.getElementById("phoneInput").value,
    email: document.getElementById("email").value,
    date: document.getElementById("date").value,
    time: document.getElementById("time").value,
    location: document.getElementById("location").value,
    template: document.getElementById("template").value,
  };

  // Utilisation de ton Service ID + Template ID
  emailjs
    .send("service_2qw2t6i", "template_invitation123", formData)
    .then(() => {
      confirmation.classList.remove("hidden");
      confirmation.textContent = "✅ Invitation envoyée avec succès !";
      confirmation.classList.add("text-green-600");
    })
    .catch((error) => {
      console.error("Erreur d’envoi EmailJS :", error);
      confirmation.classList.remove("hidden");
      confirmation.textContent = "❌ Erreur lors de l’envoi, réessayez.";
      confirmation.classList.add("text-red-600");
    });
});

// Générer et télécharger le PDF
downloadBtn.addEventListener("click", () => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // Fond gris clair et sobre
  doc.setFillColor(245, 245, 245);
  doc.rect(0, 0, 210, 297, "F");

  const recipient = document.getElementById("recipient").value || "[Nom invité]";
  const date = document.getElementById("date").value || "[Date]";
  const time = document.getElementById("time").value || "[Heure]";
  const location = document.getElementById("location").value || "[Lieu]";

  // Titre sombre
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(50, 50, 50);
  doc.text("Invitation aux Funérailles", 105, 40, { align: "center" });

  // Texte d’introduction
  doc.setFont("helvetica", "italic");
  doc.setFontSize(12);
  doc.setTextColor(90, 90, 90);
  doc.text("Dans le recueillement et la tristesse,", 105, 60, { align: "center" });
  doc.text("la famille Mo'o Lekong vous convie à rendre hommage.", 105, 70, { align: "center" });

  // Informations pratiques
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.setTextColor(30, 30, 30);
  doc.text(`Destinataire : ${recipient}`, 20, 100);
  doc.text(`Date : ${date}`, 20, 110);
  doc.text(`Heure : ${time}`, 20, 120);
  doc.text(`Lieu : ${location}`, 20, 130);

  // Message final
  doc.setFont("helvetica", "italic");
  doc.setFontSize(11);
  doc.setTextColor(70, 70, 70);
  doc.text("Avec toute notre tristesse – Famille Mo'o Lekong", 105, 260, { align: "center" });

  // Sauvegarde PDF
  doc.save(`Invitation_${recipient.replace(/\s+/g, "_")}.pdf`);
});
// Fin du fichier script.js
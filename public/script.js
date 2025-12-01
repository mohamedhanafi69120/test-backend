// --- GET : on récupère le message de l'API et on l'affiche dans la page ---
fetch("/api/message")
  .then((r) => r.json())
  .then((d) => {
    console.log("Message GET :", d.message);
    const p = document.createElement("p");
    p.textContent = "Réponse GET du serveur : " + d.message;
    document.body.appendChild(p);
  })
  .catch(console.error);

// --- POST : envoyé au clic sur le bouton ---
const btn = document.getElementById("btn-test");

if (btn) {
  btn.addEventListener("click", async () => {
    // On demande un petit texte à envoyer
    const texte = prompt("Entrez un message à envoyer au serveur :");
    if (!texte) return;

    try {
      const res = await fetch("/api/envoyer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: texte }),
      });

      const data = await res.json();
      console.log("Réponse POST :", data);

      // On affiche la confirmation dans la page
      const p = document.createElement("p");
      p.textContent = `Réponse POST du serveur : ${data.confirmation} — contenu reçu : "${data.contenu}"`;
      document.body.appendChild(p);
    } catch (err) {
      console.error("Erreur POST :", err);
    }
  });
}

import emailjs from "@emailjs/browser"

const formulaire = document.querySelector("#mon_formulaire")

if (formulaire) {
    // Initialisation
    emailjs.init({ publicKey: "36LOAwvW-kiDdmb5U" })

    const SERVICE_ID = "service_ahn3zib"
    const TEMPLATE_ID = "template_0ovus4d"

    const bouton = formulaire.querySelector("button[type='submit']")
    const retour = document.querySelector("#alerte")

    formulaire.addEventListener("submit", (event) => {
        event.preventDefault() // évite le rechargement de la page
        bouton.disabled = true // évite les envois en double

        const templateParams = {
            mon_sujet: formulaire.sujet.value,     // <input name="sujet">
            mon_message: formulaire.message.value, // <textarea name="message">
            email: formulaire.courriel.value,      // <input name="courriel">
        }

        emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
            .then(() => {
                // ✅ Succès
                retour.className = "alert alert-success"
                retour.textContent = "Merci ! Votre message a bien été envoyé."
                formulaire.reset()
                // + son, animation 🤷
            })
            .catch(() => {
                // ❌ Erreur
                retour.className = "alert alert-error"
                retour.textContent = "Oups ! L'envoi a échoué. Veuillez réessayer plus tard."
            })
            .finally(() => {
                bouton.disabled = false
            })
    })
}
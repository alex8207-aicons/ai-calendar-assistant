const button = document.getElementById("sendBtn");
const messageInput = document.getElementById("message");
const chat = document.getElementById("chat");

// Défilement automatique
function scrollToBottom() {
    chat.scrollTop = chat.scrollHeight;
}

// Message utilisateur
function addUserMessage(text) {
    const msg = document.createElement("div");
    msg.className = "user-message";

    msg.innerHTML = `
        <strong>👤 Vous</strong>
        <p>${text.replace(/\n/g, "<br>")}</p>
    `;

    chat.appendChild(msg);
    scrollToBottom();
}

// Message assistant
function addAssistantMessage(text) {
    const msg = document.createElement("div");
    msg.className = "assistant-message";

    msg.innerHTML = `
        <strong>🤖 Assistant</strong>
        <p>${text.replace(/\n/g, "<br>")}</p>
    `;

    chat.appendChild(msg);
    scrollToBottom();

    return msg;
}

async function sendMessage() {

    const message = messageInput.value.trim();

    if (!message) return;

    addUserMessage(message);

    messageInput.value = "";
    messageInput.focus();

    // Message temporaire
   const loading = addAssistantMessage("🤖 L'assistant réfléchit...");

    try {

        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                chatInput: message
            })
        });

        const data = await response.json();

        // On retire le message de chargement
        loading.remove();

        // Affiche uniquement le texte renvoyé
        addAssistantMessage(data.output || "Aucune réponse reçue.");

    } catch (error) {

        loading.remove();

        addAssistantMessage(
            "❌ Une erreur est survenue : " + error.message
        );
    }
}

button.addEventListener("click", sendMessage);

messageInput.addEventListener("keydown", function (e) {

    if (e.key === "Enter" && !e.shiftKey) {

        e.preventDefault();

        sendMessage();

    }

});
const actionCards = document.querySelectorAll(".action-card");

actionCards.forEach(card => {

    card.addEventListener("click", () => {

        messageInput.value = card.dataset.prompt;

        messageInput.focus();

    });

});
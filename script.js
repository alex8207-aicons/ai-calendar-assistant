const button = document.getElementById("sendBtn");
const messageInput = document.getElementById("message");
const chat = document.getElementById("response");

// Message de l'utilisateur
function addUserMessage(text) {
    const msg = document.createElement("div");
    msg.className = "user-message";
    msg.innerHTML = `
        <strong>👤 Vous</strong>
        <p>${text}</p>
    `;
    chat.appendChild(msg);
    chat.scrollTop = chat.scrollHeight;
}

// Message de l'assistant
function addAssistantMessage(text) {
    const msg = document.createElement("div");
    msg.className = "assistant-message";
    msg.innerHTML = `
        <strong>🤖 Assistant</strong>
        <p>${text.replace(/\n/g, "<br>")}</p>
    `;
    chat.appendChild(msg);
    chat.scrollTop = chat.scrollHeight;
}

async function sendMessage() {

    const message = messageInput.value.trim();

    if (!message) return;

    addUserMessage(message);

    messageInput.value = "";

    addAssistantMessage("⏳ Analyse de votre demande...");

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

        // Supprime le message "Analyse..."
        chat.lastElementChild.remove();

        // Affiche uniquement la réponse de l'IA
        addAssistantMessage(data.output);

    } catch (error) {

        chat.lastElementChild.remove();

        addAssistantMessage(
            "❌ Erreur : " + error.message
        );
    }
}

button.addEventListener("click", sendMessage);

// Entrée = envoyer
messageInput.addEventListener("keydown", function (e) {

    if (e.key === "Enter" && !e.shiftKey) {

        e.preventDefault();

        sendMessage();

    }

});
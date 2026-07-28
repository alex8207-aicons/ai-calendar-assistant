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
function addAssistantMessage(html) {

    const msg = document.createElement("div");
    msg.className = "assistant-message";

    msg.innerHTML = `
        <strong>🤖 Assistant</strong>
        <p>${html}</p>
    `;

    chat.appendChild(msg);
    scrollToBottom();

    return msg;

}

// Envoi
async function sendMessage() {

    const message = messageInput.value.trim();

    if (!message) return;

    addUserMessage(message);

    messageInput.value = "";
    messageInput.focus();

    // Animation pendant la réponse
    const loading = addAssistantMessage(`
        L'assistant réfléchit...
        <span class="typing">
            <span></span>
            <span></span>
            <span></span>
        </span>
    `);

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

        loading.remove();

        addAssistantMessage(data.output || "Aucune réponse reçue.");

    }

    catch(error){

        loading.remove();

        addAssistantMessage(
            "❌ Une erreur est survenue : " + error.message
        );

    }

}

// Bouton
button.addEventListener("click", sendMessage);

// Entrée
messageInput.addEventListener("keydown", function(e){

    if(e.key==="Enter" && !e.shiftKey){

        e.preventDefault();

        sendMessage();

    }

});

// Cartes rapides
const actionCards = document.querySelectorAll(".action-card");

actionCards.forEach(card=>{

    card.addEventListener("click",()=>{

        messageInput.value = card.dataset.prompt;

        messageInput.focus();

    });

});
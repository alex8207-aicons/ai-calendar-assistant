const button = document.getElementById("sendBtn");

button.addEventListener("click", async function () {

    const message = document.getElementById("message").value;

    document.getElementById("response").innerHTML = "⏳ Envoi...";

    try {

const response = await fetch("https://ai-calendar-assistant-8qyg.onrender.com/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                chatInput: message
            })
        });

        const data = await response.json();

        document.getElementById("response").innerHTML =
            JSON.stringify(data, null, 2);

    } catch (error) {

        document.getElementById("response").innerHTML =
            "❌ Erreur : " + error.message;

    }

});
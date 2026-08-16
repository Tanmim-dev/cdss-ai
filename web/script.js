async function sendMessage() {

    let input = document.getElementById("message");
    let message = input.value.trim();

    if (message == "") return;

    let chat = document.getElementById("chat-box");

    // Show user message
    chat.innerHTML += `
        <div class="user-message">${message}</div>
    `;

    input.value = "";

    const response = await fetch("/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: message
        })
    });

    const data = await response.json();

    // Show bot reply
    chat.innerHTML += `
        <div class="bot-message">${data.answer}</div>
    `;

    // Auto-scroll
    chat.scrollTop = chat.scrollHeight;

    // Put cursor back in the textbox
    input.focus();
}

// Press Enter to send
document.getElementById("message").addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});
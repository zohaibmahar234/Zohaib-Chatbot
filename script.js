const API_KEY = "AIzaSyBzx6Vr-kHDqGySJFB-h2LhBDhn5OaK_5E";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

async function sendMessage() {
    const input = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");

    const userText = input.value.trim();
    if (userText === "") return;

    // Add user message
    const userMessage = document.createElement("div");
    userMessage.classList.add("message", "user");
    userMessage.innerText = userText;
    chatBox.appendChild(userMessage);

    input.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;

    // Add loading message
    const loadingMessage = document.createElement("div");
    loadingMessage.classList.add("message", "bot");
    loadingMessage.innerText = "Typing...";
    chatBox.appendChild(loadingMessage);
    chatBox.scrollTop = chatBox.scrollHeight;

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: userText }]
                }]
            })
        });

        const data = await response.json();

        loadingMessage.remove();

        const botReply = data.candidates?.[0]?.content?.parts?.[0]?.text || 
                         "Sorry, I couldn't understand that.";

        const botMessage = document.createElement("div");
        botMessage.classList.add("message", "bot");
        botMessage.innerText = botReply;
        chatBox.appendChild(botMessage);
        chatBox.scrollTop = chatBox.scrollHeight;

    } catch (error) {
        loadingMessage.innerText = "Error connecting to Gemini API.";
        console.error(error);
    }
}

// Enter key support
document.getElementById("userInput")
.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});

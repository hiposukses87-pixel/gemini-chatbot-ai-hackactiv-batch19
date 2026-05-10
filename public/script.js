const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

// Maintain conversation history
let conversation = [];

// Function to add a message to the chat box
function addMessageToChat(role, text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;
    messageDiv.textContent = text;
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight; // Auto-scroll to bottom
    return messageDiv; // Return the div for potential updates (e.g., thinking message)
}

// Handle form submission
chatForm.addEventListener('submit', async (event) => {
    event.preventDefault(); // Prevent default form submission

    const userText = userInput.value.trim();
    if (!userText) return; // Ignore empty input

    // Add user message to conversation and chat box
    conversation.push({ role: 'user', text: userText });
    addMessageToChat('user', userText);

    // Clear input
    userInput.value = '';

    // Add temporary "Thinking..." bot message
    const thinkingDiv = addMessageToChat('bot', 'Berpikir...');

    try {
        // Send POST request to /api/chat
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ conversation })
        });

        if (!response.ok) {
            throw new Error('Failed to get response from server.');
        }

        const data = await response.json();

        if (!data.result) {
            throw new Error('Sorry, no response received.');
        }

        // Replace "Thinking..." with AI response
        thinkingDiv.textContent = data.result;

        // Add AI response to conversation history
        conversation.push({ role: 'model', text: data.result });

    } catch (error) {
        // Replace "Thinking..." with error message
        thinkingDiv.textContent = error.message;
    }
});
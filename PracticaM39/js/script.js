document.addEventListener('DOMContentLoaded', () => {
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');

    const responses = {
        'hola': '¡Hola! ¿Cómo estás?',
        'adios': '¡Adiós! Que tengas un buen día.',
        'como estas': 'Estoy bien, gracias por preguntar.',
        'que puedes hacer': 'Puedo responder a tus preguntas básicas.'
    };

    // Función para enviar el mensaje
    function sendMessage() {
        const messageText = userInput.value.trim();
        if (messageText === '') return;

        // Agrega el mensaje del usuario al chat
        addMessage(messageText, 'user-message');
        userInput.value = '';

        // Genera y muestra la respuesta del bot con un pequeño retraso
        setTimeout(() => {
            const botResponse = getBotResponse(messageText);
            addMessage(botResponse, 'bot-message');
        }, 600); // Simula que el bot está "pensando"
    }

    // Función para agregar un mensaje al contenedor del chat
    function addMessage(text, className) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', className);
        messageElement.textContent = text;
        chatMessages.appendChild(messageElement);
        // Hace scroll hacia el último mensaje
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Función para obtener la respuesta del bot
    function getBotResponse(userText) {
        // Normaliza el texto del usuario (minúsculas y sin acentos)
        const normalizedText = userText.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

        return responses[normalizedText] || 'Lo siento, no entiendo esa pregunta. Intenta con "hola", "adiós", "cómo estás" o "qué puedes hacer".';
    }

    // Event Listeners
    sendButton.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
});
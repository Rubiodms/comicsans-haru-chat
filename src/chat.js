// 1. El "Estado": Aquí guardaremos la memoria de la conversación 
let chatHistory = [
    {
        role: "model",
        parts: [{ text: "¡Hola! Soy Haru Urara. ¿En qué puedo ayudarte hoy? ✿" }]
    }
];


async function sendMessageToAI(history) {
  try {
    const response = await fetch('/api/function', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messages: history
      })
    });

    const data = await response.json();

    if (!response.ok) {
    return data.error || "Ocurrió un error inesperado";
    }

    return data.text;

  } catch (error) {
    console.error("Error al llamar a la función:", error);

    return "¡Oh no! Hubo un problema en la pista, ¡pero no me rendiré! Inténtalo de nuevo. ✨";
  }
}

//estados de carga de haru urara

function createTypingIndicator() {
    return `
        <div class="chat-message character-message" id="typing-indicator">
            <div class="chat-message__body">
                <p class="chat-message__text">
                    Haru Urara está pensando... ✨
                </p>
            </div>
        </div>
    `;
}




export function initChat() {
    const form = document.getElementById('chat-form');
    const input = document.getElementById('chat-input');
    const messagesContainer = document.getElementById('chat-messages');

    // 2. Función para pintar los mensajes en el HTML 
    const renderMessages = () => {
        messagesContainer.innerHTML = chatHistory.map(msg => `
            <div class="chat-message ${msg.role === 'user' ? 'user-message' : 'character-message'}">

                <div class="chat-message__body">
                    <p class="chat-message__text">
                        ${msg.parts[0].text}
                    </p>
                </div>

            </div>
        `).join('');

        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    };

    renderMessages();

    // 4. Escuchar cuando el usuario envía un mensaje 
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const text = input.value.trim();
        
        if (text) {

            // Agregar mensaje del usuario al estado
            chatHistory.push({
                role: "user",
                parts: [{ text: text }]
            });

            // Limpiar input
            input.value = '';

            // Renderizar mensajes actuales
            renderMessages();

            // Mostrar indicador de escritura
            messagesContainer.insertAdjacentHTML(
                'beforeend',
                createTypingIndicator()
            );

            // Scroll automático
            messagesContainer.scrollTop = messagesContainer.scrollHeight;

            // Esperar respuesta de la IA
            const aiResponse = await sendMessageToAI(chatHistory);

            // Eliminar indicador
            const typingIndicator = document.getElementById('typing-indicator');

            if (typingIndicator) {
                typingIndicator.remove();
            }

            // Agregar respuesta de Haru
            chatHistory.push({
                role: "model",
                parts: [{ text: aiResponse }]
            });

            // Renderizar nuevamente
            renderMessages();
        }
    });
}
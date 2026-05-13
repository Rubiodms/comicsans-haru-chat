 // 1. El "Estado": Aquí guardaremos la memoria de la conversación 
    let chatHistory = [
        {
            role: "model",
            parts: [{ text: "¡Hola! Soy Haru Urara. ¿En qué puedo ayudarte hoy? ✿" }]
        }
    ];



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
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = input.value.trim();
        
        if (text) {
            // Agregar mensaje del usuario al estado 
            chatHistory.push({ role: "user", parts: [{ text: text }] });
            input.value = ''; // Limpiar input
            renderMessages();
            
            // Simular respuesta de Haru Urara (esto lo cambiaremos por la IA luego) 
            setTimeout(() => {
                chatHistory.push({ 
                    role: "model", 
                    parts: [{ text: "¡Increíble! ¡Daré lo mejor de mí en la siguiente carrera! ✨" }] 
                });
                renderMessages();
            }, 1000);
        }
    });
}
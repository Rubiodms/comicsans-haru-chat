export function renderChat() {
  const app = document.querySelector('#app');
  app.innerHTML = `
    <section class="chat-container">

      <header class="chat-header">
        <div class="chat-header__avatar" aria-hidden="true">春</div>
        <div class="chat-header__info">
          <span class="chat-header__name">Haru Urara</span>
          <span class="chat-header__status">
            <span class="chat-header__dot" aria-hidden="true"></span>
            Online
          </span>
        </div>
      </header>

      <div class="chat-messages" id="chat-messages" role="log" aria-live="polite" aria-label="Mensajes del chat">

        <!-- Mensaje de bienvenida del personaje -->
        <div class="chat-message character-message">
          <div class="chat-message__avatar" aria-hidden="true">春</div>
          <div class="chat-message__body">
            <p class="chat-message__text">¡Hola! Soy Haru Urara. ¿En qué puedo ayudarte hoy? ✿</p>
            <time class="chat-message__time" datetime="">12:00</time>
          </div>
        </div>

        <!-- Typing indicator (oculto por defecto, mostrar con JS) -->
        <div class="chat-message character-message typing-indicator" id="typing-indicator" aria-label="Haru está escribiendo" hidden>
          <div class="chat-message__avatar" aria-hidden="true">春</div>
          <div class="chat-message__body">
            <div class="typing-dots">
              <span></span><span></span><span></span>
            </div>
          </div>
        </div>

      </div>

      <form class="chat-form" id="chat-form" autocomplete="off" novalidate>
        <label for="chat-input" class="sr-only">Escribe un mensaje</label>
        <input
          type="text"
          id="chat-input"
          class="chat-input"
          name="message"
          placeholder="Escribe un mensaje…"
          maxlength="500"
          aria-label="Escribe un mensaje"
        />
        <button type="submit" class="send-button" aria-label="Enviar mensaje">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2" stroke-linecap="round"
               stroke-linejoin="round" aria-hidden="true" width="20" height="20">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        </button>
      </form>

    </section>
  `;
}
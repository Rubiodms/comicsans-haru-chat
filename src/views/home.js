export function renderHome() {
  const app = document.querySelector('#app');
  app.innerHTML = `
    <div class="view-home">
 
      <!-- HERO -->
      <section class="hero" aria-labelledby="hero-title">
        <h1 class="hero__title" id="hero-title">ComicSans</h1>
        <p class="hero__desc">
          Agencia digital especializada en experiencias interactivas
          para fans de videojuegos, películas y series de televisión.
        </p>
      </section>
 
      <!-- PERSONAJE -->
      <section class="character-card" aria-labelledby="character-title">
        <div class="character-card__tag" aria-hidden="true">Personaje destacado</div>
        <h2 class="character-card__title" id="character-title">Haru Urara</h2>
        <p class="character-card__desc">
          Nuestro primer personaje interactivo. Optimista, perseverante
          y llena de energía — lista para acompañarte en lo que necesites.
        </p>
        <a href="/chat" class="btn-primary" id="cta-chat" aria-label="Comenzar conversación con Haru Urara">
          Hablar con Haru ✿
        </a>
      </section>
 
    </div>
  `;
}
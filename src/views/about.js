export function renderAbout() {
  const app = document.querySelector('#app');
  app.innerHTML = `
    <div class="view-about">
 
      <!-- TEXTO -->
      <section class="about-content" aria-labelledby="about-title">
        <h1 class="about-content__title" id="about-title">¿Quién es Haru Urara?</h1>
 
        <p class="about-content__text">
          Haru Urara es un personaje del universo de
          <strong>Uma Musume: Pretty Derby</strong>, una franquicia japonesa
          basada en legendarias yeguas de carreras convertidas en chicas.
        </p>
 
        <ul class="about-list" aria-label="Características de Haru Urara">
          <li class="about-list__item">
            <span class="about-list__icon" aria-hidden="true">✿</span>
            Reconocida por su actitud eternamente optimista, incluso ante las derrotas.
          </li>
          <li class="about-list__item">
            <span class="about-list__icon" aria-hidden="true">✿</span>
            Nunca se rinde — compitió cientos de carreras sin ganar y nunca perdió la sonrisa.
          </li>
          <li class="about-list__item">
            <span class="about-list__icon" aria-hidden="true">✿</span>
            Inspira perseverancia y energía positiva en quienes la conocen.
          </li>
        </ul>
      </section>
 
      <!-- IMAGEN -->
      <figure class="about-figure">
        <img
          class="about-figure__img"
          src="src/css/Haru_Urara_Umamusume.png"
          alt="Ilustración de Haru Urara, personaje de Uma Musume"
          width="480"
          height="560"
          loading="lazy"
        />
        <figcaption class="about-figure__caption">Haru Urara — Uma Musume: Pretty Derby</figcaption>
      </figure>
 
    </div>
  `;
}
 
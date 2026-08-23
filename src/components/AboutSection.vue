<template>
  <section id="o-nas" class="about-section">
    <div class="container">
      <div class="about-grid">
        <!-- Left Image -->
        <div class="image-column">
          <div class="image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=1000&auto=format&fit=crop" 
              alt="Pečenie chleba v peci tandoor" 
              class="about-image"
            />
          </div>
        </div>

        <!-- Right Content -->
        <div class="content-column">
          <div class="subtitle">O NÁS</div>
          <h2 class="title">Swagatam znamená „Vitajte“</h2>
          <div class="divider"></div>

          <p class="description">
            Swagatam je indická reštaurácia v Nitre, kde koreniny mrvíme každé ráno, chlieb pečieme v pravej hlinenej peci tandoor a omáčky dusíme hodiny, aby dostali svoju hĺbku. Za kuchyňou stojí majiteľ a šéfkuchár 
            <strong class="highlight">Kuldeep Singh Negi</strong> (KAVYA s.r.o.), ktorý hostí vítá osobne.
          </p>

          <p class="description secondary">
            Nájdete u nás vegetariánske, vegánske aj bezlepkové varianty väčšiny jedál, ako je tikka masala, curry, tandoori a tradičné indické menu. Radi poradíme s výberom aj so stupňom pikantnosti.
          </p>

          <!-- Feature Cards -->
          <div class="features-grid">
            <div class="feature-card">
              <div class="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
              </div>
              <span class="feature-text">100 % AUTENTICKÉ KORENINY</span>
            </div>

            <div class="feature-card">
              <div class="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M12 3v18m-9-9h18" />
                  <path d="M17 8C8 10 5.9 16.17 3.82 21.34" />
                </svg>
              </div>
              <span class="feature-text">ČERSTVÉ SUROVINY</span>
            </div>

            <div class="feature-card">
              <div class="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <span class="feature-text">TRADIČNÁ RECEPTÚRA</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Montserrat:wght@300;400;500;600;700&display=swap');

.about-section {
  background-color: #120406;
  color: #ffffff;
  font-family: 'Montserrat', sans-serif;
  padding: 100px 20px;
  width: 100%;
  box-sizing: border-box;
}

.container {
  max-width: 1140px;
  margin: 0 auto;
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
}

.image-wrapper {
  position: relative;
  width: 100%;
  height: 480px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #2e1013;
}

.about-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.subtitle {
  font-size: 11px;
  letter-spacing: 2.5px;
  color: #e0ab68;
  font-weight: 600;
  margin-bottom: 12px;
}

.title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 44px;
  font-weight: 400;
  color: #fcefe6;
  margin: 0 0 16px 0;
  line-height: 1.2;
}

.divider {
  width: 50px;
  height: 2px;
  background-color: #e0ab68;
  margin-bottom: 24px;
}

.description {
  font-size: 13px;
  color: #d1c7bd;
  line-height: 1.8;
  font-weight: 300;
  margin-bottom: 16px;
}

.highlight {
  color: #f5a623;
  font-weight: 600;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-top: 36px;
}

.feature-card {
  background-color: #1c090c;
  border: 1px solid #2e1013;
  border-radius: 8px;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
}

.feature-icon {
  width: 24px;
  height: 24px;
  color: #f5a623;
}

.feature-icon svg {
  width: 100%;
  height: 100%;
}

.feature-text {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 1px;
  color: #fcefe6;
  line-height: 1.4;
}

@media (max-width: 900px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 36px;
  }

  .image-wrapper {
    height: 350px;
  }
}

@media (max-width: 720px) {
  .features-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .features-grid {
    grid-template-columns: 1fr;
  }

  .title {
    font-size: 32px;
  }

  .about-section {
    padding: 80px 16px;
  }
}
</style>
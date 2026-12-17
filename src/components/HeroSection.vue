<template>
  <div class="hero-container">
    <div class="bg-overlay"></div>

    <!-- Hero Content -->
    <main class="hero-content">
      <div class="tagline">
        <span class="star">★</span> NITRA . ŠTEFÁNIKOVA 53
      </div>

      <h2 class="main-title">
        Autentická indická kuchyňa<br />
        v srdci Nitry
      </h2>

      <div class="divider"></div>

      <p class="description">
        Indická reštaurácia v Nitre s tradičnými receptúrami, čerstvými koreninami, tandoori, tikka masala, curry a domácou indickou atmosférou.
      </p>

      <div class="cta-buttons">
        <a href="#jedalny-listok" class="btn-primary">PREZRIEŤ JEDÁLNY LÍSTOK</a>
        <a href="#obedove-menu" class="btn-outline">ŠPECIÁLNE KOMBO MENU</a>
      </div>
    </main>
  </div>
</template>

<script setup>
</script>

<style scoped>
.hero-container {
  position: relative;
  width: 100%;
  min-height: 85vh;
  background-color: var(--bg-dark);
  opacity: 0;
  transform: translateY(18px);
  animation: heroFadeIn 900ms cubic-bezier(.22,1,.36,1) 150ms forwards;
  background-image: 
    radial-gradient(circle at 85% 35%, rgba(224, 171, 104, 0.08) 0%, transparent 45%),
    url('../assets/webp/Background.webp');
  background-size: contain;
  background-position: right center;
  background-repeat: no-repeat;
}

.hero-container::before {
  content: "";
  position: absolute;
  right: 5%;
  top: 50%;
  transform: translateY(-50%);
  width: 500px;
  height: 500px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' width='100' height='100' fill='%23e0ab68' fill-opacity='0.04'%3E%3Cpath d='M50 0 L60 35 L95 35 L65 55 L75 90 L50 70 L25 90 L35 55 L5 35 L40 35 Z'/%3E%3Ccircle cx='50' cy='50' r='22' fill='none' stroke='%23e0ab68' stroke-width='1' stroke-opacity='0.06'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-size: contain;
  pointer-events: none;
  z-index: 1;
  mask-image: radial-gradient(circle, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 70%);
  -webkit-mask-image: radial-gradient(circle, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 70%);
}

.bg-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, rgba(13,4,4,0.96) 0%, rgba(13,4,4,0.85) 45%, rgba(13,4,4,0.4) 75%, rgba(13,4,4,0.1) 100%);
  z-index: 2;
}

.hero-content {
  position: relative;
  z-index: 3;
  max-width: 650px;
  margin-top: 80px;
  padding-left: 80px;
  padding-right: 160px;
}

.tagline {
  font-size: 12px;
  letter-spacing: 3px;
  color: var(--text-gold);
  font-weight: 600;
  margin-bottom: 24px;
}

.tagline .star {
  font-size: 10px;
  vertical-align: middle;
}

.main-title {
  font-family: var(--font-serif);
  font-size: 56px;
  line-height: 1.15;
  font-weight: 400;
  color: var(--text-light);
  margin-bottom: 24px;
  text-shadow: 0 6px 18px rgba(0,0,0,0.6);
}

.divider {
  width: 50px;
  height: 2px;
  background-color: var(--text-gold);
  margin-bottom: 24px;
}

.description {
  font-size: 14px;
  color: var(--text-muted);
  margin-bottom: 40px;
  font-weight: 300;
  text-shadow: 0 4px 12px rgba(0,0,0,0.45);
}

.cta-buttons {
  display: flex;
  gap: 16px;
}

.btn-primary {
  background-color: var(--text-orange);
  color: var(--bg-dark);
  padding: 16px 32px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
  text-decoration: none;
  transition: background-color 0.3s;
}

.btn-primary:hover {
  background-color: #e09516;
}

.btn-outline {
  border: 1px solid #735c42;
  color: #ffffff;
  padding: 16px 32px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
  text-decoration: none;
  transition: all 0.3s;
}

.btn-outline:hover {
  border-color: var(--text-orange);
  background-color: rgba(245, 166, 35, 0.05);
}

@keyframes heroFadeIn {
  0% {
    opacity: 0;
    transform: translateY(18px) scale(0.992);
    filter: blur(6px);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0);
  }
}

@media (max-width: 1024px) {
  .hero-content {
    padding-left: 24px;
    padding-right: 24px;
    margin-top: 40px;
    max-width: 100%;
  }

  .main-title {
    font-size: 42px;
  }
}

@media (max-width: 760px) {
  .hero-container {
    min-height: 72vh;
    padding-top: calc(72px + env(safe-area-inset-top, 0px));
    background-position: center;
    background-size: cover;
  }

  .hero-container::before {
    width: 240px;
    height: 240px;
    right: -30px;
    opacity: 0.55;
  }

  .hero-content {
    margin-top: 24px;
    padding-left: 16px;
    padding-right: 16px;
    max-width: 100%;
  }

  .cta-buttons {
    flex-direction: column;
    align-items: stretch;
  }

  .btn-primary,
  .btn-outline {
    width: 100%;
    text-align: center;
  }

  .tagline {
    letter-spacing: 2px;
    font-size: 10px;
    margin-bottom: 14px;
  }

  .main-title {
    font-size: clamp(2.2rem, 8.5vw, 3rem);
    line-height: 1.1;
    margin-bottom: 18px;
  }

  .description {
    font-size: 13px;
    margin-bottom: 24px;
    max-width: 90%;
  }
}

@media (max-width: 480px) {
  .hero-container {
    min-height: 68vh;
  }

  .hero-content {
    margin-top: 16px;
  }

  .main-title {
    font-size: clamp(1.9rem, 9.5vw, 2.5rem);
    line-height: 1.1;
  }

  .btn-primary,
  .btn-outline {
    padding: 14px 18px;
    font-size: 11px;
  }
}
</style>
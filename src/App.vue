<template>
  <div class="app-shell">
    <div v-if="!isReady" class="page-loader" aria-live="polite" aria-label="Loading page">
      <div class="loader-ring"></div>
      <span class="loader-text">Swagatam</span>
    </div>

    <main v-else id="domov" class="page-content">
      <HeaderSection />
      <HeroSection />
      <Allergens />
      <LunchSection />
      <DigitalMenu />
      <AboutSection />
      <InstagramSection />
      <ContactSection />
      <FooterSection />
    </main>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import HeaderSection from './components/HeaderSection.vue'
import HeroSection from './components/HeroSection.vue'
import Allergens from './components/Allergens.vue'
import LunchSection from './components/LunchSection.vue'
import DigitalMenu from './components/DigitalMenu.vue'
import AboutSection from './components/AboutSection.vue'
import InstagramSection from './components/InstagramSection.vue'
import ContactSection from './components/ContactSection.vue'
import FooterSection from './components/FooterSection.vue'

const isReady = ref(false)
const isMobile = ref(false)

onMounted(() => {
  isMobile.value = window.matchMedia('(max-width: 760px)').matches
  const delay = isMobile.value ? 1600 : 900

  window.setTimeout(() => {
    isReady.value = true
  }, delay)
})
</script>

<style>
@import './assets/styles/main.css';

.app-shell {
  min-height: 100vh;
  background: var(--bg-dark);
  overflow-x: hidden;
  position: relative;
}

.page-loader {
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  background: radial-gradient(circle at center, rgba(224, 171, 104, 0.12), rgba(13, 4, 4, 0.96) 48%, #0d0404 100%);
  z-index: 999;
}

.loader-ring {
  width: 62px;
  height: 62px;
  border: 2px solid rgba(224, 171, 104, 0.25);
  border-top-color: var(--text-gold);
  border-right-color: rgba(245, 166, 35, 0.9);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.loader-text {
  font-family: var(--font-serif);
  font-size: clamp(1.75rem, 5vw, 2.6rem);
  color: var(--text-gold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* Убираем transform, оставляем только плавное появление прозрачности, 
   чтобы не ломать position: fixed у хедера на мобилках */
.page-content {
  opacity: 0;
  animation: pageFadeIn 700ms ease-out 150ms forwards;
  padding-top: 90px;
}

@media (max-width: 760px) {
  .page-content {
    padding-top: 65px;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes pageFadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@media (max-width: 760px) {
  .page-loader {
    gap: 14px;
    background: radial-gradient(circle at center, rgba(224, 171, 104, 0.18), rgba(13, 4, 4, 0.96) 50%, #0d0404 100%);
  }

  .loader-ring {
    width: 72px;
    height: 72px;
  }

  .loader-text {
    font-size: clamp(1.9rem, 8vw, 2.7rem);
  }
}
</style>
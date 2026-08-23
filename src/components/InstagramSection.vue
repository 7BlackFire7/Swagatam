<template>
  <section id="instagram-section" class="instagram-section">
    <div class="container">
      <div class="insta-header">
        <div class="header-left">
          <a href="https://www.instagram.com/swagatamnitra/" target="_blank" rel="noopener noreferrer" class="handle-badge">
            <svg class="insta-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            @SWAGATAM_NITRA
          </a>
          <h2 class="title">Sledujte nás na Instagrame</h2>
          <p class="description">Pozrite si naše najnovšie videá, špeciálne ponuky a atmosféru priamo z kuchyne.</p>
        </div>
        <a href="https://www.instagram.com/swagatamnitra/" target="_blank" rel="noopener noreferrer" class="cta-button">
          ZOBRAZIŤ PROFIL NA INSTAGRAME
        </a>
      </div>

      <!-- Сетка карточек -->
      <div class="feed-grid">
        <div v-for="post in posts" :key="post.id" class="feed-card embed-card">
          <div v-if="post.embed" v-html="post.embed" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import instagramPosts from '../assets/data/instagram.json'

declare global {
  interface Window {
    instgrm?: {
      Embeds?: {
        process: () => void
      }
    }
  }
}

const posts = ref(instagramPosts)

const loadInstagramEmbed = () => {
  const existingScript = document.querySelector('script[src="https://www.instagram.com/embed.js"]')

  if (window.instgrm?.Embeds) {
    window.instgrm.Embeds.process()
    return
  }

  if (existingScript) {
    existingScript.addEventListener('load', () => {
      window.instgrm?.Embeds?.process()
    }, { once: true })
    return
  }

  const script = document.createElement('script')
  script.async = true
  script.src = 'https://www.instagram.com/embed.js'
  script.onload = () => {
    window.instgrm?.Embeds?.process()
  }
  document.body.appendChild(script)
}

onMounted(() => {
  loadInstagramEmbed()
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Montserrat:wght@300;400;500;600;700&display=swap');

.instagram-section {
  background-color: #0d0404;
  color: #ffffff;
  font-family: 'Montserrat', sans-serif;
  padding: 80px 20px;
  width: 100%;
  box-sizing: border-box;
}

.container {
  max-width: 1140px;
  margin: 0 auto;
}

.insta-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 36px;
  gap: 24px;
}

.handle-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: #1c090c;
  border: 1px solid #331216;
  color: #e0ab68;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1.5px;
  padding: 6px 14px;
  border-radius: 20px;
  text-decoration: none;
  margin-bottom: 16px;
}

.insta-icon {
  width: 14px;
  height: 14px;
}

.title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 40px;
  font-weight: 400;
  color: #fcefe6;
  margin: 0 0 8px 0;
}

.description {
  font-size: 13px;
  color: #d1c7bd;
  font-weight: 300;
  margin: 0;
}

.cta-button {
  background-color: #f5a623;
  color: #0d0404;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  padding: 12px 20px;
  border-radius: 4px;
  text-decoration: none;
  white-space: nowrap;
}

.feed-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.feed-card {
  background-color: #1a080a;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #2e1013;
  text-decoration: none;
  display: block;
  transition: transform 0.3s ease, border-color 0.3s ease;
  min-height: 360px;
}

.feed-card:hover {
  transform: translateY(-4px);
  border-color: #f5a623;
}

.embed-card {
  background: transparent;
  border: none;
  min-height: auto;
  height: 100%;
  display: flex;
  align-items: stretch;
}

.embed-card :deep(.instagram-media) {
  width: 100% !important;
  min-width: 0 !important;
  max-width: 100% !important;
  height: 470px !important;
  max-height: 470px !important;
  margin: 0 !important;
  border-radius: 12px !important;
  overflow: hidden;
  display: block !important;
}

.embed-card :deep(.instagram-media) > div {
  height: 100% !important;
}

.embed-card :deep(.instagram-media) iframe {
  border-radius: 12px;
  height: 100% !important;
}

@media (max-width: 900px) {
  .feed-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .insta-header {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 600px) {
  .instagram-section {
    padding: 70px 16px;
  }

  .title {
    font-size: 32px;
  }

  .cta-button {
    width: 100%;
    text-align: center;
  }
}

@media (max-width: 500px) {
  .feed-grid {
    grid-template-columns: 1fr;
  }
}
</style>
import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)

app.mount('#app')

function initReveal() {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return

  const selector = [
    'section:not(.menu-section):not(.hero-container):not(.header)',
    '.allergen-item:not(.header *)',
    '.feature-card:not(.header *)',
    '.meal-card:not(.header *)',
    '.feed-card:not(.header *)',
    '.info-block:not(.header *)',
    '.legal-card:not(.header *)',
    '.map-column:not(.header *)',
    '.details-column:not(.header *)',
    '.about-grid:not(.header *)',
    '.features-grid:not(.header *)',
    '.contact-grid:not(.header *)'
  ].join(', ')

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        obs.unobserve(entry.target)
      }
    })
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px 50px 0px'
  })

  const processElements = () => {
    const elements = document.querySelectorAll(selector)
    elements.forEach(el => {
      if (
        !el.classList.contains('menu-section') && 
        !el.closest('.menu-section') && 
        !el.classList.contains('reveal')
      ) {
        el.classList.add('reveal')
        observer.observe(el)
      }
    })
  }

  // Запускаем сразу и страхуем через MutationObserver на случай асинхронного рендера Vue
  if (document.readyState === 'complete') {
    processElements()
  } else {
    window.addEventListener('load', processElements)
  }

  const mutationObserver = new MutationObserver(() => {
    processElements()
  })

  mutationObserver.observe(document.body, {
    childList: true,
    subtree: true
  })
}

initReveal()

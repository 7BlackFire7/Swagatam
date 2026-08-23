<template>
  <section id="obedove-menu" class="lunch-section">
    <div class="container">
      <div class="subtitle">ŠPECIÁLNE PONUKY</div>
      <h2 class="title">Špeciálne Kombo Menu</h2>
      <div class="divider"></div>
      <p class="description">
        Vyskúšajte naše exkluzívne kombo sety pre skutočných gurmánov. Možnosť zabalenia so sebou.
      </p>

      <div class="menu-card">
        <!-- Combo Meals Grid -->
        <div class="meals-grid">
          <div
            v-for="combo in specialCombos"
            :key="combo.id"
            class="meal-card combo-special-card"
          >
            <div v-if="combo.image" class="combo-image-wrapper mb-4">
              <img :src="combo.image" :alt="combo.name" class="combo-img">
            </div>
            <div class="meal-info">
              <div class="combo-name-block">
                <span class="combo-subname">{{ combo.subName }}</span>
                <span class="meal-name">{{ combo.name }}</span>
              </div>
              <span class="meal-price">{{ combo.price }}</span>
            </div>

            <div class="combo-description">
              <p class="combo-desc-line">
                <span class="combo-lang">SK</span>
                <span>{{ combo.descriptionSk }}</span>
              </p>
              <p class="combo-desc-line">
                <span class="combo-lang">EN</span>
                <span>{{ combo.descriptionEn }}</span>
              </p>
            </div>

            <div class="meal-details justify-between mt-auto pt-3 border-t border-[#361115]">
              <span class="meal-weight">Hmotnosť: {{ combo.weight }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import combosData from '../assets/data/combos.json'

// Helper to resolve image paths from src/assets/webp via Vite
const getImageUrl = (imageName) => {
  if (!imageName) return ''
  try {
    return new URL(`../assets/webp/${imageName}`, import.meta.url).href
  } catch (e) {
    return ''
  }
}

// Map combos data and convert image names to valid URLs
const specialCombos = combosData.map(c => ({
  ...c,
  image: getImageUrl(c.image)
}))
</script>

<style scoped>
.lunch-section {
  background-color: var(--bg-section);
  padding: 80px 20px;
  width: 100%;
}

.container {
  max-width: 960px;
  margin: 0 auto;
}

.subtitle {
  font-size: 11px;
  letter-spacing: 2.5px;
  color: var(--text-gold);
  font-weight: 600;
  margin-bottom: 12px;
}

.title {
  font-family: var(--font-serif);
  font-size: 48px;
  font-weight: 400;
  color: var(--text-light);
  margin-bottom: 16px;
}

.divider {
  width: 50px;
  height: 2px;
  background-color: var(--text-gold);
  margin-bottom: 20px;
}

.description {
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 32px;
  font-weight: 300;
}

.menu-card {
  background-color: var(--bg-card);
  border: 1px solid var(--bg-border);
  border-radius: 8px;
  padding: 32px;
}

.meals-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.meal-card {
  background-color: var(--bg-item);
  border: 1px solid #361115;
  border-radius: 6px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.meal-info {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 8px;
}

.combo-name-block {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.combo-subname,
.meal-name {
  font-family: var(--font-serif);
  color: var(--text-light);
  line-height: 1.2;
}

.combo-subname {
  font-size: 11px;
  letter-spacing: 1.2px;
  color: var(--text-gold);
  text-transform: uppercase;
}

.meal-name {
  font-size: 20px;
  font-weight: 500;
}

.combo-description {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 12px 0 0;
  color: var(--text-muted);
  font-size: 11px;
  line-height: 1.5;
}

.combo-desc-line {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 0;
}

.combo-lang {
  min-width: 22px;
  font-weight: 700;
  color: var(--text-gold);
  letter-spacing: 0.08em;
}

.meal-price {
  font-family: var(--font-serif);
  font-size: 20px;
  color: var(--text-gold);
  font-weight: 600;
  white-space: nowrap;
}

.meal-details {
  display: flex;
  align-items: center;
  gap: 8px;
}

.meal-weight {
  font-size: 11px;
  color: var(--text-sub);
}

/* Image sizing for combos */
.combo-image-wrapper {
  width: 100%;
  height: 160px;
  overflow: hidden;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: transparent;
}

.combo-img {
  width: auto;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  display: block;
}

@media (max-width: 768px) {
  .meals-grid {
    grid-template-columns: 1fr;
  }

  .menu-card {
    padding: 20px;
  }

  .title {
    font-size: 36px;
  }
}

@media (max-width: 520px) {
  .lunch-section {
    padding: 70px 16px;
  }

  .menu-card {
    padding: 16px;
  }

  .meal-card {
    padding: 16px;
  }

  .meal-info {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
<template>
  <section class="allergens-section">
    <div class="container">
      <div class="allergens-container">
        <h2 class="section-title">Zoznam alergénov / Allergen list</h2>
        <p class="section-desc">
          Pre vašu bezpečnosť a informovanosť uvádzame zoznam alergénov obsiahnutých v našich jedlách.<br>
          For your safety and information, we list allergens contained in our dishes.
        </p>

        <div class="allergens-grid">
          <div v-for="allergen in allergens" :key="allergen.id" class="allergen-item">
            <div class="allergen-header">
              <span class="allergen-num">{{ allergen.id }}.</span>
              <span class="allergen-emoji">{{ allergen.emoji }}</span>
            </div>
            
            <div class="allergen-texts">
              <div class="lang-row">
                <span class="lang-badge">SK</span>
                <span class="allergen-name">{{ allergen.nameSk }}</span>
              </div>
              <div class="lang-row">
                <span class="lang-badge">EN</span>
                <span class="allergen-name">{{ allergen.nameEn }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const allergens = ref([
  { id: 1, nameSk: 'Obilniny obsahujúce lepok', nameEn: 'Cereals containing gluten', emoji: '🌾' },
  { id: 2, nameSk: 'Kôrovce a výrobky z nich', nameEn: 'Crustaceans and products thereof', emoji: '🦐' },
  { id: 3, nameSk: 'Vajcia a výrobky z nich', nameEn: 'Eggs and products thereof', emoji: '🥚' },
  { id: 4, nameSk: 'Ryby a výrobky z nich', nameEn: 'Fish and products thereof', emoji: '🐟' },
  { id: 5, nameSk: 'Arašidy a výrobky z nich', nameEn: 'Peanuts and products thereof', emoji: '🥜' },
  { id: 6, nameSk: 'Sójové bôby a výrobky z nich', nameEn: 'Soybeans and products thereof', emoji: '🌱' },
  { id: 7, nameSk: 'Mlieko a výrobky z neho', nameEn: 'Milk and products thereof', emoji: '🥛' },
  { id: 8, nameSk: 'Orechy (mandle, kešu, vlašské orechy atď.)', nameEn: 'Nuts (almonds, cashews, walnuts, etc.)', emoji: '🌰' },
  { id: 9, nameSk: 'Zeler a výrobky z neho', nameEn: 'Celery and products thereof', emoji: '🥬' },
  { id: 10, nameSk: 'Horčica a výrobky z nej', nameEn: 'Mustard and products thereof', emoji: '🟡' },
  { id: 11, nameSk: 'Sezamové semená a výrobky z nich', nameEn: 'Sesame seeds and products thereof', emoji: '🥯' },
  { id: 12, nameSk: 'Oxid siričitý a siričitany', nameEn: 'Sulphur dioxide and sulphites', emoji: '🍷' },
  { id: 13, nameSk: 'Vlčí bôb a výrobky z neho', nameEn: 'Lupin and products thereof', emoji: '🌿' },
  { id: 14, nameSk: 'Mäkkýše a výrobky z nich', nameEn: 'Molluscs and products thereof', emoji: '🐚' },
])
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Montserrat:wght@300;400;500;600;700&display=swap');

.allergens-section {
  background-color: #0d0404;
  padding: 60px 20px;
  width: 100%;
}

.container {
  max-width: 1140px;
  margin: 0 auto;
}

.allergens-container {
  background-color: #150608;
  border: 1px solid #2e1013;
  border-radius: 16px;
  padding: 40px;
}

.section-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 36px;
  color: #fcefe6;
  text-align: center;
  margin: 0 0 10px 0;
}

.section-desc {
  color: #d1c7bd;
  text-align: center;
  font-size: 14px;
  margin-bottom: 40px;
  font-weight: 300;
}

.allergens-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 16px;
}

.allergen-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background-color: #1c090c;
  padding: 14px 16px;
  border-radius: 8px;
  border: 1px solid #280d11;
  transition: border-color 0.3s ease;
}

.allergen-item:hover {
  border-color: #f5a623;
}

.allergen-header {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 50px;
}

.allergen-num {
  font-weight: 700;
  color: #f5a623;
}

.allergen-emoji {
  font-size: 18px;
}

.allergen-texts {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
}

.lang-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.lang-badge {
  font-weight: 600;
  color: #f5a623;
  font-size: 12px;
  min-width: 22px;
}

.allergen-name {
  color: #fcefe6;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.4;
}

@media (max-width: 600px) {
  .allergens-container {
    padding: 20px;
  }
  .allergens-grid {
    grid-template-columns: 1fr;
  }
}
</style>
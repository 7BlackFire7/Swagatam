<template>
  <section id="jedalny-listok" class="menu-section">
    <div class="container">
      
      <div class="section-header">
        <div class="subtitle">JEDÁLNY LÍSTOK</div>
        <h2 class="title">Naša ponuka</h2>
        <div class="divider"></div>
      </div>

      <!-- Controls -->
      <div class="controls-bar">
        <div class="search-box">
          <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="Hľadať jedlo alebo ingrediencie..." 
            class="search-input"
          />
          <button v-if="searchQuery" @click="searchQuery = ''" class="clear-btn">✕</button>
        </div>

        <div class="allergen-filter">
          <label class="filter-label">Bez alergénu:</label>
          <select v-model="excludeAllergen" class="allergen-select">
            <option :value="null">Všetky jedlá | All dishes</option>
            <option v-for="n in 14" :key="n" :value="Number(n)">
              Bez alergénu {{ n }} | No allergen {{ n }}
            </option>
          </select>
        </div>
      </div>

      <!-- Category Filter Tabs -->
      <div class="categories-tabs">
        <button 
          v-for="cat in categories" 
          :key="cat" 
          :class="['tab-btn', { active: selectedCategory === cat }]"
          @click="selectCategory(cat)"
        >
          <span class="tab-line">
            <span class="lang-tag">SK</span>
            <span class="tab-label-sk">{{ getCategoryLabel(cat).sk }}</span>
          </span>
          <span class="tab-line">
            <span class="lang-tag">EN</span>
            <span class="tab-label-en">{{ getCategoryLabel(cat).en }}</span>
          </span>
        </button>
      </div>

      <!-- Results Count -->
      <div class="results-info">
        Nájdených položiek: <strong>{{ filteredMenu.length }}</strong>
      </div>

      <!-- Menu Grid -->
      <div v-if="filteredMenu.length > 0" class="menu-grid">
        <div v-for="item in paginatedMenu" :key="item.id || item.name" class="menu-card">
          <div v-if="item.image" class="image-wrapper">
            <img 
              :src="getImageUrl(item.image)" 
              :alt="item.name" 
              class="item-image"
              @error="$event.target.style.display = 'none'"
            />
          </div>

          <div class="card-content">
            <div class="card-header">
              <div class="title-row">
                <div class="item-text-block">
                  <h3 class="item-title">{{ item.name }}</h3>

                  <div v-if="splitDescription(item.description).sk || splitDescription(item.description).en" class="item-description-block">
                    <p v-if="splitDescription(item.description).sk" class="item-description-line">
                      <span class="item-language">SK</span>
                      <span>{{ splitDescription(item.description).sk }}</span>
                    </p>
                    <p v-if="splitDescription(item.description).en" class="item-description-line item-description-en">
                      <span class="item-language">EN</span>
                      <span>{{ splitDescription(item.description).en }}</span>
                    </p>
                  </div>
                </div>
                <span class="item-price">{{ item.price }}</span>
              </div>
            </div>

            <div class="card-footer">
              <span v-if="item.weight" class="item-weight">{{ item.weight }}</span>
              <div v-if="item.allergens && item.allergens.length" class="allergens-tag">
                Alergény: {{ item.allergens.join(', ') }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="empty-state">
        <p>Žiadne jedlá nezodpovedajú vašim kritériám.</p>
        <button @click="resetFilters" class="reset-btn">Zobraziť celé menu</button>
      </div>

      <!-- Pagination Controls -->
      <div v-if="totalPages > 1" class="pagination">
        <button 
          :disabled="currentPage === 1" 
          @click="currentPage--" 
          class="page-btn"
        >
          ‹ Predchádzajúca
        </button>
        
        <span class="page-info">Strana {{ currentPage }} z {{ totalPages }}</span>

        <button 
          :disabled="currentPage === totalPages" 
          @click="currentPage++" 
          class="page-btn"
        >
          Nasledujúca ›
        </button>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import menuData from '../assets/data/menu.json' 

const searchQuery = ref('')
const selectedCategory = ref('Všetko')
const excludeAllergen = ref(null)
const currentPage = ref(1)
const itemsPerPage = 12

const getImageUrl = (imageName) => {
  if (!imageName) return ''

  try {
    return new URL(`../assets/webp/${imageName}`, import.meta.url).href
  } catch {
    return ''
  }
}

const splitDescription = (description) => {
  if (!description) return { sk: '', en: '' }

  const raw = String(description).trim()
  const separatorIndex = raw.indexOf(' / ')

  if (separatorIndex === -1) {
    return { sk: raw, en: '' }
  }

  const sk = raw.slice(0, separatorIndex).trim()
  const en = raw.slice(separatorIndex + 3).trim()

  return { sk, en }
}

const categoryLabels = {
  Všetko: { sk: 'Všetko', en: 'All' },
  prilohy: { sk: 'Prílohy', en: 'Sides' },
  dezerty: { sk: 'Dezerty', en: 'Desserts' },
  chleby: { sk: 'Chleby', en: 'Breads' },
  ryza: { sk: 'Ryža', en: 'Rice' },
  biriyani: { sk: 'Biriyani', en: 'Biriyani' },
  'ryby-a-krevety': { sk: 'Ryby a krevety', en: 'Fish & Prawns' },
  'zeleninove-jedla': { sk: 'Zeleninové jedlá', en: 'Vegetarian Dishes' },
  pivo: { sk: 'Pivo', en: 'Beer' },
  vino: { sk: 'Víno', en: 'Wine' },
  polievky: { sk: 'Polievky', en: 'Soups' },
  'kuracie-maso': { sk: 'Kuracie mäso', en: 'Chicken' },
  predjedla: { sk: 'Predjedlá', en: 'Starters' },
  'baranie-maso': { sk: 'Baranie mäso', en: 'Mutton' },
  'nealkoholicke-napoje': { sk: 'Nealkoholické nápoje', en: 'Soft Drinks' },
  'teple-napoje': { sk: 'Teplé nápoje', en: 'Hot Drinks' }
}

const getCategoryLabel = (category) => {
  if (!category) return { sk: 'Všetko', en: 'All' }

  if (categoryLabels[category]) {
    return categoryLabels[category]
  }

  return {
    sk: category
      .split('-')
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' '),
    en: category
      .split('-')
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ')
  }
}

const categories = computed(() => {
  const selectedAllergen = excludeAllergen.value === null ? null : Number(excludeAllergen.value)

  const visibleCategories = new Set()

  menuData.forEach(item => {
    const isAllowed = selectedAllergen === null || !item.allergens || !item.allergens.includes(selectedAllergen)

    if (isAllowed && item.category) {
      visibleCategories.add(item.category)
    }
  })

  return ['Všetko', ...Array.from(visibleCategories)]
})

const filteredMenu = computed(() => {
  const selectedAllergen = excludeAllergen.value === null ? null : Number(excludeAllergen.value)

  return menuData.filter(item => {
    const query = searchQuery.value.trim().toLowerCase()

    const matchesSearch = !query ||
      (item.name && item.name.toLowerCase().includes(query)) ||
      (item.subName && item.subName.toLowerCase().includes(query)) ||
      (item.description && item.description.toLowerCase().includes(query))

    const matchesCategory = selectedCategory.value === 'Všetko' || item.category === selectedCategory.value

    const matchesAllergen = selectedAllergen === null ||
      (!item.allergens || !item.allergens.includes(selectedAllergen))

    return matchesSearch && matchesCategory && matchesAllergen
  })
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredMenu.value.length / itemsPerPage)))

const paginatedMenu = computed(() => {
  if (currentPage.value > totalPages.value) {
    currentPage.value = totalPages.value
  }

  const start = (currentPage.value - 1) * itemsPerPage
  return filteredMenu.value.slice(start, start + itemsPerPage)
})

watch([searchQuery, selectedCategory, excludeAllergen], () => {
  currentPage.value = 1

  if (selectedCategory.value !== 'Všetko' && !categories.value.includes(selectedCategory.value)) {
    selectedCategory.value = 'Všetko'
  }
})

const selectCategory = (cat) => {
  if (cat === 'Všetko' || categories.value.includes(cat)) {
    selectedCategory.value = cat
  }
}

const resetFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = 'Všetko'
  excludeAllergen.value = null
  currentPage.value = 1
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Montserrat:wght@300;400;500;600;700&display=swap');

.menu-section {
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

.subtitle {
  font-size: 11px;
  letter-spacing: 2.5px;
  color: #e0ab68;
  font-weight: 600;
  margin-bottom: 12px;
}

.title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 40px;
  font-weight: 400;
  color: #fcefe6;
  margin: 0 0 16px 0;
}

.divider {
  width: 50px;
  height: 2px;
  background-color: #e0ab68;
  margin-bottom: 32px;
}

.controls-bar {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 24px;
}

.search-box {
  position: relative;
  flex: 1;
  max-width: 400px;
}

.search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
  height: 16px;
  color: #a89b91;
}

.search-input {
  width: 100%;
  padding: 12px 36px 12px 40px;
  background-color: #1a080a;
  border: 1px solid #2e1013;
  border-radius: 6px;
  color: #ffffff;
  font-size: 13px;
  box-sizing: border-box;
}

.search-input:focus {
  outline: none;
  border-color: #e0ab68;
}

.clear-btn {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #a89b91;
  cursor: pointer;
}

.allergen-filter {
  display: flex;
  align-items: center;
  gap: 10px;
}

.filter-label {
  font-size: 12px;
  color: #d1c7bd;
}

.allergen-select {
  background-color: #1a080a;
  border: 1px solid #2e1013;
  color: #e0ab68;
  padding: 10px 14px;
  border-radius: 6px;
  font-size: 12px;
  outline: none;
}

.categories-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}

.tab-btn {
  background-color: #1a080a;
  border: 1px solid #2e1013;
  color: #d1c7bd;
  padding: 8px 12px;
  border-radius: 20px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  min-width: 130px;
}

.tab-btn.active, .tab-btn:hover {
  background-color: #e0ab68;
  color: #0d0404;
  border-color: #e0ab68;
  font-weight: 600;
}

.tab-line {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  line-height: 1.2;
}

.lang-tag {
  display: inline-block;
  min-width: 26px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #e0ab68;
  opacity: 0.95;
}

.tab-label-sk,
.tab-label-en {
  display: inline-block;
  white-space: nowrap;
}

.tab-label-en {
  color: #bfae9d;
  font-size: 10px;
  letter-spacing: 0.04em;
  opacity: 0.9;
}

.tab-btn.active .lang-tag,
.tab-btn:hover .lang-tag {
  color: #2b140d;
}

.tab-btn.active .tab-label-en,
.tab-btn:hover .tab-label-en {
  color: #2b140d;
}

.results-info {
  font-size: 12px;
  color: #8c7f76;
  margin-bottom: 20px;
}

.results-info strong {
  color: #e0ab68;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.menu-card {
  background-color: #140507;
  border: 1px solid #240b0e;
  border-radius: 8px;
  padding: 14px;
  display: flex;
  align-items: center;
  gap: 14px;
  box-sizing: border-box;
  height: 100%;
}

.image-wrapper {
  width: 120px;
  height: 120px;
  min-width: 120px;
  max-width: 120px;
  overflow: hidden;
  border-radius: 8px;
  flex-shrink: 0;
  background-color: #140507;
  display: flex;
  align-items: center;
  justify-content: center;
}

.item-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}

.card-content {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  justify-content: space-between;
  min-width: 0;
}

.title-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 8px;
}

.item-text-block {
  min-width: 0;
  flex: 1;
}

.item-title {
  font-size: 16px;
  font-weight: 600;
  color: #fcefe6;
  margin: 0;
  line-height: 1.3;
}

.item-price {
  font-size: 16px;
  font-weight: 700;
  color: #f5a623;
  white-space: nowrap;
  margin-left: auto;
}

.item-description-block {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 8px;
}

.item-description-line {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 0;
  color: #d1c7bd;
  font-size: 12px;
  line-height: 1.5;
  font-weight: 300;
}

.item-description-en {
  color: #bfae9d;
}

.item-language {
  min-width: 22px;
  font-size: 10px;
  line-height: 1.5;
  letter-spacing: 0.08em;
  color: #e0ab68;
  font-weight: 700;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  border-top: 1px dashed #2e1013;
  padding-top: 10px;
  margin-top: auto;
}

.item-weight {
  color: #8c7f76;
}

.allergens-tag {
  color: #e0ab68;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 40px;
}

.page-btn {
  background-color: #1a080a;
  border: 1px solid #2e1013;
  color: #fcefe6;
  padding: 10px 18px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.page-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.page-info {
  font-size: 12px;
  color: #d1c7bd;
}

.empty-state {
  text-align: center;
  padding: 60px 0;
  color: #a89b91;
}

.reset-btn {
  background-color: #f5a623;
  border: none;
  color: #0d0404;
  padding: 10px 20px;
  border-radius: 4px;
  font-weight: 600;
  margin-top: 12px;
  cursor: pointer;
}

@media (max-width: 768px) {
  .menu-grid {
    grid-template-columns: 1fr;
  }

  .controls-bar {
    flex-direction: column;
  }

  .search-box {
    max-width: 100%;
  }

  .allergen-filter {
    flex-direction: column;
    align-items: flex-start;
  }

  .allergen-select {
    width: 100%;
  }
}

@media (max-width: 520px) {
  .menu-section {
    padding: 70px 16px;
  }

  .title {
    font-size: 32px;
  }

  .tab-btn {
    flex: 1 1 calc(50% - 8px);
    text-align: center;
    padding: 8px 10px;
  }

  .page-btn {
    flex: 1;
    padding: 10px 12px;
  }

  .pagination {
    gap: 10px;
    flex-wrap: wrap;
  }
}
</style>
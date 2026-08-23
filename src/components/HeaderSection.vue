<template>
  <header class="header" :class="{ 'is-open': mobileMenuOpen }">
    <div class="logo">
      <h1 class="brand-name">Swagatam</h1>
      <span class="sub-title">INDICKÁ REŠTAURÁCIA NITRA</span>
      <span class="location-sub">Štefánikova 53/16, Nitra</span>
    </div>

    <nav class="nav-links" aria-label="Main navigation">
      <a href="#obedove-menu">ŠPECIÁLNE KOMBO MENU</a>
      <a href="#jedalny-listok">JEDÁLNY LÍSTOK</a>
      <a href="#o-nas">O NÁS</a>
      <a href="#instagram-section">INSTAGRAM</a>
      <a href="#kontakt">KONTAKT</a>
    </nav>

    <div class="header-right">
      <a href="tel:+421948301664" class="btn-call">
        <svg class="phone-icon" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
        </svg>
        <span class="btn-call-text">ZAVOLAŤ: +421 948 301 664</span>
        <span class="btn-call-short">ZAVOLAŤ</span>
      </a>

      <button
        type="button"
        class="mobile-menu-toggle"
        :class="{ 'is-open': mobileMenuOpen }"
        aria-label="Toggle navigation"
        :aria-expanded="mobileMenuOpen"
        @click="toggleMobileMenu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>

    <!-- Выпадающая шторка под шапкой -->
    <div class="mobile-menu-dropdown" :class="{ 'is-open': mobileMenuOpen }">
      <div class="dropdown-content">
        <a class="menu-item" href="#obedove-menu" @click="closeMobileMenu">ŠPECIÁLNE KOMBO MENU</a>
        <a class="menu-item" href="#jedalny-listok" @click="closeMobileMenu">JEDÁLNY LÍSTOK</a>
        <a class="menu-item" href="#o-nas" @click="closeMobileMenu">O NÁS</a>
        <a class="menu-item" href="#instagram-section" @click="closeMobileMenu">INSTAGRAM</a>
        <a class="menu-item" href="#kontakt" @click="closeMobileMenu">KONTAKT</a>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'

const mobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}
</script>

<style scoped>
/* Базовые стили (ПК) */
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 60px;
  box-sizing: border-box;
  background-color: rgba(13, 4, 4, 0.95);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(224, 171, 104, 0.15);
  background-image: 
    radial-gradient(circle at 15% 20%, rgba(224, 171, 104, 0.06) 0%, transparent 40%),
    radial-gradient(circle at 85% 80%, rgba(140, 60, 30, 0.04) 0%, transparent 50%);
  -webkit-font-smoothing: antialiased;
}

.logo {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-family: var(--font-serif);
  font-size: 32px;
  font-weight: 500;
  color: var(--text-gold);
  line-height: 1;
  margin: 0;
}

.sub-title {
  font-size: 9px;
  letter-spacing: 2.5px;
  color: #bfa182;
  margin-top: 6px;
  text-transform: uppercase;
}

.location-sub {
  font-size: 11px;
  color: var(--text-sub);
  margin-top: 6px;
}

.nav-links {
  display: flex;
  gap: 32px;
}

.nav-links a {
  color: var(--text-muted);
  text-decoration: none;
  font-size: 12px;
  letter-spacing: 1.5px;
  font-weight: 500;
  transition: color 0.3s;
}

.nav-links a:hover {
  color: var(--text-orange);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.btn-call {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: rgba(224, 171, 104, 0.1);
  border: 1px solid rgba(224, 171, 104, 0.3);
  color: var(--text-gold);
  padding: 10px 18px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1px;
  text-decoration: none;
  transition: all 0.3s;
}

.phone-icon {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.btn-call-short {
  display: none;
}

.mobile-menu-toggle {
  display: none;
  width: 42px;
  height: 42px;
  border: 1px solid rgba(224, 171, 104, 0.4);
  background: linear-gradient(135deg, rgba(245, 215, 156, 0.12), rgba(224, 171, 104, 0.08));
  border-radius: 10px;
  cursor: pointer;
  padding: 10px 8px;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 5px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);
}

.mobile-menu-toggle span {
  display: block;
  width: 20px;
  height: 2px;
  background: linear-gradient(90deg, #f5d79c, #e0ab68);
  border-radius: 999px;
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.mobile-menu-toggle.is-open span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}

.mobile-menu-toggle.is-open span:nth-child(2) {
  opacity: 0;
}

.mobile-menu-toggle.is-open span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

/* Выпадающая шторка */
.mobile-menu-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  width: 100%;
  background: rgba(13, 4, 4, 0.95);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(224, 171, 104, 0.25);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.7);
  transform: translateY(-10px);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: transform 0.3s ease, opacity 0.3s ease, visibility 0.3s ease;
  z-index: 999;
}

.mobile-menu-dropdown.is-open {
  transform: translateY(0);
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}

.dropdown-content {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px 20px 20px;
  box-sizing: border-box;
}

.mobile-menu-dropdown a.menu-item {
  display: block;
  width: 100%;
  box-sizing: border-box;
  background: rgba(25, 16, 14, 0.85);
  border: 1px solid rgba(224, 171, 104, 0.2);
  color: var(--text-light, #fff);
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  text-align: center;
  padding: 14px 16px;
  border-radius: 8px;
}

/* Планшеты (от 761px до 1024px) */
@media (max-width: 1024px) and (min-width: 761px) {
  .header {
    padding: 20px 24px;
    flex-direction: column;
    gap: 20px;
    text-align: center;
  }
  .logo {
    align-items: center;
  }
  .nav-links {
    flex-wrap: wrap;
    justify-content: center;
    gap: 14px 18px;
  }
}

/* Мобильная версия: плавающий остров с отступами (железно фиксированный) */
@media (max-width: 760px) {
  .header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    width: 100%;
    z-index: 999999;
    will-change: transform;
    transform: translate3d(0, 0, 0);
    
    padding: 10px 14px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    background-color: rgba(13, 4, 4, 0.95);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-bottom: 1px solid rgba(224, 171, 104, 0.25);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
  }

  .logo {
    align-items: flex-start;
    max-width: 48%;
    min-width: 0;
  }

  .brand-name {
    font-size: 18px;
  }

  .sub-title,
  .location-sub {
    font-size: 6.5px;
    letter-spacing: 0.6px;
    line-height: 1.15;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }

  .nav-links {
    display: none;
  }

  .header-right {
    gap: 6px;
    margin-right: 0;
    flex-shrink: 0;
  }

  .btn-call {
    padding: 8px 10px;
    font-size: 10px;
    letter-spacing: 0.5px;
    white-space: nowrap;
  }

  .btn-call-text {
    display: none;
  }

  .btn-call-short {
    display: inline;
  }

  .mobile-menu-toggle {
    display: flex;
    flex-shrink: 0;
    width: 38px;
    height: 38px;
  }

  .mobile-menu-dropdown {
    position: fixed;
    top: 60px;
    left: 0;
    right: 0;
    width: 100%;
    z-index: 999998;
    border-radius: 0;
    padding: 12px 14px;
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease, opacity 0.3s ease;
    opacity: 0;
    background-color: rgba(13, 4, 4, 0.98);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
  }

  .mobile-menu-dropdown.is-open {
    max-height: calc(100vh - 60px);
    opacity: 1;
  }

  .dropdown-content {
    gap: 8px;
    padding: 0;
  }

  .mobile-menu-dropdown a.menu-item {
    font-size: 12px;
    padding: 12px 14px;
  }
}

@media (max-width: 380px) {
  .brand-name {
    font-size: 16px;
  }
  .btn-call {
    padding: 7px 9px;
    font-size: 9px;
  }
}
</style>
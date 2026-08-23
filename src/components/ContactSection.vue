<template>
  <section id="kontakt" class="contact-section">
    <div class="container">
      <div class="subtitle">KONTAKT</div>
      <h2 class="title">Kontakt & otváracie hodiny</h2>
      <div class="divider"></div>

      <div class="contact-grid">
        <!-- Left Details -->
        <div class="details-column">
          <!-- Address -->
          <div class="info-block">
            <div class="icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M12 21.7C17.3 17 20 13 20 9a8 8 0 1 0-16 0c0 4 2.7 8 8 12.7z" />
                <circle cx="12" cy="9" r="3" />
              </svg>
            </div>
            <div>
              <div class="label">ADRESA</div>
              <div class="value">Štefánikova ulica 53/16, 949 01 Nitra, Slovensko</div>
            </div>
          </div>


          <!-- Hours -->
          <div class="info-block">
            <div class="icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div class="hours-wrapper">
              <div class="label">OTVÁRACIE HODINY</div>
              <div class="hours-row">
                <span>Pondelok – Piatok</span>
                <span class="time">11:00 – 21:00</span>
              </div>
              <div class="hours-row">
                <span>Sobota – Nedeľa</span>
                <span class="time">12:00 – 21:00</span>
              </div>
            </div>
          </div>

          <!-- Legal Card -->
          <div class="legal-card">
            <div class="legal-label">PREVÁDZKOVATEĽ</div>
            <div class="legal-text">
              KAVYA s.r.o. · IČO: 53971736<br />
              Štefánikova ulica 53/16, 949 01 Nitra
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="actions-row">
            <a href="tel:+421948301664" class="btn primary-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              ZAVOLAŤ: +421 948 301 664
            </a>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Swagatam,+Štefánikova+ulica+53%2F16,+949+01+Nitra,+Slovensko"
              target="_blank" 
              rel="noopener noreferrer" 
              class="btn outline-btn"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
              NAVIGOVAŤ K NÁM
            </a>
          </div>
        </div>

        <!-- Right Map -->
        <div class="map-column">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14915.634144553138!2d18.093292505267264!3d48.308358840889845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476b3ee1afb791c5%3A0x9fa0eebf5df6b17d!2sSwagatam!5e0!3m2!1sru!2ssk!4v1786873588615!5m2!1sru!2ssk"
            width="100%"
            height="100%"
            style="border:0;"
            allowfullscreen="true"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            class="map-frame"
          ></iframe>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Montserrat:wght@300;400;500;600;700&display=swap');

.contact-section {
  background-color: #120406;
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
  margin-bottom: 40px;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}

.details-column {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.info-block {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.icon-wrapper {
  width: 20px;
  height: 20px;
  color: #e0ab68;
  margin-top: 2px;
  flex-shrink: 0;
}

.label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: #e0ab68;
  margin-bottom: 4px;
}

.value {
  font-size: 13px;
  color: #fcefe6;
  font-weight: 400;
}

.phone-link {
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
  text-decoration: none;
}

.hours-wrapper {
  width: 100%;
}

.hours-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: #fcefe6;
  max-width: 340px;
  margin-top: 4px;
}

.hours-row.secondary {
  color: #d1c7bd;
  margin-top: 6px;
}

.hours-row .time {
  color: #e0ab68;
}

.legal-card {
  background-color: #1a080a;
  border: 1px solid #2e1013;
  border-radius: 6px;
  padding: 16px;
  margin-top: 8px;
}

.legal-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: #d1c7bd;
  margin-bottom: 6px;
}

.legal-text {
  font-size: 12px;
  color: #a89b91;
  line-height: 1.6;
}

.actions-row {
  display: flex;
  gap: 16px;
  margin-top: 8px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
  padding: 14px 20px;
  border-radius: 4px;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s ease;
  flex: 1;
}

.btn svg {
  width: 16px;
  height: 16px;
}

.primary-btn {
  background-color: #f5a623;
  color: #0d0404;
  border: none;
}

.primary-btn:hover {
  background-color: #e0951a;
}

.outline-btn {
  background-color: transparent;
  color: #ffffff;
  border: 1px solid #3d1519;
}

.outline-btn:hover {
  border-color: #e0ab68;
}

.map-column {
  min-height: 420px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #2e1013;
}

.map-frame {
  width: 100%;
  height: 100%;
  filter: contrast(105%) brightness(95%);
}

@media (max-width: 900px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
  
  .map-column {
    height: 350px;
  }

  .actions-row {
    flex-direction: column;
  }
}

@media (max-width: 600px) {
  .contact-section {
    padding: 70px 16px;
  }

  .title {
    font-size: 32px;
  }

  .hours-row {
    flex-direction: column;
    gap: 4px;
  }

  .map-column {
    min-height: 300px;
    height: 300px;
  }
}
</style>
# ✅ ФИНАЛЬНЫЙ ЧЕК-ЛИСТ ПЕРЕД СДАЧЕЙ

## ✅ УЖЕ СДЕЛАНО:

### Структура сайта
- ✅ Все компоненты работают (Header, Hero, Menu, About, Instagram, Contact, Footer)
- ✅ Мобильная версия работает корректно
- ✅ Хедер липкий при скроле (фиксированный)
- ✅ Бургер меню работает на мобилках

### SEO & Мета-теги
- ✅ Правильные мета-теги (description, keywords, og:*, twitter:*)
- ✅ Язык установлен на словацкий (sk)
- ✅ JSON-LD структурированные данные с рейтингом 4.5/644
- ✅ Каноничный URL установлен
- ✅ Open Graph теги для социальных сетей
- ✅ Twitter Card теги

### Файлы для поисковых систем
- ✅ **robots.txt** - создан в `/public/robots.txt`
- ✅ **sitemap.xml** - создан в `/public/sitemap.xml` со всеми секциями
- ✅ Placeholder для Google Search Console верификации

### Документация
- ✅ **IMAGE_GUIDE.md** - инструкции по созданию og-image и apple-touch-icon
- ✅ **GOOGLE_SEARCH_CONSOLE.md** - полная инструкция по регистрации в GSC

---

## 🔴 НУЖНО СДЕЛАТЬ (перед запуском):

### 1️⃣ Создать изображения (2 файла)

**OG Image** (`/public/og-image.png`) - 1200x630px
```bash
python create_images.py
```
ИЛИ создайте вручную в Canva/Photoshop

**Apple Touch Icon** (`/public/apple-touch-icon.png`) - 180x180px
ИЛИ используйте скрипт выше

### 2️⃣ Регистрация в Google Search Console

1. Откройте https://search.google.com/search-console
2. Добавьте свойство: `https://swagatamnitra.netlify.app`
3. Выберите верификацию через HTML-тег
4. Скопируйте код верификации
5. Откройте `/index.html` и замените в строке:
   ```html
   <meta name="google-site-verification" content="YOUR_CODE_HERE">
   ```
6. Сохраните файл
7. Вернитесь в Google Search Console и нажмите "Проверить"

### 3️⃣ Отправить Sitemap в Google Search Console

1. После верификации, в GSC выберите "Карты сайта"
2. Введите: `https://swagatamnitra.netlify.app/sitemap.xml`
3. Нажмите "Отправить"

### 4️⃣ Развёртывание

- Убедитесь что сайт развёрнут на Netlify или другом хостинге
- Все файлы включены (`robots.txt`, `sitemap.xml`, изображения)

### 5️⃣ Финальная проверка

На **десктопе**:
- [ ] Хедер липкий при скроле
- [ ] Все ссылки работают
- [ ] Кнопка звонка работает
- [ ] Меню открывается/закрывается
- [ ] Карта отображается
- [ ] Медиа загружаются быстро

На **мобилке** (iOS & Android):
- [ ] Хедер липкий при скроле
- [ ] Бургер меню работает
- [ ] Все текст читаемый
- [ ] Кнопки нажимаются
- [ ] Загрузка страницы плавная

---

## 📋 ФАЙЛЫ, КОТОРЫЕ НУЖНЫ ДЛЯ ВЛАДЕЛЬЦА:

Предоставьте следующие файлы:
```
/public/
  ├── robots.txt ✅
  ├── sitemap.xml ✅
  ├── og-image.png (нужно создать)
  ├── apple-touch-icon.png (нужно создать)
  └── favicon.ico (уже есть)

/index.html ✅ (с Google Search Console кодом)
```

---

## 🚀 ДЕПЛОЙ

После всех проверок:

### На Netlify (если используете):
1. Push код на GitHub
2. Netlify автоматически развернёт
3. Проверьте что все файлы из `/public/` доступны

### Пользовательский сервер:
1. Убедитесь что `robots.txt` и `sitemap.xml` доступны в корне
2. Убедитесь что изображения в `/public/` доступны

---

## 📊 ДОПОЛНИТЕЛЬНО (опционально)

### Google Analytics
Добавьте трекинг посещений (опционально для владельца):
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Google My Business
Зарегистрируйтесь на https://www.google.com/business/ - даст дополнительный буст в поиске

### Schema Markup
Schema.org JSON-LD уже добавлен ✅

---

## ✨ ИТОГО

**Готовность к запуску: 85%**

Осталось:
- Создать 2 изображения (5 мин)
- Добавить Google Search Console верификацию (5 мин)
- Финальная проверка (10 мин)

**ВСЕГО: ~20 минут работы!** 🎯

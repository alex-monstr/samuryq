
 // ==========================================
 // LANGUAGE SWITCH
 // ==========================================

 const languageBtn = document.getElementById("languageBtn");

 let currentLanguage = "ru";

 // Получаем сохранённый язык
 try {
     const savedLanguage = localStorage.getItem("samuryq-language");

     if (savedLanguage && translations[savedLanguage]) {
         currentLanguage = savedLanguage;
     }
 } catch (error) {
     console.warn("Не удалось получить сохранённый язык:", error);
 }

 // Проверяем наличие переводов
 if (typeof translations === "undefined") {
     console.error("Ошибка: объект translations не найден!");
 } else {

     function changeLanguage(language) {

         if (!translations[language]) {
             console.error("Перевод для языка не найден:", language);
             return;
         }

         currentLanguage = language;

         // Меняем язык документа
         document.documentElement.lang = language;

         // Переводим все элементы сайта
         document.querySelectorAll("[data-i18n]").forEach(element => {

             const key = element.dataset.i18n;

             const translation = translations[language][key];

             if (translation !== undefined) {

                 // Поддерживаем HTML-разметку в переводах
                 element.innerHTML = translation;

             }

         });

         // Меняем надпись на кнопке
         if (languageBtn) {

             languageBtn.textContent =
                 language === "ru" ? "KZ" : "RU";

         }

         // Сохраняем выбранный язык
         try {

             localStorage.setItem("samuryq-language", language);

         } catch (error) {

             console.warn("Не удалось сохранить язык:", error);

         }

     }


     // Переключение языка по нажатию
     if (languageBtn) {

         languageBtn.addEventListener("click", () => {

             const nextLanguage =
                 currentLanguage === "ru" ? "kz" : "ru";

             changeLanguage(nextLanguage);

         });

     }


     // Загружаем сохранённый язык
     changeLanguage(currentLanguage);

 }


 // ==========================================
 // MOBILE MENU
 // ==========================================

 const menuBtn = document.getElementById("menuBtn");

 const navigation = document.getElementById("navigation");

 if (menuBtn && navigation) {

     // Начальное состояние меню
     menuBtn.setAttribute("aria-expanded", "false");

     menuBtn.addEventListener("click", () => {

         // Открываем или закрываем меню
         navigation.classList.toggle("active");

         const isOpen = navigation.classList.contains("active");

         // Меняем иконку кнопки
         menuBtn.textContent = isOpen ? "✕" : "☰";

         // Обновляем состояние для доступности
         menuBtn.setAttribute("aria-expanded", String(isOpen));

     });


     // Закрываем меню после перехода по ссылке
     navigation.querySelectorAll("a").forEach(link => {

         link.addEventListener("click", () => {

             navigation.classList.remove("active");

             menuBtn.textContent = "☰";

             menuBtn.setAttribute("aria-expanded", "false");

         });

     });

 }


 // ==========================================
 // SCROLL ANIMATIONS
 // ==========================================

 const animatedElements = document.querySelectorAll(

     ".section-label, " +
     ".section-title, " +
     ".value-card, " +
     ".member-card, " +
     ".robot-grid, " +
     ".gallery-item, " +
     ".about-grid"

 );


 // Добавляем класс анимации
 animatedElements.forEach(element => {

     element.classList.add("reveal");

 });


 // Проверяем поддержку IntersectionObserver
 if ("IntersectionObserver" in window) {

     const observer = new IntersectionObserver((entries) => {

         entries.forEach(entry => {

             // Если элемент появился на экране
             if (entry.isIntersecting) {

                 entry.target.classList.add("visible");

                 // Прекращаем наблюдение за элементом
                 observer.unobserve(entry.target);

             }

         });

     }, {

         threshold: 0.12

     });


     // Запускаем наблюдение за всеми элементами
     animatedElements.forEach(element => {

         observer.observe(element);

     });


 } else {

     // Если браузер не поддерживает IntersectionObserver
     // Показываем все элементы без анимации

     animatedElements.forEach(element => {

         element.classList.add("visible");

     });

 }


 // ==========================================
 // CONSOLE MESSAGE
 // ==========================================

 console.log(

     "%c SAMURYQ TEAM ",

     "background: #ed69ad; color: #0c090e; font-size: 20px; font-weight: bold; padding: 10px;"

 );


 console.log("Welcome to SAMURYQ website!");

 console.log("Project: FireGuard AI");

 console.log("Languages: Russian / Kazakh");


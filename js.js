fetch('header.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('header-placeholder').innerHTML = data;

  
  const btn = document.getElementById('showBtn');
  const div = document.getElementById('katalog');

  // 1. Появление при нажатии кнопки [3]
  btn.addEventListener('mouseenter', () => {
    div.style.display = 'block';
  });

  // 2. Исчезновение при начале прокрута [1]
  btn.addEventListener('mouseleave', () => {
    if (div.style.display === 'block') {
      div.style.display = 'none';
    }   
  });
});


fetch('footer.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('footer-placeholder').innerHTML = data;
});



setInterval(() => {
  let activeImg = document.querySelector('.slider img.active');
  activeImg.classList.remove('active');
  
  // Если следующая картинка есть, переключаем, иначе возвращаемся к первой
  if (activeImg.nextElementSibling) {
    activeImg.nextElementSibling.classList.add('active');
  } else {
    document.querySelector('.slider img:first-child').classList.add('active');
  }
}, 4000); // Смена 







  window.onscroll = function() {
  let scrollUp = document.getElementById("scrollUp");
  if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
    scrollUp.style.display = "block";
  } else {
    scrollUp.style.display = "none";
  }
};



  document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. ЛОГИКА ДЛЯ ВСЕХ СТРАНИЦ (Звезды) ---
    const stars = document.querySelectorAll('.favorite-star');
    let favorites = JSON.parse(localStorage.getItem('favorites')) || {};

    if (stars.length > 0) {
        stars.forEach(star => {
            const card = star.closest('.karta');
            if (!card) return;

            const cardId = card.id;

            // Подкрашиваем, если уже в избранном
            if (favorites[cardId]) {
                star.classList.add('active');
                star.textContent = '★';
            }

            // Используем onclick вместо addEventListener для надежности в простых скриптах
            star.onclick = function(e) {
                e.preventDefault();
                const isActive = star.classList.toggle('active');
                
                if (isActive) {
                    star.textContent = '★';
                    favorites[cardId] = card.innerHTML;
                } else {
                    star.textContent = '☆';
                    delete favorites[cardId];
                }
                localStorage.setItem('favorites', JSON.stringify(favorites));
            };
        });
    }

    // --- 2. ЛОГИКА ТОЛЬКО ДЛЯ СТРАНИЦЫ ИЗБРАННОГО ---
    const container = document.getElementById('fav-container');
    
    // Если контейнера нет — просто выходим из этой части скрипта
    if (!container) return; 

    // Очищаем и рисуем
    container.innerHTML = '';
    const keys = Object.keys(favorites);

    if (keys.length === 0) {
        container.innerHTML = '<h2>Список избранного пуст</h2>';
    } else {
        keys.forEach(id => {
            const newCard = document.createElement('div');
            newCard.className = 'karta';
            newCard.id = id;
            newCard.innerHTML = favorites[id];
            container.appendChild(newCard);

            // Находим звезду в новой карточке, чтобы можно было удалить
            const newStar = newCard.querySelector('.favorite-star');
            if (newStar) {
                newStar.classList.add('active');
                newStar.textContent = '★';
                newStar.onclick = function() {
                    delete favorites[id];
                    localStorage.setItem('favorites', JSON.stringify(favorites));
                    newCard.remove();
                    if (Object.keys(favorites).length === 0) {
                        container.innerHTML = '<h2>Список избранного пуст</h2>';
                    }
                };
            }
        });
    }
});


// Тестовые данные для входа (из страницы авторизации)
const VALID_PHONE = "+7 (918) 777-77-77";
const VALID_PASSWORD = "Hello123!";

// Ожидаем загрузки всего DOM-дерева
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. ПРОВЕРКА: Если мы находимся НА СТРАНИЦЕ ВХОДА (login.html)
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        const phoneInput = document.getElementById("phone");
        const passwordInput = document.getElementById("password");
        const errorMessage = document.getElementById("errorMessage");

        // Маска телефона
        phoneInput.addEventListener("input", function () {
            let matrix = "+7 (___) ___-__-__", i = 0,
                def = matrix.replace(/\D/g, ""), val = this.value.replace(/\D/g, "");
            if (def.length >= val.length) val = def;
            this.value = matrix.replace(/./g, function (a) {
                return /[_\d]/.test(a) && i < val.length ? val.charAt(i++) : i >= val.length ? "" : a;
            });
        });
        phoneInput.addEventListener("focus", function() {
            if (this.value === "") this.value = "+7 (";
        });

        // Обработка отправки формы
        loginForm.addEventListener("submit", function(event) {
            event.preventDefault();
            const enteredPhone = phoneInput.value.trim();
            const enteredPassword = passwordInput.value.trim();

            if (enteredPhone === VALID_PHONE && enteredPassword === VALID_PASSWORD) {
                errorMessage.textContent = "";
                localStorage.setItem("userPhone", enteredPhone); // Сохраняем сессию
                alert("Вход выполнен успешно!");
                window.location.href = "index.html"; 
            } else {
                errorMessage.textContent = "Неверный телефон или пароль.";
            }
        });
    }

    // шапка
    
    setTimeout(checkAuth, 100); // Временной отступ в 100мс, чтобы ваш плагин/скрипт успел вставить header.html
});

// Функция, которая перестраивает кнопку входа в шапке
function checkAuth() {
    const authZone = document.getElementById("auth-zone");
    
    // Если элемент auth-zone не найден, пробуем найти стандартную ссылку
    if (!authZone) {
        const vhodBlock = document.querySelector(".vhod");
        if (vhodBlock) {
            // Если плейсхолдер шапки уже заменился кодом, но id="auth-zone" там нет,
            // мы оборачиваем первую ссылку динамически
            const firstLink = vhodBlock.querySelector("a");
            if (firstLink && firstLink.getAttribute("href") === "login.html") {
                firstLink.outerHTML = `<div id="auth-zone">${firstLink.outerHTML}</div>`;
            }
        }
    }

    // Повторно находим зону (теперь она точно должна быть)
    const finalAuthZone = document.getElementById("auth-zone");
    if (!finalAuthZone) return; // Если шапка вообще не загрузилась, выходим

    const savedPhone = localStorage.getItem("userPhone");

    if (savedPhone) {
        // Меняем "Вход" на номер телефона
        finalAuthZone.innerHTML = `
            <div class="knop1" id="logoutBtn" style="cursor: pointer;" title="Нажмите, чтобы выйти из аккаунта">
                <img src="img/image2.svg" alt="" width="42px">
                <p style="font-size: 16px; white-space: nowrap;">${savedPhone}</p>
            </div>
        `;

        // Навешиваем событие выхода
        document.getElementById("logoutBtn").addEventListener("click", function() {
            if (confirm("Вы уверены, что хотите выйти из аккаунта?")) {
                localStorage.removeItem("userPhone");
                window.location.reload();
            }
        });
    }
}



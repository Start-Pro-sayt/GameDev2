// Данные об играх с реальными изображениями
const gamesData = {
  "atomic-heart": {
    title: "Atomic Heart",
    studio: "Mundfish",
    year: "2023",
    genre: "Action / RPG / Shooter",
    platforms: "PC, PS4/5, Xbox One/Series",
    description: "Альтернативно-исторический шутер от первого лица в сеттинге советского ретро-футуризма. Игрок берёт на себя роль агента П-3, расследующего инцидент на секретном объекте «Предприятие 3826».",
    image: "at.jpg",
    features: [
      "Уникальный визуальный стиль в духе советского ар-деко",
      "Динамичная боевая система с крафтом и апгрейдом",
      "Открытый мир с элементами исследования",
      "Полная озвучка на русском и английском"
    ],
    rating: "18+",
    links: [
      { text: "Официальный сайт", url: "https://atomic.mundfish.com/en.html" },
      { text: "Steam", url: "https://store.steampowered.com/app/668580/Atomic_Heart/" },
      { text: "VK Play", url: "https://vkplay.ru/play/game/atomic_heart" }
    ]
  },
  "war-thunder": {
    title: "War Thunder",
    studio: "Lesta Games",
    year: "2012 (актуальные обновления 2020-х)",
    genre: "MMO Combat Simulator",
    platforms: "PC, PS4/5, Xbox, Mobile",
    description: "Масштабный кроссплатформенный симулятор военной техники. Включает авиацию, бронетехнику и флот времен Второй мировой и холодной войны. Постоянно обновляется новым контентом.",
    image: "war.jpg",
    features: [
      "Более 2000 моделей техники",
      "Реалистичная физика повреждений",
      "PvP и PvE режимы",
      "Регулярные ивенты и сезоны"
    ],
    rating: "16+",
    links: [
      { text: "Официальный сайт", url: "https://warthunder.ru/ru/registration?r=ycpc_112851090_52496252137&etext=2202.NMTkFwNG5VsGkkzFGRKjb_H9JtkjR1XRGDMs26gnISdzdWVkc2lscXBqc3hobnZ5.17a3b12e1eabaacb0526719f6720190774766b80&yclid=17000841237433417727#/" },
      { text: "Steam", url: "https://store.steampowered.com/app/236390/War_Thunder/" }
    ]
  },
  "genshin-impact-ru": {
    title: "Локализация Genshin Impact",
    studio: "MY.GAMES (издание в СНГ)",
    year: "2020",
    genre: "Action RPG / Gacha",
    platforms: "Mobile, PC, PS4/5",
    description: "Российская команда MY.GAMES обеспечила профессиональную локализацию и издание одной из самых успешных мобильных игр в регионе СНГ, включая перевод, озвучку и поддержку сообщества.",
    image: "gen.jpeg",
    features: [
      "Полная русская локализация текста и озвучки",
      "Адаптация под региональные платежные системы",
      "Поддержка русскоязычного комьюнити",
      "Регулярные ивенты для СНГ-игроков"
    ],
    rating: "12+",
    links: [
      { text: "VK Play", url: "https://vkplay.ru/play/game/genshin_impact" },
      { text: "Официальный сайт", url: "https://genshin.hoyoverse.com/ru/" }
    ]
  },
  "pathogen": {
    title: "Pathogen",
    studio: "Ice-Pick Lodge",
    year: "2024",
    genre: "Survival Horror / Narrative",
    platforms: "PC",
    description: "Атмосферный хоррор от авторов «Мора». Действие разворачивается в закрытом советском НИИ, где произошла вспышка неизвестного патогена. Игра делает акцент на нарративе, исследовании и выживании.",
    image: "pat.jpg",
    features: [
      "Нелинейный сюжет с множеством концовок",
      "Система психического состояния персонажа",
      "Минималистичный интерфейс для погружения",
      "Оригинальный саундтрек в индастриал-стиле"
    ],
    rating: "18+",
    links: [
      { text: "Steam", url: "https://store.steampowered.com/app/2508980/PATHOGEN_X/" },
      { text: "VK Play", url: "https://vkplay.ru/play/game/pathogen_x" }
    ]
  },
  "eternium": {
    title: "Eternium",
    studio: "Belka Games",
    year: "2021",
    genre: "Action RPG",
    platforms: "iOS, Android",
    description: "Динамичная мобильная RPG с интуитивным управлением жестами. Игроки исследуют фэнтезийный мир, сражаются с монстрами и собирают легендарную экипировку.",
    image: "et.jpg",
    features: [
      "Управление свайпами без виртуальных кнопок",
      "Офлайн-режим и кросс-прогрессия",
      "Регулярные сезонные события",
      "Оптимизация для слабых устройств"
    ],
    rating: "12+",
    links: [
      { text: "App Store", url: "https://apps.apple.com/ru/app/eternium/id579931356" },
      { text: "Google Play", url: "https://play.google.com/store/apps/details?id=com.makingfun.mageandminions&hl=ru&pli=1" }
    ]
  },
  "kalonline": {
    title: "KalOnline Remastered",
    studio: "InnoGames RU",
    year: "2022",
    genre: "MMORPG",
    platforms: "PC",
    description: "Обновлённая версия классической корейской MMORPG, адаптированная российской командой. Улучшена графика, оптимизирован геймплей и добавлен новый контент для современной аудитории.",
    image: "bat.jpg",
    features: [
      "Полностью переработанная графика",
      "Новые классы и квестовые линии",
      "Улучшенная система гильдий и PvP",
      "Русская локализация и поддержка"
    ],
    rating: "16+",
    links: [
      { text: "Официальный сайт", url: "#" }
    ]
  },
  "batora": {
    title: "Batora: Lost Haven",
    studio: "Stormind Games",
    year: "2022",
    genre: "Action-Adventure / Souls-like",
    platforms: "PC, PS4/5, Xbox, Switch",
    description: "Приключенческий экшен с элементами souls-like. Героиня Аврора путешествует между измерениями, используя физические и ментальные атаки для борьбы с захватчиками.",
    image: "bat.jpg",
    features: [
      "Двойная система боя: физика и психика",
      "Яркий арт-стиль и анимация",
      "Кооперативный режим",
      "Поддержка русской озвучки"
    ],
    rating: "16+",
    links: [
      { text: "Steam", url: "https://store.steampowered.com/app/1506440/Batora_Lost_Haven/" },
      { text: "Официальный сайт", url: "https://www.batora.game/" }
    ]
  },
  "nuclear-throne-ru": {
    title: "Нуклон",
    studio: "Indie Studio",
    year: "2023",
    genre: "Roguelike / Shooter",
    platforms: "PC, Nintendo Switch",
    description: "Хардкорный рогалик с процедурной генерацией уровней. Игрок управляет мутантом в постапокалиптическом мире, собирая улучшения и сражаясь с ордами врагов.",
    image: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2428510/ss_e7afcbbdb2ecfae021fa1fa7e48ab2ad10567d20.1920x1080.jpg?t=1695722754",
    features: [
      "Процедурная генерация и перманентная смерть",
      "Сотни комбинаций оружия и модификаций",
      "Локальный кооператив до 4 игроков",
      "Пиксель-арт графика с динамичными эффектами"
    ],
    rating: "18+",
    links: [
      { text: "Steam", url: "#" },
      { text: "Itch.io", url: "#" }
    ]
  }
};

// Функция для применения темы
function setTheme(themeName) {
  document.body.className = '';
  document.body.classList.add(`theme-${themeName}`);
  localStorage.setItem('selectedTheme', themeName);

  document.querySelectorAll('.theme-btn').forEach(btn => {
    const btnTheme = btn.dataset.theme;
    if (btnTheme === themeName) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

// Инициализация темы при загрузке
function initTheme() {
  const savedTheme = localStorage.getItem('selectedTheme') || 'default';
  setTheme(savedTheme);
}

// Анимация при скролле
function initScrollAnimation() {
  const elements = document.querySelectorAll('.section, .card, .timeline-item, .stat-item');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  elements.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
}

// Модальное окно для игр с изображениями
function initModal() {
  const modal = document.getElementById('gameModal');
  if (!modal) return;

  const modalBody = document.getElementById('modalBody');
  const closeBtn = document.querySelector('.modal-close');
  const gameCards = document.querySelectorAll('.game-card');

  gameCards.forEach(card => {
    card.addEventListener('click', () => {
      const gameId = card.dataset.game;
      const game = gamesData[gameId];
      
      if (!game) return;
      
      modalBody.innerHTML = `
        <div class="modal-header">
          <h3>${game.title}</h3>
          <div class="modal-meta">
            <span class="meta-item">🏢 ${game.studio}</span>
            <span class="meta-item">📅 ${game.year}</span>
            <span class="meta-item">🎮 ${game.platforms}</span>
            <span class="meta-item">🔞 ${game.rating}</span>
          </div>
        </div>
        <div class="modal-body">
          <p><strong>Жанр:</strong> ${game.genre}</p>
          <p>${game.description}</p>
          <div class="modal-screenshot" style="height: 200px; overflow: hidden; padding: 0; display: flex; align-items: center; justify-content: center; background: transparent; border: none;">
            <img src="${game.image}" 
                 alt="${game.title}" 
                 style="width: 100%; height: 100%; object-fit: cover; border-radius: 12px;"
                 onerror="this.style.display='none'; this.parentElement.innerHTML='🖼️ Изображение временно недоступно'; this.parentElement.style.background='linear-gradient(135deg, var(--bg-secondary), var(--bg-primary))';">
          </div>
          <div class="modal-features">
            <h4>Особенности:</h4>
            <ul>
              ${game.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
          </div>
          <div class="modal-links">
            ${game.links.map(l => `<a href="${l.url}" target="_blank">→ ${l.text}</a>`).join('')}
          </div>
        </div>
      `;
      
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

// Запуск после загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initScrollAnimation();
  initModal();

  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.dataset.theme;
      setTheme(theme);
    });
  });
});
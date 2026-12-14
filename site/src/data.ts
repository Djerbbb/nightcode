export type Service = {
  id: string;
  num: string;
  title: string;
  formLabel: string;
  subtitle: string;
  description: string;
  price: string;
  image: string;
  fit?: "cover" | "contain";
  features: string[];
};

export const services: Service[] = [
  {
    id: "fivem-ui",
    num: "01",
    title: "FiveM UI",
    formLabel: "FiveM UI / CEF",
    subtitle: "HUD · телефон · админка · NUI",
    description:
      "Кастомные интерфейсы для FiveM на React: HUD, телефон, админ-панель, меню работ. NUI-обвязка и Lua-события уже внутри; в игре фон прозрачный.",
    price: "Цена договорная",
    image: "./media/hud.webp",
    features: [
      "React 19 + TypeScript + Vite",
      "NUI + Lua-обвязка, F1/F2/Escape",
      "ESX / QBCore / Qbox — после теста на сервере",
    ],
  },
  {
    id: "web-apps",
    num: "02",
    title: "Веб-приложения и панели",
    formLabel: "Веб-приложение / панель",
    subtitle: "Next.js · React · Supabase",
    description:
      "Дашборды, личные кабинеты, админки и мини-SaaS: авторизация, роли, база, графики, real-time, edge-функции и локальная синхронизация.",
    price: "Цена договорная",
    image: "./media/admin.webp",
    features: [
      "Next.js 15 + React 19 + TypeScript",
      "Supabase: Auth, Postgres, RLS, Edge Functions",
      "Графики, отчёты, интеграции и AI-ассистенты",
    ],
  },
  {
    id: "landings",
    num: "03",
    title: "Лендинги и сайты",
    formLabel: "Лендинг / сайт",
    subtitle: "Дизайн · вёрстка · публикация",
    description:
      "Лендинг для студии или игрового сервера, портфолио, сайт-визитка. Индивидуальный дизайн, адаптив, анимации, SEO и деплой на GitHub Pages.",
    price: "Цена договорная",
    image: "./media/site-preview.webp",
    features: [
      "Индивидуальный дизайн и адаптив",
      "React / Vite / Motion, SEO и OG-превью",
      "Публикация и исходники",
    ],
  },
  {
    id: "bots",
    num: "04",
    title: "Боты и автоматизация",
    formLabel: "Telegram / Discord-бот",
    subtitle: "Telegram · Discord · веб-админка",
    description:
      "Боты для сообществ: верификация, роли, тикеты, уведомления, статус сервера. При необходимости — веб-админка, Supabase и AI-ассистент.",
    price: "Цена договорная",
    image: "./media/discord.webp",
    fit: "contain",
    features: [
      "Telegram / Discord webhooks",
      "Команды, роли, тикеты, модерация",
      "Админка и база на Supabase",
    ],
  },
  {
    id: "desktop-mobile",
    num: "05",
    title: "Electron / Android",
    formLabel: "Electron / Android-сборка",
    subtitle: "Windows · Android · Capacitor",
    description:
      "Упаковываю веб-приложение в Windows-приложение на Electron или Android-приложение на Capacitor. Сборка, исходники и инструкция; без публикации в сторах.",
    price: "Цена договорная",
    image: "./media/launcher.webp",
    fit: "contain",
    features: [
      "Electron для Windows",
      "Capacitor для Android (APK)",
      "Настройка сборки и исходники",
    ],
  },
  {
    id: "minecraft",
    num: "06",
    title: "Minecraft-моды и плагины",
    formLabel: "Minecraft: мод / плагин",
    subtitle: "Fabric · NeoForge · Paper",
    description:
      "Кастомные моды и плагины: предметы, команды, простые механики, конфиги и интеграции. Сначала рабочий прототип и тест на сервере, потом расширение.",
    price: "Цена договорная",
    image: "./media/mc-hero.webp",
    features: [
      "Fabric / NeoForge / Paper",
      "Предметы, команды, механики",
      "Исходники и сборка после сдачи",
    ],
  },
];

export const steps = [
  {
    num: "01",
    title: "Бриф",
    text: "Пишешь, что нужно: задача, референсы и бюджет. Всё в тексте — без звонков.",
  },
  {
    num: "02",
    title: "Цена и срок",
    text: "Фиксирую объём, стоимость и дату. Никаких «плюс-минус» после старта.",
  },
  {
    num: "03",
    title: "50% вперёд",
    text: "Предоплата на карту. Начинаю работу и показываю промежуточный результат.",
  },
  {
    num: "04",
    title: "Сдача",
    text: "Демо, 2 итерации правок, исходники после финальной оплаты. Чек самозанятого.",
  },
];

export const faqs = [
  {
    q: "Ты один? Кто делает проект?",
    a: "Я — разработчик и дизайнер в одном лице. Для больших проектов могу подключать проверенных исполнителей, но отвечаю за результат перед тобой.",
  },
  {
    q: "Почему без звонков?",
    a: "Текст точнее и быстрее: остаётся история, скриншоты и ТЗ. Голосовые можно, но созвоны не обязательны.",
  },
  {
    q: "Как понять, что ты не скам?",
    a: "Открытый исходный код FiveM-кита на GitHub, рабочее демо в браузере и исходники после сдачи. Работаю по этапам: 50% вперёд, 50% после демо.",
  },
  {
    q: "Что с исходниками и правами?",
    a: "После полной оплаты исходники и права на кастомную работу передаются тебе. Open-source ядро остаётся под MIT. Сторонние библиотеки — по их лицензиям.",
  },
  {
    q: "Сроки?",
    a: "Небольшой UI-компонент, мод или бот — 2–5 дней. Лендинг — 3–7 дней. Веб-панель средней сложности — 1–2 недели. Крупное приложение обсуждаем отдельно и фиксируем срок до старта.",
  },
  {
    q: "Можно без предоплаты?",
    a: "Нет. 50% вперёд — стандарт для кастомной разработки. Для небольших задач можно разбить на этапы: первый этап оплачивается после демо.",
  },
  {
    q: "Работаешь с Minecraft и новыми направлениями?",
    a: "Да: моды и плагины Minecraft, веб-приложения, боты, Electron/Capacitor. CS2/SourceMod, античит и хостинг серверов я не беру — это не мой стек.",
  },
  {
    q: "Что ты не берёшь?",
    a: "CS2/SourceMod, античит-конфиги, полную сборку игрового сервера, игры на Unity/Unreal и мобильные приложения с публикацией в сторах за нас. Если задача вне стека — скажу сразу, а не буду обещать.",
  },
];

export const marqueeItems = [
  "React 19",
  "Next.js 15",
  "TypeScript",
  "Tailwind",
  "Supabase",
  "FiveM NUI",
  "Lua",
  "Motion",
  "Electron",
  "Capacitor",
  "Fabric / Paper",
  "AI-интеграции",
  "Open source",
];

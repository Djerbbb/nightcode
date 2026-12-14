export type Player = {
  id: number;
  name: string;
  job: string;
  ping: number;
  status: "online" | "afk" | "banned";
  cash: number;
  bank: number;
};

export type Report = {
  id: number;
  from: string;
  target: string;
  reason: string;
  priority: "low" | "medium" | "high";
  time: string;
  status: "open" | "in_progress";
};

export type LogEntry = {
  id: number;
  time: string;
  admin: string;
  action: string;
  target: string;
};

export type Job = {
  id: string;
  title: string;
  pay: string;
  schedule: string;
  description: string;
  icon: string;
  color: string;
};

export type Transaction = {
  id: number;
  title: string;
  subtitle: string;
  amount: number;
  time: string;
  icon: string;
  color: string;
};

export type Chat = {
  id: string;
  name: string;
  preview: string;
  time: string;
  unread: number;
  color: string;
  messages: { from: "me" | "them"; text: string; time: string }[];
};

export const currentPlayer = {
  id: 142,
  name: "Иван Волков",
  initials: "ИВ",
  job: "Механик",
  cash: 12_450,
  bank: 248_900,
  health: 86,
  armor: 62,
  hunger: 71,
  thirst: 58,
  stamina: 84,
  online: 342,
  maxOnline: 500,
  location: "ул. Ленина, 42",
  time: "21:47",
  weather: "+2°",
};

export const initialPlayers: Player[] = [
  { id: 142, name: "Иван Волков", job: "Механик", ping: 38, status: "online", cash: 12450, bank: 248900 },
  { id: 7, name: "Артём Соколов", job: "Таксист", ping: 54, status: "online", cash: 8300, bank: 74300 },
  { id: 21, name: "Мария Орлова", job: "Врач", ping: 45, status: "online", cash: 15200, bank: 318400 },
  { id: 33, name: "Денис Крылов", job: "Курьер", ping: 67, status: "online", cash: 4100, bank: 18900 },
  { id: 48, name: "Егор Лебедев", job: "Инкассатор", ping: 81, status: "afk", cash: 22000, bank: 401200 },
  { id: 56, name: "Анна Ветрова", job: "Механик", ping: 42, status: "online", cash: 9800, bank: 120500 },
  { id: 73, name: "Роман Белов", job: "Безработный", ping: 96, status: "online", cash: 1200, bank: 3400 },
  { id: 88, name: "Кирилл Морозов", job: "Полицейский", ping: 51, status: "online", cash: 17400, bank: 287000 },
];

export const initialReports: Report[] = [
  { id: 1024, from: "Роман Белов", target: "Денис Крылов", reason: "DM / стрельба в безопасной зоне", priority: "high", time: "21:41", status: "open" },
  { id: 1023, from: "Мария Орлова", target: "Егор Лебедев", reason: "Оскорбления в голосовом чате", priority: "medium", time: "21:37", status: "in_progress" },
  { id: 1022, from: "Артём Соколов", target: "—", reason: "Застрял в текстурах на трассе", priority: "low", time: "21:33", status: "open" },
  { id: 1021, from: "Анна Ветрова", target: "Роман Белов", reason: "Подозрение на читы (аим)", priority: "high", time: "21:26", status: "open" },
];

export const initialLogs: LogEntry[] = [
  { id: 1, time: "21:42", admin: "Иван Волков", action: "Забанил", target: "Роман Белов (#73)" },
  { id: 2, time: "21:39", admin: "Кирилл Морозов", action: "Кикнул", target: "Егор Лебедев (#48)" },
  { id: 3, time: "21:35", admin: "Иван Волков", action: "Выдал 5 000 ₽", target: "Денис Крылов (#33)" },
  { id: 4, time: "21:30", admin: "Мария Орлова", action: "Телепорт", target: "Артём Соколов (#7)" },
  { id: 5, time: "21:24", admin: "Иван Волков", action: "Закрыл репорт", target: "#1020" },
  { id: 6, time: "21:18", admin: "Кирилл Морозов", action: "Предупреждение", target: "Анна Ветрова (#56)" },
];

export const jobs: Job[] = [
  {
    id: "mechanic",
    title: "Механик",
    pay: "18 400 ₽ / смена",
    schedule: "Свободный график",
    description: "Ремонт и тюнинг транспорта, выездные заказы. Нужен свой набор инструментов.",
    icon: "wrench",
    color: "#ffb65c",
  },
  {
    id: "taxi",
    title: "Таксист",
    pay: "1 800 ₽ / заказ",
    schedule: "Смена 4 часа",
    description: "Возить пассажиров по городу. Чем выше рейтинг, тем дороже заказы.",
    icon: "car",
    color: "#f5c451",
  },
  {
    id: "courier",
    title: "Курьер",
    pay: "2 500 ₽ / доставка",
    schedule: "Свободный график",
    description: "Доставка еды и посылок. Нужен транспорт или хорошие кроссовки.",
    icon: "box",
    color: "#6ee7f9",
  },
  {
    id: "medic",
    title: "Врач скорой",
    pay: "22 000 ₽ / смена",
    schedule: "Смена 6 часов",
    description: "Реагировать на вызовы, поднимать игроков после ЧП. Нужна лицензия.",
    icon: "medic",
    color: "#ff7a9a",
  },
];

export const transactions: Transaction[] = [
  { id: 1, title: "Зарплата · Механик", subtitle: "СЕВЕР RP · зарплатный проект", amount: 18_400, time: "Сегодня, 20:00", icon: "arrow-down", color: "#7dffb0" },
  { id: 2, title: "Аренда квартиры", subtitle: "ул. Ленина, 42 · автоплатёж", amount: -32_000, time: "Сегодня, 12:00", icon: "home", color: "#ff8a6a" },
  { id: 3, title: "Перевод от Диспетчер", subtitle: "За срочный выезд", amount: 2_500, time: "Вчера, 19:42", icon: "arrow-down", color: "#7dffb0" },
  { id: 4, title: "Кофейня «Тёплый код»", subtitle: "ул. Ленина, 40", amount: -450, time: "Вчера, 09:15", icon: "cup", color: "#ffb65c" },
  { id: 5, title: "Заправка", subtitle: "АЗС №12 · 31 л", amount: -2_100, time: "13 дек, 18:30", icon: "fuel", color: "#ff8a6a" },
];

export const chats: Chat[] = [
  {
    id: "dispatcher",
    name: "Диспетчер",
    preview: "Нужен срочный выезд на Ленина, 42",
    time: "21:42",
    unread: 2,
    color: "#ffb65c",
    messages: [
      { from: "them", text: "Привет. Свободен?", time: "21:40" },
      { from: "them", text: "Нужен срочный выезд на Ленина, 42. Машина заглохла у дома.", time: "21:42" },
      { from: "me", text: "Принял. Буду через 10 минут.", time: "21:43" },
    ],
  },
  {
    id: "artem",
    name: "Артём Соколов",
    preview: "Го на трассу, проверим новый тюнинг",
    time: "20:58",
    unread: 0,
    color: "#6ee7f9",
    messages: [
      { from: "them", text: "Го на трассу, проверим новый тюнинг?", time: "20:58" },
      { from: "me", text: "Давай после смены, сейчас заказ.", time: "21:02" },
    ],
  },
  {
    id: "bank",
    name: "СЕВЕР Банк",
    preview: "Зачисление 18 400 ₽",
    time: "20:00",
    unread: 0,
    color: "#7dffb0",
    messages: [
      { from: "them", text: "Зачислена зарплата: 18 400 ₽. Баланс: 248 900 ₽.", time: "20:00" },
    ],
  },
];

export const formatMoney = (value: number) =>
  new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(value) + " ₽";

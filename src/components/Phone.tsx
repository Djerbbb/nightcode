import { useEffect, useMemo, useState } from "react";
import { chats, formatMoney, jobs, transactions } from "../data";
import { Icon } from "./Icon";

export type PhoneApp = "messages" | "bank" | "jobs" | "taxi" | "settings";

type PhoneProps = {
  open: boolean;
  onClose: () => void;
  onToast: (text: string) => void;
  initialApp?: PhoneApp | null;
};

type ChatMessage = { from: "me" | "them"; text: string; time: string };

const homeApps: { id: PhoneApp; label: string; icon: string; color: string; badge?: number }[] = [
  { id: "messages", label: "Сообщения", icon: "message", color: "linear-gradient(145deg,#37c978,#1b8f58)", badge: 2 },
  { id: "bank", label: "СЕВЕР Банк", icon: "bank", color: "linear-gradient(145deg,#f7c948,#d18b16)" },
  { id: "jobs", label: "Работы", icon: "briefcase", color: "linear-gradient(145deg,#6d7dff,#3d44b8)" },
  { id: "taxi", label: "Такси", icon: "car", color: "linear-gradient(145deg,#ffb84c,#ff6f3c)" },
  { id: "settings", label: "Настройки", icon: "settings", color: "linear-gradient(145deg,#6c7a89,#3d4752)" },
];

export function Phone({ open, onClose, onToast, initialApp = null }: PhoneProps) {
  const [app, setApp] = useState<PhoneApp | null>(initialApp);
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<Record<string, ChatMessage[]>>(() =>
    Object.fromEntries(chats.map((chat) => [chat.id, chat.messages]))
  );
  const [draft, setDraft] = useState("");
  const [transferMode, setTransferMode] = useState(false);
  const [transferAmount, setTransferAmount] = useState("");
  const [hiredJob, setHiredJob] = useState<string | null>(null);
  const [taxiOrdered, setTaxiOrdered] = useState(false);
  const [sound, setSound] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const activeChatData = useMemo(() => chats.find((chat) => chat.id === activeChat), [activeChat]);

  useEffect(() => {
    if (!open) {
      setApp(null);
      setActiveChat(null);
    }
  }, [open]);

  if (!open) return null;

  const sendMessage = () => {
    const text = draft.trim();
    if (!text || !activeChat) return;
    setChatMessages((prev) => ({
      ...prev,
      [activeChat]: [...(prev[activeChat] ?? []), { from: "me", text, time: "сейчас" }],
    }));
    setDraft("");
  };

  const handleTransfer = () => {
    const amount = Number(transferAmount.replace(/\s/g, "").replace(",", "."));
    if (!amount || amount <= 0) {
      onToast("Введи сумму перевода");
      return;
    }
    onToast(`Перевод на ${formatMoney(amount)} отправлен (демо)`);
    setTransferAmount("");
    setTransferMode(false);
  };

  return (
    <div className="phone-layer">
      <button className="phone-backdrop" aria-label="Закрыть телефон" onClick={onClose} />
      <div className="phone" role="dialog" aria-label="Игровой телефон">
        <div className="phone__notch" />
        <div className="phone__screen">
          <div className="phone__statusbar">
            <span>21:47</span>
            <span className="phone__status-icons">
              <Icon name="signal" size={15} />
              <Icon name="wifi" size={15} />
              <Icon name="battery" size={20} />
            </span>
          </div>

          {!app && (
            <div className="phone-home">
              <div className="phone-home__head">
                <div>
                  <div className="phone-home__date">Понедельник, 14 декабря</div>
                  <div className="phone-home__time">21:47</div>
                </div>
                <div className="phone-home__weather">
                  <span>+2°</span>
                  <small>облачно</small>
                </div>
              </div>

              <div className="phone-home__apps">
                {homeApps.map((item) => (
                  <button key={item.id} className="phone-app" onClick={() => setApp(item.id)}>
                    <span className="phone-app__icon" style={{ background: item.color }}>
                      <Icon name={item.icon} size={27} />
                      {typeof item.badge === "number" && <i>{item.badge}</i>}
                    </span>
                    <span className="phone-app__label">{item.label}</span>
                  </button>
                ))}
              </div>

              <div className="phone-home__widget">
                <div className="phone-widget__top">
                  <span>СЕВЕР Банк</span>
                  <Icon name="bank" size={16} />
                </div>
                <small>Доступно</small>
                <strong>{formatMoney(248900)}</strong>
                <div className="phone-widget__card">•••• 4417</div>
              </div>

              <div className="phone-home__dock">
                <button onClick={() => setApp("messages")}><Icon name="message" size={22} /></button>
                <button onClick={() => setApp("bank")}><Icon name="bank" size={22} /></button>
                <button onClick={() => setApp("jobs")}><Icon name="briefcase" size={22} /></button>
                <button onClick={() => setApp("settings")}><Icon name="settings" size={22} /></button>
              </div>
              <div className="phone__home-indicator" />
            </div>
          )}

          {app && (
            <div className="phone-app-view">
              <div className="phone-app-view__head">
                {app === "messages" && activeChat ? (
                  <button className="phone-back" onClick={() => setActiveChat(null)}><Icon name="back" size={20} /></button>
                ) : (
                  <button className="phone-back" onClick={() => setApp(null)}><Icon name="back" size={20} /></button>
                )}
                <span>
                  {app === "messages" && "Сообщения"}
                  {app === "bank" && "СЕВЕР Банк"}
                  {app === "jobs" && "Работа"}
                  {app === "taxi" && "Такси"}
                  {app === "settings" && "Настройки"}
                </span>
                <button className="phone-head-action" onClick={onClose} aria-label="Закрыть"><Icon name="close" size={18} /></button>
              </div>

              {app === "messages" && !activeChat && (
                <div className="phone-scroll">
                  <div className="phone-search"><Icon name="search" size={15} /><span>Поиск по чатам</span></div>
                  {chats.map((chat) => (
                    <button key={chat.id} className="chat-row" onClick={() => setActiveChat(chat.id)}>
                      <span className="chat-avatar" style={{ background: chat.color }}>{chat.name.slice(0, 1)}</span>
                      <span className="chat-row__body">
                        <strong>{chat.name}</strong>
                        <small>{chat.preview}</small>
                      </span>
                      <span className="chat-row__meta">
                        <small>{chat.time}</small>
                        {chat.unread > 0 && <i>{chat.unread}</i>}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {app === "messages" && activeChat && activeChatData && (
                <div className="chat-view">
                  <div className="chat-view__messages">
                    {(chatMessages[activeChat] ?? []).map((message, index) => (
                      <div key={index} className={`bubble ${message.from === "me" ? "bubble--me" : ""}`}>
                        {message.text}
                        <small>{message.time}</small>
                      </div>
                    ))}
                  </div>
                  <div className="chat-view__input">
                    <input
                      value={draft}
                      onChange={(event) => setDraft(event.target.value)}
                      onKeyDown={(event) => event.key === "Enter" && sendMessage()}
                      placeholder="Сообщение…"
                    />
                    <button onClick={sendMessage} aria-label="Отправить"><Icon name="send" size={18} /></button>
                  </div>
                </div>
              )}

              {app === "bank" && (
                <div className="phone-scroll">
                  <div className="bank-card">
                    <div className="bank-card__top"><span>СЕВЕР Банк</span><Icon name="bank" size={20} /></div>
                    <small>Доступно на счёте</small>
                    <strong>{formatMoney(248900)}</strong>
                    <div className="bank-card__bottom"><span>•••• 4417</span><span>Иван Волков</span></div>
                  </div>
                  <div className="bank-actions">
                    <button onClick={() => setTransferMode((value) => !value)}><Icon name="arrow-up" size={18} /><span>Перевести</span></button>
                    <button onClick={() => onToast("Пополнение — в демо недоступно")}><Icon name="plus" size={18} /><span>Пополнить</span></button>
                    <button onClick={() => onToast("История операций уже на экране")}><Icon name="clock" size={18} /><span>История</span></button>
                  </div>
                  {transferMode && (
                    <div className="bank-transfer">
                      <span>Кому: Артём Соколов</span>
                      <div>
                        <input
                          value={transferAmount}
                          onChange={(event) => setTransferAmount(event.target.value)}
                          placeholder="Сумма, ₽"
                          inputMode="numeric"
                        />
                        <button onClick={handleTransfer}>Отправить</button>
                      </div>
                    </div>
                  )}
                  <div className="phone-section-title">Операции</div>
                  <div className="transactions">
                    {transactions.map((transaction) => (
                      <div className="transaction" key={transaction.id}>
                        <span className="transaction__icon" style={{ color: transaction.color }}>
                          <Icon name={transaction.icon} size={18} />
                        </span>
                        <span className="transaction__body">
                          <strong>{transaction.title}</strong>
                          <small>{transaction.subtitle} · {transaction.time}</small>
                        </span>
                        <span className={`transaction__amount ${transaction.amount > 0 ? "transaction__amount--plus" : ""}`}>
                          {transaction.amount > 0 ? "+" : "−"}{formatMoney(Math.abs(transaction.amount))}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {app === "jobs" && (
                <div className="phone-scroll">
                  <div className="phone-hero">
                    <span className="phone-hero__kicker">ЦЕНТР ЗАНЯТОСТИ</span>
                    <h3>Найди смену<br />под себя.</h3>
                    <p>Выплаты приходят на карту СЕВЕР Банка сразу после смены.</p>
                  </div>
                  <div className="jobs-list">
                    {jobs.map((job) => (
                      <div className={`job-card ${hiredJob === job.id ? "job-card--hired" : ""}`} key={job.id}>
                        <span className="job-card__icon" style={{ color: job.color, background: `${job.color}1a` }}>
                          <Icon name={job.icon} size={21} />
                        </span>
                        <div className="job-card__body">
                          <div className="job-card__title"><strong>{job.title}</strong><span>{job.pay}</span></div>
                          <small>{job.schedule}</small>
                          <p>{job.description}</p>
                          <button
                            onClick={() => {
                              setHiredJob(job.id);
                              onToast(hiredJob === job.id ? "Ты уже работаешь здесь" : `Ты устроился: ${job.title}`);
                            }}
                          >
                            {hiredJob === job.id ? "Работаешь" : "Устроиться"}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {app === "taxi" && (
                <div className="phone-scroll">
                  <div className="taxi-map">
                    <div className="taxi-map__grid" />
                    <div className="taxi-map__road taxi-map__road--a" />
                    <div className="taxi-map__road taxi-map__road--b" />
                    <span className="taxi-map__pin"><Icon name="car" size={18} /></span>
                    <span className="taxi-map__me">Вы здесь</span>
                  </div>
                  <div className="taxi-card">
                    <div>
                      <span className="phone-hero__kicker">ПОДАТЬ МАШИНУ</span>
                      <h3>Куда поедем?</h3>
                    </div>
                    <div className="taxi-route">
                      <span><i /> ул. Ленина, 42</span>
                      <span><b /> Центральная площадь</span>
                    </div>
                    <div className="taxi-meta"><span>~4 мин</span><span>350 ₽</span><span>Комфорт</span></div>
                    <button
                      onClick={() => {
                        setTaxiOrdered(true);
                        onToast("Такси вызвано. Водитель в пути.");
                      }}
                    >
                      {taxiOrdered ? "Водитель в пути · 4 мин" : "Заказать такси"}
                    </button>
                    {taxiOrdered && <small className="taxi-status">Артём · Toyota Camry · А 142 МР</small>}
                  </div>
                </div>
              )}

              {app === "settings" && (
                <div className="phone-scroll">
                  <div className="settings-profile">
                    <span className="chat-avatar" style={{ background: "#6d7dff" }}>ИВ</span>
                    <div><strong>Иван Волков</strong><small>ID 142 · Механик</small></div>
                  </div>
                  <div className="settings-list">
                    <div className="setting-row">
                      <span><Icon name="bell" size={18} /> Уведомления</span>
                      <button className={`switch ${notifications ? "switch--on" : ""}`} onClick={() => setNotifications((v) => !v)} aria-label="Уведомления" />
                    </div>
                    <div className="setting-row">
                      <span><Icon name="phone" size={18} /> Звуки</span>
                      <button className={`switch ${sound ? "switch--on" : ""}`} onClick={() => setSound((v) => !v)} aria-label="Звуки" />
                    </div>
                    <div className="setting-row">
                      <span><Icon name="lock" size={18} /> Блокировка</span>
                      <span className="setting-row__value">Face ID</span>
                    </div>
                    <div className="setting-row">
                      <span><Icon name="wifi" size={18} /> Сеть</span>
                      <span className="setting-row__value">СЕВЕР 5G</span>
                    </div>
                  </div>
                  <div className="settings-about">
                    <span>СЕВЕР OS</span>
                    <small>CEF.LAB UI Kit · демо</small>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
        <div className="phone__side-button" />
      </div>
    </div>
  );
}

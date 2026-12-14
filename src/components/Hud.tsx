import { currentPlayer, formatMoney } from "../data";
import { Icon } from "./Icon";

type HudProps = {
  visible: boolean;
  player?: typeof currentPlayer;
};

export function Hud({ visible, player = currentPlayer }: HudProps) {
  const stats = [
    { key: "health", label: "Здоровье", value: player.health, icon: "heart", color: "#7dffb0" },
    { key: "armor", label: "Броня", value: player.armor, icon: "shield", color: "#6ee7f9" },
    { key: "hunger", label: "Голод", value: player.hunger, icon: "food", color: "#ffb65c" },
    { key: "thirst", label: "Жажда", value: player.thirst, icon: "water", color: "#72d7ff" },
    { key: "stamina", label: "Выносливость", value: player.stamina, icon: "bolt", color: "#ff8fe0" },
  ];

  return (
    <div className={`hud ${visible ? "" : "hud--hidden"}`} aria-hidden={!visible}>
      <div className="hud__top">
        <div className="hud__server">
          <div className="server-logo">С</div>
          <div>
            <div className="server-name">СЕВЕР <span>RP</span></div>
            <div className="server-online">
              <i />
              {player.online} / {player.maxOnline} онлайн
            </div>
          </div>
        </div>

        <div className="hud__player">
          <div className="hud__avatar">{player.initials}</div>
          <div className="hud__player-info">
            <div className="hud__name">
              {player.name}
              <span>#{player.id}</span>
            </div>
            <div className="hud__job">{player.job}</div>
          </div>
          <div className="hud__money">
            <div>
              <span className="hud__money-label">Наличные</span>
              <strong>{formatMoney(player.cash)}</strong>
            </div>
            <div>
              <span className="hud__money-label">Банк</span>
              <strong>{formatMoney(player.bank)}</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="hud__bars">
        {stats.map((stat) => (
          <div className="hud-stat" key={stat.key} title={stat.label}>
            <span className="hud-stat__icon" style={{ color: stat.color }}>
              <Icon name={stat.icon} size={15} />
            </span>
            <div className="hud-stat__track">
              <div
                className="hud-stat__fill"
                style={{ width: `${stat.value}%`, background: stat.color }}
              />
            </div>
            <span className="hud-stat__value">{stat.value}</span>
          </div>
        ))}
      </div>

      <div className="hud__radar">
        <div className="hud__location">
          <Icon name="location" size={13} />
          {player.location}
        </div>
        <div className="radar">
          <div className="radar__grid" />
          <div className="radar__road radar__road--a" />
          <div className="radar__road radar__road--b" />
          <div className="radar__road radar__road--c" />
          <div className="radar__blip radar__blip--a" />
          <div className="radar__blip radar__blip--b" />
          <div className="radar__player">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d="M12 3 19 20l-7-4-7 4z" fill="#b8ff4d" stroke="#0a0f14" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="radar__north">N</div>
        </div>
        <div className="hud__time">
          <span>{player.time}</span>
          <span>{player.weather}</span>
        </div>
      </div>

      <div className="hud__hints">
        <span><kbd>F1</kbd> Телефон</span>
        <span><kbd>F2</kbd> Админ-панель</span>
      </div>
    </div>
  );
}

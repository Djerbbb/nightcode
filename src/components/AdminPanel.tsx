import { useMemo, useState } from "react";
import { formatMoney, initialLogs, initialPlayers, initialReports, type LogEntry, type Player, type Report } from "../data";
import { Icon } from "./Icon";

type AdminPanelProps = {
  open: boolean;
  onClose: () => void;
  onToast: (text: string) => void;
};

type AdminTab = "players" | "reports" | "logs";

export function AdminPanel({ open, onClose, onToast }: AdminPanelProps) {
  const [tab, setTab] = useState<AdminTab>("players");
  const [players, setPlayers] = useState<Player[]>(initialPlayers);
  const [reports, setReports] = useState<Report[]>(initialReports);
  const [logs, setLogs] = useState<LogEntry[]>(initialLogs);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<number>(142);

  const selected = players.find((player) => player.id === selectedId) ?? null;
  const filteredPlayers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return players;
    return players.filter(
      (player) =>
        player.name.toLowerCase().includes(query) ||
        player.job.toLowerCase().includes(query) ||
        String(player.id).includes(query)
    );
  }, [players, search]);

  if (!open) return null;

  const addLog = (action: string, target: string) => {
    setLogs((prev) => [
      { id: Date.now(), time: "сейчас", admin: "Иван Волков", action, target },
      ...prev,
    ]);
  };

  const act = (type: "kick" | "ban" | "tp" | "money") => {
    if (!selected) return;
    const target = `${selected.name} (#${selected.id})`;
    if (type === "kick") {
      setPlayers((prev) => prev.filter((player) => player.id !== selected.id));
      setSelectedId(players.find((player) => player.id !== selected.id)?.id ?? 0);
      addLog("Кикнул", target);
      onToast(`Кикнут: ${selected.name}`);
    }
    if (type === "ban") {
      setPlayers((prev) =>
        prev.map((player) => (player.id === selected.id ? { ...player, status: "banned" } : player))
      );
      addLog("Забанил", target);
      onToast(`Забанен: ${selected.name}`);
    }
    if (type === "tp") {
      addLog("Телепорт", target);
      onToast(`Телепорт: ${selected.name} → Центральная площадь`);
    }
    if (type === "money") {
      setPlayers((prev) =>
        prev.map((player) =>
          player.id === selected.id ? { ...player, cash: player.cash + 5000 } : player
        )
      );
      addLog("Выдал 5 000 ₽", target);
      onToast(`Выдано 5 000 ₽: ${selected.name}`);
    }
  };

  const closeReport = (report: Report) => {
    setReports((prev) => prev.filter((item) => item.id !== report.id));
    addLog("Закрыл репорт", `#${report.id}`);
    onToast(`Репорт #${report.id} закрыт`);
  };

  const progressReport = (report: Report) => {
    setReports((prev) =>
      prev.map((item) => (item.id === report.id ? { ...item, status: "in_progress" } : item))
    );
    addLog("Взял в работу", `#${report.id}`);
    onToast(`Репорт #${report.id} в работе`);
  };

  return (
    <div className="admin" role="dialog" aria-label="Админ-панель">
      <div className="admin__backdrop" />
      <div className="admin__window">
        <header className="admin__header">
          <div className="admin__brand">
            <span className="admin__logo">С</span>
            <div>
              <strong>СЕВЕР RP</strong>
              <span>АДМИН-ПАНЕЛЬ · CEF.LAB</span>
            </div>
          </div>
          <div className="admin__header-right">
            <span className="admin__live"><i /> LIVE</span>
            <span className="admin__admin-name">Иван Волков <small>admin lvl 3</small></span>
            <button className="admin__close" onClick={onClose} aria-label="Закрыть"><Icon name="close" size={20} /></button>
          </div>
        </header>

        <div className="admin__stats">
          <div className="admin-stat">
            <span>Онлайн</span>
            <strong>{players.filter((player) => player.status !== "banned").length + 334}</strong>
            <small>из 500 слотов</small>
          </div>
          <div className="admin-stat">
            <span>Открытых репортов</span>
            <strong>{reports.filter((report) => report.status === "open").length}</strong>
            <small>высокий приоритет: {reports.filter((report) => report.priority === "high").length}</small>
          </div>
          <div className="admin-stat">
            <span>Средний пинг</span>
            <strong>54 <small>ms</small></strong>
            <small>стабильно</small>
          </div>
          <div className="admin-stat">
            <span>Аптайм</span>
            <strong>99.8<small>%</small></strong>
            <small>7 дней</small>
          </div>
        </div>

        <div className="admin__tabs">
          <button className={tab === "players" ? "admin-tab admin-tab--active" : "admin-tab"} onClick={() => setTab("players")}>
            Игроки <span>{players.length}</span>
          </button>
          <button className={tab === "reports" ? "admin-tab admin-tab--active" : "admin-tab"} onClick={() => setTab("reports")}>
            Репорты <span>{reports.length}</span>
          </button>
          <button className={tab === "logs" ? "admin-tab admin-tab--active" : "admin-tab"} onClick={() => setTab("logs")}>
            Логи <span>{logs.length}</span>
          </button>
          <button className="admin-tab admin-tab--ghost" onClick={() => onToast("Демо: действия админа работают локально")}>
            <Icon name="shield" size={15} /> Anti-cheat
          </button>
        </div>

        {tab === "players" && (
          <div className="admin__players">
            <div className="admin__table-wrap">
              <div className="admin__search">
                <Icon name="search" size={16} />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Поиск по имени, ID или профессии"
                />
              </div>
              <div className="admin-table">
                <div className="admin-table__head">
                  <span>ID</span><span>Игрок</span><span>Профессия</span><span>Пинг</span><span>Статус</span>
                </div>
                <div className="admin-table__body">
                  {filteredPlayers.map((player) => (
                    <button
                      key={player.id}
                      className={`admin-row ${selectedId === player.id ? "admin-row--selected" : ""} ${player.status === "banned" ? "admin-row--banned" : ""}`}
                      onClick={() => setSelectedId(player.id)}
                    >
                      <span className="admin-row__id">#{player.id}</span>
                      <span className="admin-row__name"><i>{player.name.slice(0, 1)}</i>{player.name}</span>
                      <span>{player.job}</span>
                      <span className={player.ping > 70 ? "admin-row__ping admin-row__ping--bad" : "admin-row__ping"}>{player.ping} ms</span>
                      <span className={`admin-status admin-status--${player.status}`}>
                        <i /> {player.status === "online" ? "онлайн" : player.status === "afk" ? "AFK" : "забанен"}
                      </span>
                    </button>
                  ))}
                  {filteredPlayers.length === 0 && <div className="admin-empty">Никого не нашли. Попробуй другой запрос.</div>}
                </div>
              </div>
            </div>

            <aside className="admin-player-card">
              {selected ? (
                <>
                  <div className="admin-player-card__top">
                    <span className="admin-player-card__avatar">{selected.name.slice(0, 1)}</span>
                    <div>
                      <strong>{selected.name}</strong>
                      <span>#{selected.id} · {selected.job}</span>
                    </div>
                    <span className={`admin-status admin-status--${selected.status}`}><i /> {selected.status === "online" ? "онлайн" : selected.status === "afk" ? "AFK" : "забанен"}</span>
                  </div>
                  <div className="admin-player-card__money">
                    <div><span>Наличные</span><strong>{formatMoney(selected.cash)}</strong></div>
                    <div><span>Банк</span><strong>{formatMoney(selected.bank)}</strong></div>
                  </div>
                  <div className="admin-player-card__meta">
                    <span>Пинг <b>{selected.ping} ms</b></span>
                    <span>Позиция <b>ул. Ленина, 42</b></span>
                    <span>Последний вход <b>2 мин назад</b></span>
                  </div>
                  <div className="admin-actions">
                    <button onClick={() => act("tp")}><Icon name="teleport" size={17} /><span>Телепорт</span></button>
                    <button onClick={() => act("money")}><Icon name="money" size={17} /><span>+5 000 ₽</span></button>
                    <button onClick={() => act("kick")}><Icon name="kick" size={17} /><span>Кикнуть</span></button>
                    <button className="admin-actions__danger" onClick={() => act("ban")}><Icon name="ban" size={17} /><span>Забанить</span></button>
                  </div>
                  <p className="admin-player-card__note">Демо-режим. Действия меняют только локальное состояние — сервер не затрагивается.</p>
                </>
              ) : (
                <div className="admin-empty">Выбери игрока из списка.</div>
              )}
            </aside>
          </div>
        )}

        {tab === "reports" && (
          <div className="admin__reports">
            {reports.map((report) => (
              <article className="report-card" key={report.id}>
                <div className="report-card__top">
                  <span className="report-card__id">#{report.id}</span>
                  <span className={`report-card__priority report-card__priority--${report.priority}`}>
                    {report.priority === "high" ? "высокий" : report.priority === "medium" ? "средний" : "низкий"}
                  </span>
                  <span className="report-card__time">{report.time}</span>
                  <span className={`report-card__status report-card__status--${report.status}`}>
                    {report.status === "open" ? "открыт" : "в работе"}
                  </span>
                </div>
                <h3>{report.reason}</h3>
                <p><span>От:</span> {report.from} <span>На:</span> {report.target}</p>
                <div className="report-card__actions">
                  {report.status === "open" && <button onClick={() => progressReport(report)}>Взять в работу</button>}
                  <button onClick={() => closeReport(report)}>Закрыть</button>
                </div>
              </article>
            ))}
            {reports.length === 0 && <div className="admin-empty">Репортов нет. Все свободны.</div>}
          </div>
        )}

        {tab === "logs" && (
          <div className="admin-logs">
            {logs.map((log) => (
              <div className="admin-log" key={log.id}>
                <span className="admin-log__time">{log.time}</span>
                <span className="admin-log__admin">{log.admin}</span>
                <span className="admin-log__action">{log.action}</span>
                <span className="admin-log__target">{log.target}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

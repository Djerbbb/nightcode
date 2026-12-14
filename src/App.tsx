import { useCallback, useEffect, useRef, useState } from "react";
import { AdminPanel } from "./components/AdminPanel";
import { Hud } from "./components/Hud";
import { Icon } from "./components/Icon";
import { Phone, type PhoneApp } from "./components/Phone";
import { currentPlayer } from "./data";

const buildings = [28, 45, 36, 62, 51, 34, 72, 58, 41, 65, 48, 80, 55, 38, 66, 44, 70, 52, 36, 60, 47, 74, 43, 56];

function readInitialState() {
  const params = new URLSearchParams(window.location.search);
  const view = params.get("view");
  const app = params.get("app") as PhoneApp | null;
  const validApps: PhoneApp[] = ["messages", "bank", "jobs", "taxi", "settings"];
  return {
    clean: params.has("clean"),
    phoneOpen: view === "phone",
    adminOpen: view === "admin",
    hudVisible: params.get("hud") !== "0",
    initialApp: app && validApps.includes(app) ? app : null,
  };
}

export default function App() {
  const initial = useRef(readInitialState()).current;
  const [hudVisible, setHudVisible] = useState(initial.hudVisible);
  const [phoneOpen, setPhoneOpen] = useState(initial.phoneOpen);
  const [adminOpen, setAdminOpen] = useState(initial.adminOpen);
  const [player, setPlayer] = useState(currentPlayer);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const notify = useCallback((text: string) => {
    setToast(text);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const closeOverlays = useCallback(() => {
    setPhoneOpen(false);
    setAdminOpen(false);
  }, []);

  const closePhone = useCallback(() => {
    setPhoneOpen(false);
    fetch("https://ceflab-ui/closePhone", { method: "POST", body: "{}" }).catch(() => undefined);
  }, []);

  const closeAdmin = useCallback(() => {
    setAdminOpen(false);
    fetch("https://ceflab-ui/closeAdmin", { method: "POST", body: "{}" }).catch(() => undefined);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "F1") {
        event.preventDefault();
        setAdminOpen(false);
        setPhoneOpen((value) => !value);
      }
      if (event.key === "F2") {
        event.preventDefault();
        setPhoneOpen(false);
        setAdminOpen((value) => !value);
      }
      if (event.key.toLowerCase() === "h" && !event.ctrlKey && !event.metaKey && !event.altKey) {
        setHudVisible((value) => !value);
      }
      if (event.key === "Escape") closeOverlays();
    };

    const onMessage = (event: MessageEvent) => {
      const data = event.data as
        | { action?: string; visible?: boolean; data?: Partial<typeof currentPlayer> }
        | null;
      if (!data || typeof data.action !== "string") return;
      if (data.action === "openPhone") {
        setAdminOpen(false);
        setPhoneOpen(true);
      }
      if (data.action === "closePhone") setPhoneOpen(false);
      if (data.action === "openAdmin") {
        setPhoneOpen(false);
        setAdminOpen(true);
      }
      if (data.action === "closeAdmin") setAdminOpen(false);
      if (data.action === "toggleHud") setHudVisible((value) => data.visible ?? !value);
      if (data.action === "setPlayer" && data.data) {
        const incoming = data.data;
        setPlayer((previous) => {
          const name = incoming.name ?? previous.name;
          const initials =
            incoming.initials ??
            name
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();
          return { ...previous, ...incoming, name, initials };
        });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("message", onMessage);
    };
  }, [closeOverlays]);

  return (
    <div className="app">
      <div className="game-bg" aria-hidden="true">
        <div className="game-bg__glow game-bg__glow--warm" />
        <div className="game-bg__glow game-bg__glow--cool" />
        <div className="skyline">
          {buildings.map((height, index) => (
            <span key={index} style={{ height: `${height}%`, left: `${index * 4.25}%`, width: "5.2%", animationDelay: `${index * -0.13}s` }} />
          ))}
        </div>
        <div className="game-bg__road" />
        <div className="game-bg__vignette" />
      </div>

      {!initial.clean && (
        <header className="control-bar">
          <div className="control-bar__brand">
            <span className="control-bar__mark">C</span>
            <div>
              <strong>CEF.LAB</strong>
              <small>FiveM UI kit · демо</small>
            </div>
          </div>
          <div className="control-bar__buttons">
            <button
              className={phoneOpen ? "is-active" : ""}
              onClick={() => {
                setAdminOpen(false);
                setPhoneOpen((value) => !value);
              }}
            >
              <kbd>F1</kbd> Телефон
            </button>
            <button
              className={adminOpen ? "is-active" : ""}
              onClick={() => {
                setPhoneOpen(false);
                setAdminOpen((value) => !value);
              }}
            >
              <kbd>F2</kbd> Админ-панель
            </button>
            <button className={hudVisible ? "is-active" : ""} onClick={() => setHudVisible((value) => !value)}>
              <kbd>H</kbd> HUD
            </button>
            <button onClick={() => { closeOverlays(); setHudVisible(true); }}>
              Сброс
            </button>
          </div>
          <div className="control-bar__hint">
            <span><Icon name="shield" size={14} /> данные вымышлены</span>
          </div>
        </header>
      )}

      <Hud visible={hudVisible && !adminOpen} player={player} />
      <Phone open={phoneOpen} onClose={closePhone} onToast={notify} initialApp={initial.initialApp} />
      <AdminPanel open={adminOpen} onClose={closeAdmin} onToast={notify} />

      <div className={`toast ${toast ? "toast--visible" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>

      {!initial.clean && (
        <div className="demo-note">
          <span>Демо-режим</span>
          <span>HUD · телефон · админ-панель</span>
          <span>CEF.LAB / FiveM</span>
        </div>
      )}
    </div>
  );
}

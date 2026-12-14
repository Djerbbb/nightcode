import { useEffect, useRef, useState, type FormEvent, type MouseEvent as ReactMouseEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Lenis from "lenis";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  Download,
  Gamepad2,
  Layers,
  Menu,
  Minus,
  Play,
  Plus,
  Send,
  Server,
  Smartphone,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { faqs, marqueeItems, services, steps } from "./data";

const TELEGRAM = "djerbbb";
const TELEGRAM_URL = `https://t.me/${TELEGRAM}`;
const GITHUB_URL = "https://github.com/Djerbbb/nightcode";
const DEMO_URL = "https://djerbbb.github.io/nightcode/demo/";
const VIDEO_URL = "https://djerbbb.github.io/nightcode/downloads/nightcode-demo.webm";
const SOURCE_URL = "https://djerbbb.github.io/nightcode/downloads/nightcode-fivem-ui-kit.zip";

const EASE = [0.2, 0.7, 0.2, 1] as const;

let lenisInstance: Lenis | null = null;

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77 5.44 5.44 0 0 0 3.5 8.55c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function scrollToId(selector: string) {
  const element = document.querySelector(selector) as HTMLElement | null;
  if (!element) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(element, { offset: -80 });
  } else {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    lenisInstance = lenis;
    let frame = 0;

    const loop = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    const handleClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const anchor = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const section = document.querySelector(href);
      if (!section) return;
      event.preventDefault();
      lenis.scrollTo(section as HTMLElement, { offset: -80 });
    };

    document.addEventListener("click", handleClick);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", handleClick);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const handleMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <div className={`spot ${className}`} onMouseMove={handleMove}>
      {children}
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    ["Работы", "#work"],
    ["Услуги", "#services"],
    ["Другие миры", "#worlds"],
    ["Процесс", "#process"],
    ["FAQ", "#faq"],
  ];

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="shell nav__inner">
        <a className="brand" href="#top" aria-label="NIGHTCODE — наверх">
          <span className="brand__mark">N</span>
          <span className="brand__text">
            NIGHTCODE
            <small>game ui · mods</small>
          </span>
        </a>

        <nav className="nav__links" aria-label="Основная навигация">
          {links.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="nav__cta" href={TELEGRAM_URL} target="_blank" rel="noopener">
            <span className="status-dot" />
            Написать
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button
            className="nav__menu"
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28, ease: EASE }}
          >
            <div className="shell">
              {links.map(([label, href], index) => (
                <motion.a
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * index, duration: 0.35 }}
                >
                  <span className="mobile-menu__num">0{index + 1}</span>
                  {label}
                  <ArrowUpRight size={20} aria-hidden="true" />
                </motion.a>
              ))}
              <a className="btn btn--lime mobile-menu__cta" href={TELEGRAM_URL} target="_blank" rel="noopener">
                Написать в Telegram
                <Send size={16} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <section className="hero" ref={sectionRef} id="top">
      <motion.div className="hero__bg" style={{ y: backgroundY, scale: backgroundScale }}>
        <img src="./media/gta-hero.webp" alt="GTA V Enhanced — официальный кадр игры" />
      </motion.div>
      <div className="hero__shade" aria-hidden="true" />

      <div className="shell hero__inner">
        <motion.div style={{ y: copyY }}>
          <motion.div
            className="hero__copy"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <p className="eyebrow hero__eyebrow">
              <span className="status-dot" />
              NIGHTCODE / GAME UI STUDIO
            </p>
            <h1>
              <span>Не просто мод.</span>
              <span className="hero__accent">
                Часть игры<em>.</em>
              </span>
            </h1>
            <p className="hero__lead">
              Интерфейсы и моды для FiveM, Minecraft и CS2. Делаю под ключ: код, дизайн, интеграция.
              Без звонков и платформ — только текст и результат.
            </p>
            <div className="hero__actions">
              <a className="btn btn--lime" href="#work">
                Смотреть работы
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="btn btn--glass" href={DEMO_URL} target="_blank" rel="noopener">
                <Play size={16} aria-hidden="true" />
                Живое демо
              </a>
            </div>
            <div className="hero__facts">
              <div>
                <strong>4</strong>
                <span>направления</span>
              </div>
              <div>
                <strong>50/50</strong>
                <span>оплата вперёд и после демо</span>
              </div>
              <div>
                <strong>3–14</strong>
                <span>дней до результата</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        className="hero__device"
        href={DEMO_URL}
        target="_blank"
        rel="noopener"
        aria-label="Открыть живое демо CEF.LAB"
        initial={{ opacity: 0, y: 24, rotate: 3.5 }}
        animate={{ opacity: 1, y: [0, -10, 0], rotate: [3.5, 4.3, 3.5] }}
        transition={{
          opacity: { duration: 0.9, delay: 0.35 },
          y: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
          rotate: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
        }}
      >
        <span className="hero__device-chip">
          <span className="status-dot" />
          CEF.LAB · live
        </span>
        <img src="./media/phone-home.webp" alt="Телефон игрока в интерфейсе CEF.LAB" />
      </motion.a>

      <div className="shell hero__foot">
        <a className="hero__scroll" href="#work">
          <span className="hero__scroll-icon">
            <ArrowDown size={15} aria-hidden="true" />
          </span>
          листай к работам
        </a>
        <span className="hero__credit">Фон: официальный кадр GTA V Enhanced · Steam</span>
      </div>
    </section>
  );
}

function Marquee() {
  const doubled = [...marqueeItems, ...marqueeItems];
  return (
    <div className="marquee" aria-label="Технологии и принципы работы">
      <div className="marquee__row">
        {doubled.map((item, index) => (
          <span className="marquee__item" key={`${item}-${index}`} aria-hidden={index >= marqueeItems.length}>
            {item}
            <Sparkles size={13} aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}

function SectionHead({
  index,
  kicker,
  title,
  lead,
}: {
  index: string;
  kicker: string;
  title: ReactNode;
  lead?: ReactNode;
}) {
  return (
    <div className="section-head">
      <div className="section-head__meta">
        <span className="eyebrow">{kicker}</span>
        <span className="section-head__index">{index}</span>
      </div>
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </div>
  );
}

function Work() {
  return (
    <section className="section work" id="work">
      <div className="shell">
        <Reveal>
          <SectionHead
            index="01"
            kicker="ИЗБРАННОЕ / FIVEM"
            title={
              <>
                CEF.LAB — интерфейс, который выглядит <span className="text-lime">как часть игры.</span>
              </>
            }
            lead={
              <>
                Открытый React-кит: HUD, телефон и админ-панель. Всё на TypeScript, собирается в NUI,
                подключается к Lua. Фон стенда — реальный кадр GTA V Enhanced; в игре NUI прозрачный и
                показывает ваш сервер.
              </>
            }
          />
        </Reveal>

        <div className="bento">
          <Reveal className="bento__hud">
            <SpotlightCard className="work-card work-card--hud">
              <img className="work-card__image" src="./media/hud.webp" alt="HUD CEF.LAB поверх GTA V Enhanced" />
              <span className="work-tag">01 / HUD</span>
              <div className="work-caption">
                <span className="work-caption__title">Живой HUD</span>
                <span className="work-caption__meta">статы · деньги · радар</span>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal className="bento__copy" delay={0.08}>
            <SpotlightCard className="work-card work-card--copy">
              <div className="work-copy__top">
                <span className="mini-eyebrow">OPEN SOURCE · MIT</span>
                <span className="work-copy__icon">
                  <Sparkles size={18} aria-hidden="true" />
                </span>
              </div>
              <h3>
                Интерфейс, который
                <br />
                не спорит с игрой.
              </h3>
              <p>
                HUD, телефон и админ-панель для FiveM. React 19, TypeScript, Vite и Lua-обвязка уже
                внутри — можно забрать и кастомизировать под свой сервер.
              </p>
              <ul className="work-features">
                <li>
                  <Check size={15} aria-hidden="true" /> HUD: статы, деньги, радар
                </li>
                <li>
                  <Check size={15} aria-hidden="true" /> Телефон: чат, банк, работы, такси
                </li>
                <li>
                  <Check size={15} aria-hidden="true" /> Админка: игроки, репорты, логи
                </li>
              </ul>
              <div className="work-chips">
                <span>React 19</span>
                <span>TypeScript</span>
                <span>FiveM NUI</span>
                <span>MIT</span>
              </div>
              <a className="text-link" href={GITHUB_URL} target="_blank" rel="noopener">
                Исходники на GitHub
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </SpotlightCard>
          </Reveal>

          <Reveal className="bento__phone">
            <SpotlightCard className="work-card work-card--phone">
              <img className="work-card__phone" src="./media/phone-home.webp" alt="Телефон игрока CEF.LAB" />
              <span className="work-tag">02 / ТЕЛЕФОН</span>
              <div className="work-caption">
                <span className="work-caption__title">Игровой телефон</span>
                <span className="work-caption__meta">банк · работы · такси</span>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal className="bento__admin" delay={0.08}>
            <SpotlightCard className="work-card work-card--admin">
              <img className="work-card__image" src="./media/admin.webp" alt="Админ-панель CEF.LAB" />
              <span className="work-tag">03 / АДМИН-ПАНЕЛЬ</span>
              <div className="work-caption">
                <span className="work-caption__title">Админка без визуального шума</span>
                <span className="work-caption__meta">игроки · репорты · логи</span>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>

        <Reveal>
          <div className="work-actions">
            <a className="btn btn--lime" href={DEMO_URL} target="_blank" rel="noopener">
              Открыть живое демо
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className="btn btn--ghost" href={GITHUB_URL} target="_blank" rel="noopener">
              <GithubIcon size={17} />
              GitHub
            </a>
            <a className="btn btn--ghost" href={VIDEO_URL} target="_blank" rel="noopener">
              <Play size={15} aria-hidden="true" />
              Видео · 20 сек
            </a>
            <a className="btn btn--ghost" href={SOURCE_URL} target="_blank" rel="noopener">
              <Download size={16} aria-hidden="true" />
              Скачать исходники
            </a>
          </div>
        </Reveal>
        <Reveal>
          <p className="work-credit">
            Фон стенда — официальный кадр GTA V Enhanced. Демо-данные вымышлены; NUI-ресурс —
            рабочий, исходники открыты.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const serviceIcons: Record<string, ReactNode> = {
  "fivem-ui": <Smartphone size={19} aria-hidden="true" />,
  "fivem-server": <Server size={19} aria-hidden="true" />,
  minecraft: <Gamepad2 size={19} aria-hidden="true" />,
  cs2: <Zap size={19} aria-hidden="true" />,
  discord: <Bot size={19} aria-hidden="true" />,
  launcher: <Layers size={19} aria-hidden="true" />,
};

function Services({ onChoose }: { onChoose: (label: string) => void }) {
  const [activeId, setActiveId] = useState(services[0].id);
  const active = services.find((service) => service.id === activeId) ?? services[0];

  return (
    <section className="section section--tint services" id="services">
      <div className="shell">
        <Reveal>
          <SectionHead
            index="02"
            kicker="ЧТО Я ДЕЛАЮ"
            title={
              <>
                Один разработчик.
                <br />
                <span className="text-lime">Полный цикл.</span>
              </>
            }
            lead="От одной кнопки до сервера под ключ. Выбери направление — покажу, что входит и сколько это стоит."
          />
        </Reveal>

        <div className="service-browser">
          <div className="service-list" role="tablist" aria-label="Услуги">
            {services.map((service) => {
              const isActive = service.id === activeId;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`service-row ${isActive ? "service-row--active" : ""}`}
                  onMouseEnter={() => setActiveId(service.id)}
                  onFocus={() => setActiveId(service.id)}
                  onClick={() => setActiveId(service.id)}
                >
                  <span className="service-row__num">{service.num}</span>
                  <span className="service-row__body">
                    <span className="service-row__title">
                      <span className="service-row__icon">{serviceIcons[service.id]}</span>
                      {service.title}
                    </span>
                    <span className="service-row__sub">{service.subtitle}</span>
                    <span className="service-row__mobile">{service.description}</span>
                  </span>
                  <span className="service-row__price">{service.price}</span>
                  <ArrowUpRight className="service-row__arrow" size={20} aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div className="service-preview-wrap">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                className="service-preview"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: EASE }}
              >
                <div className="service-preview__media">
                  <img
                    src={active.image}
                    alt={`${active.title} — превью`}
                    style={{ objectFit: active.fit ?? "cover" }}
                  />
                  <span className="service-preview__badge">
                    {active.num} / {active.title}
                  </span>
                </div>
                <div className="service-preview__body">
                  <span className="service-preview__sub">{active.subtitle}</span>
                  <p className="service-preview__desc">{active.description}</p>
                  <ul className="service-preview__features">
                    {active.features.map((feature) => (
                      <li key={feature}>
                        <Check size={15} aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="service-preview__bottom">
                    <strong>{active.price}</strong>
                    <button className="mini-cta" type="button" onClick={() => onChoose(active.formLabel)}>
                      Обсудить
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function Worlds({ onChoose }: { onChoose: (label: string) => void }) {
  return (
    <section className="section worlds" id="worlds">
      <div className="shell">
        <Reveal>
          <SectionHead
            index="03"
            kicker="ДРУГИЕ МИРЫ"
            title={
              <>
                Не только GTA.
                <br />
                <span className="text-lime">Тот же подход.</span>
              </>
            }
            lead="Minecraft и CS2 — не «нарисованные обои», а направления, с которыми я работаю. Фоны — официальные кадры игр; интерфейсы на них — концепты до заказа."
          />
        </Reveal>

        <div className="worlds-grid">
          <Reveal>
            <article className="world-card world-card--mc">
              <img className="world-card__bg" src="./media/mc-hero.webp" alt="Minecraft — официальный кадр" />
              <div className="world-card__shade" aria-hidden="true" />

              <div className="world-mock mc-mock" aria-label="Концепт интерфейса Minecraft">
                <div className="mc-mock__head">
                  <span>NIGHTCODE</span>
                  <span>Paper 1.21</span>
                </div>
                <div className="mc-mock__row">
                  <span>TPS</span>
                  <b>20.0</b>
                </div>
                <div className="mc-mock__row">
                  <span>Онлайн</span>
                  <b>412</b>
                </div>
                <div className="mc-mock__tip">
                  <strong>Северный клинок</strong>
                  <span>Урон: +7</span>
                  <em>concept · custom item</em>
                </div>
              </div>

              <div className="world-card__body">
                <span className="world-card__label">MINECRAFT · PAPER / FOLIA</span>
                <h3>Плагины, которые держат онлайн.</h3>
                <p>
                  Кастомные механики, мини-игры, оптимизация TPS и донат-интеграции. Не плагин за 500 ₽
                  — система, которая работает под нагрузкой.
                </p>
                <div className="world-card__chips">
                  <span>Java 21</span>
                  <span>Folia ready</span>
                  <span>ЮKassa / Telegram</span>
                </div>
                <div className="world-card__bottom">
                  <span className="world-card__price">от 5 900 ₽</span>
                  <button className="mini-cta mini-cta--dark" type="button" onClick={() => onChoose("Minecraft: плагин / сборка")}>
                    Обсудить Minecraft
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                </div>
                <a className="text-link world-card__more" href="./minecraft/">
                  Услуги Minecraft
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="world-card world-card--cs">
              <img className="world-card__bg" src="./media/cs2-hero.webp" alt="Counter-Strike 2 — официальный кадр" />
              <div className="world-card__shade" aria-hidden="true" />

              <div className="world-mock cs-mock" aria-label="Концепт интерфейса CS2">
                <div className="cs-mock__top">
                  <span>COMPETITIVE · MIRAGE</span>
                  <b>1:42</b>
                </div>
                <div className="cs-mock__score">
                  <span>CT</span>
                  <strong>7</strong>
                  <i>:</i>
                  <strong>5</strong>
                  <span>T</span>
                </div>
                <div className="cs-mock__foot">
                  <span>SourceMod</span>
                  <span>concept</span>
                </div>
              </div>

              <div className="world-card__body">
                <span className="world-card__label">CS2 · SOURCEMOD</span>
                <h3>Плагины, которые не бесят игроков.</h3>
                <p>
                  Кастомные режимы, магазин, донат и статистика. Пишу на SourcePawn, подключаю MySQL и
                  веб-панели. Проверяю на локальном сервере.
                </p>
                <div className="world-card__chips">
                  <span>SourcePawn</span>
                  <span>MySQL</span>
                  <span>LR WEB</span>
                </div>
                <div className="world-card__bottom">
                  <span className="world-card__price">от 3 900 ₽</span>
                  <button className="mini-cta mini-cta--dark" type="button" onClick={() => onChoose("CS2 / SourceMod")}>
                    Обсудить CS2
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                </div>
                <a className="text-link world-card__more" href="./cs2/">
                  Услуги CS2
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal>
          <p className="worlds-note">
            Minecraft и CS2: фоны — официальные кадры игр, интерфейсы — концепты. FiveM-кит выше —
            рабочий код с открытыми исходниками.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="section process" id="process">
      <div className="shell">
        <Reveal>
          <SectionHead
            index="04"
            kicker="ПРОЦЕСС"
            title={
              <>
                Понятный процесс.
                <br />
                <span className="text-lime">Без сюрпризов.</span>
              </>
            }
            lead="Всё в тексте: Telegram или Discord. Ты описываешь задачу — я говорю цену, срок и что входит."
          />
        </Reveal>

        <div className="steps">
          {steps.map((step, index) => (
            <Reveal key={step.num} delay={index * 0.07}>
              <article className="step">
                <span className="step__num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="process-bar">
            <span>
              <b>Оплата</b> 50% вперёд · 50% после демо
            </span>
            <span>
              <b>Документы</b> самозанятый, чек
            </span>
            <span>
              <b>Правки</b> 2 итерации включены
            </span>
            <span>
              <b>Связь</b> только текст
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section faq" id="faq">
      <div className="shell faq__grid">
        <Reveal>
          <SectionHead
            index="05"
            kicker="ВОПРОСЫ"
            title={
              <>
                Коротко
                <br />
                <span className="text-lime">о главном.</span>
              </>
            }
            lead="Если чего-то не хватает — напиши, отвечу без «менеджера»."
          />
        </Reveal>

        <div className="faq__list">
          {faqs.map((item, index) => {
            const isOpen = open === index;
            return (
              <div className={`faq-item ${isOpen ? "faq-item--open" : ""}`} key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span>{item.q}</span>
                  <span className="faq-item__icon">{isOpen ? <Minus size={18} /> : <Plus size={18} />}</span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      className="faq-item__answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: EASE }}
                    >
                      <p>{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact({ niche, setNiche }: { niche: string; setNiche: (value: string) => void }) {
  const [budget, setBudget] = useState("");
  const [task, setTask] = useState("");
  const [contact, setContact] = useState("");
  const [server, setServer] = useState("");
  const [brief, setBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const options = [...services.map((service) => service.formLabel), "Другое"];

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = [
      "Бриф для NIGHTCODE",
      "",
      `Направление: ${niche}`,
      `Бюджет: ${budget.trim() || "не указан"}`,
      `Задача: ${task.trim()}`,
      `Контакт: ${contact.trim()}`,
      `Сервер / ник: ${server.trim() || "не указан"}`,
      "",
      `Дата: ${new Date().toLocaleString("ru-RU")}`,
    ].join("\n");
    setBrief(text);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const telegramLink = `https://t.me/${TELEGRAM}${brief ? `?text=${encodeURIComponent(brief)}` : ""}`;

  return (
    <section className="section contact" id="contact">
      <div className="shell contact__grid">
        <Reveal>
          <div className="contact__copy">
            <SectionHead
              index="06"
              kicker="СВЯЗЬ"
              title={
                <>
                  Есть задача?
                  <br />
                  <span className="text-lime">Напиши.</span>
                </>
              }
              lead="Выбери направление, опиши задачу и бюджет. Я отвечу, реально ли это, за сколько и когда. Без давления и созвонов."
            />
            <div className="contact__channels">
              <a className="contact-channel" href={TELEGRAM_URL} target="_blank" rel="noopener">
                <span className="contact-channel__icon">
                  <Send size={17} aria-hidden="true" />
                </span>
                <span>
                  <small>Telegram — отвечу текстом</small>
                  <strong>@{TELEGRAM}</strong>
                </span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a className="contact-channel" href={GITHUB_URL} target="_blank" rel="noopener">
                <span className="contact-channel__icon">
                  <GithubIcon size={18} />
                </span>
                <span>
                  <small>GitHub — код и релизы</small>
                  <strong>Djerbbb/nightcode</strong>
                </span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a className="contact-channel" href={SOURCE_URL} target="_blank" rel="noopener">
                <span className="contact-channel__icon">
                  <Download size={17} aria-hidden="true" />
                </span>
                <span>
                  <small>Исходники · MIT</small>
                  <strong>Скачать архив</strong>
                </span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
            <p className="contact__note">
              Оплата на карту РФ: 50% вперёд, 50% после демо. Самозанятый, чек. Номер карты не
              публикуется — реквизиты присылаю в личном чате после согласования ТЗ.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          {brief ? (
            <div className="brief-success">
              <span className="brief-success__icon">
                <Check size={22} aria-hidden="true" />
              </span>
              <h3>Бриф готов.</h3>
              <p>
                {copied
                  ? "Текст скопирован. Открой Telegram и вставь его в чат."
                  : "Скопируй текст ниже и отправь в Telegram — буфер обмена недоступен."}
              </p>
              <textarea readOnly value={brief} rows={9} aria-label="Текст брифа" />
              <div className="brief-success__actions">
                <a className="btn btn--lime" href={telegramLink} target="_blank" rel="noopener">
                  Открыть Telegram
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <button
                  className="btn btn--ghost"
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(brief);
                      setCopied(true);
                    } catch {
                      setCopied(false);
                    }
                  }}
                >
                  Скопировать ещё раз
                </button>
              </div>
              <button className="brief-success__back" type="button" onClick={() => setBrief(null)}>
                ← Изменить бриф
              </button>
            </div>
          ) : (
            <form className="brief-form" onSubmit={handleSubmit}>
              <div className="brief-form__row">
                <label>
                  Направление
                  <select value={niche} onChange={(event) => setNiche(event.target.value)}>
                    {options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Бюджет
                  <input
                    value={budget}
                    onChange={(event) => setBudget(event.target.value)}
                    placeholder="например, 15 000 ₽"
                  />
                </label>
              </div>
              <label>
                Что нужно сделать?
                <textarea
                  value={task}
                  onChange={(event) => setTask(event.target.value)}
                  placeholder="Коротко: игра, задача, срок, ссылки на референсы"
                  rows={4}
                  required
                />
              </label>
              <div className="brief-form__row">
                <label>
                  Как с тобой связаться?
                  <input
                    value={contact}
                    onChange={(event) => setContact(event.target.value)}
                    placeholder="@telegram или email"
                    required
                  />
                </label>
                <label>
                  Сервер / ник в игре
                  <input
                    value={server}
                    onChange={(event) => setServer(event.target.value)}
                    placeholder="необязательно"
                  />
                </label>
              </div>
              <button className="btn btn--lime btn--full" type="submit">
                Собрать бриф для Telegram
                <Send size={17} aria-hidden="true" />
              </button>
              <p className="brief-form__note">
                Нажми — текст скопируется и появится кнопка «Открыть Telegram». Ничего не отправляется
                автоматически.
              </p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer__inner">
        <a className="brand" href="#top">
          <span className="brand__mark">N</span>
          <span className="brand__text">
            NIGHTCODE
            <small>game ui · mods</small>
          </span>
        </a>
        <p>
          FiveM UI · Minecraft · CS2 · Discord · лаунчеры. Делаю сам, отвечаю текстом, оплата на
          карту.
        </p>
        <div className="footer__links">
          <a href="#work">Работы</a>
          <a href="#services">Услуги</a>
          <a href="#faq">FAQ</a>
          <a href="./guide/fivem-ui-kit/">Гайд по FiveM UI</a>
          <a href="./minecraft/">Minecraft</a>
          <a href="./cs2/">CS2</a>
          <a href={TELEGRAM_URL} target="_blank" rel="noopener">
            Telegram
          </a>
        </div>
      </div>
      <div className="shell footer__bottom">
        <span>© 2026 NIGHTCODE</span>
        <span>
          Фоны: официальные кадры GTA V Enhanced (Steam), Minecraft (Microsoft Store), CS2 (Steam).
          Интерфейсы Minecraft/CS2 — концепты. Не связан с Rockstar Games, Mojang, Valve.
        </span>
      </div>
    </footer>
  );
}

export default function App() {
  useSmoothScroll();
  const { scrollYProgress } = useScroll();
  const [niche, setNiche] = useState(services[0].formLabel);

  const chooseNiche = (label: string) => {
    setNiche(label);
    scrollToId("#contact");
  };

  return (
    <div className="site">
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Services onChoose={chooseNiche} />
        <Worlds onChoose={chooseNiche} />
        <Process />
        <Faq />
        <Contact niche={niche} setNiche={setNiche} />
      </main>
      <Footer />
      <div className="grain" aria-hidden="true" />
    </div>
  );
}

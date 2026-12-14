import type { CSSProperties } from "react";

type IconProps = {
  name: string;
  size?: number;
  className?: string;
  style?: CSSProperties;
};

const paths: Record<string, React.ReactNode> = {
  home: <><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10.5V20h13v-9.5" /><path d="M10 20v-5h4v5" /></>,
  message: <><path d="M4 5h16v11H8l-4 4z" /><path d="M8 9h8M8 12h5" /></>,
  bank: <><path d="M3 9 12 4l9 5" /><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5h8v2M3 12h18" /></>,
  car: <><path d="M4 16v-4l2-5h12l2 5v4" /><path d="M3 16h18v3H3z" /><circle cx="7" cy="16" r="1.5" /><circle cx="17" cy="16" r="1.5" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></>,
  shield: <><path d="M12 3 20 6v6c0 4.5-3.5 7.5-8 9-4.5-1.5-8-4.5-8-9V6z" /><path d="m9 12 2 2 4-4" /></>,
  heart: <><path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.6l-1-1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.6a5.5 5.5 0 0 0 0-7.8z" /></>,
  armor: <><path d="M12 3 20 6v6c0 4.5-3.5 7.5-8 9-4.5-1.5-8-4.5-8-9V6z" /></>,
  food: <><path d="M6 3v8a3 3 0 0 0 6 0V3M9 11v10M17 3v18M17 3c-2 0-3 2-3 4s1 3 3 3" /></>,
  water: <><path d="M12 3s7 7.2 7 12a7 7 0 0 1-14 0c0-4.8 7-12 7-12z" /></>,
  bolt: <><path d="m13 2-8 12h6l-1 8 8-12h-6z" /></>,
  location: <><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  cash: <><rect x="2.5" y="6" width="19" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /><path d="M6 9v6M18 9v6" /></>,
  wallet: <><path d="M4 6h15a2 2 0 0 1 2 2v10H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12" /><path d="M16 12h5v4h-5a2 2 0 0 1 0-4z" /></>,
  "arrow-down": <><path d="M12 4v15M6 13l6 6 6-6" /></>,
  "arrow-up": <><path d="M12 20V5M6 11l6-6 6 6" /></>,
  wrench: <><path d="M14.7 6.3a4.5 4.5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a4.5 4.5 0 0 0 6.4-6.4l-3 3-2.4-2.4z" /></>,
  box: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z" /><path d="m4 7.5 8 4.5 8-4.5M12 12v9" /></>,
  medic: <><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" /></>,
  cup: <><path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" /><path d="M17 10h2a3 3 0 0 1 0 6h-2M8 3v2M12 3v2" /></>,
  fuel: <><path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16" /><path d="M3 21h12M4 10h10M14 8h3l3 3v6a2 2 0 0 1-4 0v-3h-2" /></>,
  close: <><path d="M5 5l14 14M19 5 5 19" /></>,
  back: <><path d="M15 5 8 12l7 7" /></>,
  send: <><path d="m3 11 18-8-8 18-2-8z" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m16 16 5 5" /></>,
  ban: <><circle cx="12" cy="12" r="9" /><path d="m5.6 5.6 12.8 12.8" /></>,
  kick: <><path d="M9 4H5v16h4M14 8l4 4-4 4M8 12h10" /></>,
  teleport: <><path d="M12 2v6M12 16v6M2 12h6M16 12h6" /><circle cx="12" cy="12" r="3" /></>,
  money: <><circle cx="12" cy="12" r="9" /><path d="M8 9h8M8 12h8M12 9v8" /></>,
  check: <><path d="m4 12 5 5L20 6" /></>,
  warning: <><path d="M12 3 2 21h20z" /><path d="M12 9v5M12 17v.5" /></>,
  phone: <><path d="M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z" /></>,
  bell: <><path d="M6 17h12l-1.5-2.5V10a4.5 4.5 0 0 0-9 0v4.5z" /><path d="M10 20h4" /></>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  chevron: <><path d="m9 5 7 7-7 7" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  signal: <><path d="M4 18v-3M9 18v-6M14 18V8M19 18V4" /></>,
  wifi: <><path d="M3 9a14 14 0 0 1 18 0M6 12a9 9 0 0 1 12 0M9 15a4 4 0 0 1 6 0" /><circle cx="12" cy="18" r="1" /></>,
  battery: <><rect x="2" y="7" width="17" height="10" rx="2" /><path d="M22 10v4" /><rect x="4" y="9" width="11" height="6" rx="1" fill="currentColor" stroke="none" /></>,
  more: <><circle cx="5" cy="12" r="1.5" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" /><circle cx="19" cy="12" r="1.5" fill="currentColor" stroke="none" /></>,
};

export function Icon({ name, size = 20, className, style }: IconProps) {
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
      className={className}
      style={style}
      aria-hidden="true"
    >
      {paths[name] ?? paths.home}
    </svg>
  );
}

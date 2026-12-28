const paths = {
  brain: <><rect x="4" y="5" width="16" height="14" rx="4"/><path d="M9 9v6m6-6v6M9 3v2m6-2v2M9 19v2m6-2v2M2 10h2m16 0h2M2 14h2m16 0h2"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  chat: <path d="M4 4h16v12H9l-5 4z"/>,
  settings: <><path d="M4 7h16M4 12h16M4 17h16"/><circle cx="9" cy="7" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="17" r="2" fill="currentColor"/></>,
  arrow: <path d="M12 20V4m-7 7 7-7 7 7"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  user: <><circle cx="12" cy="8" r="3"/><path d="M5 20v-2a7 7 0 0 1 14 0v2"/></>,
  code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-14-2 16"/>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/></>,
  activity: <path d="M2 12h5l3-8 4 16 3-8h5"/>,
};
export default function Icon({ name, size = 20, className }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.brain}</svg>;
}

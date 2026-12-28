const paths = {
  moon: <path d="M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z" />,
  sun: <>
    <circle cx="12" cy="12" r="4.5" />
    <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
  </>,
  whatsapp: <g stroke="none"><path fill="currentColor" d="M12 2a9.8 9.8 0 0 0-8.4 14.9L2.2 22l5.2-1.4A10 10 0 1 0 12 2Zm0 18.2a8 8 0 0 1-4.1-1.1l-.3-.2-3.1.8.8-3-.2-.3A8.1 8.1 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.3 0-.4.1-.5l.4-.5.2-.4a.5.5 0 0 0 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.2-.9.9-.9 2.2s.9 2.5 1.1 2.7a10.3 10.3 0 0 0 4 3.5c1.9.8 2.3.7 2.8.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3Z"/></g>,
  gmail: <g strokeWidth="3.5" strokeLinecap="butt">
    <path stroke="#4285f4" d="M2 6v15"/>
    <path stroke="#34a853" d="M22 6v15"/>
    <path stroke="#ea4335" d="M7 8.75l5 3.75 5-3.75"/>
    <path stroke="#fbbc04" d="M17 8.75L22 5"/>
    <path stroke="#c5221f" d="M2 5l5 3.75"/>
  </g>,
  instagram: <>
    <rect x="2" y="2" width="20" height="20" rx="6"/>
    <circle cx="12" cy="12" r="4.8"/>
    <circle cx="18" cy="6" r="1.2" fill="currentColor" stroke="none"/>
  </>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  chart: <><path d="M4 19V9M10 19V5M16 19v-7M22 19V3" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2" /></>,
  headset: <><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M6 18H5a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2h2v6a3 3 0 0 0 3 3h2M17 13h2a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-2z"/></>,
  layers: <><path d="m12 2 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/></>,
  cart: <><path d="M3 3h2l2.3 11h10.8l2-7H6"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/></>,
  register: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M7 11h5M7 15h2M13 15h4M8 7V4h8l2 3"/></>,
  chef: <><path d="M7 10a4 4 0 0 1 2-7 4 4 0 0 1 6 0 4 4 0 0 1 2 7v9H7z"/><path d="M7 15h10"/></>,
  people: <><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0M14 15a5 5 0 0 1 7 5"/></>,
  phone: <path d="M6.6 3h3l1.5 4-2 1.5a15 15 0 0 0 6.4 6.4l1.5-2 4 1.5v3A2.6 2.6 0 0 1 18.4 20 15.4 15.4 0 0 1 4 5.6 2.6 2.6 0 0 1 6.6 3z"/>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  close: <><path d="m6 6 12 12M18 6 6 18"/></>,
  quote: <><path d="M5 11h5v7H3v-5a8 8 0 0 1 5-7M16 11h5v7h-7v-5a8 8 0 0 1 5-7"/></>,
};

export default function Icon({ name, size = 24, className = '' }) {
  return <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

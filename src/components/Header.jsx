import { useEffect, useState } from 'react';
import Icon from './Icon';
import './Header.css';

const nav = [
  ['Soluções', '#solucoes'], ['Segmentos', '#segmentos'], ['Sobre nós', '#sobre'], ['Suporte', '#suporte'],
];

export default function Header({ logo, dark, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);
  const close = () => setOpen(false);
  return <header className="header">
    <div className="container header__inner">
      <a className="brand" href="#inicio" aria-label="D2 Tecnologia - início">
        <img src={logo} alt="D2 Tecnologia" />
      </a>
      <button className="header__toggle" type="button" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
        <span className="sr-only">{open ? 'Fechar menu' : 'Abrir menu'}</span>
        <Icon name={open ? 'close' : 'menu'} />
      </button>
      <nav id="main-nav" className={`header__nav ${open ? 'is-open' : ''}`} aria-label="Navegação principal">
        <div className="header__links">
          {nav.map(([label, href]) => <a key={label} href={href} onClick={close}>{label}</a>)}
        </div>
        <div className="header__actions">
          <a className="header__partner" href="#contato" onClick={close}>Área do parceiro</a>
          <a className="btn btn--primary" href="#contato" onClick={close}>Fale conosco</a>
        </div>
      </nav>
      <button
        type="button"
        className="header__theme"
        aria-label="Modo escuro"
        aria-pressed={dark}
        title={dark ? 'Ativar modo claro' : 'Ativar modo escuro'}
        onClick={onToggleTheme}
      >
        <Icon name={dark ? 'sun' : 'moon'} size={21} />
      </button>
    </div>
  </header>;
}

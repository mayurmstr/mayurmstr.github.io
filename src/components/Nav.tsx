import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { serviceGroups, servicePages, servicePath } from '../data/servicePages';
import { navItems } from '../data/site';
import { Logo } from './Logo';

/** Main navigation. `path` is the current page; its section is marked as current. */
export function Nav({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open && !servicesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      (servicesOpen ? servicesButton : menuButton).current?.focus();
      if (servicesOpen) setServicesOpen(false);
      else setOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (!servicesButton.current?.parentElement?.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open, servicesOpen]);

  const current = (to: string) =>
    path === to ? 'page' : path.startsWith(to) ? ('true' as const) : undefined;

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href="/">
          <Logo />
        </a>
        <button
          ref={menuButton}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden="true" />
        </button>
        <nav id="site-nav" aria-label="Main" className={open ? 'is-open' : undefined}>
          <ul className="nav-list">
            {navItems.map((item) =>
              item.path === '/services/' ? (
                <li
                  key={item.path}
                  className="has-menu"
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) setServicesOpen(false);
                  }}
                >
                  <a href={item.path} aria-current={current(item.path)}>
                    {item.label}
                  </a>
                  <button
                    ref={servicesButton}
                    type="button"
                    className="submenu-toggle"
                    aria-expanded={servicesOpen}
                    aria-controls="services-menu"
                    aria-label="Show all services"
                    onClick={() => setServicesOpen((o) => !o)}
                  >
                    <ChevronDown size={16} aria-hidden="true" />
                  </button>
                  <div id="services-menu" className={servicesOpen ? 'submenu is-open' : 'submenu'}>
                    {serviceGroups.map((g) => (
                      <div key={g.id}>
                        <p>{g.name}</p>
                        <ul>
                          {servicePages
                            .filter((s) => s.group === g.id)
                            .map((s) => (
                              <li key={s.slug}>
                                <a
                                  href={servicePath(s.slug)}
                                  aria-current={current(servicePath(s.slug))}
                                >
                                  {s.name}
                                </a>
                              </li>
                            ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </li>
              ) : (
                <li key={item.path}>
                  <a
                    href={item.path}
                    className={item.path === '/contact/' ? 'nav-cta' : undefined}
                    aria-current={current(item.path)}
                  >
                    {item.label}
                  </a>
                </li>
              ),
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}

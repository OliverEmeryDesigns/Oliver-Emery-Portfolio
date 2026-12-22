import { Link, useLocation } from 'react-router-dom';

const NAV = [
  { id: 'work', label: 'Work', to: '/' },
  { id: 'about', label: 'About', to: '/about' },
  { id: 'contact', label: 'Contact', to: '/contact' },
];

export default function SiteHeader({ onReset }) {
  const { pathname } = useLocation();

  const isActive = (to) => {
    if (to === '/') {
      return pathname === '/' || pathname.startsWith('/projects/');
    }
    return pathname === to;
  };

  return (
    <header className="site-header">
      <Link to="/" className="brand" onClick={onReset}>
        <span className="brand__name">Oliver Emery</span>
        <span className="brand__slash" aria-hidden="true">
          /
        </span>
      </Link>
      <nav className="site-nav" aria-label="Primary">
        {NAV.map((item) => {
          const current = isActive(item.to);
          return (
            <Link
              key={item.id}
              to={item.to}
              className={`site-nav__item${current ? ' is-current' : ''}`}
              aria-current={current ? 'page' : undefined}
              onClick={item.to === '/' ? onReset : undefined}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}

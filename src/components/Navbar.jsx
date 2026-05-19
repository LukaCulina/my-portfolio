import { useState, useEffect } from 'react';
import { css } from '../../styled-system/css';
import { container } from '../../styled-system/patterns';

const links = ['About', 'Skills', 'Experience', 'Projects', 'Contact'];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={css({
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: scrolled ? 'rgba(22, 23, 29, 0.8)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
        borderBottom: scrolled ? '1px solid token(colors.border)' : '1px solid transparent',
        transition: 'all 0.3s ease',
      })}
    >
      <div
        className={container({
          maxWidth: '1126px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 20px',
        })}
      >
        <button
          onClick={() => scrollTo('hero')}
          className={css({
            fontFamily: 'heading',
            fontSize: '28px',
            fontWeight: 700,
            color: 'accent',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            letterSpacing: '-1px',
            transition: 'opacity 0.2s',
            _hover: { opacity: 0.8 },
          })}
        >
          LC
        </button>
        <div
          className={css({
            display: 'flex',
            gap: '1',
          })}
        >
          {links.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link.toLowerCase())}
              className={css({
                background: 'none',
                border: 'none',
                color: 'text',
                fontFamily: 'sans',
                fontSize: 'body',
                cursor: 'pointer',
                padding: '8px 20px',
                borderRadius: 'lg',
                transition: 'all 0.2s ease',
                _hover: { color: 'text-h', background: 'accent-bg' },
              })}
            >
              {link}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

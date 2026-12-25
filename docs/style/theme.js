// Theme picker, shared by every page. Load it in <head> without defer/async so the saved
// theme is applied before the first paint. It fills the page's <div class="theme-picker">.
// Colors live in style.css under [data-theme="<id>"], comments in giscus-<id>.css.
(() => {
  const THEMES = [
    { id: 'belafonte', name: 'belafonte' },
    { id: 'sad-ocean', name: 'sad ocean' },
    { id: 'prasinos', name: 'prasinos' },
  ];
  // values saved before the themes had names
  const LEGACY = { light: 'belafonte', dark: 'prasinos' };

  const root = document.documentElement;
  const saved = localStorage.getItem('theme');
  const initial = LEGACY[saved] || saved;
  root.dataset.theme = THEMES.some(t => t.id === initial) ? initial : THEMES[0].id;

  const ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.83-.44-1.12-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.56-2.5 5.56-5.55C22 6.01 17.5 2 12 2z"/>'
    + '<circle cx="6.5" cy="12.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/></svg>';

  document.addEventListener('DOMContentLoaded', () => {
    const picker = document.querySelector('.theme-picker');
    if (!picker) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-button';
    button.setAttribute('aria-label', 'choose theme');
    button.setAttribute('aria-haspopup', 'menu');
    button.innerHTML = ICON;

    const menu = document.createElement('div');
    menu.className = 'theme-menu';
    menu.setAttribute('role', 'menu');
    menu.setAttribute('aria-label', 'theme');

    const items = THEMES.map(({ id, name }) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'theme-item';
      item.setAttribute('role', 'menuitemradio');
      item.tabIndex = -1;
      // data-theme on the swatch gives it that theme's own variables
      item.innerHTML = `<span class="theme-swatch" data-theme="${id}"></span>${name}`;
      item.addEventListener('click', () => {
        select(id);
        setOpen(false);
        button.focus();
      });
      menu.appendChild(item);
      return item;
    });

    function markCurrent() {
      items.forEach((item, i) => item.setAttribute('aria-checked', THEMES[i].id === root.dataset.theme));
    }

    function select(id) {
      root.dataset.theme = id;
      localStorage.setItem('theme', id);
      markCurrent();
      document.dispatchEvent(new CustomEvent('themechange', { detail: id }));
    }

    function setOpen(open) {
      menu.hidden = !open;
      button.setAttribute('aria-expanded', open);
      if (open) items.find(item => item.getAttribute('aria-checked') === 'true').focus();
    }

    button.addEventListener('click', () => setOpen(menu.hidden));

    picker.addEventListener('keydown', (e) => {
      if (menu.hidden) return;
      if (e.key === 'Escape') {
        setOpen(false);
        button.focus();
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const step = e.key === 'ArrowDown' ? 1 : -1;
        const from = items.indexOf(document.activeElement);
        items[(from + step + items.length) % items.length].focus();
      }
    });

    // close on a click or a focus move outside the picker
    document.addEventListener('pointerdown', (e) => {
      if (!picker.contains(e.target)) setOpen(false);
    });
    picker.addEventListener('focusout', (e) => {
      if (e.relatedTarget && !picker.contains(e.relatedTarget)) setOpen(false);
    });

    markCurrent();
    setOpen(false);
    picker.append(button, menu);
  });
})();

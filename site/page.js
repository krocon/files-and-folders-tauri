// The moving parts of the landing page: the wordmark, the file manager to try out, the live
// rename and palette, the feature tour, the colour schemes and the keyboard. Without this file
// the page still says everything – pictures and texts are in index.html.
(() => {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js');

  const $ = (sel, from = document) => from.querySelector(sel);
  const $$ = (sel, from = document) => [...from.querySelectorAll(sel)];
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mac = /Mac|iPhone|iPad/.test(navigator.platform);
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

  /** An element with attributes, listeners (on…) and children; text is always text. */
  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
      else if (key === 'class') node.className = value;
      else if (value !== false && value != null) node.setAttribute(key, value);
    }
    node.append(...children.filter((c) => c != null));
    return node;
  }
  function icon(name) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', ICONS[name] ?? ICONS.file);
    path.setAttribute('fill-rule', 'evenodd');
    svg.append(path);
    return svg;
  }
  const ICONS = {
    up: 'M7 14V6H4l4.5-5L13 6h-3v8z',
    dir: 'M1 3h5l1.5 2H15v9H1z',
    file: 'M3 1h6l4 4v10H3zm1.4 1.4v11.2h7.2V6H8V2.4z',
    image: 'M1 2h14v12H1zm1.4 1.4v9.2h11.2V3.4zM3 12l3.2-4.4 2 2.4 2-3L13 12zM5 5h1.6v1.6H5z',
    video: 'M1 3h10v10H1zm11 3.6L15 4v8l-3-2.6z',
    action: 'M9 1 3 9h4l-1 6 7-9H8.500z',
  };
  const iconOf = (name) =>
    /\.(jpe?g|png|cr3|heic|webp)$/i.test(name)
      ? 'image'
      : /\.(mp4|mov|mkv)$/i.test(name)
        ? 'video'
        : 'file';

  /** Runs `change(isVisible)` whenever the element enters or leaves the window. */
  function whenSeen(node, change, options = { threshold: 0.25 }) {
    new IntersectionObserver((list) => change(list.at(-1).isIntersecting), options).observe(node);
  }

  /** A script of steps that waits while its scene is out of sight and stops for the visitor. */
  class Show {
    #run = 0;
    #seen = false;
    #wake = [];
    constructor(scene, script, { again = false } = {}) {
      this.script = script;
      this.playing = false;
      this.used = false;
      this.toggle = null;
      whenSeen(scene, (seen) => {
        this.#seen = seen;
        if (!seen) return;
        for (const go of this.#wake.splice(0)) go();
        if (!still.matches && !this.used && (again || !this.started)) this.play();
      });
    }
    bind(button) {
      this.toggle = button;
      if (!button) return;
      button.addEventListener('click', () => (this.playing ? this.stop() : this.play()));
      this.#label();
    }
    #label() {
      if (!this.toggle) return;
      $('[data-play]', this.toggle).hidden = this.playing;
      $('[data-stop]', this.toggle).hidden = !this.playing;
    }
    async play() {
      if (this.playing) return;
      const run = ++this.#run;
      this.playing = this.started = true;
      this.#label();
      const wait = async (ms) => {
        await new Promise((ok) => setTimeout(ok, ms));
        if (!this.#seen) await new Promise((ok) => this.#wake.push(ok));
        if (run !== this.#run) throw STOPPED;
      };
      try {
        await this.script(wait);
        this.stop();
      } catch (e) {
        if (e !== STOPPED) throw e;
      }
    }
    stop() {
      this.#run++;
      this.playing = false;
      this.#label();
    }
    /** The visitor took over: no more moves on its own. */
    leave() {
      this.used = true;
      if (this.playing) this.stop();
    }
  }
  const STOPPED = Symbol('stopped');

  // ---- wordmark: the letters of the text mode, one square per pixel ------------------------

  const GLYPHS = {
    F: '7f 33 31 34 3c 34 30 30 30 78',
    i: '18 18 00 38 18 18 18 18 18 3c',
    l: '38 18 18 18 18 18 18 18 18 3c',
    e: '00 00 00 3e 63 7f 60 60 63 3e',
    s: '00 00 00 3e 63 30 1c 06 63 3e',
    a: '00 00 00 3c 06 3e 66 66 66 3b',
    n: '00 00 00 6e 33 33 33 33 33 33',
    d: '0e 06 06 1e 36 66 66 66 66 3b',
    o: '00 00 00 3e 63 63 63 63 63 3e',
    r: '00 00 00 6e 3b 33 30 30 30 78',
    ' ': '00 00 00 00 00 00 00 00 00 00',
    _: '00 00 00 00 00 00 00 00 00 ff',
  };

  function wordmark(h1) {
    const canvas = el('canvas', { 'aria-hidden': 'true' });
    const label = el('span', { class: 'sr-only' }, 'Files and Folders');
    h1.replaceChildren(label, canvas);
    const ctx = canvas.getContext('2d');
    const RATIO = 1.28; // the pixels of the text mode were taller than wide
    let dots = [];
    let size = 1;
    let frame = 0;
    let start = 0;
    let cursor = null;
    const mouse = { x: -1e4, y: -1e4 };

    function layout() {
      const width = h1.clientWidth;
      if (!width) return;
      const lines = width < 720 ? ['Files and', 'Folders_'] : ['Files and Folders_'];
      const columns = Math.max(...lines.map((l) => l.length)) * 8 - 1;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = (width * dpr) / (columns + 0.5);
      const tall = size * RATIO;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.ceil((lines.length * 12.4 - 1.6) * tall);
      const old = dots;
      dots = [];
      cursor = null;
      lines.forEach((line, row) =>
        [...line].forEach((letter, n) =>
          GLYPHS[letter].split(' ').forEach((hex, y) => {
            const bits = parseInt(hex, 16);
            for (let x = 0; x < 8; x++) {
              if (!(bits & (0x80 >> x))) continue;
              const hx = (n * 8 + x - 0.5) * size;
              const hy = (row * 12.4 + y) * tall;
              if (letter === '_') {
                cursor ??= { x: hx, y: hy - 0.6 * tall, w: 0, h: 1.6 * tall };
                cursor.w = Math.min(hx + size, canvas.width) - cursor.x;
                continue;
              }
              const i = dots.length;
              // every square waits on the left and is copied over, column by column
              const from = old[i] ?? {
                x: -size * (4 + Math.random() * 60),
                y: hy + (Math.random() - 0.5) * tall * 5,
              };
              dots.push({
                hx,
                hy,
                x: from.x,
                y: from.y,
                sx: from.x,
                sy: from.y,
                vx: 0,
                vy: 0,
                delay: (n * 8 + x) * 6 + Math.random() * 160,
              });
            }
          }),
        ),
      );
    }
    function draw(now) {
      frame = 0;
      const t = still.matches ? 1e9 : now - start;
      const tall = size * RATIO;
      const w = Math.max(1, size * 0.92);
      const h = Math.max(1, tall * 0.94);
      const reach = size * 13;
      let busy = t < 2400;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const d of dots) {
        const p = clamp((t - d.delay) / 760, 0, 1);
        if (p < 1) {
          const k = 1 - (1 - p) ** 4;
          d.x = d.sx + (d.hx - d.sx) * k;
          d.y = d.sy + (d.hy - d.sy) * k;
        } else {
          const dx = d.x - mouse.x;
          const dy = d.y - mouse.y;
          const far = Math.hypot(dx, dy) || 1;
          if (far < reach && !still.matches) {
            const push = (1 - far / reach) ** 2 * size * 1.5;
            d.vx += (dx / far) * push;
            d.vy += (dy / far) * push;
          }
          d.vx = (d.vx + (d.hx - d.x) * 0.09) * 0.8;
          d.vy = (d.vy + (d.hy - d.y) * 0.09) * 0.8;
          d.x += d.vx;
          d.y += d.vy;
          if (Math.abs(d.vx) + Math.abs(d.vy) > 0.06 || Math.abs(d.hx - d.x) > 0.3) busy = true;
          else [d.x, d.y, d.vx, d.vy] = [d.hx, d.hy, 0, 0];
        }
      }
      ctx.fillStyle = '#000';
      for (const d of dots) ctx.fillRect(d.x + size * 0.62, d.y + size * 0.62, w, h);
      ctx.fillStyle = '#ffff54';
      for (const d of dots) ctx.fillRect(d.x, d.y, w, h);
      if (cursor && (still.matches || t > 1500) && blink) {
        ctx.fillStyle = '#54ffff';
        ctx.fillRect(cursor.x, cursor.y, cursor.w, cursor.h);
      }
      if (busy) ask();
    }
    const ask = () => (frame ||= requestAnimationFrame(draw));
    let blink = true;
    let seen = true;
    const move = (e) => {
      const box = canvas.getBoundingClientRect();
      const k = canvas.width / box.width;
      mouse.x = (e.clientX - box.left) * k;
      mouse.y = (e.clientY - box.top) * k;
      ask();
    };
    h1.addEventListener('pointermove', move);
    h1.addEventListener('pointerleave', () => {
      mouse.x = -1e4;
      ask();
    });
    whenSeen(canvas, (now) => (seen = now), { threshold: 0 });
    setInterval(() => {
      if (!seen || still.matches) return;
      blink = !blink;
      ask();
    }, 560);
    layout();
    start = performance.now() + 120;
    ask();
    let width = h1.clientWidth;
    new ResizeObserver(() => {
      if (h1.clientWidth === width) return;
      width = h1.clientWidth;
      dots = [];
      layout();
      for (const d of dots) [d.x, d.y, d.sx, d.sy] = [d.hx, d.hy, d.hx, d.hy];
      ask();
    }).observe(h1);
  }

  // ---- colour schemes -----------------------------------------------------------------------

  const THEMES = (window.FNF_THEMES?.list ?? []).map(([id, name, colours]) => {
    const names = window.FNF_THEMES.names.split(' ');
    const c = {};
    colours.split(' ').forEach((hex, i) => (c[names[i]] = hex === '-' ? 'transparent' : `#${hex}`));
    return { id, name, c };
  });
  const themeOf = (id) => THEMES.find((t) => t.id === id);
  function wear(node, theme) {
    for (const [name, value] of Object.entries(theme.c))
      node.style.setProperty(`--t-${name}`, value);
  }

  // ---- the file manager to try out ------------------------------------------------------------

  const HOME = '/home/marc';
  const PHOTOS = `${HOME}/Pictures/Italy 2026`;
  const CAMERA = '/media/marc/CAMERA/DCIM';
  const DEMO = {
    [CAMERA]: [
      ['IMG_4738.jpg', 3.3, '2026-09-03 18:45'],
      ['IMG_4740.jpg', 3.3, '2026-09-04 11:24'],
      ['IMG_4741.jpg', 3.4, '2026-09-04 15:50'],
      ['IMG_4752.jpg', 2.2, '2026-09-04 18:04'],
      ['IMG_4753.jpg', 5.3, '2026-09-05 11:46'],
      ['IMG_4760.jpg', 5.0, '2026-09-05 12:58'],
      ['IMG_4761.jpg', 2.1, '2026-09-05 14:21'],
      ['IMG_4768.jpg', 6.3, '2026-09-06 18:10'],
      ['IMG_4770.jpg', 4.2, '2026-09-06 17:16'],
      ['VID_4744.mp4', 96, '2026-09-05 19:41'],
      ['VID_4772.mp4', 184, '2026-09-06 19:22'],
    ],
    [PHOTOS]: [
      ['Edited', null, '2026-09-12 10:00'],
      ['Panorama', null, '2026-09-12 10:02'],
      ['Videos', null, '2026-09-12 10:05'],
      ['IMG_4711.jpg', 5.0, '2026-09-01 13:18'],
      ['IMG_4712.jpg', 3.0, '2026-09-01 14:09'],
      ['IMG_4715.jpg', 3.3, '2026-09-01 15:48'],
      ['route.gpx', 0.41, '2026-09-10 21:05'],
    ],
    [`${PHOTOS}/Edited`]: [['IMG_4712 edited.jpg', 2.1, '2026-09-12 09:40']],
    [`${PHOTOS}/Panorama`]: [
      ['Amalfi coast.jpg', 14, '2026-09-06 19:02'],
      ['Lake Garda.jpg', 9.8, '2026-09-10 17:48'],
    ],
    [`${PHOTOS}/Videos`]: [['Gondola.mp4', 212, '2026-09-03 16:20']],
    [`${HOME}/Downloads`]: [
      ['invoice_2025_03.pdf', 0.21, '2026-03-12 09:12'],
      ['ubuntu-26.04-live-server-amd64.iso', 3000, '2026-04-23 19:00'],
      ['Winter Songs.flac', 393, '2026-12-01 09:30'],
    ],
    [`${HOME}/Music`]: [['Field Notes.flac', 41, '2026-05-02 20:11']],
  };
  const parentOf = (path) => path.slice(0, path.lastIndexOf('/')) || '/';
  const lastOf = (path) => path.slice(path.lastIndexOf('/') + 1) || '/';
  const sizeText = (mb) =>
    mb === null
      ? '<DIR>'
      : mb >= 1000
        ? `${(mb / 1000).toFixed(1)} GB`
        : mb >= 1
          ? `${mb < 10 ? mb.toFixed(1) : Math.round(mb)} MB`
          : `${Math.round(mb * 1000)} KB`;
  const KEY_LABEL = {
    ArrowUp: '↑',
    ArrowDown: '↓',
    ArrowLeft: '←',
    ArrowRight: '→',
    ' ': 'Space',
    Escape: 'Esc',
  };

  class Commander {
    constructor(host, { rows = 13, theme = 'classic-norton', foot = true } = {}) {
      this.host = host;
      this.onUse = () => {};
      this.reset();
      this.inner = el('div', { class: 'cmd-in' });
      this.inner.style.setProperty('--rows', rows);
      const heads = [];
      const tabs = [];
      const bodies = [];
      const stats = [];
      this.view = [0, 1].map((side) => {
        const v = {
          path: el('div', { class: 'cmd-path' }),
          tabs: el('div', { class: 'cmd-tabs' }),
          list: el('div', { class: 'cmd-list' }),
          stat: el('div', { class: 'cmd-stat' }),
          rows: new Map(),
        };
        v.body = el(
          'div',
          { class: 'cmd-side' },
          el(
            'div',
            { class: 'row th' },
            el('span'),
            el('span', { class: 'n' }, 'Name'),
            el('span', { class: 'e' }, 'Ext'),
            el('span', { class: 's' }, 'Size'),
            el('span', { class: 'd' }, 'Modified'),
          ),
          v.list,
        );
        v.list.addEventListener('pointerdown', (e) => this.point(e, side));
        v.list.addEventListener('dblclick', () => this.press('Enter', true));
        heads.push(v.path);
        tabs.push(v.tabs);
        bodies.push(v.body);
        stats.push(v.stat);
        return v;
      });
      this.task = el('span', { class: 'cmd-task' }, el('i'), el('span', {}, 'Tasks'));
      this.buttons = new Map();
      const bar = el('div', { class: 'cmd-foot' });
      for (const [key, label] of [
        ['F5', 'Copy'],
        ['F6', 'Move'],
        ['F7', 'Create folder'],
        ['F8', 'Delete'],
      ]) {
        const button = el(
          'button',
          { type: 'button', tabindex: '-1', 'data-key': key, onclick: () => this.press(key, true) },
          el('b', {}, key),
          label,
        );
        this.buttons.set(key, button);
        bar.append(button);
      }
      bar.append(this.task);
      this.said = el('span', { class: 'sr-only', 'aria-live': 'polite' });
      this.inner.append(...heads, ...tabs, ...bodies, ...stats, ...(foot ? [bar] : []));
      host.classList.add('cmd');
      host.replaceChildren(this.inner, this.said);
      wear(this.inner, themeOf(theme));
      host.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey || !this.knows(e.key)) return;
        e.preventDefault();
        this.press(e.key, true);
      });
      this.render();
    }
    reset() {
      this.files = structuredClone(DEMO);
      this.act = 0;
      this.panes = [
        {
          path: CAMERA,
          cur: 0,
          marks: new Set(),
          hidden: new Set(),
          tabs: [`${HOME}/Downloads`, `${HOME}/Music`],
        },
        { path: PHOTOS, cur: 4, marks: new Set(), hidden: new Set(), tabs: [HOME] },
      ];
    }
    restart() {
      this.close?.(false);
      this.reset();
      for (const v of this.view) {
        v.rows.clear();
        v.list.replaceChildren();
      }
      this.render();
    }
    /** Folders first, then by name; folders known only by what lies in them are derived. */
    entries(path) {
      const own = (this.files[path] ??= []);
      const names = new Set(own.map((e) => e[0]));
      const under = path === '/' ? '/' : `${path}/`;
      for (const key of Object.keys(this.files)) {
        if (!key.startsWith(under) || key === path) continue;
        const name = key.slice(under.length).split('/')[0];
        if (name && !names.has(name)) {
          names.add(name);
          own.push([name, null, '2026-09-12 10:00']);
        }
      }
      const list = [...own].sort(
        (a, b) =>
          (a[1] === null ? 0 : 1) - (b[1] === null ? 0 : 1) ||
          a[0].localeCompare(b[0], 'en', { numeric: true }),
      );
      return path === '/' ? list : [['..', undefined, ''], ...list];
    }
    render() {
      this.panes.forEach((pane, side) => {
        const v = this.view[side];
        const list = this.entries(pane.path);
        pane.cur = clamp(pane.cur, 0, list.length - 1);
        const crumbs = pane.path.split('/').filter(Boolean);
        v.path.replaceChildren(
          `/ ${crumbs.slice(0, -1).join(' / ')}${crumbs.length > 1 ? ' / ' : ''}`,
          el('b', {}, crumbs.at(-1) ?? ''),
        );
        v.tabs.replaceChildren(
          el('span', { class: 'on' }, lastOf(pane.path)),
          ...pane.tabs.map((t) => el('span', {}, lastOf(t))),
        );
        v.tabs.classList.toggle('act', side === this.act);
        v.body.classList.toggle('act', side === this.act);
        const names = new Set(list.map((e) => e[0]));
        for (const [name, row] of v.rows) if (!names.has(name)) (row.remove(), v.rows.delete(name));
        list.forEach(([name, mb, date], i) => {
          let row = v.rows.get(name);
          if (!row) {
            const dot = name.lastIndexOf('.');
            row = el(
              'div',
              { class: `row${mb === null ? ' dir' : ''}` },
              icon(name === '..' ? 'up' : mb === null ? 'dir' : iconOf(name)),
              el('span', { class: 'n' }, name),
              el('span', { class: 'e' }, mb != null && dot > 0 ? name.slice(dot + 1) : ''),
              el('span', { class: 's' }, mb === undefined ? '' : sizeText(mb)),
              el('span', { class: 'd' }, date),
            );
            v.rows.set(name, row);
          }
          if (v.list.children[i] !== row) v.list.insertBefore(row, v.list.children[i] ?? null);
          row.classList.toggle('cur', i === pane.cur);
          row.classList.toggle('mark', pane.marks.has(name));
          row.style.visibility = pane.hidden.has(name) ? 'hidden' : '';
        });
        const row = v.list.children[pane.cur];
        if (row) {
          const h = row.offsetHeight;
          const top = pane.cur * h;
          if (top < v.list.scrollTop) v.list.scrollTop = top;
          else if (top + h > v.list.scrollTop + v.list.clientHeight)
            v.list.scrollTop = top + h - v.list.clientHeight;
        }
        const files = list.filter((e) => e[1] != null);
        const marked = files.filter((e) => pane.marks.has(e[0]));
        const sum = (l) => l.reduce((a, e) => a + e[1], 0);
        v.stat.textContent = `${marked.length ? sizeText(sum(marked)) : '0 B'} / ${sizeText(sum(files))}  in ${marked.length} / ${files.length} Files`;
      });
    }
    point(event, side) {
      const row = event.target.closest('.row');
      if (!row) return;
      this.onUse();
      const pane = this.panes[side];
      const index = [...row.parentNode.children].indexOf(row);
      const same = this.act === side && pane.cur === index;
      this.act = side;
      pane.cur = index;
      // a finger has no Space key: the second tap marks
      if ((event.pointerType === 'touch' && same) || event.shiftKey) this.mark(false);
      this.render();
    }
    knows(key) {
      if (this.close) return key === 'Enter' || key === 'Escape';
      return /^(Arrow(Up|Down|Left|Right)|Home|End|Insert|Enter| |F[5-8])$/.test(key);
    }
    mark(step = true) {
      const pane = this.panes[this.act];
      const name = this.entries(pane.path)[pane.cur]?.[0];
      if (name && name !== '..')
        pane.marks.has(name) ? pane.marks.delete(name) : pane.marks.add(name);
      if (step) pane.cur++;
    }
    show(key) {
      this.hud?.remove();
      this.hud = el(
        'div',
        { class: 'hud', 'aria-hidden': 'true' },
        el('i', {}, KEY_LABEL[key] ?? key),
      );
      this.inner.append(this.hud);
      const button = this.buttons.get(key);
      button?.classList.add('hit');
      setTimeout(() => button?.classList.remove('hit'), 420);
    }
    press(key, byHand = false) {
      if (byHand) this.onUse();
      this.show(key);
      if (this.close) {
        if (key === 'Enter' || key === 'Escape') this.close(key === 'Enter');
        return;
      }
      const pane = this.panes[this.act];
      const list = this.entries(pane.path);
      if (key === 'ArrowDown') pane.cur++;
      else if (key === 'ArrowUp') pane.cur--;
      else if (key === 'Home') pane.cur = 0;
      else if (key === 'End') pane.cur = list.length - 1;
      else if (key === 'ArrowLeft') this.act = 0;
      else if (key === 'ArrowRight') this.act = 1;
      else if (key === ' ' || key === 'Insert') this.mark();
      else if (key === 'Enter') this.open(list[pane.cur]);
      else if (key === 'F5') void this.transfer(false);
      else if (key === 'F6') void this.transfer(true);
      else if (key === 'F7') this.mkdir();
      else if (key === 'F8') void this.remove();
      this.render();
      if (byHand) {
        const now = this.panes[this.act];
        const name = this.entries(now.path)[now.cur]?.[0];
        this.said.textContent = `${name}${now.marks.has(name) ? ' *' : ''}`;
      }
    }
    open([name, mb]) {
      const pane = this.panes[this.act];
      if (mb != null) return;
      const from = lastOf(pane.path);
      pane.path =
        name === '..' ? parentOf(pane.path) : `${pane.path === '/' ? '' : pane.path}/${name}`;
      pane.marks.clear();
      pane.cur =
        name === '..'
          ? Math.max(
              0,
              this.entries(pane.path).findIndex((e) => e[0] === from),
            )
          : 0;
      this.view[this.act].rows.clear();
      this.view[this.act].list.replaceChildren();
    }
    ask(title, text, go) {
      return new Promise((answer) => {
        const box = el(
          'div',
          { class: 'cmd-box' },
          el('strong', {}, title),
          el('output', {}, text),
          el(
            'div',
            {},
            el(
              'button',
              {
                type: 'button',
                tabindex: '-1',
                onclick: () => (this.onUse(), this.close?.(false)),
              },
              el('b', {}, 'Esc'),
              'Cancel',
            ),
            el(
              'button',
              {
                type: 'button',
                tabindex: '-1',
                class: 'go',
                onclick: () => (this.onUse(), this.close?.(true)),
              },
              el('b', {}, 'Enter'),
              go,
            ),
          ),
        );
        this.close = (yes) => {
          this.close = null;
          box.remove();
          answer(yes);
        };
        this.inner.append(box);
        this.said.textContent = `${title}, ${text}`;
      });
    }
    chosen() {
      const pane = this.panes[this.act];
      const list = this.entries(pane.path).filter((e) => e[0] !== '..');
      const marked = list.filter((e) => pane.marks.has(e[0]));
      const under = this.entries(pane.path)[pane.cur];
      return marked.length ? marked : under && under[0] !== '..' ? [under] : [];
    }
    count(list) {
      return list.length === 1 ? list[0][0] : `${list.length} entries`;
    }
    async transfer(move) {
      const from = this.act;
      const to = 1 - from;
      const list = this.chosen();
      const source = this.panes[from];
      const target = this.panes[to];
      if (!list.length || source.path === target.path) return;
      const verb = move ? 'Move' : 'Copy';
      if (!(await this.ask(`${verb} ${this.count(list)}`, target.path, verb))) return;
      const starts = list.map((e) => this.view[from].rows.get(e[0])?.getBoundingClientRect());
      const taken = new Set(this.entries(target.path).map((e) => e[0]));
      const landed = list.map(([name, mb, date]) => {
        let free = name;
        for (let n = 2; taken.has(free); n++)
          free = name.replace(/(\.[^.]*)?$/, (ext) => ` (${n})${ext}`);
        taken.add(free);
        if (mb === null)
          this.files[`${target.path}/${free}`] = structuredClone(
            this.files[`${source.path}/${name}`] ?? [],
          );
        this.files[target.path].push([free, mb, date]);
        return free;
      });
      source.marks.clear();
      if (move) this.drop(source, list);
      landed.forEach((name) => target.hidden.add(name));
      target.cur = Math.max(
        0,
        this.entries(target.path).findIndex((e) => e[0] === landed[0]),
      );
      this.render();
      await this.fly(list, starts, landed, to, target);
    }
    drop(pane, list) {
      const names = new Set(list.map((e) => e[0]));
      this.files[pane.path] = this.files[pane.path].filter((e) => !names.has(e[0]));
      for (const name of names)
        for (const key of Object.keys(this.files))
          if (`${key}/`.startsWith(`${pane.path}/${name}/`)) delete this.files[key];
    }
    /** The files really cross the window: one label per file, in a bow, a little after another. */
    async fly(list, starts, landed, to, target) {
      const base = this.inner.getBoundingClientRect();
      const frame = this.view[to].list.getBoundingClientRect();
      const label = this.task.lastChild;
      const bar = this.task.firstChild;
      let done = 0;
      await Promise.all(
        landed.map(async (name, i) => {
          const row = this.view[to].rows.get(name);
          if (!still.matches && row && starts[i]) {
            const end = row.getBoundingClientRect();
            const x0 = starts[i].left - base.left + 24;
            const y0 = starts[i].top - base.top;
            const x1 = end.left - base.left + 24;
            const y1 = clamp(end.top, frame.top, frame.bottom - end.height) - base.top;
            const ghost = el('div', { class: 'ghost' }, list[i][0]);
            this.inner.append(ghost);
            const lift = 34 + 16 * (i % 3);
            const path = [0, 0.25, 0.5, 0.75, 1].map((k) => ({
              transform: `translate(${x0 + (x1 - x0) * k}px, ${y0 + (y1 - y0) * k - Math.sin(k * Math.PI) * lift}px) rotate(${Math.sin(k * Math.PI) * -3}deg)`,
            }));
            await ghost
              .animate(path, {
                duration: 780,
                delay: i * 130,
                easing: 'cubic-bezier(.45,.05,.3,1)',
                fill: 'both',
              })
              .finished.catch(() => {});
            ghost.remove();
          }
          target.hidden.delete(name);
          if (row) {
            row.style.visibility = '';
            row.classList.add('new');
            setTimeout(() => row.classList.remove('new'), 950);
          }
          done++;
          const percent = Math.round((done / landed.length) * 100);
          bar.style.setProperty('--p', done / landed.length);
          label.textContent = `Tasks ${percent} %`;
        }),
      );
      setTimeout(() => {
        bar.style.setProperty('--p', 0);
        label.textContent = 'Tasks';
      }, 1100);
    }
    mkdir() {
      const pane = this.panes[this.act];
      const names = new Set(this.entries(pane.path).map((e) => e[0]));
      let name = 'New folder';
      for (let n = 2; names.has(name); n++) name = `New folder ${n}`;
      this.files[pane.path].push([name, null, '2026-12-29 12:00']);
      this.files[`${pane.path}/${name}`] = [];
      pane.cur = this.entries(pane.path).findIndex((e) => e[0] === name);
      this.render();
      this.view[this.act].rows.get(name)?.classList.add('new');
    }
    async remove() {
      const side = this.act;
      const pane = this.panes[side];
      const list = this.chosen();
      if (!list.length || !(await this.ask(`Delete ${this.count(list)}`, 'To the trash', 'Delete')))
        return;
      if (!still.matches) {
        for (const [name] of list) this.view[side].rows.get(name)?.classList.add('gone');
        await new Promise((ok) => setTimeout(ok, 330));
      }
      this.drop(pane, list);
      pane.marks.clear();
      this.render();
    }
  }

  function hero() {
    const host = $('#demo');
    if (!host || !THEMES.length) return;
    const phone = window.matchMedia('(max-width: 720px)').matches;
    const cmd = new Commander(host, { rows: phone ? 9 : 13 });
    host.tabIndex = 0;
    host.setAttribute('role', 'application');
    const show = new Show(host, async (wait) => {
      cmd.restart();
      await wait(1700);
      for (const [key, ms] of [
        ['ArrowDown', 380],
        ['ArrowDown', 380],
        [' ', 340],
        [' ', 340],
        [' ', 520],
        ['ArrowDown', 420],
        [' ', 700],
        ['F5', 1250],
        ['Enter', 2500],
        ['ArrowRight', 700],
        ['Home', 420],
        ['ArrowDown', 420],
        ['ArrowDown', 420],
      ]) {
        cmd.press(key);
        await wait(ms);
      }
    });
    show.bind($('#demo-toggle'));
    cmd.onUse = () => show.leave();
  }

  // ---- rename: names change while the pattern is typed --------------------------------------

  const RENAME = [
    ['IMG_4738.jpg', '2026-09-03_18-45-00'],
    ['IMG_4740.jpg', '2026-09-04_11-24-00'],
    ['IMG_4741.jpg', '2026-09-04_15-50-00'],
    ['IMG_4752.jpg', '2026-09-04_18-04-00'],
    ['IMG_4753.jpg', '2026-09-05_11-46-00'],
    ['IMG_4760.jpg', '2026-09-05_12-58-00'],
    ['VID_4744.mp4', '2026-09-05_19-41-00'],
  ];
  function newName(pattern, [name, taken], index) {
    const dot = name.lastIndexOf('.');
    const part = { N: name.slice(0, dot), E: name.slice(dot + 1), P: 'Italy 2026' };
    const out = pattern.replace(
      /\[(?:([NEP])(?:(\d*)-(\d*))?|(C)|(=@taken))\]/g,
      (_, field, a, b, counter) =>
        field
          ? a === undefined
            ? part[field]
            : part[field].slice(Number(a) || 0, b ? Number(b) : undefined)
          : counter
            ? String(index + 1).padStart(4, '0')
            : taken,
    );
    return out.replace(/[/\\:*?"<>|]/g, '_').trim();
  }
  /** Letters settle from left to right; a newer text overtakes the running one. */
  function settle(node, text) {
    node.dataset.to = text;
    if (still.matches) {
      node.textContent = text;
      return;
    }
    const noise = '░▒▓█#=+<>/';
    const start = performance.now();
    const tick = (now) => {
      if (node.dataset.to !== text) return;
      const fixed = Math.floor((now - start) / 17);
      node.textContent =
        text.slice(0, fixed) +
        [...text.slice(fixed, fixed + 5)]
          .map(() => noise[(Math.random() * noise.length) | 0])
          .join('');
      if (fixed < text.length) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  /** Types into a field like a person: remove what is there, then letter by letter. */
  async function type(input, text, wait, changed) {
    while (input.value) {
      input.value = input.value.slice(0, -2);
      await wait(14);
    }
    for (const letter of text) {
      input.value += letter;
      changed();
      await wait(46);
    }
  }
  function rename() {
    const scene = $('#rename-live');
    if (!scene) return;
    const input = $('input', scene);
    const chips = $$('.chips button', scene);
    const body = $('tbody', scene);
    const cells = RENAME.map((file) => {
      const cell = el('td', {}, file[0]);
      body.append(el('tr', {}, el('td', {}, file[0]), cell));
      return cell;
    });
    let last = '';
    const update = () => {
      if (input.value === last) return;
      last = input.value;
      RENAME.forEach((file, i) => settle(cells[i], newName(input.value, file, i) || file[0]));
      for (const chip of chips)
        chip.setAttribute('aria-pressed', String(chip.textContent === input.value));
    };
    const show = new Show(scene, async (wait) => {
      await wait(500);
      for (const chip of chips) {
        await type(input, chip.textContent, wait, update);
        await wait(2600);
      }
      await type(input, chips[0].textContent, wait, update);
    });
    update();
    input.addEventListener('focus', () => show.leave());
    input.addEventListener('input', update);
    for (const chip of chips) {
      chip.addEventListener('click', () => {
        show.leave();
        input.value = chip.textContent;
        update();
      });
    }
  }

  // ---- palette -------------------------------------------------------------------------------

  const HITS = [
    ['file', 'invoice_2025_03.pdf', `${HOME}/Downloads`, 0.212, 2025],
    ['file', 'Invoice-0901 2025 hosting.pdf', `${HOME}/Documents/Invoices`, 0.096, 2025],
    ['file', 'invoice-template-2025.html', `${HOME}/Projects/website`, 0.012, 2025],
    ['file', 'Invoices 2025.xlsx', `${HOME}/Documents/Taxes 2025`, 0.048, 2026],
    ['file', 'Invoice-0815.pdf', `${HOME}/Documents/Taxes 2025`, 0.182, 2025],
    ['file', 'Boarding pass Naples.pdf', `${HOME}/Documents/Travel`, 0.31, 2026],
    ['file', 'House rules.pdf', `${HOME}/Documents`, 0.74, 2023],
    ['file', 'Gondola.mp4', `${PHOTOS}/Videos`, 212, 2026],
    ['file', 'VID_4772.mp4', PHOTOS, 184, 2026],
    ['file', 'Amalfi coast.jpg', `${PHOTOS}/Panorama`, 14, 2026],
    ['file', 'IMG_4753.jpg', PHOTOS, 5.3, 2026],
    ['file', 'ubuntu-26.04-live-server-amd64.iso', `${HOME}/Downloads`, 3000, 2026],
    ['file', 'Winter Songs.flac', `${HOME}/Downloads`, 393, 2026],
    ['file', 'docker-compose.yml', `${HOME}/Projects/website`, 0.002, 2026],
    ['file', 'README.md', `${HOME}/Projects/files-and-folders-tauri`, 0.047, 2026],
    ['file', 'LICENSE', `${HOME}/Projects/files-and-folders-tauri`, 0.001, 2026],
    ['dir', 'Italy 2026', `${HOME}/Pictures`],
    ['dir', 'Invoices', `${HOME}/Documents`],
    ['dir', 'Taxes 2025', `${HOME}/Documents`],
    ['dir', 'Downloads', HOME],
    ['dir', 'website', `${HOME}/Projects`],
    ['action', 'Copy…', '', 'F5', 'F5'],
    ['action', 'Move…', '', 'F6', 'F6'],
    ['action', 'Create folder…', '', 'F7', 'F7'],
    ['action', 'Connect to server…', '', 'Ctrl+K', '⌘K'],
    ['action', 'Disk usage', '', 'Ctrl+Shift+D', '⌘⇧D'],
    ['action', 'Multi rename…', '', 'Ctrl+M', '⌘F6'],
    ['action', 'Find duplicates…', '', 'Alt+Shift+F7', '⌥⇧F7'],
    ['action', 'Synchronise folders…', '', 'Ctrl+Shift+S', '⌘⇧S'],
    ['action', 'Terminal', '', 'Ctrl+J', '⌘J'],
    ['action', 'Flat view', '', 'Ctrl+B', '⌘B'],
    ['action', 'Image overview', '', 'Ctrl+Shift+I', '⌘⇧I'],
    ['action', 'Edit colours live…', '', '', ''],
  ];
  const UNIT = { k: 0.001, m: 1, g: 1000 };
  function search(query) {
    const words = [];
    const tests = [];
    for (const word of query.toLowerCase().split(/\s+/).filter(Boolean)) {
      const m = /^(?:(ext|in|modified):(.*)|size([<>])(\d+(?:\.\d+)?)([kmg]?))$/.exec(word);
      if (!m) words.push(word);
      else if (m[1] === 'ext')
        tests.push((h) => h[0] === 'file' && h[1].toLowerCase().endsWith(`.${m[2]}`));
      else if (m[1] === 'in')
        tests.push((h) => h[0] !== 'action' && h[2].toLowerCase().includes(m[2]));
      else if (m[1] === 'modified')
        tests.push((h) => h[0] === 'file' && String(h[4]).startsWith(m[2]));
      else
        tests.push(
          (h) =>
            h[0] === 'file' &&
            (m[3] === '>'
              ? h[3] > m[4] * (UNIT[m[5]] ?? 1e-6)
              : h[3] < m[4] * (UNIT[m[5]] ?? 1e-6)),
        );
    }
    const hits = HITS.filter(
      (h) =>
        words.every((w) => `${h[1]} ${h[2]}`.toLowerCase().includes(w)) && tests.every((t) => t(h)),
    );
    const rank = (h) =>
      words.length && words.every((w) => h[1].toLowerCase().includes(w)) ? 0 : 1;
    return { words, hits: hits.sort((a, b) => rank(a) - rank(b)) };
  }
  function marked(name, words) {
    const low = name.toLowerCase();
    const on = new Array(name.length).fill(false);
    for (const w of words)
      for (let at = low.indexOf(w); at >= 0; at = low.indexOf(w, at + 1))
        on.fill(true, at, at + w.length);
    const out = [];
    for (let i = 0; i < name.length;) {
      let end = i;
      while (end < name.length && on[end] === on[i]) end++;
      out.push(on[i] ? el('mark', {}, name.slice(i, end)) : name.slice(i, end));
      i = end;
    }
    return out;
  }
  function palette() {
    const scene = $('#palette-live');
    if (!scene) return;
    const input = $('input', scene);
    const list = $('ul', scene);
    const chips = $$('.chips button', scene);
    let cur = 0;
    let last = null;
    const update = () => {
      if (input.value !== last) cur = 0;
      last = input.value;
      const { words, hits } = search(input.value);
      const rows = [];
      let n = 0;
      for (const [kind, title, max] of [
        ['action', 'Actions', words.length ? 4 : 3],
        ['dir', 'Folders', 2],
        ['file', 'Files', 6],
      ]) {
        const all = hits.filter((h) => h[0] === kind);
        if (!all.length) continue;
        rows.push(
          el('li', { class: 'g' }, el('span', {}, title), el('span', {}, String(all.length))),
        );
        for (const h of all.slice(0, max)) {
          const right = kind === 'file' ? sizeText(h[3]) : kind === 'action' ? h[mac ? 4 : 3] : '';
          rows.push(
            el(
              'li',
              { class: `h${n++ === cur ? ' cur' : ''}` },
              icon(kind === 'file' ? iconOf(h[1]) : kind),
              el('span', {}, ...marked(h[1], words)),
              el('small', {}, h[2]),
              el('em', {}, right),
            ),
          );
        }
      }
      cur = clamp(cur, 0, Math.max(0, n - 1));
      list.replaceChildren(...rows);
      for (const chip of chips)
        chip.setAttribute('aria-pressed', String(chip.textContent === input.value));
    };
    const show = new Show(scene, async (wait) => {
      await wait(400);
      for (const chip of [...chips, chips[0]]) {
        await type(input, chip.textContent, wait, update);
        await wait(2300);
      }
    });
    update();
    input.addEventListener('focus', () => show.leave());
    input.addEventListener('input', update);
    input.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      cur = clamp(cur + (e.key === 'ArrowDown' ? 1 : -1), 0, $$('.h', list).length - 1);
      update();
    });
    for (const chip of chips) {
      chip.addEventListener('click', () => {
        show.leave();
        input.value = chip.textContent;
        update();
      });
    }
  }

  // ---- the tour ------------------------------------------------------------------------------

  function tour() {
    const section = $('.tour');
    const stage = $('.tour-stage', section);
    const list = $('.tour-list ul', section);
    const features = $$('.feature', section);
    const wide = window.matchMedia('(min-width: 1100px) and (min-height: 680px)');
    section.style.setProperty('--steps', features.length);
    const bar = el('li', { class: 'bar', role: 'presentation' });
    list.append(bar);
    const buttons = [];
    for (const chapter of $$('.chapter', section)) {
      // the clones keep data-i18n: the language switch reaches them like any other text
      const title = $('h3', chapter);
      list.append(
        el(
          'li',
          { class: 'group' },
          el('span', { 'data-i18n': title.dataset.i18n }, title.textContent),
        ),
      );
      for (const feature of $$('.feature', chapter)) {
        const name = $('h4', feature);
        const at = buttons.length;
        const button = el(
          'button',
          { type: 'button', 'data-i18n': name.dataset.i18n, onclick: () => go(at) },
          name.textContent,
        );
        buttons.push(button);
        list.append(el('li', {}, button));
      }
    }
    let now = -1;
    const step = () => window.innerHeight * 0.24;
    const top = () => section.getBoundingClientRect().top + window.scrollY;
    const go = (i, smooth = true) =>
      window.scrollTo({
        top: top() + (i + 0.5) * step(),
        behavior: smooth && !still.matches ? 'smooth' : 'instant',
      });
    function select(i) {
      const down = i > now;
      const moved = now >= 0;
      features[now]?.classList.remove('on', 'move');
      buttons[now]?.removeAttribute('aria-current');
      now = i;
      const feature = features[i];
      feature.style.setProperty('--from-top', down ? '100%' : '0');
      feature.style.setProperty('--from-bottom', down ? '0' : '100%');
      feature.style.setProperty('--dir', down ? 1 : -1);
      feature.classList.add('on');
      if (moved) feature.classList.add('move');
      buttons[i].setAttribute('aria-current', 'true');
      for (const next of features.slice(i, i + 3)) $('img', next).loading = 'eager';
      place();
    }
    function place() {
      const button = buttons[now];
      if (!button) return;
      const y =
        button.offsetTop +
        button.parentNode.offsetTop -
        (button.offsetParent === list ? button.parentNode.offsetTop : 0);
      bar.style.setProperty('--h', `${button.offsetHeight}px`);
      bar.style.transform = `translateY(${y}px)`;
      const room = list.parentNode.clientHeight;
      const over = Math.max(0, list.scrollHeight - room);
      list.style.transform = `translateY(${-clamp(y - room * 0.45, 0, over)}px)`;
    }
    function scroll() {
      if (!wide.matches) return;
      const at = clamp((window.scrollY - top()) / step(), 0, features.length - 0.001);
      const i = Math.floor(at);
      if (i !== now) select(i);
      // the picture is taller than its frame on wide screens: scrolling pans over it
      const pan = clamp((at - i) * 1.5 - 0.25, 0, 1);
      $('img', features[i]).style.objectPosition = `50% ${Math.round(pan * 1000) / 10}%`;
    }
    function jump(hash, smooth) {
      if (!wide.matches) return false;
      const i = features.findIndex((f) => `#${f.id}` === hash);
      if (i < 0) return false;
      go(i, smooth);
      return true;
    }
    document.addEventListener('click', (e) => {
      const link = e.target.closest?.('a[href^="#f-"]');
      if (link && jump(link.hash, true)) {
        e.preventDefault();
        window.history.replaceState(null, '', link.hash);
      }
    });
    list.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      const i = clamp(
        buttons.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1),
        0,
        buttons.length - 1,
      );
      e.preventDefault();
      buttons[i].focus({ preventScroll: true });
      go(i);
    });
    new ResizeObserver(() => (scroll(), place())).observe(stage);
    $('#site-lang-select')?.addEventListener('change', () => setTimeout(place));
    onScroll(scroll);
    if (location.hash.startsWith('#f-')) requestAnimationFrame(() => jump(location.hash, false));
  }

  // ---- colours ---------------------------------------------------------------------------------

  function colours() {
    const section = $('#colours');
    const host = $('#scheme-demo');
    if (!host || !THEMES.length) return;
    const name = $('.scheme', section);
    const wash = $('.wash', section);
    const cmd = new Commander(host, {
      rows: window.matchMedia('(max-width: 720px)').matches ? 7 : 11,
    });
    host.tabIndex = 0;
    host.setAttribute('role', 'application');
    cmd.act = 1;
    for (const n of ['IMG_4712.jpg', 'IMG_4715.jpg']) cmd.panes[1].marks.add(n);
    cmd.render();
    let now = themeOf('classic-norton');
    const buttons = THEMES.map((theme) => {
      const button = el('button', {
        type: 'button',
        'aria-label': theme.name,
        title: theme.name,
        'aria-pressed': 'false',
      });
      for (const [v, key] of [
        ['a', 'list'],
        ['b', 'on'],
        ['c', 'cursor'],
        ['d', 'list-text'],
      ])
        button.style.setProperty(`--${v}`, theme.c[key]);
      button.addEventListener('click', () => {
        show.leave();
        wearAll(theme, button);
      });
      return button;
    });
    $('.swatches', section).append(...buttons);
    function wearAll(theme, button) {
      if (theme === now) return;
      now = theme;
      buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(THEMES[i] === theme)));
      settle(name, theme.name);
      const at = button.getBoundingClientRect();
      const x = at.left + at.width / 2;
      const y = at.top + at.height / 2;
      const paint = () => {
        section.style.setProperty('--fg', theme.c.text);
        section.style.setProperty('--bg', theme.c.bg);
        root.style.setProperty('--scheme', theme.c.bg);
      };
      if (still.matches) {
        wear(cmd.inner, theme);
        paint();
        return;
      }
      const grow = (node) => {
        const box = node.getBoundingClientRect();
        const cx = x - box.left;
        const cy = y - box.top;
        const r = Math.hypot(Math.max(cx, box.width - cx), Math.max(cy, box.height - cy));
        return node.animate(
          { clipPath: [`circle(0 at ${cx}px ${cy}px)`, `circle(${r}px at ${cx}px ${cy}px)`] },
          { duration: 760, easing: 'cubic-bezier(.4,0,.2,1)' },
        );
      };
      wash.style.setProperty('--wash', theme.c.bg);
      wash.hidden = false;
      const running = grow(wash);
      setTimeout(() => section.style.setProperty('--fg', theme.c.text), 260);
      running.finished.then(
        () => {
          if (now !== theme) return;
          paint();
          wash.hidden = true;
        },
        () => {},
      );
      // the old window stays below while the new colours open up from the swatch
      const old = cmd.inner.cloneNode(true);
      old.classList.add('old-look');
      old.setAttribute('aria-hidden', 'true');
      $('.old-look', host)?.remove();
      host.prepend(old);
      wear(cmd.inner, theme);
      grow(cmd.inner).finished.then(
        () => old.remove(),
        () => old.remove(),
      );
    }
    const show = new Show(host, async (wait) => {
      await wait(1200);
      for (const id of [
        'matrix',
        'classic-paper',
        'mystico-c64',
        'amber',
        'solarized-light',
        'one-dark',
        'crimson',
        'classic-bitbucket',
        'rainglow-piggy',
        'classic-norton',
      ]) {
        const i = THEMES.findIndex((t) => t.id === id);
        wearAll(THEMES[i], buttons[i]);
        await wait(2100);
      }
    });
    show.bind($('#scheme-toggle'));
    cmd.onUse = () => show.leave();
    name.textContent = now.name;
    buttons[THEMES.indexOf(now)].setAttribute('aria-pressed', 'true');
  }

  // ---- keyboard ----------------------------------------------------------------------------------

  function keyboard() {
    const board = $('.board');
    const lines = $$('.cheat div');
    if (!board || !lines.length) return;
    const F = (...n) => n.map((i) => [`F${i}`, 4, `F${i}`]);
    const letters = (text) => [...text].map((l) => [l, 4, l]);
    const alt = mac ? '⌥' : 'Alt';
    const rows = [
      [
        ['Esc', 4, 'Esc'],
        ['', 4],
        ...F(1, 2, 3, 4),
        ['', 2],
        ...F(5, 6, 7, 8),
        ['', 2],
        ...F(9, 10, 11, 12),
      ],
      [...letters('`1234567890-='), ['⌫', 8, 'Backspace']],
      [['Tab', 6, 'Tab'], ...letters('QWERTYUIOP[]'), ['\\', 6, '\\']],
      [['Caps', 7, 'Caps'], ...letters("ASDFGHJKL;'"), ['Enter', 9, 'Enter']],
      [['Shift', 9, 'Shift'], ...letters('ZXCVBNM,./'), ['Shift', 11, 'ShiftR']],
      [
        ['Ctrl', 5, 'Ctrl'],
        [alt, 5, 'Alt'],
        [mac ? '⌘' : 'Win', 5, 'Meta'],
        ['Space', 22, 'Space'],
        [alt, 5, 'AltR'],
        ['Ctrl', 5, 'CtrlR'],
        ['', 1],
        ['←', 4, 'ArrowLeft'],
        ['↑', 4, 'ArrowUp'],
        ['→', 4, 'ArrowRight'],
      ],
    ];
    const keys = new Map();
    rows.forEach((row, r) =>
      row.forEach(([label, width, id]) => {
        const key = el('i', { class: `${r ? '' : 'f'}${id ? '' : ' gap'}` }, label);
        key.style.setProperty('--w', width);
        if (id) keys.set(id, key);
        board.append(key);
      }),
    );
    // which keys a line of the list uses, on the visitor's system
    const uses = lines.map((line) => {
      const all = $$('kbd', line).map((k) => k.textContent);
      const symbols = all.filter((t) => /[⌘⌥⇧^]/.test(t));
      const mine = symbols.length ? (mac ? symbols : all.filter((t) => !symbols.includes(t))) : all;
      return new Set(
        mine
          .flatMap((t) =>
            t.replace(/⌘/g, 'Meta+').replace(/⌥/g, 'Alt+').replace(/⇧/g, 'Shift+').split('+'),
          )
          .filter(Boolean),
      );
    });
    for (const set of uses) for (const id of set) keys.get(id)?.classList.add('use');
    let now = -1;
    const light = (i) => {
      if (i === now) return;
      now = i;
      lines.forEach((line, n) => line.classList.toggle('lit', n === i));
      for (const [id, key] of keys) key.classList.toggle('lit', !!uses[i]?.has(id));
    };
    const show = new Show(board.parentNode, async (wait) => {
      await wait(500);
      for (let i = 0; i < lines.length; i++) {
        light(i);
        await wait(1150);
      }
      light(0);
    });
    lines.forEach((line, i) =>
      line.addEventListener('pointerenter', () => (show.leave(), light(i))),
    );
    let near = false;
    whenSeen(board.parentNode, (seen) => (near = seen));
    window.addEventListener('keydown', (e) => {
      if (!near || e.target.closest?.('input, select, .cmd')) return;
      const id =
        { ' ': 'Space', Control: 'Ctrl', Escape: 'Esc' }[e.key] ??
        (e.key.length === 1 ? e.key.toUpperCase() : e.key);
      const down = new Set(
        [
          id,
          e.ctrlKey && 'Ctrl',
          e.altKey && 'Alt',
          e.shiftKey && 'Shift',
          e.metaKey && 'Meta',
        ].filter(Boolean),
      );
      const i = uses.findIndex((set) =>
        set.size === down.size
          ? [...set].every((k) => down.has(k))
          : down.size === 1 && set.has(id) && /^F\d/.test(id) && !set.has('Alt'),
      );
      show.leave();
      if (i >= 0) light(i);
      else {
        light(-1);
        for (const k of down) keys.get(k)?.classList.add('lit');
      }
    });
  }

  // ---- the server: the window comes up, commands can be copied -------------------------------------

  function server() {
    const frame = $('.browser');
    if (frame && !still.matches) {
      onScroll(() => {
        const top = frame.getBoundingClientRect().top;
        const k = clamp((window.innerHeight - top) / (window.innerHeight * 0.75), 0, 1);
        const e = 1 - (1 - k) ** 2;
        frame.style.transform = `perspective(1600px) rotateX(${(1 - e) * 22}deg) scale(${0.86 + 0.14 * e})`;
      });
    }
    for (const button of $$('.term button')) {
      button.addEventListener('click', async () => {
        const code = $('code', button.parentNode);
        try {
          await navigator.clipboard.writeText(code.textContent);
        } catch {
          // no clipboard (a page opened from disk): select it, the visitor copies
          const range = document.createRange();
          range.selectNodeContents(code);
          window.getSelection().removeAllRanges();
          window.getSelection().addRange(range);
          return;
        }
        button.classList.add('done');
        setTimeout(() => button.classList.remove('done'), 1800);
      });
    }
  }

  // ---- shared: one scroll listener, headings, the key bar -------------------------------------------

  const scrollers = [];
  const onScroll = (fn) => (scrollers.push(fn), fn());
  let asked = 0;
  const scrolled = () => {
    asked = 0;
    for (const fn of scrollers) fn();
  };
  const later = () => (asked ||= requestAnimationFrame(scrolled));
  window.addEventListener('scroll', later, { passive: true });
  window.addEventListener('resize', later);

  function headings() {
    let waiting = $$('.sweep');
    onScroll(() => {
      const line = window.innerHeight * 0.88;
      waiting = waiting.filter((h) => {
        const here = h.getBoundingClientRect().top < line;
        h.classList.toggle('in', here);
        return !here;
      });
    });
  }
  function keyBar() {
    const links = $$('.fkeys a[href^="#"]')
      .map((a) => [a, $(a.hash)])
      .filter(([, section]) => section);
    onScroll(() => {
      const line = window.innerHeight * 0.4;
      let on = null;
      for (const [a, section] of links)
        if (
          section.getBoundingClientRect().top <= line &&
          section.getBoundingClientRect().bottom > line
        )
          on = a;
      for (const [a] of links) {
        if (a === on) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      }
    });
  }

  wordmark($('h1'));
  for (const part of [hero, rename, tour, palette, server, colours, keyboard, headings, keyBar])
    part();
})();

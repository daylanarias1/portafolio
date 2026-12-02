/**
 * Interactividad del sitio. Todo el contenido ya viene en el HTML:
 * este archivo solo añade comportamiento.
 */
import { langColors } from '../data/content';

interface AppConfig {
  githubUser: string;
  formspreeId: string;
  email: string;
  city: string;
  timezone: string;
  locale: string;
  pLabels: readonly string[];
  t: Record<string, string>;
}

const cfg: AppConfig = JSON.parse(
  document.getElementById('app-config')?.textContent ?? '{}'
);

const esc = (v: unknown) =>
  String(v ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string
  );
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ───────── Pantalla de bienvenida ───────── */
(() => {
  const intro = document.getElementById('intro');
  if (!intro) return;
  if (!document.documentElement.classList.contains('intro-on')) {
    intro.remove();
    return;
  }
  const finish = () => {
    if (intro.classList.contains('done')) return;
    intro.classList.add('done');
    document.documentElement.classList.remove('intro-on');
    try { sessionStorage.setItem('introSeen', '1'); } catch (e) {}
    setTimeout(() => intro.remove(), 900);
  };
  setTimeout(finish, 2200);
  intro.addEventListener('click', finish);
  addEventListener('keydown', finish, { once: true });
})();

/* ───────── Reveal al hacer scroll ───────── */
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -50px 0px' }
);
document.querySelectorAll('.rv:not(.in)').forEach((el) => io.observe(el));

/* ───────── Barras del stack ───────── */
const skillsGrid = document.querySelector('.skills-grid');
if (skillsGrid) {
  new IntersectionObserver(
    (entries, obs) => {
      if (!entries[0].isIntersecting) return;
      obs.disconnect();
      requestAnimationFrame(() =>
        requestAnimationFrame(() =>
          document.querySelectorAll<HTMLElement>('.meter i').forEach((i) => {
            i.style.width = `${i.dataset.w}%`;
          })
        )
      );
    },
    { threshold: 0.2 }
  ).observe(skillsGrid);
}

/* ───────── Contadores ───────── */
const statsEl = document.querySelector('.stats');
if (statsEl) {
  new IntersectionObserver(
    (entries, obs) => {
      if (!entries[0].isIntersecting) return;
      obs.disconnect();
      if (reduceMotion) return;
      document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count);
        const sfx = el.dataset.suffix ?? '';
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / 1300);
          el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + sfx;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    },
    { threshold: 0.35 }
  ).observe(statsEl);
}

/* ───────── Barra de progreso, header y botón arriba ───────── */
const hdr = document.getElementById('hdr');
const progress = document.getElementById('progress');
const toTop = document.getElementById('toTop');
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  if (progress) progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  hdr?.classList.toggle('stuck', scrollY > 10);
  toTop?.classList.toggle('show', scrollY > 700);
}
addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
requestAnimationFrame(onScroll);
toTop?.addEventListener('click', () =>
  scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
);

/* ───────── Menú móvil ───────── */
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
menuBtn?.addEventListener('click', () => {
  const open = menu?.classList.toggle('open') ?? false;
  menuBtn.setAttribute('aria-expanded', String(open));
});
menu?.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    menu.classList.remove('open');
    menuBtn?.setAttribute('aria-expanded', 'false');
  })
);

/* ───────── Sección activa en el menú ───────── */
const navLinks = [...(menu?.querySelectorAll('a') ?? [])];
const sectionIO = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navLinks.forEach((a) =>
        a.setAttribute('aria-current', String(a.getAttribute('href') === `#${e.target.id}`))
      );
    });
  },
  { rootMargin: '-45% 0px -50% 0px' }
);
navLinks.forEach((a) => {
  const sel = a.getAttribute('href');
  if (sel?.startsWith('#')) {
    const s = document.querySelector(sel);
    if (s) sectionIO.observe(s);
  }
});

/* ───────── Proceso: panel fijo ───────── */
const iconEls = [...document.querySelectorAll('.p-icon')];
const barEls = [...document.querySelectorAll('.p-bar i')];
const pLabel = document.getElementById('pLabel');
const stepIO = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const i = Number((e.target as HTMLElement).dataset.i);
      document.querySelectorAll('.step').forEach((el, k) => el.classList.toggle('active', k === i));
      iconEls.forEach((el, k) => el.classList.toggle('on', k === i));
      barEls.forEach((el, k) => el.classList.toggle('on', k <= i));
      if (pLabel && cfg.pLabels?.[i]) pLabel.textContent = cfg.pLabels[i];
    });
  },
  { rootMargin: '-45% 0px -45% 0px' }
);
document.querySelectorAll('.step').forEach((el) => stepIO.observe(el));

/* ───────── Brillo que sigue el cursor ───────── */
document.addEventListener(
  'pointermove',
  (e) => {
    const el = (e.target as Element)?.closest?.('.glow') as HTMLElement | null;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  },
  { passive: true }
);

/* ───────── Reloj local ───────── */
const clock = document.getElementById('clock');
function tickClock() {
  if (!clock) return;
  const hora = new Intl.DateTimeFormat(cfg.locale, {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: cfg.timezone,
  }).format(new Date());
  clock.textContent = `${cfg.city} — ${hora} (GMT-6)`;
}
tickClock();
setInterval(tickClock, 30000);

/* ───────── GitHub en vivo ───────── */
interface Repo {
  name: string; html_url: string; description: string | null; language: string | null;
  stargazers_count: number; pushed_at: string; fork: boolean;
}
interface User { public_repos: number; followers: number }

function showGitHubError() {
  ['ghRepos', 'ghStars', 'ghFollowers'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = '—';
  });
  const note = document.getElementById('ghNote');
  if (note) note.textContent = cfg.t.ghFail;
}

function renderGitHub(user: User, repos: Repo[]) {
  const own = repos.filter((r) => !r.fork);
  const set = (id: string, v: string | number) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(v);
  };
  set('ghRepos', user.public_repos);
  set('ghStars', own.reduce((a, r) => a + r.stargazers_count, 0));
  set('ghFollowers', user.followers);

  const counts: Record<string, number> = {};
  own.forEach((r) => { if (r.language) counts[r.language] = (counts[r.language] ?? 0) + 1; });
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);

  const bar = document.getElementById('langBar');
  const legend = document.getElementById('langLegend');
  if (bar && total) {
    bar.innerHTML = top
      .map(([l, n]) => `<i style="width:${(n / total) * 100}%;background:${langColors[l] ?? '#8b8d98'}"></i>`)
      .join('');
  }
  if (legend && total) {
    legend.innerHTML = top
      .map(([l, n]) =>
        `<li><span class="sw" style="background:${langColors[l] ?? '#8b8d98'}"></span>${esc(l)}<span class="pct">${Math.round((n / total) * 100)}%</span></li>`
      )
      .join('');
  }

  const recent = [...own]
    .sort((a, b) => +new Date(b.pushed_at) - +new Date(a.pushed_at))
    .slice(0, 4);
  const fmt = new Intl.DateTimeFormat(cfg.locale, { day: 'numeric', month: 'short', year: 'numeric' });
  const list = document.getElementById('repoList');
  if (!list) return;
  list.innerHTML = recent.length
    ? recent
        .map(
          (r) => `
    <li>
      <a class="rname" href="${esc(r.html_url)}" target="_blank" rel="noopener">${esc(r.name)}
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 3h7v7M13 3 5 11M11 13H3V5"/></svg></a>
      <p>${esc(r.description || cfg.t.ghNoDesc)}</p>
      <div class="meta">
        ${r.language ? `<span>${esc(r.language)}</span>` : ''}
        <span>★ ${r.stargazers_count}</span>
        <span>${esc(cfg.t.ghUpdated)} ${fmt.format(new Date(r.pushed_at))}</span>
      </div>
    </li>`
        )
        .join('')
    : `<li><p>${esc(cfg.t.ghEmpty)}</p></li>`;
}

const ghSection = document.getElementById('github');
if (ghSection) {
  new IntersectionObserver(
    async (entries, obs) => {
      if (!entries[0].isIntersecting) return;
      obs.disconnect();
      try {
        const [u, r] = await Promise.all([
          fetch(`https://api.github.com/users/${cfg.githubUser}`),
          fetch(`https://api.github.com/users/${cfg.githubUser}/repos?per_page=100&sort=pushed`),
        ]);
        if (!u.ok || !r.ok) throw new Error('GitHub');
        renderGitHub(await u.json(), await r.json());
      } catch {
        showGitHubError();
      }
    },
    { rootMargin: '350px' }
  ).observe(ghSection);
}

/* ───────── Formulario ───────── */
const form = document.getElementById('contactForm') as HTMLFormElement | null;
const msg = document.getElementById('formMsg');
form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!msg) return;
  const d = Object.fromEntries(new FormData(form)) as Record<string, string>;

  if (!d.name || !d.email || !d.subject || !d.message) {
    msg.textContent = cfg.t.errEmpty;
    return;
  }
  if (!/^\S+@\S+\.\S+$/.test(d.email)) {
    msg.textContent = cfg.t.errEmail;
    return;
  }

  const btn = form.querySelector<HTMLButtonElement>('button[type=submit]');
  if (btn) btn.disabled = true;
  msg.textContent = cfg.t.sending;
  try {
    // Con formspreeId usa Formspree; si está vacío, FormSubmit (gratis, sin cuenta) envía a cfg.email.
    const data = new FormData(form);
    if (!cfg.formspreeId) {
      data.append('_subject', `Portafolio: ${d.subject}`);
      data.append('_template', 'table');
      data.append('_captcha', 'false');
    }
    const url = cfg.formspreeId
      ? `https://formspree.io/f/${cfg.formspreeId}`
      : `https://formsubmit.co/ajax/${cfg.email}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: data,
    });
    if (!res.ok) throw new Error(String(res.status));
    if (!cfg.formspreeId) {
      const json = await res.json().catch(() => ({}));
      if (String(json.success) !== 'true') throw new Error(json.message ?? 'formsubmit');
    }
    form.reset();
    msg.textContent = cfg.t.sent;
  } catch {
    msg.textContent = cfg.t.errSend;
  } finally {
    if (btn) btn.disabled = false;
  }
});

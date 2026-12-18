const { useState, useEffect, useRef } = React, h = React.createElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const GH = 'https://github.com/idbella-med';
const LI = 'https://linkedin.com/in/mohamed-idbellaali';
const MAIL = 'idbellaalim@gmail.com';

const P = [
  { k: 'Low-level networking', y: '2026', n: 'Webserv', c: 'C/C++', d: 'An HTTP server in C++ on top of TCP sockets, using non-blocking I/O and epoll to serve many clients at once. Includes request parsing, response generation, CGI execution, and cookie/session handling.', t: ['C++', 'epoll', 'HTTP', 'CGI'] },
  { k: 'Full-stack web platform', y: '2026 · In progress', n: 'WanderMatch', c: 'Web', d: 'A travel platform where users create and join trip groups. Laravel/PHP REST API with MySQL and a React (Vite) frontend, covering authentication, role-based permissions, trip membership, and organizations. Realtime with WebSockets in development, behind Nginx in Docker.', t: ['Laravel', 'React', 'MySQL', 'Docker'] },
  { k: 'DevOps / Infrastructure', y: '2026', n: 'Inception', c: 'DevOps', d: 'A multi-container infrastructure with Docker Compose: Nginx with TLS/SSL, WordPress, and MariaDB on a private Linux network, with persistent volumes for data.', t: ['Docker', 'Nginx', 'TLS', 'MariaDB'] },
  { k: 'Systems programming', y: '2025', n: 'Minishell', c: 'C/C++', d: 'A Unix shell in C with command parsing, pipes, redirections, environment variables, and signal handling, using fork and exec for process management.', t: ['C', 'Unix', 'fork/exec'] },
  { k: 'Graphics / Algorithms', y: '2025', n: 'cub3D', c: 'C/C++', d: 'A raycasting engine in C that renders a 3D view from a 2D map, with event handling, mathematical calculations, and memory management on Linux.', t: ['C', 'Raycasting', 'Linux'] }
];

const O = [['NetPractice', 'TCP/IP addressing and subnetting'], ['Philosophers', 'Threads, mutexes and concurrency'], ['pipex', 'Unix pipes and processes'], ['push_swap', 'Sorting with a limited instruction set'], ['Born2beroot', 'Linux server setup and hardening'], ['so_long', '2D game with a graphics library'], ['get_next_line', 'Reading a file line by line'], ['ft_printf', 'Reimplementing printf'], ['Libft', 'My own C standard library'], ['C++ Modules', 'Object-oriented C++ fundamentals']];
const SK = ['C', 'C++', 'Linux', 'Docker', 'Nginx', 'Laravel', 'React', 'MySQL', 'Git', 'epoll', 'TCP/IP', 'REST'];
const ACC = ['#C8F560', '#7DD3FC', '#F9A8D4', '#FDBA74'];

function Reveal({ delay = 0, children }) {
  const r = useRef(), [on, setOn] = useState(reduce);
  
  useEffect(() => { 
    if (on)
      return; 
    const io = new IntersectionObserver(([e]) => { 
      if (e.isIntersecting) { 
        setOn(true); io.disconnect() 
      } }, { threshold: .12 }); 
      io.observe(r.current); 
      return () => io.disconnect() }, [on]);

  return h('div', { ref: r, className: 'rv' + (on ? ' in' : ''), style: { transitionDelay: delay + 'ms' } }, children);
}

function Btn({ href, primary, small, children, ...rest }) {
  const r = useRef();
  const mv = e => { if (reduce) return; const b = r.current.getBoundingClientRect(); r.current.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * .25}px,${(e.clientY - b.top - b.height / 2) * .35}px)` };
  return h(href ? 'a' : 'button', { ref: r, href, className: 'btn' + (primary ? ' p' : '') + (small ? ' sm' : ''), onMouseMove: mv, onMouseLeave: () => r.current.style.transform = '', ...rest }, children);
}

function Card({ p }) {
  const r = useRef();
  const mv = e => { const el = r.current, b = el.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; el.style.setProperty('--mx', x + 'px'); el.style.setProperty('--my', y + 'px'); if (!reduce) el.style.transform = `perspective(900px) rotateX(${(y / b.height - .5) * -6}deg) rotateY(${(x / b.width - .5) * 6}deg) translateY(-4px)` };
  return h('article', { ref: r, className: 'card', onMouseMove: mv, onMouseLeave: () => r.current.style.transform = '' },
    h('svg', { className: 'arr', width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', 'aria-hidden': true }, h('path', { d: 'M7 17L17 7M8 7h9v9' })),
    h('div', { className: 'meta' }, h('span', null, p.k), h('span', null, p.y)),
    h('h3', null, p.n), h('p', null, p.d),
    h('div', { className: 'tags' }, p.t.map(t => h('span', { key: t, className: 'tag' }, t))));
}

function MoreCard({ href, label, title, text }) {
  const r = useRef();
  return h('a', { href, className: 'card more', ref: r, target: href.startsWith('http') ? '_blank' : undefined, rel: 'noopener' },
    h('span', { style: { fontSize: 14, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase' } }, label),
    h('div', { style: { display: 'flex', flexDirection: 'column', gap: 12 } }, h('h3', null, title), h('p', null, text)),
    h('svg', { width: 36, height: 36, viewBox: '0 0 24 24', fill: 'none', stroke: '#0B0B0C', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }, h('path', { d: 'M7 17L17 7M8 7h9v9' })));
}

function Typer({ words }) {
  const [s, setS] = useState(reduce ? words[0] : '');
  useEffect(() => {
    if (reduce) return; let i = 0, j = 0, del = false, t;
    const tick = () => {
      const w = words[i]; j += del ? -1 : 1; setS(w.slice(0, j)); let d = del ? 35 : 70;
      if (!del && j === w.length) { del = true; d = 1600 } else if (del && j === 0) { del = false; i = (i + 1) % words.length; d = 300 }
      t = setTimeout(tick, d)
    }; tick(); return () => clearTimeout(t)
  }, []);
  return h('span', null, s, h('span', { className: 'caret' }));
}


const PHOTO = './src/mohidbel3.JPG';
function Photo() {
  const r = useRef(), [bad, setBad] = useState(false);
  const mv = e => {
    if (reduce) return; const el = r.current, b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
    el.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
    el.style.setProperty('--px', (x * -24) + 'px'); el.style.setProperty('--py', (y * -24) + 'px')
  };
  return h('div', { className: 'photo-wrap' },
    h('div', { className: 'photo', ref: r, onMouseMove: mv, onMouseLeave: () => { r.current.style.transform = ''; r.current.style.setProperty('--px', '0px'); r.current.style.setProperty('--py', '0px') } },
      bad ? h('div', { className: 'ph' }, h('span', null, 'MI'), h('small', null, 'Add ' + PHOTO + ' next to index.html'))
        : h('img', { src: PHOTO, alt: 'Mohamed Idbellaali', onError: () => setBad(true), draggable: false }),
      h('div', { className: 'shine' })),
    h('span', { className: 'badge b1' }, 'C / C++'), h('span', { className: 'badge b2' }, 'Linux'), h('span', { className: 'badge b3' }, 'Docker'));
}

const L = s => [...s].map((c, i) => h('span', { key: i, className: 'ch' }, c));
const Logo = ({ size = 40 }) => h('span', { className: 'mk', style: size !== 40 ? { width: size, height: size, fontSize: 14, borderRadius: 10 } : null }, 'MI');

function Home() {
  return h(React.Fragment, null,
    h('section', { id: 'top', className: 'wrap hero' },
      h(Reveal, null, h('div', { style: { display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'flex-start' } },
        h('span', { className: 'pill' }, h('span', { className: 'pulse' }), 'Open to internships & junior roles'),
        h('h1', { className: 'big' }, L('Mohamed'), h('br'), L('Idbellaali')),
        h('h2', { className: 'role' }, h(Typer, { words: ['Student Engineer · C/C++ & Backend', 'I build HTTP servers.', 'I write Unix shells.', 'I ship Docker infrastructure.'] })),
        h('p', { style: { maxWidth: 520, color: 'var(--mut)', fontSize: 18 } }, 'Software development student at 1337 Coding School (42 Network) with hands-on experience in C/C++, Linux, networking, and REST APIs. I build HTTP servers, Unix shells, and Docker-based infrastructure.'),
        h('div', { className: 'row', style: { marginTop: 8 } }, h(Btn, { href: '#contact', primary: true }, 'Hire me'), h(Btn, { href: '#' }, 'Download CV')))),
      h(Reveal, { delay: 150 }, h(Photo))),
    h('div', { className: 'mq', 'aria-hidden': true }, h('div', { className: 'mt' }, [...SK, ...SK].map((s, i) => h('span', { key: i }, s)))),
    h('section', { id: 'about', className: 'band', style: { borderTop: 0 } }, h('div', { className: 'wrap sec' },
      h(Reveal, null, h('p', { className: 'eyebrow' }, 'About'), h('h2', { className: 't' }, 'Low-level curiosity, full-stack reach.')),
      h('div', { className: 'g2' },
        h(Reveal, null, h('div', { style: { display: 'flex', flexDirection: 'column', gap: 20 } },
          h('h3', { style: { fontSize: 22 } }, 'About me'),
          h('p', { style: { color: 'var(--mut)' } }, 'I’m a software development student based in Agadir, Morocco. My work sits close to the system: TCP sockets, non-blocking I/O with epoll, process management with fork and exec, and containerised infrastructure with Docker and Nginx.'),
          h('p', { style: { color: 'var(--mut)' } }, 'On the web side I build REST APIs with Laravel and MySQL, and React (Vite) frontends. I learn by building real projects, reviewing code with peers, and shipping.'),
          h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 10 } }, ['C', 'C++', 'Linux', 'Docker', 'Laravel', 'React', 'MySQL', 'Git'].map(s => h('span', { key: s, className: 'chip' }, s))))),
        h(Reveal, { delay: 120 }, h('div', { style: { display: 'flex', flexDirection: 'column', gap: 20 } },
          h('h3', { style: { fontSize: 22 } }, 'Education'),
          h('div', { className: 'edu' },
            h('span', { style: { color: 'var(--ac)', fontSize: 14, fontWeight: 600 } }, '2024 – Present'),
            h('h4', { style: { fontSize: 22 } }, '1337 Coding School · 42 Network'),
            h('span', { style: { color: 'var(--dim)', fontSize: 15 } }, 'Khouribga, Morocco · Software Development / Computer Science'),
            h('p', { style: { color: 'var(--mut)', fontSize: 15 } }, 'Project-based, peer-to-peer software engineering programme of the 42 Network, part of UM6P (Mohammed VI Polytechnic University). Learning is organised around hands-on projects in C/C++, Unix systems, networking, and web development.'))))))),
    h('section', { id: 'projects', className: 'wrap sec' },
      h(Reveal, null, h('p', { className: 'eyebrow' }, 'Projects'), h('h2', { className: 't' }, 'Selected work')),
      h('div', { className: 'g3' },
        P.slice(0, 3).map((p, i) => h(Reveal, { key: p.n, delay: i * 100 }, h(Card, { p }))),
        h(Reveal, { delay: 300 }, h(MoreCard, { href: '#all-projects', label: 'All projects', title: 'Show more projects', text: 'Minishell, cub3D, Philosophers, pipex, NetPractice and more.' })))),
    h('section', { id: 'contact', className: 'wrap', style: { paddingBottom: 96 } }, h(Reveal, null, h(Contact))));
}

function Contact() {
  const [ok, setOk] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(MAIL); setOk(true); setTimeout(() => setOk(false), 2000) } catch (e) { location.href = 'mailto:' + MAIL } };
  return h('div', { className: 'cta' },
    h('p', { className: 'eyebrow', style: { margin: 0 } }, 'Contact'),
    h('h2', null, 'Looking for a developer to join your team?'),
    h('p', { style: { color: 'var(--mut)', fontSize: 18, maxWidth: 560 } }, 'I’m available for internships and junior roles. Send me a message and I’ll get back to you.'),
    h('div', { className: 'row', style: { marginTop: 12 } },
      h(Btn, { href: 'mailto:' + MAIL, primary: true }, 'Hire me · Email'),
      h(Btn, { onClick: copy, 'aria-live': 'polite' }, ok ? 'Copied ✓' : 'Copy email'),
      h(Btn, { href: LI }, 'LinkedIn')),
    h('span', { style: { color: 'var(--dim)', fontSize: 15, marginTop: 8 } }, MAIL + ' · +212 657-370971 · Agadir, Morocco'));
}

function AllProjects() {
  const [f, setF] = useState('All'), cats = ['All', 'C/C++', 'Web', 'DevOps'];
  const list = P.filter(p => f === 'All' || p.c === f);
  return h(React.Fragment, null,
    h('section', { className: 'wrap', style: { padding: '64px 32px 40px', display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' } },
      h('a', { href: '#top', className: 'back' }, '← Back to home'),
      h('p', { className: 'eyebrow', style: { margin: 0 } }, 'Projects'),
      h('h1', { style: { fontSize: 'clamp(36px,6vw,56px)', lineHeight: 1.05, letterSpacing: '-.02em' } }, 'Everything I’ve built so far.'),
      h('p', { style: { maxWidth: 640, color: 'var(--mut)', fontSize: 18 } }, 'Projects from the 42 Network curriculum and my own builds, from raw sockets in C++ to full-stack web apps and containerised infrastructure.')),
    h('section', { className: 'wrap', style: { paddingBottom: 96 } },
      h('div', { className: 'filters', role: 'group', 'aria-label': 'Filter projects' }, cats.map(c => h('button', { key: c, className: 'f' + (f === c ? ' on' : ''), 'aria-pressed': f === c, onClick: () => setF(c) }, c))),
      h('div', { className: 'g3', style: { gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))' } },
        list.map((p, i) => h('div', { key: f + p.n, className: 'pop', style: { animationDelay: i * 70 + 'ms', display: 'flex', flexDirection: 'column' } }, h(Card, { p }))),
        h(MoreCard, { href: GH, label: 'GitHub', title: 'See the code', text: 'Browse the repositories on github.com/idbella-med.' }))),
    h('section', { className: 'band' }, h('div', { className: 'wrap', style: { padding: '80px 32px' } },
      h('p', { className: 'eyebrow' }, 'Also at 42'), h('h2', { className: 't', style: { fontSize: 36, marginBottom: 40 } }, 'Other 42 projects'),
      h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16 } },
        O.map(([n, t], i) => h(Reveal, { key: n, delay: (i % 4) * 60 }, h('div', { className: 'mini' }, h('h3', null, n), h('span', null, t))))))));
}

function App() {
  const isAll = () => location.hash === '#all-projects';
  const [all, setAll] = useState(isAll), [ac, setAc] = useState(ACC[0]), [pr, setPr] = useState(0), [act, setAct] = useState('');
  useEffect(() => { document.documentElement.style.setProperty('--ac', ac) }, [ac]);
  useEffect(() => { const on = () => setAll(isAll()); addEventListener('hashchange', on); return () => removeEventListener('hashchange', on) }, []);
  useEffect(() => {
    const id = location.hash.slice(1);
    if (all) { scrollTo(0, 0); return }
    const el = id && document.getElementById(id); if (el) requestAnimationFrame(() => el.scrollIntoView())
  }, [all]);
  useEffect(() => {
    const s = () => {
      const d = document.documentElement; setPr(scrollY / Math.max(1, d.scrollHeight - innerHeight) * 100);
      let a = '';['about', 'projects', 'contact'].forEach(i => { const e = document.getElementById(i); if (e && e.getBoundingClientRect().top < 220) a = i }); setAct(a)
    };
    s(); addEventListener('scroll', s, { passive: true }); return () => removeEventListener('scroll', s)
  }, [all]);
  const glow = useRef();
  useEffect(() => {
    if (reduce || !matchMedia('(hover:hover)').matches) { glow.current.style.display = 'none'; return }
    const m = e => { glow.current.style.transform = `translate(${e.clientX}px,${e.clientY}px)` }; addEventListener('pointermove', m); return () => removeEventListener('pointermove', m)
  }, []);
  return h(React.Fragment, null,
    h('div', { ref: glow, className: 'glow', 'aria-hidden': true }),
    h('header', null, h('div', { className: 'wrap hd' },
      h('a', { href: '#top', className: 'logo' }, h(Logo), 'Idbellaali'),
      h('nav', null,
        h('a', { className: 'l' + (all ? '' : !act ? ' on' : ''), href: '#top' }, 'Home'),
        !all && h('a', { className: 'l' + (act === 'about' ? ' on' : ''), href: '#about' }, 'About'),
        h('a', { className: 'l' + (all || act === 'projects' ? ' on' : ''), href: all ? '#all-projects' : '#projects' }, 'Projects'),
        h('a', { className: 'l' + (act === 'contact' ? ' on' : ''), href: '#contact' }, 'Contact'),
        h('div', { className: 'dots' }, ACC.map(c => h('button', { key: c, className: 'dot' + (c === ac ? ' on' : ''), style: { background: c }, 'aria-label': 'Accent ' + c, onClick: () => setAc(c) }))),
        h(Btn, { href: '#contact', primary: true, small: true }, 'Hire me'))),
      h('div', { className: 'bar', style: { width: pr + '%' } })),
    h('main', { key: all ? 'a' : 'h' }, all ? h(AllProjects) : h(Home)),
    h('footer', null, h('div', { className: 'wrap ft' },
      h('div', { style: { display: 'flex', alignItems: 'center', gap: 12 } }, h(Logo, { size: 32 }), '© 2026 Mohamed Idbellaali'),
      h('nav', null, h('a', { href: LI }, 'LinkedIn'), h('a', { href: GH }, 'GitHub'), h('a', { href: 'mailto:' + MAIL }, 'Email'), h('a', { href: 'tel:+212657370971' }, 'Phone')))));
}
ReactDOM.createRoot(document.getElementById('root')).render(h(App));

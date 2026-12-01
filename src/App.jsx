import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight, ArrowUp, ArrowUpRight, Brain, Briefcase, CalendarCheck, Check, GraduationCap,
  Lightbulb, Mail, MapPin, Menu, Palette, Phone, Puzzle, Search, Send, X,
} from 'lucide-react';
import { education, experience, profile, skills, stats } from './data.js';

const NAV = ['home', 'about', 'experience', 'skills', 'education', 'contact'];
const SKILL_ICONS = {
  problem: Puzzle, thinking: Brain, analysing: Search, ideation: Lightbulb,
  design: Palette, events: CalendarCheck,
};

function useActiveSection() {
  const [active, setActive] = useState('home');
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    NAV.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return active;
}

function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
      }),
      { threshold: 0.15 }
    );
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function Typewriter({ words }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    let delay = deleting ? 45 : 90;
    if (!deleting && text === word) delay = 1600;
    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === '') { setDeleting(false); setI((n) => n + 1); }
      else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, words]);
  return <span className="typed">{text}<span className="caret" aria-hidden>|</span></span>;
}

function GithubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function Socials() {
  const links = [
    profile.github && { href: profile.github, label: 'GitHub', Icon: GithubIcon },
    profile.linkedin && { href: profile.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
    profile.email && { href: `mailto:${profile.email}`, label: 'Email', Icon: () => <Mail size={20} /> },
  ].filter(Boolean);
  if (!links.length) return null;
  return (
    <div className="socials">
      {links.map(({ href, label, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon /></a>
      ))}
    </div>
  );
}

function Header() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav">
        <a href="#home" className="logo">Nirmal</a>
        <nav className={`links ${open ? 'open' : ''}`}>
          {NAV.map((id) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>
              {id[0].toUpperCase() + id.slice(1)}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-btn menu-btn" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const [showSkills, setShowSkills] = useState(false);
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="eyebrow">Hello, I'm</p>
          <h1>{profile.name}</h1>
          <h2><Typewriter words={profile.roles} /></h2>
          <p className="lead">{profile.intro}</p>
          <p className="meta"><MapPin size={16} /> {profile.location} · {profile.role}</p>
          <div className="cta">
            <a href="#contact" className="btn primary">Get in touch <ArrowRight size={18} /></a>
            <a href="#skills" className="btn ghost">View skills</a>
          </div>
          <Socials />
        </div>
        <div className="hero-photo-wrap">
          <div
            className={`hero-photo ${showSkills ? 'show' : ''}`}
            onClick={() => setShowSkills((v) => !v)}
          >
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
            />
            {skills.map((s, i) => {
              const Icon = SKILL_ICONS[s.key];
              return (
                <span key={s.key} className={`chip c${i}`} style={{ '--d': `${i * 60}ms` }} aria-hidden>
                  <Icon size={14} /> {s.title}
                </span>
              );
            })}
          </div>
          <p className="photo-hint">
            <span className="hint-hover">Hover over my photo to see what I do</span>
            <span className="hint-tap">Tap my photo to see what I do</span>
          </p>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about">
      <div className="container">
        <h2 className="section-title reveal">About <span>me</span></h2>
        <div className="about-grid">
          <div className="reveal">
            <p>
              I'm <strong>{profile.name}</strong>, a B.Tech CSE student at the{' '}
              <strong>Hindustan Institute of Technology and Science</strong>, Chennai.
            </p>
            <p>
              Problem solving drives me — in code and in life. I think deeply, analyse from every angle and
              turn that into fresh ideas as an <strong>Ideation Consultant</strong> and{' '}
              <strong>UI/UX Designer</strong> at{' '}
              <a className="inline-link" href="https://edoble.in" target="_blank" rel="noreferrer">Edoble</a>.
            </p>
            <p>
              I also freelance as a <strong>Website Developer and UI/UX Designer</strong>, turning client ideas
              into clean, usable websites — from first sketch to finished site.
            </p>
            <p>
              What sets me apart is <strong>new ideas and innovation</strong>. I question how things are usually
              done and find original solutions that actually work — I'm always the one asking{' '}
              <em>“what if we tried it differently?”</em>
            </p>
            <p>
              I love bringing people together through events, and I'm always ready to learn, collaborate and
              build things that matter.
            </p>
          </div>
          <div className="stats reveal">
            {stats.map((s) => (
              <div key={s.label} className="stat card">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <h2 className="section-title reveal">Work <span>experience</span></h2>
        <div className="timeline">
          {experience.map((e) => (
            <article key={e.company} className="card exp reveal">
              <div className="exp-head">
                <div className="skill-icon"><Briefcase size={24} /></div>
                <div className="exp-title">
                  <h3>{e.company}</h3>
                  {e.url && (
                    <a className="exp-link" href={e.url} target="_blank" rel="noreferrer">
                      {e.site} <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
                <span className="tag">{e.period}</span>
              </div>
              <div className="roles">
                {e.roles.map((r) => <span key={r} className="role">{r}</span>)}
              </div>
              <p>{e.summary}</p>
              <ul className="exp-points">
                {e.points.map((p) => <li key={p}><Check size={16} /> {p}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// Stacked cards: each card sticks a little lower than the one before it, so as you
// scroll they pile on top of each other. Cards underneath shrink and dim slightly.
function Skills() {
  const refs = useRef([]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const cards = refs.current.filter(Boolean);
      const progress = cards.map((card) => {
        const top = card.getBoundingClientRect().top;
        const stick = parseFloat(getComputedStyle(card).top);
        const h = card.offsetHeight;
        return Math.min(Math.max((stick + h - top) / h, 0), 1);
      });
      cards.forEach((card, i) => {
        let depth = 0;
        for (let j = i + 1; j < cards.length; j++) depth += progress[j];
        card.style.transform = `scale(${1 - depth * 0.04})`;
        card.style.filter = `brightness(${1 - Math.min(depth, 3) * 0.2})`;
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const total = String(skills.length).padStart(2, '0');
  return (
    <section id="skills">
      <div className="container">
        <h2 className="section-title reveal">My <span>skills</span></h2>
        <div className="stack">
          {skills.map((s, i) => {
            const Icon = SKILL_ICONS[s.key];
            return (
              <article key={s.key} ref={(el) => (refs.current[i] = el)} className="card skill" style={{ '--i': i }}>
                <div className="skill-top">
                  <span className="skill-num">{String(i + 1).padStart(2, '0')} <span>/ {total}</span></span>
                  <span className="tag">{s.tag}</span>
                </div>
                <div className="skill-body">
                  <div className="skill-icon"><Icon size={28} /></div>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                </div>
                <div className="bar-row reveal">
                  <div className="bar" aria-label={`${s.title} proficiency ${s.level}%`}>
                    <div style={{ '--w': `${s.level}%` }} />
                  </div>
                  <span className="pct">{s.level}%</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education">
      <div className="container">
        <h2 className="section-title reveal">Edu<span>cation</span></h2>
        <div className="timeline">
          {education.map((e) => (
            <div key={e.degree} className="card edu reveal">
              <div className="skill-icon"><GraduationCap size={24} /></div>
              <div>
                <span className="tag">{e.period}</span>
                <h3>{e.degree}</h3>
                <p className="school">{e.school}, {e.place}</p>
                <p>{e.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Contact form limits and anti-spam settings.
const LIMITS = { name: 80, email: 120, message: 2000 };
const COOLDOWN_MS = 30_000;
const MIN_FILL_MS = 3_000; // humans take longer than this to fill the form; bots don't
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;
// Remove control characters (and, for single-line fields, line breaks) from input.
const clean = (s, multiline = false) =>
  s.replace(multiline ? /[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, '').trim();

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const openedAt = useRef(Date.now());
  const lastSent = useRef(0);

  const update = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value.slice(0, LIMITS[name] ?? 200) });
  };

  const submit = (e) => {
    e.preventDefault();
    const now = Date.now();

    // Honeypot: the "website" field is hidden from people, so only bots fill it in.
    // Too-fast submissions are also treated as bots. Either way, quietly do nothing.
    if (form.website || now - openedAt.current < MIN_FILL_MS) {
      setStatus('Thanks! Your message is on its way.');
      return;
    }
    if (now - lastSent.current < COOLDOWN_MS) {
      setStatus('Please wait a few seconds before sending another message.');
      return;
    }

    const name = clean(form.name);
    const email = clean(form.email);
    const message = clean(form.message, true);

    const errs = {};
    if (!name) errs.name = 'Please enter your name';
    if (!EMAIL_RE.test(email)) errs.email = 'Please enter a valid email';
    if (message.length < 10) errs.message = 'Message should be at least 10 characters';
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    lastSent.current = now;
    window.location.href = `mailto:${encodeURIComponent(profile.email)}?subject=${subject}&body=${body}`;
    setStatus('Opening your email app… thanks for reaching out!');
    setForm({ name: '', email: '', message: '', website: '' });
  };

  return (
    <section id="contact">
      <div className="container">
        <h2 className="section-title reveal">Get in <span>touch</span></h2>
        <div className="contact-grid">
          <div className="reveal">
            <p className="lead">
              Have an idea, a problem to crack, an event to plan or just want to say hi? My inbox is open.
            </p>
            <p className="meta"><MapPin size={16} /> {profile.location}</p>
            {profile.email && <p className="meta"><Mail size={16} /> <a href={`mailto:${profile.email}`}>{profile.email}</a></p>}
            {profile.phone && <p className="meta"><Phone size={16} /> <a href={`tel:+91${profile.phone}`}>+91 {profile.phone}</a></p>}
            <Socials />
          </div>
          <form className="card form reveal" onSubmit={submit} noValidate>
            {['name', 'email'].map((f) => (
              <label key={f}>
                {f === 'name' ? 'Your name' : 'Your email'}
                <input
                  name={f}
                  type={f === 'email' ? 'email' : 'text'}
                  value={form[f]}
                  onChange={update}
                  maxLength={LIMITS[f]}
                  autoComplete={f}
                  required
                />
                {errors[f] && <small>{errors[f]}</small>}
              </label>
            ))}
            {/* Honeypot field: invisible to people, but bots fill it in. */}
            <label className="hp" aria-hidden="true">
              Website
              <input name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={update} />
            </label>
            <label>
              Message
              <textarea name="message" rows="5" value={form.message} onChange={update} maxLength={LIMITS.message} required />
              {errors.message && <small>{errors.message}</small>}
            </label>
            <button className="btn primary" type="submit">Send message <Send size={16} /></button>
            {status && <p className="status">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button className={`to-top ${show ? 'show' : ''}`} onClick={() => window.scrollTo({ top: 0 })} aria-label="Back to top">
      <ArrowUp size={20} />
    </button>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer>
        <div className="container">© {new Date().getFullYear()} {profile.name}. Built with React &amp; Vite.</div>
      </footer>
      <BackToTop />
    </>
  );
}

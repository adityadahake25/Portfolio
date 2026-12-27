import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Copy, Check } from 'lucide-react';
import { about, achievements, codingProfiles, education, experience, exploring, journey, mindset, profile, projects, skills, stats } from '../data/portfolio';
import Heading from '../components/Heading';
import Marquee from '../components/Marquee';
import ContactForm from '../components/ContactForm';

const ext = { target: '_blank', rel: 'noreferrer' };
const FIRST = 6;
let keepExpanded = false; // stays open when a visitor returns from a project page

export default function Home() {
  const [filter, setFilter] = useState('All');
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(keepExpanded);
  // Projects with screenshots come first, so cards in a row look alike.
  const matching = projects
    .filter((p) => filter === 'All' || p.tags.includes(filter))
    .sort((a, b) => Boolean(b.images) - Boolean(a.images));
  const shown = expanded ? matching : matching.slice(0, FIRST);

  const toggle = () => {
    keepExpanded = !expanded;
    setExpanded(!expanded);
    if (expanded) document.getElementById('work').scrollIntoView();
  };

  useEffect(() => { document.title = `${profile.name} | ${profile.role}`; }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { location.href = `mailto:${profile.email}`; }
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="badges">
              <span className="pill"><i className="dot" />Open to opportunities</span>
              <span className="place"><MapPin size={15} />{profile.location}</span>
            </div>
            <p className="hello">{profile.name}, {profile.role}</p>
            <h1>Building digital experiences that <span className="accent">matter.</span></h1>
            <p className="lead">{profile.intro}</p>
            <div className="actions">
              <Link to="/#work" className="btn btn-primary">View my work</Link>
              <a href={profile.resume} download className="btn btn-ghost"><Download size={16} />Resume</a>
              <div className="socials">
                <a className="icon-btn" href={profile.github} {...ext} aria-label="GitHub"><Github size={18} /></a>
                <a className="icon-btn" href={profile.linkedin} {...ext} aria-label="LinkedIn"><Linkedin size={18} /></a>
                <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
              </div>
            </div>
          </div>
          <figure className="portrait">
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="1024" height="1024" />
            <figcaption>
              {['Full-Stack', 'Java', 'MERN', 'Next.js', 'AI / LLM'].map((t) => <span key={t}>{t}</span>)}
            </figcaption>
          </figure>
        </div>
        <div className="container">
          <dl className="stats">
            {stats.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}
          </dl>
        </div>
      </section>

      <Marquee />

      <section id="about">
        <div className="container">
          <Heading label="About" title="A developer who" accent="builds." />
          <div className="split">
            <div className="prose">{about.map((p) => <p key={p}>{p}</p>)}</div>
            <ul className="mindset">{mindset.map((m) => <li key={m}>{m}</li>)}</ul>
          </div>
          <h3 className="sub">The road so far</h3>
          <ol className="timeline">
            {journey.map((j) => <li key={j.year}><strong>{j.year}</strong><p>{j.text}</p></li>)}
          </ol>
        </div>
      </section>

      <section id="skills">
        <div className="container">
          <Heading label="Skills" title="The stack I" accent="build with." note="Grouped by where each sits in a product: language, interface, service, data, AI and the fundamentals underneath." />
          <div className="grid cols-3">
            {skills.map((g) => (
              <div className="card" key={g.title}>
                <h3>{g.title}</h3>
                <ul className="chips">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work">
        <div className="container">
          <Heading label="Selected work" title="Projects that" accent="ship." />
          <div className="filters" role="group" aria-label="Filter projects">
            {['All', 'Full-stack', 'AI', 'Hardware', 'Frontend'].map((f) => (
              <button key={f} className={filter === f ? 'on' : ''} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <div className="projects" id="project-list">
            {shown.map((p) => (
              <article className="card project" key={p.slug}>
                {p.images && <img className="cover" src={p.images[0].src} alt="" loading="lazy" />}
                <div className="mini-top">
                  <h3><Link to={`/work/${p.slug}`} className="stretch">{p.name}</Link></h3>
                  <ArrowUpRight aria-hidden="true" />
                </div>
                <p className="kind">{p.kind}</p>
                <p className="summary">{p.summary}</p>
                <ul className="chips">{p.stack.slice(0, 6).map((s) => <li key={s}>{s}</li>)}</ul>
                {p.code && (
                  <a className="repo-link" href={p.code} {...ext} aria-label={`${p.name} code on GitHub`}><Github size={16} />GitHub</a>
                )}
              </article>
            ))}
          </div>
          <div className="work-actions">
            {matching.length > FIRST && (
              <button className="btn btn-primary" onClick={toggle} aria-expanded={expanded} aria-controls="project-list">
                {expanded ? 'Show fewer' : `View all ${matching.length} projects`}
              </button>
            )}
            <a className="btn btn-ghost" href={profile.github} {...ext}><Github size={16} />More on GitHub</a>
          </div>
        </div>
      </section>

      <section id="experience">
        <div className="container">
          <Heading label="Experience" title="Where I’ve" accent="worked." />
          <div className="grid cols-2">
            {experience.map((x) => (
              <article className="card" key={x.company}>
                <p className="period">{x.period}</p>
                <h3>{x.company}</h3>
                <p className="muted">{x.role}</p>
                <ul className="points">{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="education">
        <div className="container">
          <Heading label="Education" title="Always" accent="learning." />
          <div className="grid cols-3">
            {education.map((e) => (
              <article className="card" key={e.school}>
                <p className="period">{e.period}</p>
                <h3>{e.school}</h3>
                <p className="muted">{e.course}</p>
                {e.score && <p className="score">{e.score}</p>}
              </article>
            ))}
          </div>
          <h3 className="sub">Certifications and competitions</h3>
          <ul className="grid cols-2 awards">
            {achievements.map((a) => (
              <li className="card" key={a.title}><div><h4>{a.title}</h4><p>{a.by}</p></div><span className="tag">{a.type}</span></li>
            ))}
          </ul>
          <h3 className="sub">Currently exploring</h3>
          <ul className="chips big">{exploring.map((e) => <li key={e}>{e}</li>)}</ul>
        </div>
      </section>

      <section id="contact">
        <div className="container">
          <Heading label="Contact" title="Let’s build" accent="something." />
          <div className="contact-grid">
            <div className="card contact-info">
              <p>I’m looking for software and full-stack developer roles building fast, user-facing, AI-enabled products. Send a message and I’ll get back to you.</p>
              <ul>
                <li><Mail size={18} /><a href={`mailto:${profile.email}`}>{profile.email}</a>
                  <button className="icon-btn small" onClick={copy} aria-label="Copy email address">{copied ? <Check size={15} /> : <Copy size={15} />}</button></li>
                {codingProfiles.map((c) => (
                  <li key={c.label}>{c.label === 'LinkedIn' ? <Linkedin size={18} /> : <Github size={18} />}<a href={c.url} {...ext}>{c.label}</a></li>
                ))}
                <li><Download size={18} /><a href={profile.resume} download>Download resume</a></li>
              </ul>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

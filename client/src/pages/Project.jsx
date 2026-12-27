import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { profile, projects } from '../data/portfolio';
import Gallery from '../components/Gallery';

export default function Project() {
  const { slug } = useParams();
  const i = projects.findIndex((p) => p.slug === slug);
  const p = projects[i];

  useEffect(() => { document.title = `${p ? p.name : 'Not found'} | ${profile.name}`; }, [p]);

  if (!p) {
    return (
      <div className="container page">
        <h1>Project not found</h1>
        <Link to="/#work" className="btn btn-primary">See all projects</Link>
      </div>
    );
  }
  const next = projects[(i + 1) % projects.length];
  return (
    <article className="container page">
      <Link to="/#work" className="back"><ArrowLeft size={16} />All projects</Link>
      <h1>{p.name}</h1>
      <p className="kind">{p.kind}{p.type && `, ${p.type.toLowerCase()}`}</p>
      <p className="lead">{p.summary}</p>
      <div className="actions">
        {p.demo && <a className="btn btn-primary" href={p.demo} target="_blank" rel="noreferrer">Live demo<ArrowUpRight size={16} /></a>}
        {p.code && <a className="btn btn-ghost" href={p.code} target="_blank" rel="noreferrer"><Github size={16} />Source code</a>}
      </div>
      {p.images && <Gallery key={p.slug} images={p.images} name={p.name} />}
      {p.overview && <div className="prose overview">{p.overview.map((t) => <p key={t}>{t}</p>)}</div>}
      <div className="split detail">
        <div className="card">
          <h3>What I built</h3>
          <ul className="points">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
        <div className="card">
          <h3>Stack</h3>
          <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      </div>
      {(p.contribution || p.outcomes) && (
        <div className="split extra">
          {p.contribution && <div className="card"><h3>My contribution</h3><ul className="points">{p.contribution.map((t) => <li key={t}>{t}</li>)}</ul></div>}
          {p.outcomes && <div className="card"><h3>Outcomes</h3><ul className="points">{p.outcomes.map((t) => <li key={t}>{t}</li>)}</ul></div>}
        </div>
      )}
      {p.flow && (
        <div className="card extra">
          <h3>How it works</h3>
          <ol className="points">{p.flow.map((t) => <li key={t}>{t}</li>)}</ol>
          {p.formula && <p className="formula"><strong>{p.formula.text}</strong><br />{p.formula.note}</p>}
        </div>
      )}
      <Link to={`/work/${next.slug}`} className="card next">
        <span>Next project: <strong>{next.name}</strong></span><ArrowUpRight />
      </Link>
    </article>
  );
}

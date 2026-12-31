import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { projects } from './projects.js';
import './projects.css';

const filters = ['All', 'Websites', 'Apps'].map(label => ({
  label,
  items: label === 'All' ? projects : projects.filter(project => project.type === label),
}));

function VisitLink({ project }) {
  if (!project.url) return null;
  return (
    <a className="work-link" href={project.url} target="_blank" rel="noopener noreferrer"
      aria-label={`Visit ${project.name} website (opens in a new tab)`}>
      Visit site
      <svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="none"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 16 16 4M5 4h11v11" />
      </svg>
    </a>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState(filters[0]);
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const section = useRef(null);

  useLayoutEffect(() => {
    if (window.location.hash === '#projects') {
      section.current.scrollIntoView({ behavior: 'instant' });
    }
  }, []);

  useEffect(() => {
    if (selected) dialog.current.showModal();
  }, [selected]);

  return (
    <section ref={section} id="projects" className="sec work" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="work-head">
          <h2 id="projects-title">Our <span className="grad-text">projects</span></h2>
          <div className="work-filters" role="group" aria-label="Filter projects">
            {filters.map(option => (
              <button type="button" key={option.label} aria-pressed={filter === option}
                onClick={() => setFilter(option)} aria-controls="project-list">
                {option.label} <span>{option.items.length}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="work-grid" id="project-list">
          {filter.items.map(project => (
            <article key={project.name} className="work-card">
              <img className="work-preview" loading="lazy" decoding="async" alt=""
                width="1280" height="820" src={`/projects/${project.preview}`} />
              <div className="mono">{project.category}</div>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <div className="work-links">
                <button type="button" className="work-link" aria-haspopup="dialog"
                  aria-label={`View details for ${project.name}`} onClick={() => setSelected(project)}>
                  View details <span aria-hidden="true">→</span>
                </button>
                <VisitLink project={project} />
              </div>
            </article>
          ))}
        </div>

        <dialog className="work-dialog" ref={dialog} aria-labelledby="work-title"
          onClose={() => setSelected(null)}
          onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
          {selected && (
            <div>
              <button className="work-close" type="button" aria-label="Close project"
                onClick={() => dialog.current.close()}>
                <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="m4 4 12 12M16 4 4 16"/>
                </svg>
              </button>
              <img className="work-preview" width="1280" height="820" src={`/projects/${selected.preview}`}
                alt={`${selected.name} ${selected.url ? 'website preview' : 'workflow illustration'}`} />
              <div className="work-info">
                <div className="mono">{selected.category}</div>
                <h3 id="work-title">{selected.name}</h3>
                <p>{selected.details}</p>
                <div className="work-links">
                  <a className="btn btn--grad btn--sm" href="#contact"
                    onClick={() => dialog.current.close()}>Discuss a similar project</a>
                  <VisitLink project={selected} />
                </div>
              </div>
            </div>
          )}
        </dialog>
      </div>
    </section>
  );
}

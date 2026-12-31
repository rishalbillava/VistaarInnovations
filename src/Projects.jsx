import React, { useEffect, useRef, useState } from 'react';
import { projects } from './projects.js';
import './projects.css';

const filters = ['All', 'Websites', 'Apps'].map(label => ({
  label,
  items: label === 'All' ? projects : projects.filter(project => project.type === label),
}));

function Gallery({ project }) {
  const [index, setIndex] = useState(0);
  const images = [
    { src: '/projects/' + project.preview, alt: project.name + (project.photos ? ' website' : ' sample illustration') },
    ...(project.photos || []).map(photo => ({ src: '/gallery/' + photo.file, alt: photo.alt })),
  ];
  const image = images[index];
  const step = delta => setIndex(n => (n + delta + images.length) % images.length);
  return (
    <div className="gallery" role="group" aria-label="Project images"
      onKeyDown={e => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}>
      <img key={image.src} className="work-preview" width="1280" height="820" src={image.src} alt={image.alt} />
      {images.length > 1 && (
        <>
          <div className="thumbnails">
            {images.map((photo, i) => (
              <button key={photo.src} type="button" aria-label={photo.alt} aria-pressed={i === index} onClick={() => setIndex(i)}>
                <img width="92" height="58" alt="" src={photo.src} />
              </button>
            ))}
          </div>
          <div className="gallery-nav">
            <button aria-label="Previous image" onClick={() => step(-1)}>←</button>
            <span aria-live="polite">{index + 1} / {images.length}</span>
            <button aria-label="Next image" onClick={() => step(1)}>→</button>
          </div>
        </>
      )}
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState(filters[0]);
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);

  useEffect(() => {
    if (selected) {
      dialog.current.showModal();
      dialog.current.scrollTop = 0;
    }
  }, [selected]);

  return (
    <section id="projects" className="sec work" aria-labelledby="projects-title">
      <div className="wrap">
        <div className="work-head">
          <h2 id="projects-title">Our projects</h2>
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
          {filter.items.map(project => {
            const cover = project.photos?.[0];
            return (
              <article key={project.name} className="work-card">
                <img className="work-preview" loading="lazy" decoding="async" alt={cover?.alt || ''}
                  width="1280" height="820" src={cover ? '/gallery/' + cover.file : '/projects/' + project.preview} />
                <div className="mono">{project.category}</div>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <div className="work-links">
                  <button type="button" className="work-link" aria-haspopup="dialog"
                    aria-label={`View details for ${project.name}`} onClick={() => setSelected(project)}>
                    {cover ? `View gallery (${project.photos.length + 1})` : 'View details'} <span aria-hidden="true">→</span>
                  </button>
                </div>
              </article>
            );
          })}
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
              <Gallery project={selected} key={selected.name} />
              <div className="work-info">
                <div className="mono">{selected.category}</div>
                <h3 id="work-title">{selected.name}</h3>
                <p>{selected.details}</p>
                <a className="btn btn--blue btn--sm" href="#contact"
                  onClick={() => dialog.current.close()}>Discuss a similar project</a>
              </div>
            </div>
          )}
        </dialog>
      </div>
    </section>
  );
}

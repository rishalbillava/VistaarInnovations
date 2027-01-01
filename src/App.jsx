import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import '@fontsource-variable/dm-sans';
import '@fontsource/instrument-serif/latin-400-italic.css';
import './styles.css';
import Projects from './Projects.jsx';
import Laptop from './Laptop.jsx';
import { projects } from './projects.js';

const websites = projects.filter(project => project.type === 'Websites');
const sections = ['Projects', 'Services', 'Process', 'About'];
const services = [
  ['Websites & online stores', 'Show customers what you offer. We build mobile-friendly websites, searchable product catalogues and online stores with clear paths to enquire or buy.'],
  ['Custom apps & ERP', 'Bring orders, inventory and sales into one place. We build dashboards and applications around the tasks your team handles each day.'],
  ['AI & automation', 'We map out repetitive work, then build tools to sort enquiries, summarise documents or prepare reports for your team to review.'],
  ['Brand identity & design', 'We design logos, colour palettes and typography that work across your website, social posts, posters, banners and print materials.'],
  ['Digital marketing & video', 'We plan campaigns, create ads and edit videos for the channels your customers use. We can also produce AI-assisted visuals for product launches.'],
];

const stages = [
  ['Discovery', 'We talk through your audience, the problem you want to solve and what the project needs to deliver.'],
  ['Design', 'You review layouts and a working prototype, so we can refine the experience before development.'],
  ['Development', 'We build the site or app and test the important tasks on phones and desktops.'],
  ['Launch', 'We publish the finished work, hand over access and show you how to manage it.'],
];

function Arrow({ direction = 'up-right' }) {
  return (
    <svg className={`arrow ${direction}`} width="20" height="20" viewBox="0 0 24 24" fill="none"
      aria-hidden="true" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

function Brand() {
  return (
    <a href="#top" className="brand" aria-label="Vistaar Innovations home">
      <img src="/brand/vistaar-v.png" width="52" height="52" alt="" />
      <span>Vistaar<small>Innovations</small></span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return (
    <header className={`site-head${scrolled || open ? ' solid' : ''}`}
      onClick={e => { if (e.target.closest('a')) setOpen(false); }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={e => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          toggle.current.focus();
        }
      }}>
      <div className="wrap head-in">
        <Brand />
        <button className="menu-toggle" ref={toggle} type="button" aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
        <nav id="menu" className={`nav${open ? ' open' : ''}`} aria-label="Main">
          {sections.map(section => (
            <a href={section === 'About' ? '#approach' : '#' + section.toLowerCase()} key={section}>{section}</a>
          ))}
        </nav>
        <a href="#contact" className="btn head-cta">Start a project <Arrow /></a>
      </div>
    </header>
  );
}

function Showcase() {
  const [index, setIndex] = useState(0);
  const project = websites[index];
  const step = delta => setIndex(n => (n + delta + websites.length) % websites.length);
  return (
    <div className="showcase" role="region" aria-label="Featured websites" aria-roledescription="carousel">
      <Laptop project={project} />
      <div className="show-controls">
        <span className="show-position">{String(index + 1).padStart(2, '0')} <i>/</i> {String(websites.length).padStart(2, '0')}</span>
        <span className="featured-name" aria-live="polite" aria-atomic="true">{project.name}</span>
        <button aria-label="Previous website" onClick={() => step(-1)}><Arrow direction="left" /></button>
        <button aria-label="Next website" onClick={() => step(1)}><Arrow direction="right" /></button>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="intro">
      <div className="wrap hero-in">
        <div className="hero-copy">
          <p className="eyebrow">Digital design studio</p>
          <h1 id="intro">Websites, apps<br />&amp; <em>branding.</em></h1>
          <p className="lede">We build online stores, interactive catalogues and sales tools that fit the way you run your business.</p>
          <div className="hero-cta">
            <a className="btn btn--blue" href="#projects">View our projects <Arrow direction="down" /></a>
            <a href="#services">Our services <Arrow direction="down-right" /></a>
          </div>
        </div>
      </div>
      <Showcase />
    </section>
  );
}

function Services() {
  return (
    <section className="sec services" id="services">
      <div className="wrap split">
        <div>
          <p className="eyebrow">Services</p>
          <h2>What we do</h2>
        </div>
        <div className="services-list">
          {services.map(([title, text], i) => (
            <details name="services" key={title} open={i === 0}>
              <summary>{title}<span aria-hidden="true" /></summary>
              <p>{text}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Studio() {
  return (
    <>
      <section className="sec process" id="process">
        <div className="wrap">
          <p className="eyebrow">Process</p>
          <h2>How we work</h2>
          <ol className="stages">
            {stages.map(([title, text], i) => (
              <li key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <section id="approach" className="sec about">
        <div className="wrap split">
          <div><p className="eyebrow">About the studio</p><h2>Why Vistaar?</h2></div>
          <img className="studio-badge" src="/brand/vistaar-badge.webp" width="800" height="800"
            loading="lazy" decoding="async"
            alt="Vistaar Innovations. Ideas, solutions, a brighter tomorrow. Innovation without limits." />
          <div>
            <p>Vistaar means <em>expansion</em> in Sanskrit. We bring design, development and marketing together to help businesses reach more people.</p>
            <p>For a solar distributor, that can mean two different tools. Buyers need a simple way to compare panels. The sales team needs a dashboard to see which products move in each warehouse. You can explore both in our portfolio.</p>
            <a className="text-link" href="#projects">Explore the work <Arrow direction="up" /></a>
          </div>
        </div>
      </section>
    </>
  );
}

function Contact() {
  const [service, setService] = useState('a website');
  const [brief, setBrief] = useState('');
  const message = encodeURIComponent(`Hi Vistaar, I'm interested in ${service}.\n\n${brief.trim()}`);
  return (
    <section className="sec contact" id="contact">
      <div className="wrap split">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Let’s talk about<br /><em>your project.</em></h2>
          <address>
            <a href="mailto:info@vistaarinnovations.com">info@vistaarinnovations.com</a>
            <a href="tel:+919035141548">+91 90351 41548</a>
          </address>
        </div>
        <div className="brief">
          <label htmlFor="service">What do you need?</label>
          <select id="service" value={service} onChange={e => setService(e.target.value)}>
            <option value="a website">Website</option>
            <option value="an online store">Online store</option>
            <option value="a custom application or ERP">Custom application or ERP</option>
            <option value="AI and automation">AI and automation</option>
            <option value="brand identity and design">Brand identity and design</option>
            <option value="digital marketing and video">Digital marketing and video</option>
            <option value="discussing a new project">Something else</option>
          </select>
          <label htmlFor="brief">Tell us about your project</label>
          <textarea id="brief" rows="3" value={brief} onChange={e => setBrief(e.target.value)}
            placeholder="What do you want to build, and who is it for?" maxLength={800} />
          <div className="brief-links">
            <a className="btn btn--blue" href={`https://wa.me/919035141548?text=${message}`} rel="noopener noreferrer" target="_blank">Open WhatsApp <Arrow /></a>
            <a href={`mailto:info@vistaarinnovations.com?subject=Project%20enquiry&body=${message}`}>Use email <Arrow /></a>
          </div>
          <p>You can review your message before sending it.</p>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  useLayoutEffect(() => {
    // Account for fragment links opened before the React tree exists.
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <>
      <a className="skip" href="#projects">Skip to projects</a>
      <Header />
      <main id="top">
        <Hero />
        <Projects />
        <Services />
        <Studio />
        <Contact />
      </main>
      <footer>
        <div className="wrap foot-in">
          <Brand />
          <a href="https://www.instagram.com/vistaar_innovations/" target="_blank" rel="noopener noreferrer">Instagram <Arrow /></a>
          <a href="https://www.facebook.com/share/18gQjMZApY/" target="_blank" rel="noopener noreferrer">Facebook <Arrow /></a>
          <a href="#top">Back to top <Arrow direction="up" /></a>
        </div>
      </footer>
    </>
  );
}

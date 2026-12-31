import React, { useEffect } from 'react';
import './styles.css';
import Projects from './Projects.jsx';

function App() {
  useEffect(() => {
    const steps = Array.from(document.querySelectorAll('.step'));
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      steps.forEach((step) => step.classList.add('is-on'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = steps.indexOf(entry.target);
          window.setTimeout(() => entry.target.classList.add('is-on'), index * 110);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  return (
    <>
<header className="site-head">
  <div className="wrap head-in">
    <a className="brand" href="#top" aria-label="Vistaar Innovations, home">
      <svg width="34" height="30" viewBox="0 0 120 100" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="vg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0B1B36"/><stop offset="55%" stopColor="#1268E3"/><stop offset="100%" stopColor="#3E9BFF"/>
          </linearGradient>
          <linearGradient id="vg2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5FB0FF"/><stop offset="100%" stopColor="#1268E3"/>
          </linearGradient>
        </defs>
        <path d="M12 14 L30 14 L52 72 L74 14 L92 14 L60 92 L44 92 Z" fill="url(#vg)"/>
        <path d="M74 14 L92 14 L66 76 L58 54 Z" fill="url(#vg2)" opacity=".82"/>
        <path d="M94 6 L118 12 L99 28 Z" fill="#3E9BFF"/>
      </svg>
      <span>
        <span className="brand-name">VISTAAR</span>
        <span className="brand-sub">INNOVATIONS</span>
      </span>
    </a>
    <nav className="nav" aria-label="Primary">
      <a href="#services">Services</a>
      <a href="#projects">Projects</a>
      <a href="#process">Process</a>
      <a href="#approach">Approach</a>
      <a href="#contact">Contact</a>
    </nav>
    <a className="btn btn--grad btn--sm head-cta" href="#contact">Start a project</a>
  </div>
</header>

<main id="top">

  <section className="hero">
    <div className="wrap hero-in">
      <div>
        <div className="eyebrow"><span className="expand expand--sm" aria-hidden="true"></span><span className="mono">Ideas &middot; Solutions &middot; A Brighter Tomorrow</span></div>
        <h1>Digital solutions for a <span className="grad-text">bigger tomorrow</span></h1>
        <div className="expand hero-rule" aria-hidden="true"></div>
        <p className="lede">One team for everything your business needs to run and to be seen &mdash; websites and custom software, ERP and AI automation, marketing, design and brand. Built to work, not just to look good.</p>
        <p className="triad"><span>Innovate</span><span className="sep">|</span><span>Create</span><span className="sep">|</span><span>Transform</span></p>
        <div className="hero-cta">
          <a className="btn btn--grad" href="#contact">Tell us what you need</a>
          <a className="btn btn--line" href="#projects">View our projects</a>
        </div>
      </div>

      <aside className="etym" aria-label="The meaning of the name Vistaar">
        <span className="mono label">The name</span>
        <p className="deva">विस्तार</p>
        <p className="etym-row"><span className="etym-say">/ vis&middot;taar /</span><span className="etym-pos">noun, Sanskrit</span></p>
        <p className="etym-def"><b>Expanse. Scale. Reach.</b> The act of widening something until it covers more ground than it did before.</p>
        <p className="etym-note script">That&rsquo;s the whole brief &mdash; your vision, our innovation.</p>
      </aside>
    </div>
  </section>

  <div className="strip">
    <div className="wrap strip-in">
      <span className="mono"><b>Brands</b></span><span className="dot" aria-hidden="true"></span>
      <span className="mono"><b>Businesses</b></span><span className="dot" aria-hidden="true"></span>
      <span className="mono"><b>Better Futures</b></span><span className="dot" aria-hidden="true"></span>
      <span className="mono">Innovation Without Limits</span>
    </div>
  </div>

  <section id="services" className="sec">
    <div className="wrap">
      <div className="sec-head">
        <span className="mono">What we do</span>
        <h2>Nine services, two jobs</h2>
        <p>Everything we offer does one of two things: it builds the machinery your business runs on, or it puts your business in front of the people who should know about it. Most clients need some of both.</p>
      </div>

      <div className="svc-groups">
        <div className="svc-group">
          <header>
            <h3>Build &amp; Automate <span className="svc-count">01 &mdash; 04</span></h3>
            <p>The systems your business actually runs on.</p>
          </header>
          <ul className="svc-list">
            <li className="svc"><span className="svc-tick" aria-hidden="true"></span><div><h4>Website Development</h4><p>Modern, responsive and result-driven.</p></div></li>
            <li className="svc"><span className="svc-tick" aria-hidden="true"></span><div><h4>Custom Applications</h4><p>Tailored solutions for your business.</p></div></li>
            <li className="svc"><span className="svc-tick" aria-hidden="true"></span><div><h4>Customized ERP Solutions</h4><p>Streamline your operations.</p></div></li>
            <li className="svc"><span className="svc-tick" aria-hidden="true"></span><div><h4>AI Solutions &amp; Automation</h4><p>Work smarter with AI.</p></div></li>
          </ul>
        </div>

        <div className="svc-group">
          <header>
            <h3>Brand &amp; Grow <span className="svc-count">05 &mdash; 09</span></h3>
            <p>How the right people find you and remember you.</p>
          </header>
          <ul className="svc-list">
            <li className="svc"><span className="svc-tick" aria-hidden="true"></span><div><h4>Digital Marketing</h4><p>Reach. Engage. Grow.</p></div></li>
            <li className="svc"><span className="svc-tick" aria-hidden="true"></span><div><h4>Graphic &amp; Poster Design</h4><p>Creative designs that speak.</p></div></li>
            <li className="svc"><span className="svc-tick" aria-hidden="true"></span><div><h4>Video Editing &amp; AI Video Creation</h4><p>Bring your ideas to life.</p></div></li>
            <li className="svc"><span className="svc-tick" aria-hidden="true"></span><div><h4>Print &amp; Banner Designs</h4><p>Design. Print. Impress.</p></div></li>
            <li className="svc"><span className="svc-tick" aria-hidden="true"></span><div><h4>Business Branding</h4><p>Build a stronger identity.</p></div></li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <Projects />

  <section id="process" className="sec sec--tint">
    <div className="wrap">
      <div className="sec-head">
        <span className="mono">How we work</span>
        <h2>Plan. Create. Execute. Grow.</h2>
        <p>Four stages, in order, every time. You always know which one you are in and what comes next.</p>
      </div>
      <div className="flow">
        <div className="step"><span className="step-n">Stage 01</span><h3>Plan</h3><p>We learn the business before we open a design file. Goals, customers, budget, and what is already working.</p></div>
        <div className="step"><span className="step-n">Stage 02</span><h3>Create</h3><p>Concepts, copy and design you can react to &mdash; while changes are still cheap to make.</p></div>
        <div className="step"><span className="step-n">Stage 03</span><h3>Execute</h3><p>Build, test and launch. Handover includes everything you need to run it yourself.</p></div>
        <div className="step"><span className="step-n">Stage 04</span><h3>Grow</h3><p>Measure what happened, then improve it. A launch is a starting point, not a finish line.</p></div>
      </div>
    </div>
  </section>

  <section id="approach" className="sec">
    <div className="wrap">
      <div className="sec-head">
        <span className="mono">Why Vistaar</span>
        <h2>Turning ideas into reality</h2>
        <p>Most businesses end up juggling a web developer, a designer, a video editor and a marketing agency who never speak to each other. We are all of those under one roof.</p>
      </div>
      <div className="why">
        <div className="why-item"><h3>One team, one thread</h3><p>Your website, your ERP, your ads and your brand built by people in the same conversation &mdash; so they look and behave like one company.</p></div>
        <div className="why-item"><h3>Built to be handed over</h3><p>You own what we make. No hostage logins, no black boxes, and no invoice to change a phone number on your own site.</p></div>
        <div className="why-item"><h3>Plain answers</h3><p>Timelines and costs in language you can act on. If something is a bad idea for your business, we say so before you pay for it.</p></div>
      </div>
    </div>
  </section>

  <section id="contact" className="sec contact">
    <div className="wrap">
      <div className="sec-head">
        <span className="mono">Get in touch</span>
        <h2>Let&rsquo;s build a brighter tomorrow together</h2>
        <p>Tell us what you are trying to do. If we are the right fit we will say so, and if we are not we will tell you that too.</p>
      </div>

      <div className="contact-grid">
        <div className="reach">
          <a href="tel:+919035141548">
            <span className="reach-ic" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span>
            <span><span className="reach-k">Call</span><span className="reach-v">9035141548</span></span>
          </a>
          <a href="https://wa.me/919035141548" target="_blank" rel="noopener noreferrer">
            <span className="reach-ic" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35zM12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.13h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.37c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.22-8.24 8.22z"/></svg></span>
            <span><span className="reach-k">WhatsApp</span><span className="reach-v">Message us</span></span>
          </a>
          <a href="mailto:info@vistaarinnovations.com?subject=Project%20enquiry">
            <span className="reach-ic" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg></span>
            <span><span className="reach-k">Email</span><span className="reach-v">info@vistaarinnovations.com</span></span>
          </a>

          <div className="socials">
            <a className="soc" href="https://www.instagram.com/vistaar_innovations?stkn=NXJ5ZXkzOHJ3NzA3&amp;utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Vistaar Innovations on Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r="1.15" fill="currentColor" stroke="none"/></svg></a>
            <a className="soc" href="https://www.facebook.com/share/18gQjMZApY/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Vistaar Innovations on Facebook"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-8h2.75l.41-3h-3.16V8.09c0-.87.25-1.46 1.5-1.46H16.6V3.95c-.28-.04-1.24-.12-2.36-.12-2.34 0-3.94 1.39-3.94 3.94V10H7.65v3h2.65v8h3.2z"/></svg></a>
            <span className="soc" role="img" aria-label="Vistaar Innovations on YouTube"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23 12s0-3.8-.48-5.62a2.9 2.9 0 0 0-2.04-2.05C18.66 3.85 12 3.85 12 3.85s-6.66 0-8.48.48A2.9 2.9 0 0 0 1.48 6.4C1 8.2 1 12 1 12s0 3.8.48 5.62a2.9 2.9 0 0 0 2.04 2.05c1.82.48 8.48.48 8.48.48s6.66 0 8.48-.48a2.9 2.9 0 0 0 2.04-2.05C23 15.8 23 12 23 12zM9.86 15.42V8.58L15.55 12l-5.69 3.42z"/></svg></span>
          </div>
        </div>

        <div className="cbox">
          <h3>Start a project</h3>
          <p>Send a line about your business and what you would like built. Helpful to include: what you do, what is not working right now, and roughly when you need it live.</p>
          <p>We reply to every genuine enquiry.</p>
          <a className="btn btn--grad" href="mailto:info@vistaarinnovations.com?subject=Project%20enquiry&amp;body=Business%3A%20%0AWhat%20we%20need%3A%20%0ATimeline%3A%20">Email us your brief</a>
          <a className="btn btn--ghost" href="https://wa.me/919035141548" target="_blank" rel="noopener noreferrer">Or message on WhatsApp</a>
          <span className="script">Ideas today, a better tomorrow.</span>
        </div>
      </div>
    </div>
  </section>
</main>

<footer className="foot">
  <div className="wrap foot-in">
    <span className="mono">Vistaar Innovations &middot; Ideas &middot; Solutions &middot; A Brighter Tomorrow</span>
    <span className="script">Innovation without limits</span>
  </div>
</footer>
    </>
  );
}

export default App;

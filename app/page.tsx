import { VideoMotionGuard } from "./VideoMotionGuard";

const films = [
  {
    number: "01",
    title: "Event Horizon",
    medium: "Generative moving image",
    duration: "03:42 / loop",
    source:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_053923_22c0a6a5-313c-474c-85ff-3b50d25e944a.mp4",
  },
  {
    number: "02",
    title: "Silent Orbit",
    medium: "Digital film study",
    duration: "04:16 / loop",
    source:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_054411_511c1b7a-fb2f-42ef-bf6c-32c0b1a06e79.mp4",
  },
  {
    number: "03",
    title: "Memory of Light",
    medium: "Light and sound field",
    duration: "02:58 / loop",
    source:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055427_ac7035b5-9f3b-4289-86fc-941b2432317d.mp4",
  },
];

const navItems = [
  ["Index", "#index"],
  ["About", "#about"],
  ["Works", "#works"],
  ["Field notes", "#field-notes"],
  ["Contact", "#contact"],
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function OrbitIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="2.4" />
      <ellipse cx="12" cy="12" rx="9" ry="4.2" transform="rotate(-28 12 12)" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="m10 8 6 4-6 4Z" />
    </svg>
  );
}

function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`social-links ${className}`} aria-label="Project links">
      <a href="mailto:studio@orbis.art" aria-label="Email Orbis studio">
        <MailIcon />
      </a>
      <a href="#works" aria-label="Explore the Orbis works">
        <OrbitIcon />
      </a>
      <a href="#contact" aria-label="Enter the Orbis archive">
        <PlayIcon />
      </a>
    </div>
  );
}

export default function Home() {
  return (
    <main id="main-content">
      <a className="skip-link" href="#index">Skip to the artwork</a>
      <VideoMotionGuard />
      <div className="texture" aria-hidden="true" />

      <section id="index" className="hero video-section" aria-labelledby="hero-title">
        <video
          className="section-video"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_045634_e1c98c76-1265-4f5c-882a-4276f2080894.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="video-shade" aria-hidden="true" />
        <div className="shell hero-shell">
          <header className="site-header">
            <a className="wordmark" href="#index" aria-label="Orbis, back to the beginning">
              Orbis<span>/Art</span>
            </a>

            <nav className="desktop-nav liquid-glass" aria-label="Primary navigation">
              {navItems.map(([label, href]) => (
                <a href={href} key={label}>
                  {label}
                </a>
              ))}
            </nav>

            <details className="mobile-nav liquid-glass">
              <summary aria-label="Open navigation">
                <span />
                <span />
              </summary>
              <nav aria-label="Mobile navigation">
                {navItems.map(([label, href]) => (
                  <a href={href} key={label}>
                    {label}
                  </a>
                ))}
              </nav>
            </details>
          </header>

          <div className="hero-copy">
            <p className="eyebrow">Moving image · Light · Spatial research</p>
            <div className="hero-title-wrap">
              <h1 id="hero-title">
                Beyond earth
                <br />
                and <span>(its)</span> familiar boundaries
              </h1>
              <span className="script hero-script">Art in orbit</span>
            </div>
            <p className="hero-intro">
              An evolving digital artwork observing distance, matter, and the quiet between signals.
            </p>
          </div>

          <SocialLinks className="hero-social desktop-social" />
          <SocialLinks className="hero-social mobile-social" />

          <a className="scroll-cue" href="#about">
            <span>Descend</span>
            <i aria-hidden="true" />
          </a>
        </div>
      </section>

      <section id="about" className="about video-section" aria-labelledby="about-title">
        <video
          className="section-video"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_151551_992053d1-3d3e-4b8c-abac-45f22158f411.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div className="video-shade about-shade" aria-hidden="true" />
        <div className="shell about-shell">
          <div className="section-index">02 / 04</div>
          <div className="about-top">
            <div className="about-title-wrap">
              <h2 id="about-title">Hello!<br />I&apos;m Orbis</h2>
              <span className="script about-script">A living study</span>
            </div>
            <p className="statement lead-statement">
              A digital artwork fixed beyond time and place—an exploration of distance, form, and silence in space.
            </p>
          </div>

          <div className="about-bottom" aria-label="Artist statement">
            <div>
              <p className="statement ghost-statement">
                Orbis treats the screen as a threshold: a site where light behaves like matter and motion becomes memory.
              </p>
              <p className="statement">
                Built from loops, atmospheres, and impossible landscapes, the work asks what remains when scale exceeds language.
              </p>
            </div>
            <div className="about-meta">
              <span>Independent art project</span>
              <span>Edition I · 2026</span>
              <span>Variable dimensions</span>
            </div>
          </div>
        </div>
      </section>

      <section id="works" className="works" aria-labelledby="works-title">
        <div className="shell works-shell">
          <div className="works-head">
            <div>
              <div className="section-index">03 / 04</div>
              <h2 id="works-title">
                A collection of
                <span className="works-line"><em className="script">space</em> studies</span>
              </h2>
            </div>
            <a className="archive-link" href="#film-grid">
              <span className="archive-main">View</span>
              <span className="archive-small">all<br />works</span>
              <i aria-hidden="true" />
            </a>
          </div>

          <div id="film-grid" className="film-grid">
            {films.map((film) => (
              <article className="film-card liquid-glass" key={film.number}>
                <div className="film-frame">
                  <video
                    src={film.source}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    aria-label={`${film.title}, ${film.medium}`}
                  />
                  <span className="film-number">{film.number}</span>
                  <div className="film-overlay liquid-glass">
                    <div>
                      <span>{film.medium}</span>
                      <strong>{film.title}</strong>
                      <small>{film.duration}</small>
                    </div>
                    <a
                      className="film-open"
                      href={film.source}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${film.title} film`}
                    >
                      <ArrowIcon />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div id="field-notes" className="works-foot">
            <span>03 moving-image works</span>
            <p>Every film is conceived as an endless field: no first frame, no final frame, only return.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="finale" aria-labelledby="contact-title">
        <video
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055729_72d66327-b59e-4ae9-bb70-de6ccb5ecdb0.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div className="finale-shade" aria-hidden="true" />
        <div className="finale-copy">
          <span className="script finale-script">Go beyond</span>
          <div className="section-index">04 / 04</div>
          <h2 id="contact-title">
            <span>Enter Orbis.</span>
            Reveal what&apos;s hidden.<br />
            Define what&apos;s next.<br />
            Follow the signal.
          </h2>
          <a className="contact-link" href="mailto:studio@orbis.art">
            Begin a conversation <ArrowIcon />
          </a>
        </div>
        <SocialLinks className="finale-social liquid-glass" />
        <div className="finale-credit">Orbis / Art · Edition I</div>
      </section>
    </main>
  );
}

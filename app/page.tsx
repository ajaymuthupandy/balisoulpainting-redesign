import Image from "next/image";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import PourStudio from "@/components/PourStudio";
import BaliMap from "@/components/BaliMap";
import {
  WHATSAPP,
  INSTAGRAM,
  FACEBOOK,
  TIKTOK,
  MAPS,
  quotes,
  journey,
  gallery,
  faqs,
} from "@/components/content";

const SHAPES = ["hexagon", "circle", "heart", "square"];

// line icons for the price list, drawn on a 24px grid with a 1.5 stroke
const DETAILS = [
  {
    label: "Duration",
    value: "1–1.5 hrs",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
  },
  {
    label: "Location",
    value: "Ubud Centre",
    icon: (
      <>
        <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
        <circle cx="12" cy="10" r="2.4" />
      </>
    ),
  },
  {
    label: "Sessions",
    value: "Daily",
    icon: (
      <>
        <rect x="4" y="5.5" width="16" height="15" rx="1.5" />
        <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M8 13.5h1.5M11.25 13.5h1.5M14.5 13.5H16M8 17h1.5M11.25 17h1.5" />
      </>
    ),
  },
  {
    label: "All materials",
    value: "Included",
    icon: <path d="M12 3.5l8.5 4.5L12 12.5 3.5 8zM3.5 12l8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5" />,
  },
  {
    label: "Intuitive reading",
    value: "Included",
    icon: <path d="M12 6.5C10 5 7 4.5 3.5 5v13.5c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5V20" />,
  },
  {
    label: "Your artwork",
    value: "Take it home",
    icon: <path d="M4 20.5c2.5 0 4-1 4.5-3l1.5-1.5-2-2-1.5 1.5c-2 .5-2.5 2.5-2.5 5zM10 16l9.5-11a1.4 1.4 0 0 0-2-2L7.5 12.5" />,
  },
];

export default function Home() {
  return (
    <>
      {/* shared clip shape for the heart canvas */}
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <clipPath id="heart-clip" clipPathUnits="objectBoundingBox">
          <path d="M0.5,0.94 C0.2,0.74 0.02,0.54 0.03,0.31 C0.04,0.12 0.19,0.04 0.32,0.05 C0.42,0.06 0.48,0.12 0.5,0.21 C0.52,0.12 0.58,0.06 0.68,0.05 C0.81,0.04 0.96,0.12 0.97,0.31 C0.98,0.54 0.8,0.74 0.5,0.94 Z" />
        </clipPath>
      </svg>

      <Reveal />
      <Header />

      <main id="top">
        {/* HERO — title left, studio collage right */}
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero__text">
            <h1 id="hero-title" className="hero__title">
              <span className="line line--1">
                <span>Unique</span>
              </span>
              <span className="line line--2">
                <span>Experience</span>
              </span>
            </h1>
            <p className="hero__lead">
              Guided meditation, intuitive painting, immersive music and a personal reading of your artwork in Ubud.
              No artistic skills needed.
            </p>
            <p className="rating">
              <strong>5.0</strong>
              <svg className="stars" viewBox="0 0 100 18" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <path
                    key={i}
                    transform={`translate(${i * 20.5} 0)`}
                    d="M9 0.8l2.5 5.4 5.9.6-4.4 4 1.2 5.8L9 13.6l-5.2 3 1.2-5.8-4.4-4 5.9-.6z"
                  />
                ))}
              </svg>
              <span>90+ five-star reviews</span>
            </p>
            <div className="hero__actions">
              <a className="btn" href={WHATSAPP} target="_blank" rel="noopener">
                Book your experience
              </a>
              <a className="textlink" href="#journey">
                See the journey
              </a>
            </div>
            <dl className="hero__facts">
              <div>
                <dt>Duration</dt>
                <dd>1–1.5 hours</dd>
              </div>
              <div>
                <dt>Where</dt>
                <dd>Ubud Centre</dd>
              </div>
              <div>
                <dt>Price</dt>
                <dd>770K IDR</dd>
              </div>
            </dl>
            <a className="hero__paints" href="#pour">
              <span className="hero__dots" aria-hidden="true">
                {["#00b5c8", "#e6007e", "#f7b500", "#1e6c93", "#f2661b", "#8dc63f", "#d62839", "#f59ac0", "#161616"].map(
                  (c) => (
                    <i key={c} style={{ background: c }} />
                  )
                )}
              </span>
              Pick your colours and watch your canvas pour
            </a>
          </div>

          <div className="hero__collage">
            <figure className="c-tall">
              <Image
                src="/images/guest-heart.webp"
                alt="A guest laughing as she holds up her heart-shaped soul painting"
                fill
                priority
                sizes="(max-width: 860px) 55vw, 26vw"
              />
            </figure>
            <figure className="c-wide">
              <Image
                src="/images/meditation-couple.webp"
                alt="Two guests meditating in the Ubud studio before painting"
                fill
                priority
                sizes="(max-width: 860px) 45vw, 24vw"
              />
            </figure>
            <figure className="c-hex">
              <Image
                src="/images/hex-rainbow.webp"
                alt="A finished hexagon soul painting"
                fill
                priority
                sizes="(max-width: 860px) 45vw, 22vw"
              />
            </figure>
          </div>
        </section>

        {/* TESTIMONIAL — quotation over a photograph, quotes running beneath */}
        <section className="quote" aria-label="What our guests say">
          <figure className="quote__photo">
            <Image
              src="/images/studio-hex-wall.webp"
              alt="The Bali Soul Painting studio with a wall of hexagon paintings"
              fill
              sizes="100vw"
            />
          </figure>
          <div className="quote__body wrap">
            <blockquote data-reveal>
              <p>
                “Such a wonderful experience. The entire process is so well thought out and everything has meaning
                behind it.”
              </p>
            </blockquote>
            <p className="quote__who" data-reveal>
              Carah Aiden, Google review
            </p>
          </div>
          <div className="marquee" aria-label="More guest words">
            <div className="marquee__track">
              {[0, 1].map((k) => (
                <ul key={k} aria-hidden={k === 1}>
                  {quotes.map((q) => (
                    <li key={q}>“{q}”</li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT — text, photo and map tile sharing one row */}
        <section className="about" aria-labelledby="about-title">
          <div className="about__grid wrap">
            <div className="about__text">
              <h2 id="about-title" className="h2" data-reveal>
                More than an art class
              </h2>
              <p className="lead" data-reveal>
                A cooking class teaches cooking. A yoga class teaches yoga. Bali Soul Painting is different.
              </p>
              <p data-reveal>
                It began at home: Marius and Salsabila meditated, then poured three paintings, one each and one shared.
                Friends asked to try. Now guests from all over the world do.
              </p>
              <dl className="facts" data-reveal>
                <div>
                  <dt>Duration</dt>
                  <dd>1–1.5 hours</dd>
                </div>
                <div>
                  <dt>Sessions</dt>
                  <dd>Daily</dd>
                </div>
                <div>
                  <dt>Price</dt>
                  <dd>770K IDR</dd>
                </div>
                <div>
                  <dt>Rating</dt>
                  <dd>5.0 / 90+ reviews</dd>
                </div>
              </dl>
            </div>
            <figure className="about__photo" data-reveal>
              <Image
                src="/images/founders.webp"
                alt="Marius and Salsabila holding hands beside their freshly poured paintings"
                fill
                sizes="(max-width: 860px) 100vw, 40vw"
              />
            </figure>
            <a className="about__tile" href={MAPS} target="_blank" rel="noopener" data-reveal>
              <BaliMap />
              <span>Ubud Centre, Bali</span>
            </a>
          </div>
        </section>

        {/* JOURNEY — four steps, each photo cut as one of the studio's canvas shapes */}
        <section className="journey" id="journey" aria-labelledby="journey-title">
          <div className="wrap">
            <div className="row-head">
              <h2 id="journey-title" className="h2" data-reveal>
                Your journey
              </h2>
              <p className="lead" data-reveal>
                Nothing here is random. Behind this experience is science.
              </p>
            </div>
            <ol className="steps">
              {journey.map((s, i) => (
                <li key={s.title} className="step">
                  <figure className={`shape shape--${SHAPES[i]}`} data-reveal>
                    <Image src={s.img} alt={s.alt} fill sizes="(max-width: 860px) 45vw, 22vw" />
                  </figure>
                  <p data-reveal>
                    <strong>{s.title}</strong> {s.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* LIVE — pour your soul */}
        <section className="pour-section" id="pour" aria-label="Pour your soul">
          <div className="wrap">
            <PourStudio />
          </div>
        </section>

        {/* GALLERY — a honeycomb, like the studio's hexagon wall */}
        <section className="gallery" id="gallery" aria-labelledby="gallery-title">
          <div className="wrap">
            <div className="row-head">
              <h2 id="gallery-title" className="h2" data-reveal>
                The soul wall
              </h2>
              <p className="lead" data-reveal>
                Every painting is completely unique, because every person is unique.
              </p>
            </div>
            <div className="honeycomb">
              {gallery.map((g) => (
                <figure key={g.src} className="hex">
                  <Image src={`/images/${g.src}.webp`} alt={g.alt} fill sizes="(max-width: 860px) 25vw, 12vw" />
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* PRICE + FAQ + PHOTO — one compact row */}
        <section className="info" id="price" aria-label="Price, details and questions">
          <div className="info__grid wrap">
            <div className="price">
              <h2 className="h2" data-reveal>
                Price & details
              </h2>
              <p className="price__big" data-reveal>
                770K IDR <span>per person, about $45</span>
              </p>
              <ul className="menu" data-reveal>
                {DETAILS.map((d) => (
                  <li key={d.label}>
                    <svg className="menu__icon" viewBox="0 0 24 24" aria-hidden="true">
                      {d.icon}
                    </svg>
                    <span>{d.label}</span>
                    <span>{d.value}</span>
                  </li>
                ))}
              </ul>
              <a className="btn btn--block" href={WHATSAPP} target="_blank" rel="noopener" data-reveal>
                <svg className="btn__icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3.5 20.5l1.2-4.3A8.5 8.5 0 1 1 8 19.4z" />
                  <path d="M9 8.6c0 3.4 2.9 6.4 6.4 6.4l1-1.4-2-1-1 .9a5 5 0 0 1-2.4-2.4l.9-1-1-2z" />
                </svg>
                Book via WhatsApp
              </a>
            </div>

            <div className="faq" id="faq">
              <h2 className="h2" data-reveal>
                Questions
              </h2>
              <div className="faq__list">
                {faqs.map((f) => (
                  <details key={f.q} data-reveal>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>

            <div className="info__photos">
              <figure className="info__tall" data-reveal>
                <Image
                  src="/images/street-sign.webp"
                  alt="The Bali Soul Painting studio sign on the street in Ubud"
                  fill
                  sizes="(max-width: 860px) 100vw, 26vw"
                />
              </figure>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER — continues the grey of the section above, so the page ends on one surface */}
      <footer className="footer">
        <div className="wrap">
          <div className="footer__cta" data-reveal>
            {/* painted strokes in the studio blue at either edge of the banner */}
            <svg className="footer__strokes" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <filter id="brush" x="-10%" y="-10%" width="120%" height="120%">
                  <feTurbulence type="fractalNoise" baseFrequency="0.012 0.35" numOctaves="3" seed="7" />
                  <feDisplacementMap in="SourceGraphic" scale="10" />
                </filter>
              </defs>
              <g filter="url(#brush)">
                <path d="M-30 120 C30 60 110 10 190 -30 L235 -30 C150 20 60 80 -30 160z" fill="#ebdfcb" />
                <path d="M-30 70 C20 35 70 5 115 -30 L150 -30 C95 10 35 55 -30 100z" fill="#49aad4" opacity="0.5" />
                <path d="M-10 60 C40 25 85 -5 125 -30 L140 -30 C95 5 45 40 0 72z" fill="#1e6c93" opacity="0.45" />
                <path d="M1040 190 C1100 130 1170 60 1230 10 L1230 70 C1180 110 1120 160 1095 190z" fill="#ebdfcb" />
                <path d="M1110 190 C1150 140 1190 100 1230 65 L1230 110 C1200 135 1170 165 1150 190z" fill="#49aad4" opacity="0.55" />
                <path d="M1165 190 C1185 160 1205 140 1230 120 L1230 140 C1210 155 1195 172 1182 190z" fill="#1e6c93" opacity="0.45" />
              </g>
            </svg>
            <div className="footer__cta-text">
              <p className="footer__eyebrow">
                <span className="hero__dots" aria-hidden="true">
                  {["#00b5c8", "#e6007e", "#f7b500", "#1e6c93", "#f2661b", "#8dc63f"].map((c) => (
                    <i key={c} style={{ background: c }} />
                  ))}
                </span>
                Your soul painting is waiting
              </p>
              <p className="footer__statement">
                Create more than a painting: <br />a memory you will never forget.
              </p>
              <p className="footer__note">No artistic skills needed. Just curiosity.</p>
              <div className="footer__actions">
                <a className="btn btn--big" href={WHATSAPP} target="_blank" rel="noopener">
                  Book your experience
                  <svg className="btn__arrow" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 12h15M13 6l6 6-6 6" />
                  </svg>
                </a>
                <p className="rating">
                  <strong>5.0</strong>
                  <svg className="stars" viewBox="0 0 100 18" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <path
                        key={i}
                        transform={`translate(${i * 20.5} 0)`}
                        d="M9 0.8l2.5 5.4 5.9.6-4.4 4 1.2 5.8L9 13.6l-5.2 3 1.2-5.8-4.4-4 5.9-.6z"
                      />
                    ))}
                  </svg>
                  <span>90+ five-star reviews</span>
                </p>
              </div>
            </div>

            {/* finished canvases, cut to the studio's shapes, fill the right of the banner */}
            <div className="footer__art" aria-hidden="true">
              <figure className="shape shape--hexagon footer__art-a">
                <Image src="/images/hex-rainbow.webp" alt="" fill sizes="(max-width: 860px) 50vw, 22vw" />
              </figure>
              <figure className="shape shape--circle footer__art-b">
                <Image src="/images/art-circle.webp" alt="" fill sizes="(max-width: 860px) 35vw, 14vw" />
              </figure>
              <figure className="shape shape--hexagon footer__art-c">
                <Image src="/images/hex-magenta.webp" alt="" fill sizes="(max-width: 860px) 30vw, 11vw" />
              </figure>
            </div>
          </div>

          <div className="footer__main">
            <div className="footer__brand">
              <Image className="footer__logo" data-spin src="/images/logo-round.png" alt="" width={72} height={72} />
              <div>
                <p className="footer__name">Bali Soul Painting</p>
                <p className="footer__tag">Meditation & Art Class Experience, Ubud</p>
              </div>
            </div>

            <div className="footer__cols">
              <div>
                <p>Contact</p>
                <a href={WHATSAPP} target="_blank" rel="noopener">
                  WhatsApp
                </a>
                <a href={INSTAGRAM} target="_blank" rel="noopener">
                  Instagram
                </a>
                <a href={MAPS} target="_blank" rel="noopener">
                  Ubud Centre
                </a>
              </div>
              <div>
                <p>Experience</p>
                <a href="#journey">Your journey</a>
                <a href="#pour">Pour your soul</a>
                <a href="#gallery">Gallery</a>
              </div>
              <div>
                <p>Visit</p>
                <a href="#price">Price & details</a>
                <a href="#faq">Questions</a>
                <a href={MAPS} target="_blank" rel="noopener">
                  Google Maps
                </a>
              </div>
              <div>
                <p>Follow</p>
                <a href={INSTAGRAM} target="_blank" rel="noopener">
                  Instagram
                </a>
                <a href={FACEBOOK} target="_blank" rel="noopener">
                  Facebook
                </a>
                <a href={TIKTOK} target="_blank" rel="noopener">
                  TikTok
                </a>
              </div>
            </div>
          </div>

          <div className="footer__legal">
            <p>© 2026 Bali Soul Painting</p>
            <a href="#top">
              Back to top
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 20V5M6 11l6-6 6 6" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

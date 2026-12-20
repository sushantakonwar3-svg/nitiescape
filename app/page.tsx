import CounselDesk from "@/components/CounselDesk";
import {
  IconArrowDown,
  IconArrowUpRight,
  IconBook,
  IconInfo,
  IconSpark,
} from "@/components/icons";

const HERO_TICKS = Array.from({ length: 72 }, (_, index) => {
  const angle = (index * 5 * Math.PI) / 180;
  const inner = 214;
  const outer = index % 6 === 0 ? 238 : 227;
  return {
    x1: 250 + Math.cos(angle) * inner,
    y1: 250 + Math.sin(angle) * inner,
    x2: 250 + Math.cos(angle) * outer,
    y2: 250 + Math.sin(angle) * outer,
  };
});

export default function HomePage() {
  return (
    <div className="site" id="top">
      <a className="skip-link" href="#ask">
        Skip to the counsel desk
      </a>

      <header className="nav">
        <div className="container nav__inner">
          <a className="brand" href="#top" aria-label="Nīti, back to top">
            <span className="brand__mark" lang="sa" aria-hidden="true">
              नी
            </span>
            <span className="brand__text">
              <span className="brand__name">Nīti</span>
              <span className="brand__sub">Ancient counsel for modern life</span>
            </span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            <a href="#ask">The desk</a>
            <a href="#how">How it reads</a>
            <a href="#sources">The sources</a>
          </nav>

          <span className="nav__badge">
            <IconSpark />
            Powered by Gemini
          </span>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero__grid">
            <div className="hero__copy">
              <p className="eyebrow">
                <span className="eyebrow__line" aria-hidden="true" />
                Counsel from the Gita &amp; the Arthashastra
              </p>
              <h1 id="hero-title">
                When life gets tangled, ask <em>older wisdom.</em>
              </h1>
              <p className="hero__lead">
                Bring the question you keep turning over. Nīti reads it through
                the Bhagavad Gita and Chanakya&rsquo;s Arthashastra, then turns
                their counsel into one clear next step.
              </p>
              <div className="hero__actions">
                <a className="btn btn--primary" href="#ask">
                  Ask your question
                  <span className="btn__icon" aria-hidden="true">
                    <IconArrowDown />
                  </span>
                </a>
                <a className="text-link" href="#sources">
                  Meet the two texts
                  <IconArrowUpRight />
                </a>
              </div>
              <p className="hero__note">
                <span>No sign-up</span>
                <span>No saved history</span>
                <span>One clear next step</span>
              </p>
            </div>

            <div className="hero__visual">
              <div className="hero-art" aria-hidden="true">
                <svg
                  className="art-chakra"
                  viewBox="0 0 500 500"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <radialGradient id="sun-disc" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(220 205) rotate(52) scale(215)">
                      <stop offset="0" stopColor="#efbd5c" />
                      <stop offset="0.62" stopColor="#dfa039" />
                      <stop offset="1" stopColor="#cc7d2f" />
                    </radialGradient>
                  </defs>
                  <circle cx="250" cy="250" r="242" stroke="currentColor" strokeOpacity="0.16" strokeDasharray="2 8" />
                  <g stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.2" strokeLinecap="round">
                    {HERO_TICKS.map((tick, index) => (
                      <line
                        key={index}
                        x1={tick.x1}
                        y1={tick.y1}
                        x2={tick.x2}
                        y2={tick.y2}
                        strokeOpacity={index % 6 === 0 ? "0.42" : "0.22"}
                      />
                    ))}
                  </g>
                  <circle cx="250" cy="250" r="170" fill="url(#sun-disc)" />
                  <circle cx="250" cy="250" r="170" stroke="#f5efe3" strokeOpacity="0.3" />
                  <circle cx="250" cy="250" r="186" stroke="currentColor" strokeOpacity="0.16" />
                </svg>

                <div className="quote-card quote-card--gita">
                  <span className="quote-card__tag">Bhagavad Gita · 2.47</span>
                  <p className="quote-card__sanskrit" lang="sa">
                    कर्मण्येवाधिकारस्ते
                    <br />
                    मा फलेषु कदाचन
                  </p>
                  <p className="quote-card__text">
                    “You have a right to your actions, never to their fruits.”
                  </p>
                  <span className="quote-card__foot">Act · release the outcome</span>
                </div>

                <div className="quote-card quote-card--artha">
                  <span className="quote-card__tag">Arthashastra · 1.15.2</span>
                  <p className="quote-card__text">
                    “The initiation of all undertakings presupposes counsel.”
                  </p>
                  <span className="quote-card__foot">Kautilya · Think, then act</span>
                </div>

                <div className="hero-seal">
                  <span className="hero-seal__deva" lang="sa">
                    सूत्र
                  </span>
                  <span className="hero-seal__en">SUTRA</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="desk-section" id="ask" aria-labelledby="desk-title">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="kicker">
                  <span className="kicker__line" aria-hidden="true" />
                  The counsel desk
                </p>
                <h2 id="desk-title">Tell us what is on your mind.</h2>
              </div>
              <p className="section-head__aside">
                A few honest sentences are enough. You will receive a reading,
                not a verdict.
              </p>
            </div>

            <CounselDesk />

            <p className="desk-note">
              <IconInfo />
              <span>
                Nīti is a tool for reflection. It does not replace a therapist,
                doctor, lawyer or financial adviser. If you are in danger,
                contact local emergency services right away.
              </span>
            </p>
          </div>
        </section>

        <section className="how-section" id="how" aria-labelledby="how-title">
          <div className="container how__grid">
            <div className="how__intro">
              <p className="kicker">How it reads</p>
              <h2 id="how-title">
                From a tangled thought to <em>one next step.</em>
              </h2>
              <p>
                Nīti does not hand out verdicts. It helps you see the knot
                clearly, steady your mind, and choose a small move you can
                actually make.
              </p>
            </div>

            <ol className="how__steps">
              <li className="how__step">
                <span className="how__num" aria-hidden="true">
                  01
                </span>
                <div>
                  <h3>Say it plainly</h3>
                  <p>
                    Describe what is happening and what you are torn between.
                    Write it the way you would say it to a trusted friend.
                  </p>
                </div>
              </li>
              <li className="how__step">
                <span className="how__num" aria-hidden="true">
                  02
                </span>
                <div>
                  <h3>Let two lenses speak</h3>
                  <p>
                    Gemini draws on the Gita&rsquo;s insight into duty, fear and
                    the restless mind, and on Kautilya&rsquo;s practical sense
                    of strategy, people and timing.
                  </p>
                </div>
              </li>
              <li className="how__step">
                <span className="how__num" aria-hidden="true">
                  03
                </span>
                <div>
                  <h3>Leave with one move</h3>
                  <p>
                    You get a short reading, three doable actions for the week
                    ahead, and one question worth carrying with you.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section className="sources" id="sources" aria-labelledby="sources-title">
          <div className="container">
            <div className="sources__head">
              <div>
                <p className="kicker">The two sources</p>
                <h2 id="sources-title">
                  Two classics. <em>Two ways of seeing.</em>
                </h2>
              </div>
              <p className="sources__lead">
                One steadies the person who acts. The other sharpens the act
                itself. Together, they speak to both the heart and the path.
              </p>
            </div>

            <div className="sources__grid">
              <article className="source-profile source-profile--gita">
                <div className="source-profile__top">
                  <span className="source-profile__glyph" lang="sa" aria-hidden="true">
                    गी
                  </span>
                  <span className="source-profile__num">01</span>
                </div>
                <span className="source-profile__kicker">The inner compass</span>
                <h3>The Bhagavad Gita</h3>
                <p className="source-profile__desc">
                  A conversation between Krishna and Arjuna on the edge of a
                  battlefield. It speaks to anyone standing between what is easy
                  and what is right, between fear and duty, between doing the
                  work and clinging to its result.
                </p>
                <ul className="tags" aria-label="Gita themes">
                  <li>
                    <span>Duty</span>
                  </li>
                  <li>
                    <span>Fear &amp; courage</span>
                  </li>
                  <li>
                    <span>Detachment</span>
                  </li>
                  <li>
                    <span>The restless mind</span>
                  </li>
                </ul>
                <blockquote className="source-profile__quote">
                  “Yoga is skill in action.”
                  <cite>Bhagavad Gita 2.50</cite>
                </blockquote>
              </article>

              <article className="source-profile source-profile--artha">
                <div className="source-profile__top">
                  <span className="source-profile__glyph" lang="sa" aria-hidden="true">
                    अ
                  </span>
                  <span className="source-profile__num">02</span>
                </div>
                <span className="source-profile__kicker">The practical strategist</span>
                <h3>The Arthashastra</h3>
                <p className="source-profile__desc">
                  Kautilya&rsquo;s manual on statecraft, leadership and sound
                  judgment. It asks how to read a situation, choose the right
                  means, take counsel, manage people and resources, and act at
                  the right time.
                </p>
                <ul className="tags" aria-label="Arthashastra themes">
                  <li>
                    <span>Counsel</span>
                  </li>
                  <li>
                    <span>Strategy</span>
                  </li>
                  <li>
                    <span>Leadership</span>
                  </li>
                  <li>
                    <span>People &amp; power</span>
                  </li>
                </ul>
                <blockquote className="source-profile__quote">
                  “The initiation of all undertakings presupposes counsel.”
                  <cite>Arthashastra 1.15.2</cite>
                </blockquote>
              </article>
            </div>

            <div className="sources__together">
              <span className="together__label">Read together</span>
              <p className="together__text">
                The Gita asks, <em>“Who are you becoming as you act?”</em> The
                Arthashastra asks, <em>“What does this situation ask of you?”</em>{" "}
                Nīti holds both questions at once.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <a className="footer__brand" href="#top" aria-label="Nīti, back to top">
            <strong>Nīti</strong>
            <span>Ancient counsel for modern life</span>
          </a>
          <p className="footer__note">
            Built for reflection. Not a substitute for professional care.
          </p>
          <nav className="footer__links" aria-label="Footer">
            <a href="#ask">Ask</a>
            <a href="#how">How it reads</a>
            <a href="#sources">Sources</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

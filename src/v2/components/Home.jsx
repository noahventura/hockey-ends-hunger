import React, { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Stripe from './Stripe';
import Edge from './Edge';
import Picture from './Picture';
import RollingFigure from './RollingFigure';
import Viewer from './Viewer';
import SponsorCall from './SponsorCall';
import { PosterModal } from './Poster';
import { useViewTransitionState } from '../lib/useViewTransitionState';
import { Slip, SlipGroup, SlipTotal, Row } from './Slip';
import logo from '../../images/logo.png';
import { photos } from '../data/photos';
import { event2026 as ev, results, result2026 as r26, totals, fmt } from '../data/event';
import { useReveal } from '../lib/useReveal';
import { useFitText } from '../lib/useFitText';
import { prefersReducedMotion } from '../lib/useOverlay';
import { useOffseason } from '../lib/season';

// this year's night, start to finish: the teams, the food table, the pantry, the MVP
const heroSlides = [photos.team2026, photos.foodTable2026, photos.pantryDropoff2026, photos.mvp2026];

// the rink photo: four pictures crossfade slowly, each drifting a little while it holds.
// The rotation waits for the first picture, so a slow connection never skips past it.
const HeroPhoto = () => {
  const [on, setOn] = useState(0);
  const [firstLoaded, setFirstLoaded] = useState(false);

  useEffect(() => {
    if (!firstLoaded || prefersReducedMotion()) return;
    let timer;
    const start = () => {
      timer = setInterval(() => setOn((n) => (n + 1) % heroSlides.length), 6500);
    };
    const onVisibility = () => {
      clearInterval(timer);
      if (!document.hidden) start();
    };
    start();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [firstLoaded]);

  return (
    <figure className="hero__photo" data-load="open">
      {heroSlides.map((p, n) => (
        <div className={`hero__slide ${n === on ? 'is-on' : ''}`} key={n} aria-hidden={n !== on}>
          <Picture
            photo={p}
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority={n === 0}
            onLoad={n === 0 ? () => setFirstLoaded(true) : undefined}
          />
        </div>
      ))}
      <figcaption className="hero__caption">{heroSlides[on].caption}</figcaption>
    </figure>
  );
};

const Hero = () => {
  const [posterOpen, setPosterOpen] = useViewTransitionState(false);
  const titleRef = useFitText({ max: 200 });
  const offseason = useOffseason();
  return (
    <section className="hero on-dark" aria-labelledby="hero-title">
      <div className="hero__inner">
        <HeroPhoto />
        <div className="hero__card">
          <Stripe />
          <div className="hero__body">
            <div className="hero__fit">
              <h1 id="hero-title" ref={titleRef} className="display hero__title">
                <span className="load-line"><span style={{ '--i': 0 }}>Hockey Ends</span></span>
                <span className="load-line"><span style={{ '--i': 1 }}>Hunger</span></span>
              </h1>
              <p className="h-lead hero__when" data-load style={{ '--d': '360ms' }}>
                {offseason ? (
                  <>
                    Charity hockey and a food drive
                    <br />
                    for the Aurora Food Pantry
                  </>
                ) : (
                  <>
                    ${fmt(r26.dollars)} raised, {fmt(r26.pounds)}&nbsp;lbs of food
                    <br />
                    Our biggest year yet
                  </>
                )}
              </p>
            </div>
            <div className="hero__lower">
            <p className="measure-wide pretty" data-load style={{ '--d': '440ms' }}>
              {offseason
                ? `Every year we put two teams on the ice and fill the stands for families in Aurora. Our most recent game, in November 2026, raised $${fmt(r26.dollars)} and collected ${fmt(r26.pounds)} pounds of food for the Aurora Food Pantry.`
                : 'That is what our fourth game on November 28 raised for the Aurora Food Pantry. To everyone who played, cheered, brought groceries, bought raffle tickets and volunteered: thank you.'}
            </p>
            <div className="hero__actions" data-load style={{ '--d': '520ms' }}>
              <div className="hero__cta">
                <RouterLink to="/previous-events" viewTransition className="btn btn-red">
                  See past years
                </RouterLink>
                <RouterLink to="/about" viewTransition className="btn btn-ice">
                  Our story
                </RouterLink>
              </div>
              {!offseason && (
                <div className="hero__links">
                  <button type="button" className="link link-btn" onClick={() => setPosterOpen(true)}>
                    See the 2026 poster
                  </button>
                </div>
              )}
            </div>
            </div>
          </div>
        </div>
      </div>
      {posterOpen && <PosterModal onClose={() => setPosterOpen(false)} showDetailsLink />}
    </section>
  );
};

const Night = () => {
  const offseason = useOffseason();
  return (
  <section id="the-night" className="section ground-ice night" aria-labelledby="night-title">
    <div className="wrap grid12">
      <div className="night__intro">
        <h2 id="night-title" className="display h-head" data-reveal>
          {offseason ? 'Our most recent game' : 'Our biggest year yet'}
        </h2>
        <p className="lead measure pretty" data-reveal style={{ '--i': 1 }}>
          {offseason && 'Our fourth game, on November 28, 2026, was our biggest yet. '}
          Thank you to the players, everyone in the stands, the volunteers at the food table, our sponsors, the{' '}
          {ev.game.place} and {ev.party.place} for hosting the after party.
        </p>
        <div className="bring" data-reveal style={{ '--i': 2 }}>
          <h3 className="h-lead">The 2026 game</h3>
          <ul>
            <li>
              <strong>${fmt(r26.dollars)} raised</strong> for the Aurora Food Pantry.
            </li>
            <li>
              <strong>{fmt(r26.pounds)} pounds of food,</strong> weighed in at the pantry. Nearly double 2025.
            </li>
            <li>
              <strong>Player of the Game:</strong> the Frank Antonini Memorial Award, presented at the after party.
            </li>
          </ul>
        </div>
      </div>

      <Slip className="night__slip" data-reveal="drop" style={{ '--tilt': '-1deg', '--i': 1 }}>
        <p className="slip__title">{offseason ? 'Game night, Nov 28, 2026' : `Game night, ${ev.dateShort}`}</p>
        <SlipGroup heading={`${ev.game.place}, Aurora`}>
          <Row label="Puck drop" value="5:00 PM" />
          <Row label="Final buzzer" value="7:00 PM" />
        </SlipGroup>
        <SlipGroup heading={`${ev.party.place}, Newmarket`}>
          <Row label="After party" value="7:30 PM" />
          <Row label="Raffle draw" value="At the party" />
        </SlipGroup>
        <SlipGroup heading="For the Aurora Food Pantry">
          <Row label="Raised" value={`$${fmt(r26.dollars)}`} />
        </SlipGroup>
        <SlipTotal label="Food collected" value={`${fmt(r26.pounds)} lbs`} />
      </Slip>
    </div>
  </section>
);
};

const Numbers = () => (
  <section className="section ground-navy on-dark numbers" aria-labelledby="numbers-title">
    <div className="wrap grid12">
      <div className="numbers__left">
        <div>
          <h2 id="numbers-title" className="display h-head" data-reveal>
            Every year, more food
          </h2>
          <p className="measure numbers__note pretty" data-reveal style={{ '--i': 1 }}>
            What our last three games collected for the Aurora Food Pantry. The 2026 game brought in nearly twice the food
            of the year before.
          </p>
        </div>
        <p className="numbers__total">
          <span className="display numbers__figure">
            <RollingFigure value={fmt(totals.pounds)} />
          </span>
          <span className="lead">pounds of food in three years, and more than ${fmt(totals.dollars)} raised</span>
        </p>
      </div>

      <Slip className="numbers__slip" data-reveal="drop" style={{ '--tilt': '1deg', '--i': 1 }}>
        <p className="slip__title">Donations to the Aurora Food Pantry</p>
        {results.map((r) => (
          <SlipGroup key={r.year} heading={`${r.year} charity game`}>
            <Row label="Raised" value={`$${fmt(r.dollars)}`} />
            <Row label="Food collected" value={`${fmt(r.pounds)} lbs`} />
          </SlipGroup>
        ))}
        <SlipGroup heading="Three-year total">
          <Row label="Raised" value={`$${fmt(totals.dollars)}`} />
        </SlipGroup>
        <SlipTotal label="Food collected" value={`${fmt(totals.pounds)} lbs`} />
        <p className="slip__foot small">
          2024 and 2025 each raised a little over these amounts.
        </p>
      </Slip>
    </div>
  </section>
);

const tiles = [
  photos.team2026,
  photos.foodTable2026,
  photos.pantryScale2026,
  photos.mvp2026,
  photos.groupIce2025,
  photos.faceoff2025,
  photos.foodBins2025,
  photos.team2024,
];

const Gallery = () => {
  const [open, setOpen] = useState(null);
  return (
    <section className="section ground-paper gallery" aria-labelledby="gallery-title">
      <div className="wrap">
        <div className="gallery__head">
          <h2 id="gallery-title" className="display h-head" data-reveal>
            From the ice
          </h2>
          <RouterLink to="/previous-events" viewTransition className="link" data-reveal style={{ '--i': 1 }}>
            Every photo from 2024 to 2026
          </RouterLink>
        </div>
        <ul className="tiles">
          {tiles.map((p, i) => (
            <li key={i} className="tile" data-reveal style={{ '--i': i % 4 }}>
              <button type="button" className="tile__btn" onClick={() => setOpen(i)} aria-label={`Open photo: ${p.caption}`}>
                <span className="tile__photo">
                  <Picture photo={p} sizes="(min-width: 1024px) 24vw, 50vw" />
                </span>
                <span className={`tile__strip tone-${i % 4}`}>
                  <span className="tile__row">
                    <strong>{p.year}</strong>
                    <span>{p.title}</span>
                  </span>
                  <span className="tile__cap">{p.caption}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {open !== null && <Viewer items={tiles} start={open} onClose={() => setOpen(null)} />}
    </section>
  );
};

const Letter = () => (
  <section className="section ground-ice letter" aria-labelledby="letter-title">
    <div className="wrap letter__stage">
      <figure className="plate plate--left" data-reveal="drop" style={{ '--tilt': '-4deg' }}>
        <Picture photo={photos.volunteers2024} sizes="(min-width: 1200px) 22vw, 60vw" />
        <figcaption className="small">{photos.volunteers2024.caption}</figcaption>
      </figure>

      <article className="letter__sheet" data-reveal>
        <div className="sheet">
          <img src={logo} className="letter__crest" alt="" width="56" height="65" />
          <h2 id="letter-title" className="display h-head">
            Why we play
          </h2>
          <div className="prose letter__body">
            <p>
              We started Hockey Ends Hunger in 2023 with a simple plan: get our friends on the ice, fill the stands, and turn
              one night of hockey into <mark>food on the shelves of our local pantry</mark>.
            </p>
            <p>
              Every year the players, fans and businesses of Aurora and Newmarket have shown up bigger. In 2025 that meant
              $4,200 and 1,661 pounds of food for the Aurora Food Pantry, almost twice the money and three times the food of
              the year before.
            </p>
            <p>
              Our fourth year, on November 28, was our biggest: ${fmt(r26.dollars)} raised and {fmt(r26.pounds)} pounds of food collected.
              Thank you to everyone who came out, brought a bag of groceries, stayed for the after party and bought raffle
              tickets. All of it goes to families who need it, right here at home.
            </p>
          </div>
          <p className="letter__sign">
            The Hockey Ends Hunger team
            <span className="small">Aurora, Ontario</span>
          </p>
        </div>
        <Edge kind="scallop" />
      </article>

      <figure className="plate plate--right" data-reveal="drop" style={{ '--tilt': '3deg', '--i': 2 }}>
        <Picture photo={photos.foodBins2025} sizes="(min-width: 1200px) 22vw, 60vw" />
        <figcaption className="small">{photos.foodBins2025.caption}</figcaption>
      </figure>
    </div>
  </section>
);

const Home = () => {
  useReveal();
  return (
    <>
      <Hero />
      <Night />
      <Numbers />
      <Gallery />
      <Letter />
      <SponsorCall />
    </>
  );
};

export default Home;

import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Edge from './Edge';
import Picture from './Picture';
import FitTitle from './FitTitle';
import { PosterThumb } from './Poster';
import { Row } from './Slip';
import { photos } from '../data/photos';
import { event2026 as ev, result2026 as last, fmt } from '../data/event';
import { useReveal } from '../lib/useReveal';
import { useOffseason } from '../lib/season';

const Group = ({ heading, children }) => (
  <div className="sheet-group">
    <h3 className="h-lead">{heading}</h3>
    {children}
  </div>
);

const UpcomingEvents = () => {
  useReveal();
  const offseason = useOffseason();
  return (
    <>
      <section className="page-head ground-ice" aria-labelledby="page-title">
        <div className="wrap grid12 upcoming__head">
          <div className="upcoming__text">
            <FitTitle lines={['November 28']} max={210} />
            <p className="lead measure pretty" data-load style={{ '--d': '300ms' }}>
              {offseason ? 'Our most recent game, on November 28, 2026: the charity game in Aurora and the after party in Newmarket.' : 'Thank you to everyone who came to the charity game in Aurora and the after party in Newmarket.'} Together we raised
              ${fmt(last.dollars)} and collected {fmt(last.pounds)} pounds of food for the Aurora Food Pantry.
            </p>
            <div className="upcoming__clock" data-load style={{ '--d': '420ms' }}>
              <div className="hero__cta">
                <RouterLink to="/previous-events" viewTransition className="btn btn-red">
                  See past years
                </RouterLink>
              </div>
              <a className="scroll-cue" href="#details">
                <span>Game night details</span>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" aria-hidden="true">
                  <path d="M12 4v15M5 13l7 7 7-7" />
                </svg>
              </a>
            </div>
          </div>
          <div className="upcoming__poster" data-load style={{ '--d': '200ms' }}>
            <PosterThumb />
          </div>
        </div>
      </section>

      <section id="details" className="section ground-navy on-dark details" aria-labelledby="details-title">
        <div className="wrap">
          <div className="card-sheet" data-reveal>
            <Edge kind="scallop" flip />
            <div className="card-sheet__body">
              <h2 id="details-title" className="display h-head">
                Game night details
              </h2>

              <Group heading="The charity game">
                <Row label="When" value={`${ev.dateShort}, 5:00 – 7:00 PM`} />
                <Row label="Where" value={ev.game.place} />
                <Row label="Address" value={`${ev.game.street}, Aurora`} />
                <Row label="Who" value="Everyone is welcome" />
              </Group>

              <Group heading="The after party">
                <Row label="When" value="7:30 PM until late" />
                <Row label="Where" value={ev.party.place} />
                <Row label="Address" value={`${ev.party.street}, Newmarket`} />
                <Row label="Raffle" value="Drawn at the party" />
              </Group>

              <Group heading="Where it goes">
                <Row label="Food drive" value="Non-perishables" note="Every can and box collected at the rink." />
                <Row label="Raffle" value="Drawn at the party" note="Tickets were sold at the event." />
                <Row label="Proceeds" value="Aurora Food Pantry" note="Every dollar raised and every can collected." />
                <Row label="Raised" value={`$${fmt(last.dollars)}`} />
                <Row label="Food collected" value={`${fmt(last.pounds)} lbs`} />
              </Group>
            </div>
            <Edge kind="scallop" />
          </div>
        </div>
      </section>

      <section className="section ground-paper lastyear" aria-labelledby="lastyear-title">
        <div className="wrap grid12">
          <figure className="lastyear__main" data-reveal="shutter">
            <Picture photo={photos.team2026} sizes="(min-width: 1024px) 58vw, 100vw" />
          </figure>
          <div className="lastyear__text">
            <h2 id="lastyear-title" className="display h-head" data-reveal>
              2026: {fmt(last.pounds)} lbs
            </h2>
            <p className="pretty" data-reveal style={{ '--i': 1 }}>
              The 2026 game raised ${fmt(last.dollars)} for the Aurora Food Pantry, and the food drive came in at nearly
              double 2025. The biggest year in our history.
            </p>
            <div className="lastyear__pair" data-reveal style={{ '--i': 2 }}>
              <Picture photo={photos.pantryScale2026} sizes="(min-width: 1024px) 16vw, 45vw" />
              <Picture photo={photos.mvp2026} sizes="(min-width: 1024px) 16vw, 45vw" />
            </div>
            <RouterLink to="/previous-events" viewTransition className="link" data-reveal style={{ '--i': 3 }}>
              See every past year
            </RouterLink>
          </div>
        </div>
      </section>
    </>
  );
};

export default UpcomingEvents;

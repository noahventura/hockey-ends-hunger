import React from 'react';
import Picture from './Picture';
import FitTitle from './FitTitle';
import { photos } from '../data/photos';
import { sponsors2025, results, NFP, fmt } from '../data/event';
import { useReveal } from '../lib/useReveal';

const goes = [
  'Every dollar raised and every can collected goes to the Aurora Food Pantry.',
  'The food is weighed in at the pantry and goes to families who need it, right here at home.',
  `Hockey Ends Hunger is a registered not-for-profit, NFP# ${NFP}.`,
];

const Sponsors = () => {
  useReveal();
  return (
    <>
      <section className="page-head ground-ice" aria-labelledby="page-title">
        <div className="wrap grid12 sponsor__head">
          <div className="sponsor__text">
            <FitTitle lines={['Backed by', 'local business']} max={170} />
            <p className="lead measure pretty" data-load style={{ '--d': '320ms' }}>
              Local businesses help put every Hockey Ends Hunger game on the ice. Here are the businesses that backed us, and
              where the money goes.
            </p>
            <a className="link" href="#partner-title" data-load style={{ '--d': '420ms' }}>
              Where the money goes
            </a>
          </div>
          <figure className="sponsor__photo" data-load="open">
            <Picture photo={photos.foodTable2025} sizes="(min-width: 1024px) 50vw, 100vw" pos="0% 40%" priority />
            <figcaption className="hero__caption">The 2025 sponsor banner beside the food drive table</figcaption>
          </figure>
        </div>
      </section>

      <section className="section ground-navy on-dark boards" aria-labelledby="boards-title">
        <div className="wrap">
          <h2 id="boards-title" className="display h-head" data-reveal>
            Thank you, 2025 sponsors
          </h2>
          <p className="lead boards__note" data-reveal style={{ '--i': 1 }}>
            These businesses put their names on our boards last year.
          </p>
          <ul className="boards__rail" data-reveal style={{ '--i': 2 }}>
            {sponsors2025.map((name) => (
              <li className="board" key={name}>
                <span className="board__name display">{name}</span>
                <span className="board__kick" aria-hidden="true" />
              </li>
            ))}
          </ul>
          <div className="boards__photos boards__photos--wide">
            <figure data-reveal="shutter">
              <Picture photo={photos.mayorFood2025} sizes="100vw" pos="50% 12%" />
              <figcaption className="small">The sponsor banner behind the 2025 food drive collection</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section ground-paper partner" aria-labelledby="partner-title">
        <div className="wrap grid12">
          <div className="partner__why">
            <h2 id="partner-title" className="display h-head" data-reveal>
              Where it all goes
            </h2>
            <ul className="partner__list">
              {goes.map((r, i) => (
                <li key={r} className="lead" data-reveal style={{ '--i': i + 1 }}>
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div className="partner__options">
            <h3 className="h-lead" data-reveal>
              Year by year
            </h3>
            {[...results].reverse().map((r, i) => (
              <div key={r.year} className={`option tone-${['0', '1', '3'][i % 3]}`} data-reveal style={{ '--i': i + 1 }}>
                <p className="display option__name">{r.year}</p>
                <p>
                  ${fmt(r.dollars)} raised and {fmt(r.pounds)} pounds of food for the Aurora Food Pantry.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Sponsors;

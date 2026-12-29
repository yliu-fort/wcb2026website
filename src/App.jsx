import { useEffect, useRef, useState } from 'react';

import {
  CONF,
  EMAILS,
  FORMS,
  KEY_DATES,
  SPEAKERS,
  COMMITTEES,
  THEMES,
  PAST_EDITIONS,
  HOSTS,
  PARTNERS,
  VENUE,
  ACCOMMODATION,
  FUNDING,
  placeholderForms,
  asset,
  download,
  homeUrl,
  pageUrl,
} from './config.js';

const HOME_URL = homeUrl();
// The pages beside the workshop page. Each key is the page's folder and its
// data-page.
const PAGES = {
  registration: pageUrl('registration'),
  application: pageUrl('application'),
  accommodation: pageUrl('accommodation'),
};

// Which page this is. Each HTML entry point (index.html, registration/index.html
// and so on) names itself on the root element, and all of them load the same
// bundle.
const PAGE =
  (typeof document !== 'undefined' &&
    document.getElementById('root')?.dataset.page) ||
  'home';

// Link to a section of the workshop page. On that page it is a plain in-page
// anchor; from the other pages it has to name the page as well.
const section = (id) => (PAGE === 'home' ? `#${id}` : `${HOME_URL}#${id}`);

// ============ Components ============

// The red marker after a deadline: "(extended)" once it has been moved, so that
// nobody plans on it moving again, and "(closed)" once it has passed. One
// component, so that the places that give the same deadline cannot disagree
// about how it looks. Renders nothing when `when` is false, which is how the
// marker comes off again.
function DateMark({ when, text }) {
  if (!when) return null;
  return (
    <>
      {' '}
      <span className="date-mark">({text})</span>
    </>
  );
}

// Rendered only during development, so a placeholder form URL cannot be missed
// the way an earlier dead registration link in production was.
function ConfigWarning() {
  const missing = placeholderForms();
  if (!import.meta.env.DEV || missing.length === 0) return null;
  return (
    <div className="config-warning">
      <strong>Placeholder form URL{missing.length > 1 ? 's' : ''}:</strong>{' '}
      {missing.join(' & ')} — set the real Skjemaker links in{' '}
      <code>src/config.js</code> before deploying.
    </div>
  );
}

function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar-inner">
        <span>{CONF.dates} · {CONF.city}</span>
        <span>
          Contact: <a href={`mailto:${EMAILS.information}`}>{EMAILS.information}</a>
        </span>
      </div>
    </div>
  );
}

// Nav labels are shorter than the section headings they point at, which is what
// lets ten of them sit on one row. The header is wider than the 1100px column of
// the page for the same reason, and the breakpoint in styles.css is set from the
// width of this row: change the items and both have to be checked again.
// Information for Authors is not here; it is linked from the hero and sits
// directly beneath the Abstracts section.
//
// An item is a section of the workshop page (#id) or a page of its own. The
// 'Registration' item opens the registration page, while the 'Register' button
// beside it opens the form itself.
const NAV_ITEMS = [
  { label: 'About', id: 'introduction' },
  { label: 'Speakers', id: 'speakers' },
  { label: 'Key Dates', id: 'key-dates' },
  { label: 'Abstracts', id: 'abstracts' },
  { label: 'Registration', page: 'registration' },
  { label: 'Application', page: 'application' },
  { label: 'Accommodation', page: 'accommodation' },
  { label: 'Venue', id: 'venue' },
  { label: 'Organisation', id: 'organization' },
  { label: 'Sponsors', id: 'sponsors' },
];

function Header() {
  // Below the width where the full row fits, the nav collapses behind this
  // toggle. It used to be `display: none` with nothing in its place, so a phone
  // got a header with no navigation in it at all.
  const [open, setOpen] = useState(false);

  // Escape closes it, which is the one keyboard behaviour a disclosure like
  // this is expected to have and the one that is easiest to leave out.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a href={section('top')} className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true"></span>
          <span className="brand-text">
            <span className="brand-title">{CONF.shortName}</span>
            <span className="brand-sub">Waves &amp; Wave-Coupled Processes</span>
          </span>
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </button>
        <nav className={`nav${open ? ' nav-open' : ''}`} id="site-nav">
          {NAV_ITEMS.map(({ label, id, page }) => (
            <a
              key={label}
              href={page ? PAGES[page] : section(id)}
              aria-current={page === PAGE ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          {CONF.registrationOpen && (
            <a
              className="nav-cta"
              href={FORMS.registration.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              Register
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-inner">
        <span className="tag">{CONF.shortName}</span>
        <h1>{CONF.fullName}</h1>
        <p className="lede">{CONF.subtitle}</p>
        {/* No separator elements: the dots are drawn by CSS on the item that
            follows them, so a wrap can never leave one stranded on a line of
            its own — which is what happened at 375px. */}
        <div className="hero-meta">
          <span><strong>{CONF.dates}</strong></span>
          <span><strong>{CONF.city}</strong></span>
          <span>Hosted by {CONF.host}</span>
        </div>
        <div className="hero-actions">
          {CONF.abstractClosed ? (
            <a className="btn btn-primary" href={PAGES.registration}>Registration details</a>
          ) : (
            <a className="btn btn-primary" href="#abstracts">Submit an Abstract</a>
          )}
          <a className="btn btn-outline" href="#for-authors">Information for Authors</a>
        </div>
        {/* Required wording: keep this sentence as it is, on the first screen. */}
        <p className="hero-open">
          This workshop is open to everyone with an interest in waves and
          wave-coupled processes.
        </p>
      </div>
    </section>
  );
}

function Introduction() {
  return (
    <section className="band scroll-anchor" id="introduction">
      <div className="container">
        <h2 className="section-title">Introduction</h2>
        <p className="lead">
          Over the years, it has become clear that ocean surface waves play a
          critical role in the Earth System, modulating many surface exchanges
          — from tropical cyclones to the marginal ice zone, as well as acting
          in the atmospheric boundary layer and the upper ocean. Accounting for
          their impacts in ocean circulation, extreme marine weather, climate
          and other large-scale systems has recently attracted renewed interest
          and requires much attention.
        </p>
        <p>
          After the previous seven successful workshops in{' '}
          {PAST_EDITIONS.join(', ')}, {CONF.host} will organise the
          8<sup>th</sup> Workshop on Waves and Wave-Coupled Processes in{' '}
          {CONF.city}, aiming to foster discussion and collaboration within
          this field among the wider community. The meeting will be conducted
          in plenary, with time reserved for discussion to identify key
          research and technological questions relevant for the uptake of
          wave information in Earth System models.
        </p>
      </div>
    </section>
  );
}

// Academic titles carried in the name string. Committee members are listed with
// one, keynote speakers are not, and the initials have to come from the person's
// own name either way — without this, "A/Prof. Yan Li" initials to "AL".
const TITLE = /^(a\/prof|assoc|associate|prof|professor|dr|mr|ms|mrs|mx)\.?$/i;

// Circular portrait with the name plate below. Until a portrait file is
// supplied the circle carries the person's initials.
//
// Shared by the keynote grid and the organisation grid so the two cannot drift;
// `size` picks the modifier class rather than a second implementation.
function Portrait({ name, photo, credit, size }) {
  // Where the credit label currently sits, in viewport coordinates, or null
  // when it is hidden. Hooks run before the early returns below, unconditionally.
  const [tip, setTip] = useState(null);
  const holdRef = useRef(null);
  const wrapRef = useRef(null);

  // A press that never ends — the finger leaves, the component unmounts — would
  // otherwise fire its timer into a dead component.
  useEffect(() => () => clearTimeout(holdRef.current), []);

  const cls = `portrait${size === 'sm' ? ' portrait-sm' : ''}`;

  if (!photo) {
    const parts = name.split(/\s+/).filter(Boolean).filter((p) => !TITLE.test(p));
    const initials =
      parts.length === 0
        ? '?'
        : (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    return (
      <div className={`${cls} portrait-initials`} aria-hidden="true">
        {initials}
      </div>
    );
  }

  const img = <img className={cls} src={asset(photo)} alt={name} />;
  if (!credit) return img;

  const creditId = `credit-${photo.replace(/[^a-z0-9]+/gi, '-')}`;
  const show = (x, y) => setTip({ x, y });
  const hide = () => {
    clearTimeout(holdRef.current);
    holdRef.current = null;
    setTip(null);
  };

  // Pointer events rather than separate mouse and touch handlers: one code path
  // for both, and `pointerType` says which one is asking. Touch also raises
  // compatibility mouse events, so handling both would fire twice on a phone.
  const onDown = (e) => {
    if (e.pointerType === 'mouse') return;
    const { clientX, clientY } = e;
    // Long press, not tap. A tap does nothing and any movement cancels, so
    // scrolling past a face never pops the label open.
    holdRef.current = setTimeout(() => show(clientX, clientY), 450);
  };
  const onMove = (e) => {
    if (e.pointerType === 'mouse') show(e.clientX, e.clientY);
    else if (holdRef.current) hide();
  };
  // Keyboard focus has no pointer to follow, so anchor under the circle.
  const fromFocus = () => {
    const r = wrapRef.current.getBoundingClientRect();
    show(r.left + r.width / 2, r.bottom - 10);
  };

  // Flip the label rather than let it hang off the edge of the window.
  const flipX = tip && tip.x > window.innerWidth - 190;
  const flipY = tip && tip.y > window.innerHeight - 60;

  // Two spans, and the split matters. The inner one is clipped to the circle so
  // that only the visible portrait answers the pointer — the square's corners
  // and the empty width of the card do not. The label cannot live inside it: a
  // clip-path clips its descendants, fixed-position ones included, so the label
  // would be cut away the moment it appeared. It sits outside as a sibling.
  //
  // Focus is on the outer span for the same reason: an outline drawn on the
  // clipped element would be clipped off with everything else outside the
  // circle. Pointer in, keyboard out.
  return (
    <span
      ref={wrapRef}
      className="portrait-credited"
      tabIndex={0}
      aria-describedby={creditId}
      onFocus={fromFocus}
      onBlur={hide}
    >
      <span
        className="portrait-hit"
        onPointerEnter={(e) => e.pointerType === 'mouse' && show(e.clientX, e.clientY)}
        onPointerMove={onMove}
        onPointerLeave={hide}
        onPointerDown={onDown}
        onPointerUp={hide}
        onPointerCancel={hide}
        onContextMenu={(e) => {
          // Only while our own long press is open, so right-click still offers
          // "save image" on a desktop.
          if (tip) e.preventDefault();
        }}
      >
        {img}
      </span>
      <span id={creditId} className="visually-hidden">
        Photograph by {credit}
      </span>
      {tip && (
        <span
          className={`portrait-credit${flipX ? ' flip-x' : ''}${flipY ? ' flip-y' : ''}`}
          style={{ left: tip.x, top: tip.y }}
          aria-hidden="true"
        >
          Photo: {credit}
        </span>
      )}
    </span>
  );
}

function Speakers() {
  return (
    <section className="band alt scroll-anchor" id="speakers">
      <div className="container">
        <h2 className="section-title">Keynote Speakers</h2>
        <div className="speakers-grid">
          {SPEAKERS.map((s) => (
            <div key={s.name} className="speaker-card">
              <Portrait name={s.name} photo={s.photo} credit={s.credit} />
              <div className="speaker-name">{s.name}</div>
              {s.affil && <div className="speaker-affil">{s.affil}</div>}
              <div className="speaker-topic">{s.topic}</div>
              {s.tentative && <span className="speaker-tag">Tentative</span>}
            </div>
          ))}
        </div>
        <p className="section-note">
          Further keynote speakers may be announced in due course.
        </p>
      </div>
    </section>
  );
}

function Themes() {
  return (
    <section className="band scroll-anchor" id="themes">
      <div className="container">
        <h2 className="section-title">Research Themes</h2>
        <p>The workshop will cover the following research themes:</p>
        <ul className="theme-list">
          {THEMES.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function KeyDates() {
  return (
    <section className="band alt scroll-anchor" id="key-dates">
      <div className="container">
        <h2 className="section-title">Key Dates</h2>
        <div className="dates-grid">
          {KEY_DATES.map((d, i) => (
            <div key={i} className={`date-card ${d.deadline ? 'deadline' : ''}`}>
              <div className="label">{d.label}</div>
              <div className="value">
                {d.value}
                <DateMark when={d.extended && !d.closed} text="extended" />
                <DateMark when={d.closed} text="closed" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AbstractsRegistration() {
  return (
    <section className="register scroll-anchor" id="abstracts">
      {/* The section was #registration until the registration page existed.
          Links already sent out in emails still point there. */}
      <span id="registration" className="scroll-anchor" aria-hidden="true"></span>
      <div className="container">
        <h2>Abstracts &amp; Registration</h2>
        <p className="lead">
          The workshop is open to everyone with an interest in waves and
          wave-coupled processes.
        </p>
        <div className="absreg-grid">
          <div className="absreg-card">
            <h3>Abstract submission</h3>
            {CONF.abstractClosed ? (
              <p>
                Abstract submission closed on{' '}
                <strong>{CONF.abstractDeadline}</strong>. Only keynote and
                dedicated speakers can still submit; please start from the
                template and follow the instructions in{' '}
                <a href="#for-authors">Information for Authors</a>.
              </p>
            ) : (
              <p>
                Submit a one-page abstract in PDF format between{' '}
                <strong>{CONF.abstractOpens}</strong> and{' '}
                <strong>{CONF.abstractDeadline}</strong>
                <DateMark when={CONF.abstractDeadlineExtended} text="extended" />. Please start from the
                template and follow the instructions in{' '}
                <a href="#for-authors">Information for Authors</a>.
              </p>
            )}
            <p>
              Every submission receives an email receipt with an abstract
              ID — keep it for later. The receipt is sent automatically from{' '}
              <code>noreply@uib.no</code>; add it to your contacts so the
              receipt is not filtered as spam.
            </p>
            {/* Once closed, the form is for a few invited people, so it drops to
                the outline style and says whom it is for. */}
            <a
              className={`btn ${CONF.abstractClosed ? 'btn-outline' : 'btn-primary'}`}
              href={FORMS.abstract.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {CONF.abstractClosed
                ? 'Form for keynote and dedicated speakers ↗'
                : 'Submit an Abstract ↗'}
            </a>
          </div>
          <div className="absreg-card">
            <h3>Registration</h3>
            <p>
              {CONF.registrationOpen ? (
                <>Registration is <strong>open</strong></>
              ) : (
                <>
                  Registration is expected to open in{' '}
                  <strong>{CONF.registrationOpens}</strong>
                </>
              )}{' '}
              and closes on <strong>{CONF.registrationDeadline}</strong>, for
              presenting authors and other participants alike.
            </p>
            <p>
              The registration types, what they include and the fees are set
              out on the registration page.
            </p>
            <a className="btn btn-primary" href={PAGES.registration}>
              Registration details
            </a>
          </div>
        </div>
        <div className="register-note">
          Questions — about an abstract, registration, fees, or an invitation
          letter for a visa — go to{' '}
          <a href={`mailto:${EMAILS.information}`} className="register-note-link">
            {EMAILS.information}
          </a>.
        </div>
      </div>
    </section>
  );
}

function InfoForAuthors() {
  return (
    <section className="band scroll-anchor" id="for-authors">
      <div className="container">
        <h2 className="section-title">Information for Authors</h2>
        <ul className="authors-list">
          <li>
            <strong>Format.</strong> Abstracts are limited to one A4 page as a
            PDF file, including any figures and references. Please start from
            the template:{' '}
            <a href={download('bergen2027-abstract-template.docx')}>Word</a>
            {' '}·{' '}
            <a href={download('bergen2027-abstract-template.tex')}>LaTeX</a>.
          </li>
          <li>
            <strong>Submission.</strong>{' '}
            {CONF.abstractClosed ? (
              <>
                Abstract submission closed on {CONF.abstractDeadline}. Keynote
                and dedicated speakers can still submit through the{' '}
                <a href="#abstracts">abstract submission form</a>. Every
                submission receives an email receipt with an abstract ID; it is
                required when registering as a presenting author.
              </>
            ) : (
              <>
                Abstracts are submitted through the{' '}
                <a href="#abstracts">abstract submission form</a> between{' '}
                {CONF.abstractOpens} and {CONF.abstractDeadline}
                <DateMark when={CONF.abstractDeadlineExtended} text="extended" />. You will receive
                an email receipt with an abstract ID; it is required when
                registering as a presenting author.
              </>
            )}
          </li>
          <li>
            <strong>Corrections and withdrawals.</strong> Submissions cannot be
            edited. To correct one, submit again and answer “Yes” to the
            replacement question, quoting the abstract ID of the submission it
            replaces. To withdraw an abstract, write to{' '}
            <a href={`mailto:${EMAILS.information}`}>{EMAILS.information}</a> — the
            committee confirms every withdrawal to the address on the original
            submission before it takes effect.
          </li>
          <li>
            <strong>Decisions.</strong> Notifications of acceptance are
            expected in {CONF.decisionDate}.
          </li>
          <li>
            <strong>Presentation.</strong> Presentations can only be given by
            registered participants: presenting authors must complete{' '}
            <a href={PAGES.registration}>registration</a> by{' '}
            {CONF.registrationDeadline}. The meeting
            is conducted in plenary; presentation formats and allocated times
            will be communicated with the notification of acceptance.
          </li>
          <li>
            <strong>Accommodation.</strong> Participants book and pay for their
            own accommodation. A limited number of rooms are held for the
            workshop at the venue, {VENUE.name}, at a discounted rate:{' '}
            <strong>{ACCOMMODATION.singleRoom}</strong> for a single room and{' '}
            <strong>{ACCOMMODATION.doubleRoom}</strong> for a double room, per
            night with breakfast included. Rooms at this rate must be booked by{' '}
            {ACCOMMODATION.bookBy}. See{' '}
            <a href={PAGES.accommodation}>Accommodation</a> for how to reserve.
          </li>
        </ul>
      </div>
    </section>
  );
}

function Venue() {
  // OpenStreetMap embed rather than Google Maps: Google is blocked in mainland
  // China and mainland participants are part of the audience.
  const d = 0.006;
  const bbox = [VENUE.lon - d, VENUE.lat - d / 2, VENUE.lon + d, VENUE.lat + d / 2].join('%2C');
  const osmSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${VENUE.lat}%2C${VENUE.lon}`;
  return (
    <section className="band alt scroll-anchor" id="venue">
      <div className="container">
        <h2 className="section-title">Venue</h2>
        <div className="venue-grid">
          <div className="venue-info">
            <p>
              The workshop, hosted by {CONF.host}, takes place at the{' '}
              <strong>{VENUE.name}</strong> in central Bergen, directly by the
              Bergen railway station. Bergen, on Norway&apos;s western coast,
              is a major centre for ocean and climate research and is well
              connected by direct flights to major European hubs.
            </p>
            <div className="addr">
              <strong>{VENUE.name}</strong><br />
              {VENUE.address.map((line) => (
                <span key={line}>{line}<br /></span>
              ))}
            </div>
            <p style={{ marginTop: 16 }}>
              The nearest international airport is Bergen Airport, Flesland
              (BGO), with light rail and bus connections to the city centre.
              For hotel rooms, see{' '}
              <a href={PAGES.accommodation}>Accommodation</a>. Further travel
              information will be announced.
            </p>
            <p>
              {/* Name and city, not the street address: a full address of this
                  hotel fails to geocode (Nominatim returns nothing for it),
                  while "<name>, Bergen, Norway" resolves to the building. */}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${VENUE.name}, ${CONF.city}`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps →
              </a>
            </p>
          </div>
          <iframe
            className="venue-map"
            title={`Map of ${VENUE.name}, Bergen`}
            src={osmSrc}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function Organization() {
  return (
    <section className="band scroll-anchor" id="organization">
      <div className="container">
        <h2 className="section-title">Organisation</h2>
        {COMMITTEES.map((c) => (
          <div key={c.title} className="org-block">
            <h3 className="org-block-title">{c.title}</h3>
            <div className="people-grid">
              {c.members.map((m) => (
                <div key={m.name} className="person-card">
                  <Portrait
                    name={m.name}
                    photo={m.photo}
                    credit={m.credit}
                    size="sm"
                  />
                  <div className="person-name">{m.name}</div>
                  {[].concat(m.affil).map((a) => (
                    <div key={a} className="person-affil">{a}</div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Renders an image logo when a file is available, otherwise a text tile.
function LogoTile({ name, logo }) {
  return (
    <div className={`sponsor-logo ${logo ? '' : 'text-logo'}`}>
      {logo ? <img src={asset(logo)} alt={name} title={name} /> : name}
    </div>
  );
}

function Organisers() {
  return (
    <section className="band alt scroll-anchor" id="organisers">
      <div className="container">
        <h2 className="section-title">Organisers &amp; Partner Institutions</h2>
        <p>
          The workshop is organised by {CONF.host}, with the support of the
          partner institutions represented on the Organising Committee.
        </p>
        <div className="sponsor-strip hosts-strip">
          {HOSTS.map((h) => (
            <LogoTile key={h.name} {...h} />
          ))}
        </div>
        <div className="sponsor-strip">
          {PARTNERS.map((p) => (
            <LogoTile key={p.name} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}

// The ERC project's name, written as the project writes it and linked to its
// CORDIS record.
function ErcProject() {
  return (
    <a href={FUNDING.ercProjectUrl} target="_blank" rel="noopener noreferrer">
      {FUNDING.ercProject}
    </a>
  );
}

function Sponsors() {
  return (
    <section className="band scroll-anchor" id="sponsors">
      <div className="container">
        <h2 className="section-title">Sponsors</h2>
        <p>
          The workshop is supported by the European Research Council (ERC)
          through the Starting Grant project <ErcProject />, and by the
          Research Council of Norway through the EVALMIT network.
          {/* TODO: add the ERC grant agreement number and the RCN project
              number to this acknowledgment once provided. */}
        </p>
        <FundingStrip />
      </div>
    </section>
  );
}

// The funders' marks and the EU disclaimer. Shared by the Sponsors section of
// the workshop page and the one on the application page, so that the sizing
// the EU emblem rules depend on cannot differ between the two.
function FundingStrip() {
  return (
    <>
      <div className="funding-strip">
        {/* ERC publishes this as one file: the EU emblem with the spelled-out
            funding statement, a rule, then the ERC logo. Using it rather than
            composing the two by hand is what satisfies "the EU emblem and the
            ERC logo should always be represented together in equal sizing" —
            the proportions are the ones ERC ships, not ones we chose.

            It also carries the 2021–2027 obligation to spell out "Funded by
            the European Union" next to the emblem. Sizing against the RCN mark
            beside it is set in styles.css. */}
        <div className="funding-item erc-eu-lockup">
          <img
            src={asset('logo-erc-eu.png')}
            alt="Funded by the European Union — European Research Council, established by the European Commission"
          />
        </div>
        {/* Not the Research Council's institutional logo: their brand rules say
            a funded project must use this dedicated "Funded by" mark instead.
            English version of Forskningsradet_Stottet-logo. */}
        <div className="funding-item rcn-mark">
          <img
            src={asset('logo-rcn-funded.svg')}
            alt="Funded by The Research Council of Norway"
          />
          <span className="funding-sub">EVALMIT network</span>
        </div>
        <div className="funding-item matnorveg-mark">
          <img
            src={asset('logo-matnorveg.svg')}
            alt="MatNorVeg — Norwegian Mathematics Network"
          />
        </div>
      </div>
      <p className="funding-disclaimer">
        Funded by the European Union. Views and opinions expressed are
        however those of the author(s) only and do not necessarily reflect
        those of the European Union or the European Research Council
        Executive Agency. Neither the European Union nor the granting
        authority can be held responsible for them.
      </p>
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <h4>{CONF.shortName}</h4>
          <div>{CONF.fullName}</div>
          <div>{CONF.dates} · {CONF.city}</div>
        </div>
        <div>
          <h4>Contact</h4>
          <div><a href={`mailto:${EMAILS.information}`}>{EMAILS.information}</a></div>
        </div>
        <div>
          <h4>Quick Links</h4>
          <div className="footer-links">
            <a href={section('speakers')}>Speakers</a> ·{' '}
            <a href={section('abstracts')}>Abstracts</a> ·{' '}
            <a href={PAGES.registration}>Registration</a> ·{' '}
            <a href={PAGES.application}>Application</a> ·{' '}
            <a href={PAGES.accommodation}>Accommodation</a> ·{' '}
            <a href={section('venue')}>Venue</a>
          </div>
        </div>
      </div>
      <div className="footer-legal">
        © {CONF.shortName} Organising Committee. Hosted by {CONF.host}.
      </div>
    </footer>
  );
}

// ============ Pages beside the workshop page ============
// Registration, application and accommodation are pages of their own rather than
// sections of the workshop page, so each can be linked to directly from emails.
function PageHero({ tag, title, note }) {
  return (
    <section className="hero hero-compact">
      <div className="hero-inner">
        <span className="tag">{tag}</span>
        <h1>{title}</h1>
        <p className="lede">
          {CONF.dates} · {CONF.city}
        </p>
        {note && <p className="hero-open">{note}</p>}
      </div>
    </section>
  );
}

const PARTIAL_PROGRAMME = [
  '4 days of scientific programme',
  '2 coffee breaks daily',
  '4 lunches',
  'Networking events',
];
const FULL_PROGRAMME = [...PARTIAL_PROGRAMME, 'Conference dinner'];

// A date tile's value while registration is closed. The registration page then
// gives no registration dates (see `registrationOpen` in config.js); the
// workshop page keeps the ones it gives.
function ToBeAnnounced() {
  return <div className="value tba">To be announced</div>;
}

function RegistrationPage() {
  const application = <a href={PAGES.application}>approved application</a>;
  const open = CONF.registrationOpen;
  return (
    <main>
      {/* The organisers' wording (29 December 2026), under the dates. */}
      <PageHero
        tag="Registration"
        title={`Register for the ${CONF.fullName}`}
        note="The workshop is open to all interested participants. Registration is required for all participants."
      />

      <section className="band scroll-anchor" id="timeline">
        <div className="container reg-body">
          <h2 className="section-title">Timeline</h2>
          <p>
            {open ? (
              <>
                Key dates for registration and for applications for discounted
                or no-fee registration.
              </>
            ) : (
              <>
                Registration is not open yet. Its dates will be announced on this
                page.
              </>
            )}
          </p>
          <div className="dates-grid">
            <div className="date-card">
              <div className="label">{open ? 'Registration' : 'Registration opens'}</div>
              {open ? <div className="value">Open now</div> : <ToBeAnnounced />}
              <p className="note">Open to all participants, presenting or not.</p>
            </div>
            <div className="date-card deadline">
              <div className="label">Application deadline</div>
              {/* While registration is closed, the tile points to the
                  application page for this deadline. The "How to apply" box
                  below gives the date as well. */}
              <div className="value">
                {open ? (
                  CONF.waiverDeadline
                ) : (
                  <a href={PAGES.application}>On the Application page</a>
                )}
              </div>
              <p className="note">
                Discounted or no-fee registration. Presenting authors only.
              </p>
            </div>
            <div className="date-card">
              <div className="label">Notification</div>
              <div className="value">Rolling</div>
              <p className="note">
                Each application is assessed and answered individually, until the
                maximum number of places is reached.
              </p>
            </div>
            <div className="date-card deadline">
              <div className="label">Registration closes</div>
              {open ? <div className="value">{CONF.registrationDeadline}</div> : <ToBeAnnounced />}
              <p className="note">Last day to register and pay.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band alt scroll-anchor" id="programme">
        <div className="container reg-body">
          <h2 className="section-title">Full and partial programme</h2>
          <p>
            Most registrations cover the full programme. The partial programme
            carries no fee and is available only to approved presenting authors.
            Every presenting author must register for their abstract to be
            included in the scientific programme.
          </p>
          <div className="option-grid">
            <div className="option-card">
              <span className="pill">Full programme</span>
              <h3>Day 1 to Day 4</h3>
              <ul>
                {FULL_PROGRAMME.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="option-card">
              <span className="pill pill-partial">Partial programme</span>
              <h3>Day 1 to Day 4</h3>
              <p>Covers part of the programme. No fee, by approval.</p>
              <ul>
                {PARTIAL_PROGRAMME.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="band scroll-anchor" id="fees">
        <div className="container reg-body">
          <h2 className="section-title">Registration fees</h2>
          {/* The four types are the categories of the registration form, in the
              same order. If they change in Skjemaker, change them here too. */}
          {/* The organisers' wording (29 December 2026): keep it as it is. */}
          <p>
            There are four registration types. All participants are required to
            register by the scheduled deadline and responsible for choosing the
            registration type that suits your contribution.
          </p>
          <div className="option-grid option-grid-4">
            <div className="option-card">
              <div className="label">Type 1</div>
              <h3>Regular</h3>
              <div className="price">{CONF.registrationFee}</div>
              <p>Full programme. No application needed.</p>
            </div>
            <div className="option-card">
              <div className="label">Type 2</div>
              <h3>Approved application, discounted</h3>
              <div className="price">{CONF.discountedFee}</div>
              <p>
                Full programme. For eligible presenting authors with
                an {application}.
              </p>
            </div>
            <div className="option-card">
              <div className="label">Type 3</div>
              <h3>Approved application, no fee</h3>
              <div className="price">No fee</div>
              <p>
                Partial programme only. For eligible presenting authors with
                an {application}.
              </p>
            </div>
            <div className="option-card">
              <div className="label">Type 4</div>
              <h3>Regular, approved in advance</h3>
              <div className="price">Fee waived</div>
              <p>
                Full programme. Only for participants approved in advance by the
                committee.
              </p>
            </div>
          </div>
          {/* The id is older than this note: emails link to
              /registration/#fee-waiver. The organisers' wording (29 December
              2026), which gives the application deadline even while
              registration is closed. */}
          <div className="reg-info scroll-anchor" id="fee-waiver">
            <strong>How to apply for types 2 and 3.</strong> Applications are open
            to presenting authors only, until {CONF.waiverDeadline}. Each
            application is assessed individually, and you will be notified
            individually until the maximum number of places is reached.
          </div>
          {/* The committee's disclaimer. It sits directly above the button so that
              nobody reaches the form from this page without passing it. */}
          <div className="reg-notice" role="note">
            <strong>Before you register.</strong> Registration fees are not
            refunded once paid. You are responsible for the information you enter,
            including the registration type you choose, so please check it before
            you submit the form.
          </div>
          <div className="join scroll-anchor" id="register">
            <h2>Ready to join us?</h2>
            <p>
              Choose your registration type in the form. Presenting authors also
              need the abstract ID from their abstract receipt.
            </p>
            {open ? (
              <a
                className="btn btn-primary"
                href={FORMS.registration.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Register ↗
              </a>
            ) : (
              <span className="btn btn-soon">Registration not yet open</span>
            )}
            <p className="join-note">
              Questions?{' '}
              <a href={`mailto:${EMAILS.information}`}>{EMAILS.information}</a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function ApplicationPage() {
  const grant = CONF.grantName;
  return (
    <main>
      <PageHero tag={grant} title={`Apply for the ${grant}`} />

      <section className="band">
        <div className="container reg-body">
          <h2 className="section-title">Who can apply for the grant</h2>
          <p>
            We value the contributions of participants at the early career stage
            and are delighted to support their participation. Thanks to our
            sponsors, we are able to offer the {grant}. A limited number of
            grants are available.
          </p>
          {/* Who qualifies is the application form's own terms. If they change
              in Skjemaker, change them here too. */}
          <p>
            Applications for the grant are open to presenting authors only. You
            can apply if you meet one of the following criteria:
          </p>
          <ul className="authors-list">
            <li>You are a PhD student, or within five years of your PhD.</li>
            <li>
              You hold a faculty position and are within the first three years of
              your appointment.
            </li>
          </ul>
        </div>
      </section>

      <section className="band alt">
        <div className="container reg-body">
          <h2 className="section-title">{grant}</h2>
          {/* On the registration page the grant is type 3, the partial programme
              at no fee, and type 2, the full programme at the extra cost. */}
          <p>
            Our sponsors help make it possible for more researchers to join us in
            Bergen. Only a limited number of grants are available, and they are
            awarded after individual assessment. If your application is approved,
            you will receive the {grant}: your registration fee for the partial
            programme is covered by our sponsors, with support equivalent to{' '}
            {CONF.grantAmount}. A successful applicant may opt for the full
            programme at an extra cost upon registration. The grant is applied
            directly to your registration fee and covers registration only. It is
            not paid out as cash, and travel and accommodation are not included.
            To receive the grant, you need to apply here and have your application
            approved before you register. What the partial and full programme
            include and the registration fee options are listed on the{' '}
            <a href={`${PAGES.registration}#programme`}>registration page</a>.
          </p>
          <div className="option-grid grant-grid">
            <div className="option-card">
              <div className="label">{grant}</div>
              <div className="price">{CONF.grantAmount}</div>
              <p>Applied directly to your registration fee. Not a cash payment.</p>
            </div>
          </div>
          <p className="section-note">
            Registration with a waived fee is offered to participants approved in
            advance by the committee.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="container reg-body">
          <h2 className="section-title">Apply</h2>
          <div className="dates-grid apply-grid">
            <div className="date-card deadline">
              <div className="label">Apply by</div>
              <div className="value">{CONF.waiverDeadline}</div>
              <p className="note">We look forward to receiving your application.</p>
            </div>
            <div className="date-card">
              <div className="label">Notification</div>
              <div className="value">Rolling</div>
              <p className="note">
                Each application is considered individually, and we will get back
                to you individually, until all the grants have been awarded.
              </p>
            </div>
          </div>
          <p>
            <a
              className="btn btn-primary"
              href={FORMS.waiver.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Apply for the {grant} ↗
            </a>
          </p>
          <p className="section-note">
            Questions? We are happy to help at{' '}
            <a href={`mailto:${EMAILS.information}`}>{EMAILS.information}</a>.
          </p>
        </div>
      </section>

      <section className="band alt scroll-anchor" id="sponsors">
        <div className="container reg-body">
          <h2 className="section-title">Sponsors</h2>
          <p>
            Our sponsors make the {grant} possible. The European Research Council
            (ERC), through the Starting Grant project <ErcProject />, and the
            Research Council of Norway, through the EVALMIT network, support the
            applications of a limited number of approved presenting authors. The
            workshop itself is not free of charge: the grant is awarded after an
            individual assessment of each application, and all other participants
            register by following the{' '}
            <a href={PAGES.registration}>registration page</a>.
          </p>
          <FundingStrip />
        </div>
      </section>
    </main>
  );
}

function AccommodationPage() {
  return (
    <main>
      <PageHero tag="Accommodation" title="Hotel rooms at the workshop venue" />

      <section className="band">
        <div className="container reg-body">
          <h2 className="section-title">Workshop room rates</h2>
          <p>
            A limited number of rooms are reserved for the workshop period at the
            venue, {VENUE.name} ({VENUE.address.join(', ')}), at a special rate,
            as follows. Rooms are allocated on a first come, first served basis.
          </p>
          <div className="dates-grid">
            <div className="date-card">
              <div className="label">Single room</div>
              <div className="value">{ACCOMMODATION.singleRoom}</div>
              <p className="note">Per night, breakfast included.</p>
            </div>
            <div className="date-card">
              <div className="label">Double room</div>
              <div className="value">{ACCOMMODATION.doubleRoom}</div>
              <p className="note">Per night, breakfast included.</p>
            </div>
            <div className="date-card deadline">
              <div className="label">Reservation deadline</div>
              <div className="value">{ACCOMMODATION.bookBy}</div>
              <p className="note">Last day to book a room at this rate.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band alt">
        <div className="container reg-body">
          <h2 className="section-title">Reservation</h2>
          <p>
            Participants are responsible for their own accommodation. Contact{' '}
            <a href={VENUE.url} target="_blank" rel="noopener noreferrer">
              {VENUE.name}
            </a>{' '}
            to reserve your room and state the reference number. The reference
            number is required to receive the workshop rate and can be requested
            by email from{' '}
            <a href={`mailto:${EMAILS.information}`}>{EMAILS.information}</a>.
            Reservations must be made by {ACCOMMODATION.bookBy}.
          </p>
        </div>
      </section>
    </main>
  );
}

const PAGE_COMPONENTS = {
  registration: RegistrationPage,
  application: ApplicationPage,
  accommodation: AccommodationPage,
};

export default function App() {
  const Page = PAGE_COMPONENTS[PAGE];
  if (Page) {
    return (
      <>
        <ConfigWarning />
        <TopBar />
        <Header />
        <Page />
        <Footer />
      </>
    );
  }

  return (
    <>
      <ConfigWarning />
      <TopBar />
      <Header />
      <Hero />
      <Introduction />
      <Speakers />
      <Themes />
      <KeyDates />
      <AbstractsRegistration />
      <InfoForAuthors />
      <Venue />
      <Organization />
      <Organisers />
      <Sponsors />
      <Footer />
    </>
  );
}

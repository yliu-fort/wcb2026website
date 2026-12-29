// ============================================================================
// Conference content. Everything an organiser is likely to change lives here —
// editing this file should never require touching component code.
//
// NOTE: this file is in a PUBLIC repository. Never put personal contact
// details (e.g. speakers' email addresses) in here, not even in comments.
// ============================================================================

// Whether search engines may index the site. Flip to true at launch — the
// deploy writes robots.txt from this, and every publish prints the current
// state so it is hard to leave wrong.
//
// Deliberately its own switch rather than being inferred from whether the form
// URLs are still placeholders. Those are two different questions: abstract
// submission opens 30 Aug 2026 while registration does not open until late
// December or early January,
// so the registration URL is legitimately a placeholder during the months when
// authors most need to find this site in a search.
export const SITE = {
  indexable: true,
};

export const CONF = {
  shortName: "Bergen 2027",
  fullName: "8th Workshop on Waves and Wave-Coupled Processes",
  subtitle:
    "Ocean surface waves in the Earth System — dynamics, coupling and large-scale impacts",
  dates: "12 – 15 April 2027",
  city: "Bergen, Norway",
  host: "the University of Bergen and the Norwegian Meteorological Institute",


  // Month-precision values are deliberate — the committee will refine them.
  abstractOpens: "30 August 2026",
  // Extended from 30 November 2026, announced on 30 November. While
  // `abstractDeadlineExtended` is true the site puts a red "(extended)" after
  // the date wherever it gives it, so that nobody counts on a second
  // extension; the Key Dates tile follows the same switch. Form 1 in Skjemaker
  // quotes this date in its deadline notice, so change both (see docs/forms.md).
  abstractDeadline: "15 December 2026",
  abstractDeadlineExtended: true,
  // True once the deadline has passed. The site then says that submission has
  // closed, except to keynote and dedicated speakers, and stops inviting
  // abstracts from everyone else; the Key Dates tile reads "(closed)" instead of
  // "(extended)". It does not close Form 1, which those speakers still use.
  abstractClosed: true,
  decisionDate: "December 2026",
  // True once registration has opened: the site then says so, and the Register
  // buttons lead to the form. While false the workshop page gives
  // `registrationOpens`, an expected window rather than a date, so every
  // sentence that uses it says "is expected to open". The registration page
  // gives no registration dates while it is false: they read "To be
  // announced", and its Register button is greyed out (organisers' decision,
  // 29 December 2026). It still gives the application deadline,
  // `waiverDeadline`.
  registrationOpen: false,
  registrationOpens: "late December 2026 or early January 2027",
  // One registration deadline for everyone, presenting or not.
  registrationDeadline: "12 February 2027",
  // The fees of registration types 1 and 2, as the registration page gives them.
  registrationFee: "NOK 5,500",
  discountedFee: "NOK 1,700",
  // The grant for approved applicants, as the application page names it. It
  // covers the fee for the partial programme (type 3), support equivalent to
  // `grantAmount`; the full programme (type 2) costs the fee less the grant,
  // `discountedFee`, so the three numbers change together.
  grantName: "Bergen2027 Registration Grant",
  grantAmount: "NOK 3,800",
  // Applications for types 2 and 3 go through FORMS.waiver, which quotes this
  // date too: change both.
  waiverDeadline: "30 January 2027",
};

// All the forms are built in Skjemaker (skjemaker.app.uib.no), UiB's self-hosted
// MachForm: hosted by the university rather than Google, so not blocked from
// mainland China; accepts submissions with no login; takes PDF/DOCX upload from
// external respondents; and merges the entry number into its auto-responder,
// which is how the abstract receipt issues the B27-… abstract ID the registration
// form asks presenting authors to quote. See docs/forms.md.
// Four mailboxes on the conference domain. The first three replaced wwcp2027@uib.no, an
// alias that was written into the site and both forms but never actually
// created -- every use of it bounced.
//
// The split is by *direction*, not by topic. `information` is where every
// question goes, whatever it is about, so nobody has to guess which mailbox
// their question belongs in. `abstract` and `registration` are delivery
// addresses for the forms and are deliberately never published — a published
// address collects questions whether you want it to or not.
//
// `application` was published on the registration page from November to December
// 2026, while fee-waiver applications arrived by email. They now have a form.
//
// Whatever changes here has to be carried across to Skjemaker by hand. See
// docs/forms.md.
export const EMAILS = {
  // Where Form 1 delivers submissions. Not shown on the site.
  abstract: "abstract@wavecoupling2027.eu",
  // Where Form 2 delivers registrations. Not shown on the site.
  registration: "registration@wavecoupling2027.eu",
  // The published contact address: header, footer, both forms' Reply-To, and
  // every "write to us" on the site.
  information: "information@wavecoupling2027.eu",
  // Took fee-waiver applications by email until they moved to a form
  // (FORMS.waiver) in December 2026. No longer shown on the site.
  application: "application@wavecoupling2027.eu",
};

export const FORMS = {
  abstract: {
    url: "https://skjemaker.app.uib.no/view.php?id=21385291",
  },
  registration: {
    url: "https://skjemaker.app.uib.no/view.php?id=21386961",
  },
  // Applications for discounted or no-fee registration, linked from the
  // application page.
  waiver: {
    url: "https://skjemaker.app.uib.no/view.php?id=22034634",
  },
};

// Names of forms whose URL is still a placeholder (empty array = ready).
export const placeholderForms = () =>
  Object.entries(FORMS)
    .filter(([, f]) => f.url.includes("REPLACE_WITH"))
    .map(([name]) => name);

// `extended: true` puts a red "(extended)" after the value, and `closed: true` a
// red "(closed)" in its place.
export const KEY_DATES = [
  { label: "Abstract submission opens", value: "30 Aug 2026" },
  {
    label: "Abstract submission deadline",
    value: "15 Dec 2026",
    deadline: true,
    extended: CONF.abstractDeadlineExtended,
    closed: CONF.abstractClosed,
  },
  { label: "Notification of acceptance", value: "Dec 2026" },
  CONF.registrationOpen
    ? { label: "Registration", value: "Open now" }
    : { label: "Registration opens (expected)", value: "Late Dec 2026 / early Jan 2027" },
  { label: "Application deadline (discounted or no fee)", value: "30 Jan 2027", deadline: true },
  { label: "Registration deadline", value: "12 Feb 2027", deadline: true },
  { label: "Workshop", value: "12 – 15 April 2027" },
];

// Alphabetical by surname. `tentative: true` renders a "Tentative" tag; nobody
// carries it at the moment.
// Add `photo: "speakers/<file>"` (under public/images/) when portraits arrive —
// until then the card shows an initials avatar.
export const SPEAKERS = [
  {
    name: "Lotfi Aouf",
    affil: "Météo-France",
    topic: "Data assimilation and observations from satellites",
    photo: "speakers/lotfi-aouf.jpg",
  },
  {
    name: "Simen Ellingsen",
    affil: "NTNU, Norway",
    topic:
      "Wave–current interaction; influences in the upper ocean, wave turbulence and mixing",
    photo: "speakers/simen-ellingsen.jpg"
  },
  {
    name: "Peter Janssen",
    affil: "ECMWF, UK",
    topic: "Air–sea interaction",
    photo: "speakers/peter-janssen.jpg"
  },
  {
    name: "Yuzhu Pearl Li",
    affil: "National University of Singapore",
    topic: "Wave breaking and turbulence modelling",
    photo: "speakers/yuzhu-pearl-li.jpg"
  },
  {
    // TODO: affiliation to be provided by the committee.
    name: "Al Osborne",
    affil: "",
    topic: "Dynamics of nonlinear waves",
    photo: "speakers/al-osborne.jpg",
  },
  {
    name: "Zhenya Song",
    affil: "First Institute of Oceanography, China",
    topic: "Integrating surface waves into Earth system models",
    photo: "speakers/zhenya-song.jpg"
  },
  {
    name: "Takuji Waseda",
    affil: "The University of Tokyo, Japan",
    topic: "Wave–ice interactions",
    photo: "speakers/takuji-waseda.jpg"
  },
];

// Two groups, as the committee lists them. Order within each group follows the
// committee's own announcement rather than being alphabetised -- the local
// hosts lead, and the two host institutions appear in the order they are named
// throughout the site.
//
// Rendered as portrait tiles, the same treatment as SPEAKERS. Add
// `photo: "organisers/<file>"` (under public/images/) when a portrait arrives;
// until then the tile shows an initials avatar. The title in `name` is stripped
// before the initials are taken, so "A/Prof. Yan Li" gives YL, not AL.
//
// `affil` is a string, or an array of strings for someone with more than one
// affiliation; each one renders on its own line, in the order given.
//
// `credit` is the photographer, and only the photographer — set it wherever one
// is actually named, and leave it off otherwise rather than filling it with the
// institution that happened to host the file. Where it is set the portrait shows
// the name on hover or long-press. Sources and credits for every candidate are
// in docs/portraits.md.
export const COMMITTEES = [
  {
    title: "Local Organisers",
    members: [
      {
        name: "A/Prof. Yan Li",
        affil: "University of Bergen, Norway",
        photo: "organisers/yan-li.jpg",
        credit: "Eivind Senneset",
      },
      { name: "Dr. Yuxuan Liu", affil: "University of Bergen, Norway", photo: "organisers/yuxuan-liu.jpg" },
      { name: "Prof. Henrik Kalisch", affil: "University of Bergen, Norway", photo: "organisers/henrik-kalisch.jpg" },
      {
        name: "Prof. \u00d8yvind Breivik",
        // MET Norway first, as before; UiB is his Professor II post at the
        // Geophysical Institute (see docs/portraits.md).
        affil: [
          "Norwegian Meteorological Institute, Norway",
          "University of Bergen, Norway",
        ],
        photo: "organisers/oyvind-breivik.jpg",
        credit: "Kamilla Pedersen",
      },
    ],
  },
  {
    title: "Organising Committee",
    members: [
      { name: "Prof. Alexander Babanin", affil: "The University of Melbourne, Australia", photo: "organisers/alexander-babanin.jpg" },
      { name: "Prof. Fangli Qiao", affil: "First Institute of Oceanography, China", photo: "organisers/fangli-qiao.jpg" },
      { name: "A/Prof. Lichuan Wu", affil: "Uppsala University, Sweden", photo: "organisers/lichuan-wu.jpg" },
      { name: "Dr. Jean Bidlot", affil: "ECMWF, UK", photo: "organisers/jean-bidlot.jpg" },
      { name: "Dr. Montri Maleewong", affil: "Kasetsart University, Thailand", photo: "organisers/montri-maleewong.jpg" },
    ],
  },
];

export const THEMES = [
  "Dynamics of ocean waves and wave breaking, wave–current interactions",
  "Spectral wave modelling",
  "Air–sea fluxes and the atmospheric wave boundary layer",
  "Wave influences in the upper ocean, wave turbulence and mixing",
  "Wave–ice interactions",
  "Wave-coupled processes in extreme metocean conditions, tropical cyclones",
  "Wave-coupled effects in gas transfer, ocean biogeochemistry, ambient noise, and other air–sea interface and upper-ocean processes",
  "Waves in the large-scale air–sea system, metocean climatology",
];

export const PAST_EDITIONS = [
  "Melbourne", "Qingdao", "Hangzhou", "Uppsala", "Reading", "Melbourne", "Bangkok",
];

// Hosts appear in their own row above the partner strip. `logo: null` renders
// a text tile until an official logo file is supplied.
export const HOSTS = [
  { name: "University of Bergen", logo: "logo-uib.png" },
  // Met_RGB_Horisontal_ENG from met.no's own logo page. The English horizontal
  // lockup, not the SVG in the site header — that one reads "Meteorologisk
  // institutt" and this site is in English throughout.
  { name: "Norwegian Meteorological Institute", logo: "logo-met.jpg" },
];

// The ERC project named in the Sponsors sections, linked to its CORDIS record.
// 101164343 is also its grant agreement number.
export const FUNDING = {
  ercProject: "OceanCoupling",
  ercProjectUrl: "https://cordis.europa.eu/project/id/101164343",
};

// Partner institutions represented on the Organising Committee (hosts excluded).
export const PARTNERS = [
  { name: "University of Melbourne", logo: "logo-melbourne.png" },
  { name: "First Institute of Oceanography", logo: "logo-fio.png" },
  { name: "Uppsala University", logo: "logo-uppsala.jpeg" },
  { name: "ECMWF", logo: "logo-ecmwf.png" },
  { name: "Kasetsart University", logo: "logo-kasetsart.jpg" },
];

// Venue. Coordinates drive the OpenStreetMap embed in the Venue section
// (chosen over a Google Maps embed, which is blocked in mainland China).
// lat/lon are the centre of the hotel's building footprint in OpenStreetMap
// (way 375965904), not a rounded guess: the embed drops its marker on exactly
// these numbers, and a ~200 m error puts it on the far side of the station.
export const VENUE = {
  name: "Grand Hotel Terminus",
  address: ["Zander Kaaes gate 6", "5015 Bergen, Norway"],
  lat: 60.39074,
  lon: 5.33439,
  // The hotel's own page, where the accommodation page sends participants to
  // book.
  url: "https://www.debergenske.no/bergen/hotell-overnatting/grand-hotel-terminus",
};

// Rates for the rooms held for participants at the venue, from the hotel's
// confirmation of 17 July 2026. Prices are per night with breakfast. The site
// says "a limited number of rooms" and gives no count (organisers' decision,
// 29 December 2026). Participants book with the hotel themselves and quote a
// reference number, which they ask for at the information address: the number
// and the hotel's booking contact stay off the site.
export const ACCOMMODATION = {
  singleRoom: "NOK 1,215",
  doubleRoom: "NOK 1,515",
  bookBy: "15 February 2027",
};

// Resolves a file in public/images/ to a URL that respects `base` from
// vite.config.js. Vite rewrites asset paths in HTML but not in JS strings, so
// anything referenced from a component has to go through this.
export const asset = (file) => `${import.meta.env.BASE_URL}images/${file}`;

// Same, for files in public/downloads/ (abstract templates).
export const download = (file) => `${import.meta.env.BASE_URL}downloads/${file}`;

// The site is several HTML pages built from one bundle: the workshop page at the
// root, and registration, application and accommodation in folders of their own.
// Functions, like `asset`, and not constants: scripts/ imports this file under
// plain Node, where import.meta.env does not exist, so it must not be read at
// module load.
export const homeUrl = () => import.meta.env.BASE_URL;
export const pageUrl = (page) => `${import.meta.env.BASE_URL}${page}/`;

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { InvitationContent } from "../data/invitation";
import { useCountdown } from "../hooks/useCountdown";
import { EventCard } from "./EventCard";
import { OrdinalDate } from "./OrdinalDate";
import {
  CountdownGarland,
  CountdownPlaque,
  JewelRule,
} from "./Frames";
import {
  Flourish,
  Jhoomar,
  LanternField,
  LanternIcon,
  PinIcon,
  Skyline,
} from "./Decorations";
import { Jhumar, LotusEmblem, MughalArch, NestBranch, SeatedGanesh } from "./InviteArt";

type CustomProperties = CSSProperties & {
  [key: `--${string}`]: string | number;
};

interface CoupleNames {
  firstName: string;
  secondName: string;
}

/** Google Calendar entry for the wedding ceremony. */
function calendarUrl(content: InvitationContent) {
  const { couple, wedding, venues } = content;
  const stamp = (value: string) =>
    new Date(value).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const venue = venues[wedding.venue];
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${couple.firstName} & ${couple.secondName} — Wedding`,
    dates: `${stamp(wedding.dateTime)}/${stamp(wedding.endDateTime)}`,
    location: `${venue.name}, ${venue.address}`,
    details: `Hast Melap at ${wedding.time}. Map: ${venue.mapUrl}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** A short gold thread with a knot that stitches one section into the next. */
export function Thread({ long = false }: { long?: boolean }) {
  return (
    <div className={`thread${long ? " long" : ""}`} aria-hidden="true">
      <span />
    </div>
  );
}

export function HeroSection({
  couple,
  dateText,
  calendarLink,
  revealed,
  hazeOff,
  copy,
  reducedMotion,
}: {
  couple: CoupleNames;
  dateText: string;
  calendarLink: string;
  revealed: boolean;
  hazeOff: boolean;
  copy: InvitationContent["copy"];
  reducedMotion: boolean;
}) {
  const revealClass = revealed ? "rv in" : "rv";

  return (
    <section className="hero" id="hero">
      <LanternField count={reducedMotion ? 0 : 11} />
      <img className="bougainvillea tl" src="/assets/flowers_tl.webp" alt="" />
      <img className="bougainvillea mr" src="/assets/flowers_side.webp" alt="" />
      <span className={`invocation ${revealClass}`}>{copy.invocation}</span>
      <p className={`kicker ${revealClass}`} style={{ "--rd": ".2s" } as CustomProperties}>
        {copy.heroKicker}
      </p>
      <h1 className={revealClass} style={{ "--rd": ".4s" } as CustomProperties}>
        {couple.firstName}
        <span className="amp">&amp;</span>
        {couple.secondName}
      </h1>
      <div className={`rule ${revealClass}`} style={{ "--rd": ".6s" } as CustomProperties} />
      <p className={`date ${revealClass}`} style={{ "--rd": ".7s" } as CustomProperties}>
        <span className="gold-text">{dateText}</span>
      </p>
      <a
        className={`glass ${revealClass}`}
        style={{ "--rd": ".9s" } as CustomProperties}
        href={calendarLink}
        target="_blank"
        rel="noopener noreferrer"
      >
        {copy.saveDateLabel}
      </a>
      <div className="chev" aria-hidden="true" />
      <div className={`haze${hazeOff ? " off" : ""}`} id="haze" />
    </section>
  );
}

function InvitationCard({
  content,
}: {
  content: InvitationContent;
}) {
  const { couple, wedding } = content;
  const venue = content.venues[wedding.venue];

  return (
    <section className="invite">
      <div className="invite-palace" aria-hidden="true" />
      <img className="invite-peacock" src="/assets/decor_peacock.png" alt="" />
      <div className="card rv" data-reveal="early" data-dwell>
        <MughalArch />
        <NestBranch />
        {/* chains all start 153px above the apex, as in the reference */}
        <Jhumar tone="ivory" className="l" chain={141} />
        <Jhumar tone="pink" className="m" chain={35} />
        <Jhumar tone="pink" className="r" chain={151} />
        <SeatedGanesh />
        <p className="shloka" lang="sa">
          <span>{content.copy.invitationShloka[0]}</span>
          <span>{content.copy.invitationShloka[1]}</span>
        </p>
        <p className="over">{content.copy.invitationBlessing}</p>
        <p className="lead">
          {content.copy.invitationRequest[0]}
          <br />
          {content.copy.invitationRequest[1]}
        </p>
        <LotusEmblem />
        <div className="pname">{couple.firstName}</div>
        <div className="pamp">&amp;</div>
        <div className="pname second-name">{couple.secondName}</div>
        <LotusEmblem />
        <div className="meta">
          <div className="d">
            <OrdinalDate text={wedding.invitationDateText} />
          </div>
          <div className="t">{wedding.time}</div>
          <div className="v">
            {venue.name}, {venue.address}
          </div>
          <a className="map-link" href={venue.mapUrl} target="_blank" rel="noopener noreferrer">
            <PinIcon />
            {content.copy.mapLinkLabel}
          </a>
        </div>
      </div>
      <Thread long />
    </section>
  );
}

function EventDecorations() {
  const chandeliers = useMemo(
    () =>
      Array.from({ length: 9 }, (_, index) => {
        const side = index % 2 === 0;
        return {
          key: index,
          top: `${5 + index * 10.5}%`,
          // Hug the screen edge so the lamps never sit on a card's scroll rod.
          [side ? "right" : "left"]: `${randomBetween(-1, 1)}%`,
          width: `${randomBetween(18, 24)}px`,
        };
      }),
    [],
  );

  return (
    <>
      {chandeliers.map((style) => (
        <span className="decor" key={style.key} style={style as CustomProperties}>
          <Jhoomar />
        </span>
      ))}
      <img className="decor pic" src="/assets/decor_peacock.png" alt="" style={{ top: "24.5%", left: "1.5%" }} />
      <img className="decor pic" src="/assets/decor_peacock.png" alt="" style={{ top: "59%", right: "1.5%", transform: "scaleX(-1)" }} />
    </>
  );
}

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

const numberWords = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
const inWords = (value: number) => numberWords[value] ?? String(value);
const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

function EventsSection({ content }: { content: InvitationContent }) {
  const { events, days, venues, copy } = content;
  const count = (value: number, one: string, many: string) =>
    `${inWords(value)} ${value === 1 ? one : many}`;
  const subheading = capitalise(
    `${count(events.length, "ceremony", "ceremonies")} across ${count(days.length, "day", "days")}`,
  );

  return (
    <section className="events" id="events">
      <EventDecorations />
      <div className="head rv" data-dwell>
        <span className="eyebrow">{copy.eventsEyebrow}</span>
        <h2>{copy.eventsHeading}</h2>
        <p>{subheading}</p>
        <Flourish />
      </div>
      <div className="journey">
        {days.map((day) => {
          const dayEvents = events.filter((event) => event.day === day.id);
          if (dayEvents.length === 0) return null;
          return (
            <div className="day" key={day.id}>
              <div className="day-mark rv" data-dwell>
                <span>{day.label}</span>
                <b>
                  <OrdinalDate text={day.dateText} />
                </b>
              </div>
              {dayEvents.map((event) => {
                const index = events.indexOf(event);
                return (
                  <EventCard
                    key={event.id}
                    event={event}
                    index={index}
                    dateText={day.shortDateText}
                    venue={venues[event.venue]}
                    mapLinkLabel={copy.mapLinkLabel}
                  />
                );
              })}
            </div>
          );
        })}
      </div>
      <Thread long />
    </section>
  );
}

function PhotoGallery({
  photos,
  couple,
  reducedMotion,
  eyebrow,
  heading,
  subheading,
  photoAlt,
}: {
  photos: string[];
  couple: CoupleNames;
  reducedMotion: boolean;
  eyebrow: string;
  heading: string;
  subheading: string;
  photoAlt: string;
}) {
  const [availablePhotos, setAvailablePhotos] = useState<string[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const checks = photos.map(
      (src) =>
        new Promise<string | null>((resolve) => {
          const image = new Image();
          image.onload = () => resolve(src);
          image.onerror = () => resolve(null);
          image.src = src;
        }),
    );

    Promise.all(checks).then((results) => {
      if (!cancelled) setAvailablePhotos(results.filter((src): src is string => src !== null));
    });

    return () => {
      cancelled = true;
    };
  }, [photos]);

  useEffect(() => {
    if (reducedMotion || lightboxOpen || availablePhotos.length < 2) return;

    const timer = window.setInterval(() => {
      setSelectedIndex((index) => (index + 1) % availablePhotos.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [availablePhotos.length, lightboxOpen, reducedMotion]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [lightboxOpen]);

  if (availablePhotos.length === 0) return null;

  const selectPhoto = (index: number) => {
    setSelectedIndex((index + availablePhotos.length) % availablePhotos.length);
  };
  const currentPhoto = availablePhotos[selectedIndex];
  const coupleNames = `${couple.firstName} and ${couple.secondName}: ${photoAlt}`;

  return (
    <section className="gallery" id="gallery">
      <div className="head rv" data-dwell>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{heading}</h2>
        <p>{subheading}</p>
        <Flourish />
      </div>
      <div className="album rv" data-dwell>
        <div className="frame">
          <span className="fin t" aria-hidden="true" />
          <span className="fin b" aria-hidden="true" />
          <button
            className="photo-trigger"
            type="button"
            aria-label="View photo larger"
            onClick={() => setLightboxOpen(true)}
          >
            <img src={currentPhoto} alt={coupleNames} />
          </button>
        </div>
        {availablePhotos.length > 1 && (
          <>
            <button
              className="arrow p"
              type="button"
              aria-label="Previous photo"
              onClick={() => selectPhoto(selectedIndex - 1)}
            >
              ‹
            </button>
            <button
              className="arrow n"
              type="button"
              aria-label="Next photo"
              onClick={() => selectPhoto(selectedIndex + 1)}
            >
              ›
            </button>
          </>
        )}
      </div>
      {availablePhotos.length > 1 && (
        <>
          <div className="dots" aria-label="Gallery position">
            {availablePhotos.map((photo, index) => (
              <button
                className={`gallery-dot${index === selectedIndex ? " on" : ""}`}
                key={photo}
                type="button"
                aria-label={`Show photo ${index + 1}`}
                aria-current={index === selectedIndex}
                onClick={() => selectPhoto(index)}
              />
            ))}
          </div>
          <div className="thumbs">
            {availablePhotos.map((photo, index) => (
              <button
                className={index === selectedIndex ? "on" : ""}
                key={photo}
                type="button"
                aria-label={`Show photo ${index + 1}`}
                aria-current={index === selectedIndex}
                onClick={() => selectPhoto(index)}
              >
                <img src={photo} alt="" />
              </button>
            ))}
          </div>
        </>
      )}
      <Thread long />
      {lightboxOpen && (
        <div
          id="lightbox"
          className="on"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={(event) => {
            if (event.target === event.currentTarget) setLightboxOpen(false);
          }}
        >
          <button
            className="lightbox-close"
            type="button"
            aria-label="Close photo viewer"
            onClick={() => setLightboxOpen(false)}
          >
            ×
          </button>
          <img src={currentPhoto} alt={coupleNames} />
        </div>
      )}
    </section>
  );
}

/** Plaque centres along the garland, as fractions of its width. */
const plaqueCentres = [20.8, 41.6, 62.4, 83.2];

function Countdown({
  dateTime,
  labels,
}: {
  dateTime: string;
  labels: [string, string, string, string];
}) {
  const { days, hours, minutes, seconds } = useCountdown(dateTime);
  const values = [days, hours, minutes, seconds].map((value, index) => ({
    value,
    label: labels[index],
  }));

  return (
    <div className="swag rv" id="cd" data-dwell role="timer" aria-label={values.map((entry) => `${entry.value} ${entry.label}`).join(", ")}>
      <CountdownGarland />
      {values.map(({ value, label }, index) => (
        <div className="cell" key={label} style={{ left: `${plaqueCentres[index]}%` }}>
          <CountdownPlaque />
          {/* Keyed by value so each change replays the tick animation. */}
          <b key={value}>{String(value).padStart(2, "0")}</b>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

function WishLanterns({
  reducedMotion,
  label,
}: {
  reducedMotion: boolean;
  label: string;
}) {
  const [wishes, setWishes] = useState<
    Array<{ id: number; left: string; duration: string; dx: string }>
  >([]);
  const nextId = useRef(0);

  const release = () => {
    if (reducedMotion) return;
    const id = nextId.current++;
    setWishes((current) => [
      ...current,
      {
        id,
        left: `${20 + Math.random() * 60}%`,
        duration: `${9 + Math.random() * 4}s`,
        dx: `${-40 + Math.random() * 80}px`,
      },
    ]);
  };

  return (
    <>
      {wishes.map((wish) => (
        <div
          className="wish"
          key={wish.id}
          style={
            {
              left: wish.left,
              "--t": wish.duration,
              "--dx": wish.dx,
            } as CustomProperties
          }
          onAnimationEnd={() =>
            setWishes((current) => current.filter((entry) => entry.id !== wish.id))
          }
          aria-hidden="true"
        >
          <LanternIcon />
        </div>
      ))}
      <button className="glass rv" id="lanternBtn" type="button" onClick={release}>
        {label}
      </button>
    </>
  );
}

function ClosingSection({
  content,
  reducedMotion,
}: {
  content: InvitationContent;
  reducedMotion: boolean;
}) {
  const { couple, wedding, hosts } = content;
  const venue = content.venues[wedding.venue];

  return (
    <section className="closing">
      <LanternField count={reducedMotion ? 0 : 10} minSize={26} maxSize={52} />
      <span className="eyebrow rv">{content.copy.countdownEyebrow}</span>
      <h2 className="rv" data-dwell>
        {content.copy.countdownHeading}
        <span>{content.copy.countdownAccent}</span>
      </h2>
      <div className="rv">
        <JewelRule />
      </div>
      <Countdown dateTime={wedding.dateTime} labels={content.copy.countdownLabels} />
      <div className="closing-flourish rv">
        <Flourish />
      </div>
      <p className="lines rv">
        {content.copy.closingLines[0]}
        <br />
        {content.copy.closingLines[1]}
      </p>
      <WishLanterns
        reducedMotion={reducedMotion}
        label={content.copy.wishLanternLabel}
      />
      <p className="signoff rv" data-dwell>
        {content.copy.signoffOpening}
        <br />
        <span className="sname">
          {couple.firstName} <span className="amp">&amp;</span> {couple.secondName}
        </span>
        <i>{content.copy.familySignoff}</i>
      </p>
      <p className="cdate rv">
        {wedding.dateText}
        <br />
        {venue.name}
      </p>
      <p className="host rv">
        <b>{content.copy.hostHeading}</b>
        {hosts.name}
        <br />
        <a href={`tel:${hosts.phoneLink}`}>{hosts.phoneDisplay}</a>
      </p>
      <p className="made rv">
        {content.copy.madeWith} <em>♥</em> {content.copy.madeWithEnding}
      </p>
      <Skyline />
    </section>
  );
}

export function InvitationSections({
  content,
  reducedMotion,
  heroRevealed,
  hazeOff,
}: {
  content: InvitationContent;
  reducedMotion: boolean;
  heroRevealed: boolean;
  hazeOff: boolean;
}) {
  const couple = content.couple;

  return (
    <>
      <HeroSection
        couple={couple}
        dateText={content.wedding.dateText}
        calendarLink={calendarUrl(content)}
        revealed={heroRevealed}
        hazeOff={hazeOff}
        copy={content.copy}
        reducedMotion={reducedMotion}
      />
      <InvitationCard content={content} />
      <EventsSection content={content} />
      <PhotoGallery
        photos={content.galleryPhotos}
        couple={couple}
        reducedMotion={reducedMotion}
        eyebrow={content.copy.galleryEyebrow}
        heading={content.copy.galleryHeading}
        subheading={content.copy.gallerySubheading}
        photoAlt={content.copy.photoAlt}
      />
      <ClosingSection content={content} reducedMotion={reducedMotion} />
    </>
  );
}

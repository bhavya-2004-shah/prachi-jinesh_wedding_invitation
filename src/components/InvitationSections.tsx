import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { InvitationContent, MapKey } from "../data/invitation";
import { useCountdown } from "../hooks/useCountdown";
import { EventCard } from "./EventCard";
import {
  Chatri,
  CountdownCellDecoration,
  Flourish,
  GaneshSymbol,
  Jhoomar,
  LanternField,
  LanternIcon,
  Lotus,
  PinIcon,
  Skyline,
} from "./Decorations";

type CustomProperties = CSSProperties & {
  [key: `--${string}`]: string | number;
};

interface CoupleNames {
  firstName: string;
  secondName: string;
}

export function HeroSection({
  couple,
  dateText,
  revealed,
  hazeOff,
  copy,
  reducedMotion,
}: {
  couple: CoupleNames;
  dateText: string;
  revealed: boolean;
  hazeOff: boolean;
  copy: InvitationContent["copy"];
  reducedMotion: boolean;
}) {
  const revealClass = revealed ? "rv in" : "rv";

  return (
    <section className="hero" id="hero">
      <LanternField count={reducedMotion ? 0 : 7} />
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
        {dateText}
      </p>
      <a className={`glass ${revealClass}`} style={{ "--rd": ".9s" } as CustomProperties} href="#events">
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
  const { couple, wedding, mapAddresses } = content;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapAddresses.trp)}`;

  return (
    <section className="invite">
      <div className="card rv">
        <span className="fin" aria-hidden="true" />
        <span className="foot" aria-hidden="true" />
        <Chatri color="#e9c9a0" className="l" />
        <Chatri color="#f3b9b3" className="m" />
        <Chatri color="#ef9d9d" className="r" />
        <GaneshSymbol />
        <p className="shloka">
          {content.copy.invitationShloka[0]}
          <br />
          {content.copy.invitationShloka[1]}
        </p>
        <p className="over">{content.copy.invitationBlessing}</p>
        <p className="lead">
          {content.copy.invitationRequest[0]}
          <br />
          {content.copy.invitationRequest[1]}
        </p>
        <Lotus />
        <div className="pname">{couple.firstName}</div>
        <div className="pamp">&amp;</div>
        <div className="pname second-name">{couple.secondName}</div>
        <Lotus />
        <div className="meta">
          <div className="d">{wedding.invitationDateText}</div>
          <div className="t">{wedding.time}</div>
          <div className="v">
            {wedding.venue},
            <br />
            {wedding.venueAddress}
          </div>
          <a className="map-link" href={mapUrl} target="_blank" rel="noopener noreferrer">
            <PinIcon />
            {content.copy.mapLinkLabel}
          </a>
        </div>
      </div>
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
          [side ? "right" : "left"]: `${randomBetween(2, 7)}%`,
          width: `${randomBetween(22, 32)}px`,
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

function EventsSection({
  events,
  mapAddresses,
  heading,
  journeyPrefix,
  mapLinkLabel,
}: {
  events: InvitationContent["events"];
  mapAddresses: Record<MapKey, string>;
  heading: string;
  journeyPrefix: string;
  mapLinkLabel: string;
}) {
  const ceremonyCount = `${events.length} ${events.length === 1 ? "ceremony" : "ceremonies"}`;

  return (
    <section className="events" id="events">
      <EventDecorations />
      <div className="head rv">
        <h2>{heading}</h2>
        <p>{journeyPrefix} {ceremonyCount}</p>
        <Flourish />
      </div>
      <div>
        {events.map((event, index) => (
          <EventCard
            key={event.id}
            event={event}
            index={index}
            mapAddresses={mapAddresses}
            mapLinkLabel={mapLinkLabel}
          />
        ))}
      </div>
    </section>
  );
}

function PhotoGallery({
  photos,
  couple,
  reducedMotion,
  heading,
  subheading,
  photoAlt,
}: {
  photos: string[];
  couple: CoupleNames;
  reducedMotion: boolean;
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
      <div className="head rv">
        <h2>{heading}</h2>
        <p>{subheading}</p>
        <Flourish />
      </div>
      <div className="album rv">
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
    <div className="swag rv" id="cd">
      <svg viewBox="0 0 360 46" fill="none" aria-hidden="true">
        <path d="M8 10Q52 44 96 14Q138 44 180 10Q222 44 264 14Q308 44 352 10" stroke="#b8914a" strokeWidth="1.6" />
        <path d="M8 10Q52 54 96 14Q138 54 180 10Q222 54 264 14Q308 54 352 10" stroke="#f3e2b4" strokeWidth="3.4" strokeDasharray=".1 7" strokeLinecap="round" />
        <g fill="#b8914a">
          <circle cx="8" cy="10" r="5" />
          <circle cx="352" cy="10" r="5" />
          <path d="m180 2 7 8-7 8-7-8zM96 8l5 6-5 6-5-6zM264 8l5 6-5 6-5-6z" />
        </g>
      </svg>
      <div className="cells">
        {values.map(({ value, label }) => (
          <div className="cell" key={label}>
            <CountdownCellDecoration />
            <b>{String(value).padStart(2, "0")}</b>
            <span>{label}</span>
          </div>
        ))}
      </div>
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

  return (
    <section className="closing">
      <LanternField count={reducedMotion ? 0 : 8} />
      <h2 className="rv">
        {content.copy.countdownHeading}
        <span>{content.copy.countdownAccent}</span>
      </h2>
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
      <p className="signoff rv">
        {content.copy.signoffOpening}
        <br />
        {couple.firstName} &amp; {couple.secondName}
        <i>{content.copy.familySignoff}</i>
      </p>
      <p className="cdate rv">
        {wedding.dateText}
        <br />
        {wedding.closingVenueText}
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
        revealed={heroRevealed}
        hazeOff={hazeOff}
        copy={content.copy}
        reducedMotion={reducedMotion}
      />
      <InvitationCard content={content} />
      <EventsSection
        events={content.events}
        mapAddresses={content.mapAddresses}
        heading={content.copy.eventsHeading}
        journeyPrefix={content.copy.eventsJourneyPrefix}
        mapLinkLabel={content.copy.mapLinkLabel}
      />
      <PhotoGallery
        photos={content.galleryPhotos}
        couple={couple}
        reducedMotion={reducedMotion}
        heading={content.copy.galleryHeading}
        subheading={content.copy.gallerySubheading}
        photoAlt={content.copy.photoAlt}
      />
      <ClosingSection content={content} reducedMotion={reducedMotion} />
    </>
  );
}

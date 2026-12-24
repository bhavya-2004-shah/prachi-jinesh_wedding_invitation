import { useEffect, useRef, useState } from "react";
import type { Venue, WeddingEvent } from "../data/invitation";
import { EventIcon, PinIcon } from "./Decorations";
import {
  Crest,
  DamaskCorner,
  DamaskDrop,
  EventFrame,
  IvoryRod,
  PaintedBouquet,
  PearlFringe,
} from "./EventFrame";
import { OrdinalDate } from "./OrdinalDate";

interface EventCardProps {
  event: WeddingEvent;
  index: number;
  dateText: string;
  venue: Venue;
  mapLinkLabel: string;
}

function EventArtwork({ event }: { event: WeddingEvent }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (imageFailed) {
    return <EventIcon type={event.image} />;
  }

  return (
    <img
      src={`/assets/ev_${event.image}.jpg`}
      alt=""
      onError={() => setImageFailed(true)}
    />
  );
}

/**
 * Opens like a hand-fan from its hinge side as it scrolls into view and
 * folds shut again when it leaves past the bottom of the screen, so the
 * journey replays in both directions.
 */
function useFanOpen() {
  const ref = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setOpen(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOpen(true);
        } else if (entry.boundingClientRect.top > 0) {
          // Below the screen: the guest scrolled back up, so fold it shut.
          setOpen(false);
        }
      },
      { threshold: 0.18 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, open };
}

export function EventCard({
  event,
  index,
  dateText,
  venue,
  mapLinkLabel,
}: EventCardProps) {
  const { ref, open } = useFanOpen();
  const side = index % 2 === 0 ? "left" : "right";
  const longTitle = event.title.length > 16;

  return (
    <article
      ref={ref}
      className={`event ${side}${open ? " is-open" : ""}`}
      data-dwell
      aria-label={`${event.title}, ${dateText}, ${event.time}`}
    >
      <div className="panel">
        <EventFrame />
        <DamaskCorner className="tl" />
        <DamaskCorner className="tr" />
        <DamaskDrop />
        <DamaskDrop className="low" />
        <PaintedBouquet className="bl" />
        <PaintedBouquet className="br" />
        <Crest position="top" />
        <Crest position="bottom" />
        <IvoryRod />
        <div className="body">
          <div className="art">
            <EventArtwork event={event} />
          </div>
          <h3 className={longTitle ? "long" : undefined}>{event.title}</h3>
          <div className="er" aria-hidden="true" />
          <div className="when">
            <span className="ed">
              <OrdinalDate text={dateText} />
            </span>
            <span className="et">{event.time}</span>
          </div>
          <div className="ev">{venue.name}</div>
          <div className="ea">{venue.address}</div>
          {event.note && <div className="en">{event.note}</div>}
          <a className="map-link" href={venue.mapUrl} target="_blank" rel="noopener noreferrer">
            <PinIcon />
            {mapLinkLabel}
          </a>
        </div>
        <PearlFringe />
      </div>
    </article>
  );
}

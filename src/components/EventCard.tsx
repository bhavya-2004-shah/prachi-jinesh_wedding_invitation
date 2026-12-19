import { useState } from "react";
import type { MapKey, WeddingEvent } from "../data/invitation";
import { FloralCorner, EventIcon, PinIcon, Tassel } from "./Decorations";

interface EventCardProps {
  event: WeddingEvent;
  index: number;
  mapAddresses: Record<MapKey, string>;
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

export function EventCard({
  event,
  index,
  mapAddresses,
  mapLinkLabel,
}: EventCardProps) {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapAddresses[event.map])}`;

  return (
    <article className={`event ${index % 2 === 0 ? "left" : "right"}`}>
      <span className="fin" aria-hidden="true" />
      <span className="rod" aria-hidden="true" />
      <span className="corner a" aria-hidden="true">
        <FloralCorner />
      </span>
      <span className="corner b" aria-hidden="true">
        <FloralCorner />
      </span>
      <div className="art">
        <EventArtwork event={event} />
      </div>
      <h3>{event.title}</h3>
      <div className="er" aria-hidden="true" />
      <div className="ed">{event.date}</div>
      <div className="et">{event.time}</div>
      <div className="ev">{event.venue}</div>
      {event.note && <div className="en">{event.note}</div>}
      <a className="map-link" href={mapUrl} target="_blank" rel="noopener noreferrer">
        <PinIcon />
        {mapLinkLabel}
      </a>
      <div className="tassels" aria-hidden="true">
        <Tassel />
      </div>
    </article>
  );
}

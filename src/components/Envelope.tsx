import { PetalField } from "./Decorations";
import { PaintedBouquet } from "./EventFrame";
import { LotusEmblem, MughalArch, SeatedGanesh } from "./InviteArt";

interface EnvelopeProps {
  firstName: string;
  secondName: string;
  label: string;
  hint: string;
  skipLabel: string;
  shortDate: string;
  isOpening: boolean;
  isGone: boolean;
  reducedMotion: boolean;
  onOpen: () => void;
  onSkip: () => void;
}

export function Envelope({
  firstName,
  secondName,
  label,
  hint,
  skipLabel,
  shortDate,
  isOpening,
  isGone,
  reducedMotion,
  onOpen,
  onSkip,
}: EnvelopeProps) {
  return (
    <div
      id="envelope"
      aria-label={`${label} ${firstName} and ${secondName}`}
      className={`${isOpening ? "open" : ""}${isGone ? " gone" : ""}`}
    >
      <img className="scene" src="/assets/open_scene.jpg" alt="" />
      <div className="rays" aria-hidden="true" />
      {["tl", "tr", "bl", "br"].map((corner) => (
        <img key={corner} className={`blooms ${corner}`} src={`/assets/flowers_${corner}.webp`} alt="" />
      ))}
      {!reducedMotion && <PetalField count={12} className="petals" id="envPetals" />}
      <div className="env" onClick={onOpen}>
        <img className="eo" src="/assets/envelope_open.webp" alt="" />
        <div className="letter" aria-hidden="true">
          {/* same arch, emblem and lettering as the invitation card inside */}
          <MughalArch />
          <div className="letter-palace" />
          <PaintedBouquet className="letter-bouquet l" />
          <PaintedBouquet className="letter-bouquet r" />
          <SeatedGanesh />
          <b>{firstName}</b>
          <i>&amp;</i>
          <b>{secondName}</b>
          <em>{shortDate}</em>
          <LotusEmblem />
        </div>
        <img className="eo front" src="/assets/envelope_open.webp" alt="" />
        <img className="ec" src="/assets/envelope_closed.webp" alt="" />
        <div className="burst" aria-hidden="true" />
        <div className="ring" aria-hidden="true" />
        <button
          className="seal"
          id="seal"
          type="button"
          aria-label="Open the invitation"
          onClick={(event) => {
            event.stopPropagation();
            onOpen();
          }}
        />
      </div>
      <div className="hint">
        {hint}
        <svg viewBox="0 0 220 14" fill="none" stroke="currentColor" aria-hidden="true">
          <path d="M4 7h84M132 7h84" strokeWidth=".8" />
          <path d="M110 7c-5-6-16-6-16 0s11 6 16 0c5-6 16-6 16 0s-11 6-16 0ZM110 2v10" />
        </svg>
      </div>
      <button className="skip" id="skip" type="button" onClick={onSkip}>
        {skipLabel}
      </button>
    </div>
  );
}

import { PetalField } from "./Decorations";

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
      {!reducedMotion && <PetalField count={12} className="petals" id="envPetals" />}
      <div className="rays" aria-hidden="true" />
      <div className="env" onClick={onOpen}>
        <img className="eo" src="/assets/env_open.png" alt="" />
        <div className="letter" aria-hidden="true">
          <b>{firstName}</b>
          <i>&amp;</i>
          <b>{secondName}</b>
          <em>{shortDate}</em>
        </div>
        <img className="eo front" src="/assets/env_open.png" alt="" />
        <img className="ec" src="/assets/env_closed.png" alt="" />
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
      <div className="hint">{hint}</div>
      <button className="skip" id="skip" type="button" onClick={onSkip}>
        {skipLabel}
      </button>
    </div>
  );
}

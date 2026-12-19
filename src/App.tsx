import { useCallback, useEffect, useRef, useState } from "react";
import { Envelope } from "./components/Envelope";
import { GoldGlitter } from "./components/GoldGlitter";
import { InvitationSections } from "./components/InvitationSections";
import { PetalField } from "./components/Decorations";
import { invitationContent } from "./data/invitation";
import { useAutoScroll } from "./hooks/useAutoScroll";
import { useReveal } from "./hooks/useReveal";

export default function App() {
  const { copy, couple, wedding } = invitationContent;
  const inviteRef = useRef<HTMLElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timers = useRef<number[]>([]);
  const opened = useRef(false);
  const shouldResumeMusic = useRef(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [isOpening, setIsOpening] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [isFlashVisible, setIsFlashVisible] = useState(false);
  const [autoScrollReady, setAutoScrollReady] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicMessage, setMusicMessage] = useState("");

  useAutoScroll(autoScrollReady && isFinished);
  useReveal(isFinished, inviteRef);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updatePreference = () => setReducedMotion(motionPreference.matches);

    motionPreference.addEventListener("change", updatePreference);
    return () => motionPreference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("locked", !isFinished);
    return () => document.documentElement.classList.remove("locked");
  }, [isFinished]);

  useEffect(() => {
    document.title = `${couple.firstName} & ${couple.secondName} — ${copy.siteTitleSuffix}`;
  }, [copy.siteTitleSuffix, couple.firstName, couple.secondName]);

  useEffect(() => {
    if (isRevealed) window.scrollTo(0, 0);
  }, [isRevealed]);

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
    },
    [],
  );

  const playMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    shouldResumeMusic.current = true;
    void audio
      .play()
      .then(() => {
        setIsMusicPlaying(true);
        setMusicMessage("");
      })
      .catch(() => {
        setIsMusicPlaying(false);
        setMusicMessage("Music could not be played. Use the music button to try again.");
      });
  }, []);

  useEffect(() => {
    const handleVisibilityChange = () => {
      const audio = audioRef.current;
      if (!audio) return;

      if (document.hidden) {
        audio.pause();
        setIsMusicPlaying(false);
        return;
      }

      if (shouldResumeMusic.current) playMusic();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [playMusic]);

  const openInvitation = useCallback(
    (skipOpening: boolean) => {
      if (opened.current) return;
      opened.current = true;
      setIsOpening(true);
      playMusic();

      const schedule = (callback: () => void, delay: number) => {
        timers.current.push(window.setTimeout(callback, delay));
      };

      schedule(() => setAutoScrollReady(true), 3000);

      if (skipOpening || reducedMotion) {
        setIsRevealed(true);
        setIsFinished(true);
        return;
      }

      schedule(() => setIsFlashVisible(true), 3500);
      schedule(() => setIsRevealed(true), 4500);
      schedule(() => {
        setIsFinished(true);
        setIsFlashVisible(false);
      }, 4900);
    },
    [playMusic, reducedMotion],
  );

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      playMusic();
    } else {
      shouldResumeMusic.current = false;
      audio.pause();
      setIsMusicPlaying(false);
      setMusicMessage("");
    }
  };

  return (
    <>
      {!isFinished && (
        <Envelope
          firstName={couple.firstName}
          secondName={couple.secondName}
          label={copy.envelopeLabel}
          hint={copy.envelopeHint}
          skipLabel={copy.skipOpening}
          shortDate={wedding.shortDateText}
          isOpening={isOpening}
          isGone={isRevealed}
          reducedMotion={reducedMotion}
          onOpen={() => openInvitation(false)}
          onSkip={() => openInvitation(true)}
        />
      )}
      <div id="flash" className={isFlashVisible ? "on" : ""} aria-hidden="true" />
      <GoldGlitter active={isOpening && !reducedMotion} />
      {!reducedMotion && <PetalField count={13} className="petals" id="rain" />}

      <main
        id="invite"
        className={isRevealed ? "show" : ""}
        ref={inviteRef}
      >
        <InvitationSections
          content={invitationContent}
          reducedMotion={reducedMotion}
          heroRevealed={isFinished}
          hazeOff={isFinished}
        />
      </main>

      <audio ref={audioRef} src="/assets/song.mp3" loop preload="auto" />
      {isRevealed && (
        <>
          <button
            className={`music${isMusicPlaying ? "" : " muted"}`}
            type="button"
            aria-label={isMusicPlaying ? "Pause music" : "Play music"}
            aria-pressed={isMusicPlaying}
            onClick={toggleMusic}
          >
            ♫
          </button>
          <span className="screen-reader-only" role="status" aria-live="polite">
            {musicMessage}
          </span>
        </>
      )}
    </>
  );
}

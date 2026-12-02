import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, MapPin, Volume2, VolumeX } from "lucide-react";

import { Button } from "@/components/ui/button";
import backgroundMusic from "@/assets/background-music.mp3.asset.json";
import envelope from "@/assets/envelope.png.asset.json";
import ektaraLogo from "@/assets/ektara-logo.png.asset.json";
import ektaraStory from "@/assets/ektara-story.png.asset.json";
import heroInvitation from "@/assets/hero-invitation.jpeg.asset.json";
import event01 from "@/assets/event-01-pujan.jpeg.asset.json";
import event02 from "@/assets/event-02-haldi-mehandi.jpeg.asset.json";
import event03 from "@/assets/event-03-tika-faldaan.jpeg.asset.json";
import event04 from "@/assets/event-04-sangeet.jpeg.asset.json";
import event05 from "@/assets/event-05-wedding.jpeg.asset.json";
import hashtagEktara from "@/assets/hashtag-ektara.png.asset.json";

const eventCards = [
  { src: event01.url, alt: "Wedding festivities — 1st July 2026" },
  { src: event02.url, alt: "Haldi, Mehandi & Dinner — 2nd July 2026" },
  { src: event03.url, alt: "Tika Faldaan — 3rd July 2026" },
  { src: event04.url, alt: "Sangeet Night — 3rd July 2026" },
  { src: event05.url, alt: "The Wedding — 4th July 2026" },
];

const floralMarks = [
  "🏵️",
  "🌿",
  "🌼",
  "🌿",
  "🏵️",
  "🌿",
  "🌼",
  "🌿",
  "🏵️",
  "🌿",
  "🌼",
  "🌿",
  "🏵️",
  "🌿",
  "🌼",
  "🌿",
  "🏵️",
  "🌿",
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Deeksha & Chetan | Wedding Invitation" },
      {
        name: "description",
        content:
          "Join Deeksha and Chetan for their wedding celebrations in Burhanpur on 4 July 2026.",
      },
      { property: "og:title", content: "Deeksha & Chetan | Wedding Invitation" },
      {
        property: "og:description",
        content: "A wedding invitation for Deeksha and Chetan, celebrating 4 July 2026.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function FloralDrift({ placement }: { placement: "cover" | "inside" }) {
  return (
    <div className={`floral-drift floral-drift--${placement}`} aria-hidden="true">
      {floralMarks.map((mark, index) => (
        <span key={`${mark}-${index}`}>{mark}</span>
      ))}
    </div>
  );
}

function InvitationCover({ onOpen }: { onOpen: () => void }) {
  return (
    <main className="wedding-cover">
      <FloralDrift placement="cover" />
      <div className="cover-content">
        <Button
          type="button"
          variant="ghost"
          className="cover-envelope"
          aria-label="Open invitation"
          onClick={onOpen}
        >
          <img src={envelope.url} alt="Wedding invitation envelope" />
          <span className="cover-seal" aria-hidden="true">
            <img src={ektaraLogo.url} alt="" />
          </span>
        </Button>
        <div className="cover-intro">
          <img src={hashtagEktara.url} alt="#एकतारा" className="cover-hashtag" />
          <p className="cover-kicker">You're invited to</p>
          <h1>Deeksha &amp; Chetan&apos;s Wedding</h1>
          <p className="cover-instruction">Tap the envelope to open your invitation</p>
        </div>
      </div>
    </main>
  );
}

function Index() {
  const [isOpen, setIsOpen] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    window.scrollTo({ top: 0, behavior: "auto" });
    const audio = audioRef.current;
    if (!audio) return;
    void audio.play().catch(() => setMusicEnabled(false));
  }, [isOpen]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicEnabled) {
      audio.pause();
      setMusicEnabled(false);
      return;
    }
    void audio.play().then(() => setMusicEnabled(true)).catch(() => setMusicEnabled(false));
  };

  if (!isOpen) {
    return <InvitationCover onOpen={() => setIsOpen(true)} />;
  }

  return (
    <main className="invitation-page">
      <audio ref={audioRef} src={backgroundMusic.url} loop preload="auto" />
      <img
        className="invitation-artwork invitation-artwork--main"
        src={heroInvitation.url}
        alt="Wedding invitation for Deeksha & Chetan"
      />

      <section className="countdown-zone" aria-label="Save the date">
        <FloralDrift placement="inside" />
        <div className="countdown-content">
          <p className="countdown-eyebrow">SAVE THE DATE</p>
          <h2>4th July 2026</h2>
          <Button
            type="button"
            variant="ghost"
            className={`scratch-card${isRevealed ? " scratch-card--revealed" : ""}`}
            onClick={() => setIsRevealed(true)}
            aria-label={isRevealed ? "Countdown revealed" : "Scratch to reveal countdown"}
          >
            {isRevealed ? (
              <span className="countdown-grid" aria-live="polite">
                {["DAYS", "HOURS", "MINUTES", "SECONDS"].map((label) => (
                  <span className="countdown-unit" key={label}>
                    <strong>00</strong>
                    <small>{label}</small>
                  </span>
                ))}
              </span>
            ) : (
              <span className="scratch-label">✦ &nbsp; SCRATCH TO REVEAL &nbsp; ✦</span>
            )}
          </Button>
        </div>
      </section>

      <section className="events-section" aria-labelledby="events-title">
        <FloralDrift placement="inside" />
        <div className="section-heading section-heading--light">
          <p className="section-overline">❀</p>
          <h2 id="events-title">Events Schedule</h2>
          <p className="section-flourish">❀</p>
        </div>
        <div className="event-grid">
          {eventCards.map((event) => (
            <figure className="event-card" key={event.alt}>
              <img src={event.src} alt={event.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </section>

      <section className="story-section" aria-label="The story behind the wedding logo">
        <FloralDrift placement="inside" />
        <img
          className="story-artwork"
          src={ektaraStory.url}
          alt="The story behind #EkTara — derived from Deeksha and Chetan's names"
          loading="lazy"
        />
        <div className="story-caption">
          <h2>Awaiting Your Noble Presence</h2>
          <p>Because meeting two souls requires twice the fun — and you!</p>
        </div>
      </section>

      <section className="family-section" aria-labelledby="family-title">
        <FloralDrift placement="inside" />
        <div className="section-heading">
          <p className="section-overline">WITH LOVE</p>
          <h2 id="family-title">The Families</h2>
          <p className="section-flourish">❀</p>
        </div>
        <div className="family-details">
          <p className="family-welcome">AWAITING YOUR GRACIOUS PRESENCE</p>
          <div className="family-rule" aria-hidden="true">❀</div>
          <h3>Akashodia Family</h3>
          <p className="contact-label">CONTACT DETAILS:</p>
          <address>
            <strong>Vinay Namdev</strong>
            <a href="tel:+919977728044">+91 9977728044</a>
            <span>Address: 28 Bhawani Town, Ayodhya Bypass Road, Bhopal</span>
          </address>
        </div>
      </section>

      <section className="venue-section" aria-labelledby="venue-title">
        <FloralDrift placement="inside" />
        <div className="section-heading">
          <p className="section-overline">VENUE</p>
          <h2 id="venue-title">Where We Celebrate</h2>
          <p className="section-flourish">❀</p>
        </div>
        <p className="venue-name">Utsav Hotel &amp; Resorts, Burhanpur, Madhya Pradesh</p>
        <div className="venue-map-wrap">
          <iframe
            title="Venue map"
            src="https://www.google.com/maps?q=Utsav+Hotel+and+Resorts+Burhanpur&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <Button variant="outline" className="directions-button" asChild>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=Utsav+Hotel+and+Resorts+Burhanpur"
            target="_blank"
            rel="noreferrer"
          >
            <MapPin aria-hidden="true" />
            Get Directions
          </a>
        </Button>
      </section>

      <footer className="wedding-footer">
        <FloralDrift placement="inside" />
        <p className="footer-overline">WITH LOVE</p>
        <h2>Deeksha &amp; Chetan</h2>
        <div className="footer-divider" aria-hidden="true">🏵️</div>
        <p className="footer-date"><CalendarDays aria-hidden="true" /> 4th July 2026</p>
        <p className="footer-family">AKASHODIA FAMILY</p>
      </footer>

      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="music-toggle"
        aria-label={musicEnabled ? "Pause background music" : "Play background music"}
        onClick={toggleMusic}
      >
        {musicEnabled ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
      </Button>
    </main>
  );
}
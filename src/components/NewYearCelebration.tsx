"use client";

import { useEffect, useState } from "react";

const intentions = [
  {
    id: "little-moments",
    icon: "✿",
    title: "More little moments",
    copy: "Slow mornings, long talks, and the everyday things that feel like us.",
  },
  {
    id: "new-adventures",
    icon: "↗",
    title: "A little more adventure",
    copy: "New places, spontaneous plans, and stories we’ll tell for years.",
  },
  {
    id: "keep-choosing",
    icon: "♡",
    title: "Keep choosing us",
    copy: "Through every season, every plot twist, and every silly debate.",
  },
];

const countdownUnits = [
  { key: "days", label: "days" },
  { key: "hours", label: "hours" },
  { key: "minutes", label: "minutes" },
  { key: "seconds", label: "seconds" },
] as const;

type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getCountdown(now: Date): Countdown {
  const nextNewYear = new Date(now.getFullYear() + 1, 0, 1);
  const remaining = Math.max(0, nextNewYear.getTime() - now.getTime());
  const seconds = Math.floor(remaining / 1000);

  return {
    days: Math.floor(seconds / 86_400),
    hours: Math.floor((seconds % 86_400) / 3_600),
    minutes: Math.floor((seconds % 3_600) / 60),
    seconds: seconds % 60,
  };
}

export default function NewYearCelebration() {
  const [countdown, setCountdown] = useState<Countdown | null>(null);
  const [newYear, setNewYear] = useState<number | null>(null);
  const [selectedIntentions, setSelectedIntentions] = useState<string[]>([]);
  const [wishSent, setWishSent] = useState(false);
  const [fireworkCount, setFireworkCount] = useState(0);

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      setCountdown(getCountdown(now));
      setNewYear(now.getFullYear() + 1);
    };

    updateCountdown();
    const timer = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const toggleIntention = (id: string) => {
    setSelectedIntentions((current) =>
      current.includes(id)
        ? current.filter((intention) => intention !== id)
        : [...current, id],
    );
  };

  const chosenIntentions = intentions
    .filter((intention) => selectedIntentions.includes(intention.id))
    .map((intention) => intention.title.toLowerCase());

  return (
    <main className="new-year-page" id="top">
      <header className="new-year-header">
        <span className="new-year-wordmark">
          <span aria-hidden="true">♥</span> a little love note
        </span>
        <nav className="new-year-nav" aria-label="Main navigation">
          <a href="#intentions">Our intentions</a>
          <a href="#midnight-wish">Midnight wish</a>
        </nav>
      </header>

      <section className="new-year-hero">
        <div className="new-year-stars" aria-hidden="true">
          <span className="star star-one">✦</span>
          <span className="star star-two">✧</span>
          <span className="star star-three">✳</span>
          <span className="star star-four">✦</span>
          <span className="star star-five">·</span>
          <span className="star star-six">·</span>
        </div>
        <div className="new-year-hero-content">
          <p className="new-year-kicker">
            <span /> {newYear ? `COUNTING DOWN TO ${newYear}` : "COUNTING DOWN TO MIDNIGHT"} <span />
          </p>
          <h1>
            A new year.
            <br />
            <em>Still my favorite</em> you.
          </h1>
          <p className="new-year-subtitle">
            One more trip around the sun, one more chapter in our story.
            I can’t wait to spend it with you.
          </p>

          <div className="countdown" role="timer" aria-live="off" aria-label="Countdown to New Year">
            {countdownUnits.map(({ key, label }) => (
              <div className="countdown-unit" key={key}>
                <span className="countdown-number">
                  {countdown ? String(countdown[key]).padStart(2, "0") : "--"}
                </span>
                <span className="countdown-label">{label}</span>
              </div>
            ))}
          </div>

          <a className="new-year-cta" href="#intentions">
            Here’s to what’s next <span aria-hidden="true">↓</span>
          </a>
        </div>
        <a className="new-year-scroll" href="#intentions">SCROLL INTO THE NEW YEAR ↓</a>
      </section>

      <section className="intentions-section" id="intentions">
        <div className="new-year-section-heading">
          <p className="new-year-kicker"><span /> OUR LITTLE WISH LIST <span /></p>
          <h2>More of what makes us <em>us.</em></h2>
          <p>
            Pick the things you want more of this year. Or just read them as
            little promises to keep close.
          </p>
        </div>
        <div className="intentions-grid">
          {intentions.map((intention) => {
            const isSelected = selectedIntentions.includes(intention.id);

            return (
              <button
                className={`intention-card${isSelected ? " intention-card-selected" : ""}`}
                key={intention.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggleIntention(intention.id)}
              >
                <span className="intention-icon" aria-hidden="true">{intention.icon}</span>
                <span className="intention-title">{intention.title}</span>
                <span className="intention-copy">{intention.copy}</span>
                <span className="intention-state">
                  {isSelected ? "Keeping this close ♥" : "Add to our year ＋"}
                </span>
              </button>
            );
          })}
        </div>
        <p className="intentions-summary" aria-live="polite">
          {chosenIntentions.length > 0
            ? `Our year, our way: ${chosenIntentions.join(", ")}.`
            : "Choose any that feel like us. There’s no wrong way to begin."}
        </p>
      </section>

      <section className="midnight-section" id="midnight-wish">
        <div className="midnight-glow" aria-hidden="true" />
        <div className="midnight-content">
          <p className="new-year-kicker"><span /> WHEN THE CLOCK STRIKES TWELVE <span /></p>
          <h2>My midnight wish is <em>you.</em></h2>
          <p className="midnight-copy">
            May the year ahead bring you gentle mornings, brave beginnings,
            belly laughs, and a hundred reasons to feel loved. I’ll be right
            here, cheering you on through all of it.
          </p>
          <button
            className="wish-release-button"
            type="button"
            onClick={() => {
              setWishSent(true);
              setFireworkCount((count) => count + 1);
            }}
          >
            Send a little wish into the new year <span aria-hidden="true">✦</span>
          </button>
          {fireworkCount > 0 && (
            <div className="new-year-fireworks" key={fireworkCount} aria-hidden="true">
              {Array.from({ length: 12 }, (_, index) => (
                <i key={index} />
              ))}
            </div>
          )}
          <p className="wish-confirmation" aria-live="polite">
            {wishSent ? "Wish sent. The best part of the year is still ahead — us. ♥" : ""}
          </p>
        </div>
        <p className="midnight-signoff">Here’s to another year of finding our way back to each other.</p>
      </section>

      <footer className="new-year-footer">
        <span className="new-year-wordmark">
          <span aria-hidden="true">♥</span> a little love note
        </span>
        <p>new year, same us <span aria-hidden="true">♡</span></p>
        <a href="#top">BACK TO THE TOP ↑</a>
      </footer>
    </main>
  );
}

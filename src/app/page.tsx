"use client";

import { useState } from "react";
import HeartScene from "@/components/HeartScene";

const chapters = [
  {
    number: "01",
    label: "THE WAY YOU LOVE",
    title: "You make the ordinary feel like magic.",
    copy: "In your laugh, your little check-ins, and the way you make room for all of me — I find a thousand reasons to fall for you again.",
    note: "My favorite place is wherever you are.",
    className: "love-card",
    icon: "♡",
  },
  {
    number: "02",
    label: "THE WAY I ADMIRE YOU",
    title: "Your heart is my favorite thing about you.",
    copy: "The kindness you give so freely. The courage you don't even notice. I hope today gives some of that goodness right back to you.",
    note: "I am endlessly proud to be yours.",
    className: "respect-card",
    icon: "✳",
  },
  {
    number: "03",
    label: "THE WAY WE FIGHT",
    title: "Even our silly arguments are kind of cute.",
    copy: "You steal the blanket. I steal the last bite. We both insist we're right — and somehow, we always end up right back beside each other.",
    note: "I choose you. Even when you steal my fries.",
    className: "fight-card",
    icon: "☻",
  },
];

const littleThings = [
  {
    number: "01",
    icon: "♫",
    title: "That laugh of yours",
    copy: "The sound that can turn even an ordinary Tuesday into my favorite day.",
  },
  {
    number: "02",
    icon: "✿",
    title: "Your thoughtful heart",
    copy: "The way you notice the little things and make the people around you feel seen.",
  },
  {
    number: "03",
    icon: "✧",
    title: "Your one-of-a-kind spark",
    copy: "The way you show up as completely, wonderfully yourself. Never stop.",
  },
  {
    number: "04",
    icon: "⌂",
    title: "The way you feel like home",
    copy: "No matter where we are or what we're doing, next to you is my favorite place.",
  },
];

const adventures = [
  {
    id: "sweet-treat",
    icon: "🍰",
    title: "A sweet-treat date",
    copy: "Find the prettiest little bakery and order one of everything to share.",
    detail: "Something sweet, just like you.",
  },
  {
    id: "movie-night",
    icon: "☾",
    title: "A cozy movie night",
    copy: "Comfy blankets, your favorite film, and absolutely no plans afterward.",
    detail: "You pick the movie; I'll bring the snacks.",
  },
  {
    id: "sunset-stroll",
    icon: "☼",
    title: "A sunset stroll",
    copy: "Take the long way, hold hands, and watch the sky put on a little show.",
    detail: "Golden hour looks good on us.",
  },
  {
    id: "little-road-trip",
    icon: "↗",
    title: "A little road trip",
    copy: "Pick a direction, make a playlist, and see where the day takes us.",
    detail: "Passenger-seat DJ duties are yours.",
  },
];

export default function Home() {
  const [wishIsOpen, setWishIsOpen] = useState(false);
  const [selectedAdventure, setSelectedAdventure] = useState<string | null>(null);
  const chosenAdventure = adventures.find(
    (adventure) => adventure.id === selectedAdventure,
  );

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="A little love note, home">
          <span className="wordmark-heart">♥</span> a little love note
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#our-story">Our story</a>
          <a href="#birthday-wish">Birthday wish</a>
        </nav>
        <a className="header-heart" href="#birthday-wish" aria-label="Go to birthday wish">
          <span aria-hidden="true">♡</span>
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span /> TODAY IS ALL ABOUT YOU <span /></p>
          <h1>
            To my
            <br />
            favorite <em>person.</em>
          </h1>
          <p className="hero-subtitle">
            A little something for the person who makes every day feel a little
            more like a celebration.
          </p>
          <a className="pill-button" href="#our-story">
            A note from my heart <span aria-hidden="true">↓</span>
          </a>
          <p className="handwritten hero-aside">p.s. you make my heart do this</p>
        </div>
        <div className="hero-art">
          <div className="art-halo" />
          <HeartScene />
          <span className="art-caption">a whole lot of love, just for you</span>
          <span className="art-spark art-spark-one" aria-hidden="true">✳</span>
          <span className="art-spark art-spark-two" aria-hidden="true">✦</span>
        </div>
        <div className="hero-bottom">
          <span>MADE WITH ALL MY HEART</span>
          <span className="hero-bottom-center">♡</span>
          <a href="#our-story">SCROLL FOR YOUR SURPRISE ↓</a>
        </div>
      </section>

      <section className="story-section" id="our-story">
        <div className="section-heading">
          <p className="eyebrow"><span /> A FEW OF MY FAVORITE THINGS <span /></p>
          <h2>In case I don’t say it <em>enough.</em></h2>
          <p className="section-intro">
            There are a million little reasons I love us. Here are three, for
            your birthday.
          </p>
        </div>
        <div className="chapter-grid">
          {chapters.map((chapter) => (
            <article className={`chapter-card ${chapter.className}`} key={chapter.number}>
              <div className="card-topline">
                <span>{chapter.number} / 03</span>
                <span className="chapter-icon" aria-hidden="true">{chapter.icon}</span>
              </div>
              <p className="card-label">{chapter.label}</p>
              <h3>{chapter.title}</h3>
              <p className="card-copy">{chapter.copy}</p>
              <p className="card-note">{chapter.note}</p>
            </article>
          ))}
        </div>
        <p className="story-footnote handwritten">and about a million more...</p>
      </section>

      <section className="little-things-section" id="little-things">
        <div className="section-heading">
          <p className="eyebrow"><span /> THE LITTLE THINGS I ADORE <span /></p>
          <h2>You are magic in the <em>smallest ways.</em></h2>
          <p className="section-intro">
            The everyday things that make me feel lucky to know you, love you,
            and celebrate you.
          </p>
        </div>
        <div className="little-things-grid">
          {littleThings.map((thing) => (
            <article className="little-thing" key={thing.number}>
              <div className="little-thing-topline">
                <span>{thing.number}</span>
                <span className="little-thing-icon" aria-hidden="true">{thing.icon}</span>
              </div>
              <h3>{thing.title}</h3>
              <p>{thing.copy}</p>
            </article>
          ))}
        </div>
        <p className="little-things-note handwritten">I could keep going forever ♡</p>
      </section>

      <section className="adventure-section" id="our-next-date">
        <div className="section-heading">
          <p className="eyebrow"><span /> YOUR BIRTHDAY, YOUR PICK <span /></p>
          <h2>Choose our next <em>little adventure.</em></h2>
          <p className="section-intro">
            Pick the date that sounds most like you. The only plan is spending
            time together.
          </p>
        </div>
        <div className="adventure-grid">
          {adventures.map((adventure) => {
            const isSelected = selectedAdventure === adventure.id;

            return (
              <button
                className={`adventure-card${isSelected ? " adventure-card-selected" : ""}`}
                key={adventure.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedAdventure(adventure.id)}
              >
                <span className="adventure-icon" aria-hidden="true">{adventure.icon}</span>
                <span className="adventure-copy">
                  <span className="adventure-detail">{adventure.detail}</span>
                  <span className="adventure-title">{adventure.title}</span>
                  <span className="adventure-description">{adventure.copy}</span>
                </span>
                <span className="adventure-pick">
                  {isSelected ? "You picked this ♡" : "Pick this one →"}
                </span>
              </button>
            );
          })}
        </div>
        <p className="adventure-confirmation" aria-live="polite">
          {chosenAdventure
            ? `It’s a date! ${chosenAdventure.title} is on the list — you just show up as your lovely self.`
            : "Choose one, or surprise me with your own idea ♡"}
        </p>
      </section>

      <section className="birthday-section" id="birthday-wish">
        <div className="birthday-decoration birthday-decoration-left" aria-hidden="true">✳</div>
        <div className="birthday-decoration birthday-decoration-right" aria-hidden="true">♡</div>
        <p className="eyebrow"><span /> YOUR VERY OWN LITTLE WISH <span /></p>
        <h2>Here’s to another year of <em>you.</em></h2>
        <p className="birthday-copy">
          More belly laughs, slow mornings, spontaneous adventures, and all the
          little moments that somehow become our favorite memories.
        </p>
        <button
          className={`wish-button${wishIsOpen ? " wish-button-open" : ""}`}
          onClick={() => setWishIsOpen((open) => !open)}
          aria-expanded={wishIsOpen}
          aria-controls="birthday-message"
        >
          {wishIsOpen ? "Close your little note" : "Open your little note"}
          <span aria-hidden="true">{wishIsOpen ? "−" : "＋"}</span>
        </button>
        <div
          className={`birthday-message${wishIsOpen ? " birthday-message-open" : ""}`}
          id="birthday-message"
          aria-hidden={!wishIsOpen}
        >
          <p className="handwritten">Happy birthday, my love.</p>
          <p>
            I hope this next trip around the sun brings you all the joy you
            bring into my life. I love you more than all the candles on your
            cake — and I can’t wait to celebrate every little thing with you.
          </p>
          <span>Always yours <span aria-hidden="true">♥</span></span>
        </div>
        <p className="birthday-signoff handwritten">All my love, today & always</p>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="#home"><span className="wordmark-heart">♥</span> a little love note</a>
        <p>made for you, with love <span aria-hidden="true">♡</span></p>
        <a href="#home">BACK TO THE TOP ↑</a>
      </footer>
    </main>
  );
}

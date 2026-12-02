import { useEffect, useState } from "react";

const photos = [
  "/images/deepa-portrait-1.png",
  "/images/deepa-birthday-poster.png",
  "/images/deepa-portrait-2.png",
  "/images/deepa-portrait-3.png",
  "/images/deepa-floral-poster.png"
];

const pages = ["Welcome", "Gallery", "Balloon Videos", "Make a Wish", "Memories", "A Letter", "Panda Surprise", "Photo Surprise", "Finale"];
const balloonVideos = ["/videos/balloon-1.mp4", "/videos/balloon-2.mp4", "/videos/balloon-3.mp4", "/videos/balloon-4.mp4"];

function App() {
  const [page, setPage] = useState(0);
  const [popped, setPopped] = useState([]);
  const [candle, setCandle] = useState(true);
  const [letterOpen, setLetterOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);
  const [audio] = useState(() => typeof Audio !== "undefined" ? new Audio() : null);
  const musicForPage = page === 6
    ? "/music/panda-surprise.mp3"
    : page === 7
      ? "/music/photo-surprise.mp3"
      : "/music/birthday-music.mp3";

  useEffect(() => {
    if (!audio) return;
    audio.loop = true;
    audio.volume = 0.45;
    if (!musicOn) { audio.pause(); return; }
    if (!audio.src.endsWith(musicForPage)) {
      audio.src = musicForPage;
      audio.load();
    }
    audio.play().catch(() => {});
    return () => audio.pause();
  }, [musicOn, musicForPage, audio]);

  const next = () => setPage(p => Math.min(p + 1, 8));
  const back = () => setPage(p => Math.max(p - 1, 0));

  return (
    <main className="app-shell">
      <div className="sparkle sparkle-one">✦</div><div className="sparkle sparkle-two">✧</div>
      <header className="topbar">
        <span className="brand">♡ DEEPA'S DAY</span>
        <div className="top-actions">
          <button className="music-btn" onClick={() => setMusicOn(v => !v)}>{musicOn ? "♫ Music On" : "♫ Music Off"}</button>
          <span className="page-count">{page + 1} / 9</span>
        </div>
      </header>
      <nav className="progress" aria-label="Page progress">
        {pages.map((p, i) => <button key={p} title={p} className={i <= page ? "dot active" : "dot"} onClick={() => setPage(i)} />)}
      </nav>

      {page === 0 && <section className="screen hero-screen">
        <div className="hero-copy">
          <p className="eyebrow">A LITTLE SURPRISE JUST FOR YOU</p>
          <h1>Happy Birthday<br/><em>Deepa</em> <span className="heart">♡</span></h1>
          <p className="intro">Today is all about your smile, your memories, and a little bit of magic.</p>
          <button className="primary-btn" onClick={next}>Open Your Surprise <span>→</span></button>
          <p className="tiny-note">Made with love, just for you ✿</p>
        </div>
        <div className="hero-photo-wrap">
          <div className="photo-glow"></div>
          <img className="hero-photo" src={photos[0]} alt="Deepa birthday portrait"/>
          <div className="floating-tag">✨ The birthday girl ✨</div>
        </div>
        <span className="decor decor-a">♡</span><span className="decor decor-b">✿</span>
      </section>}

      {page === 1 && <section className="screen gallery-screen">
        <p className="eyebrow">A GALLERY FULL OF SMILES</p><h2>Beautiful moments,<br/><em>beautiful you.</em></h2>
        <div className="gallery-grid">
          {photos.map((src, i) => <button className={`gallery-card card-${i+1}`} key={src} onClick={() => setPage(4)}>
            <img src={src} alt={`Deepa memory ${i+1}`}/><span>{["A lovely smile","Birthday glow","Sweet memories","Little moments","A special day"][i]}</span>
          </button>)}
        </div>
        <button className="primary-btn" onClick={next}>Next Surprise →</button>
      </section>}

      {page === 2 && <section className="screen center-screen">
        <p className="eyebrow">POP A LITTLE HAPPINESS</p><h2>Tap the balloons,<br/><em>unlock your wishes!</em></h2>
        <div className="balloon-field">
          {balloonVideos.map((src,i) => <button key={i} className={`balloon ${popped.includes(i) ? "popped" : ""}`} onClick={() => { setPopped(v => v.includes(i) ? v : [...v,i]); setActiveVideo(src); }}>{popped.includes(i) ? `Video ${i+1} ✓` : ["🎈","💗","🎈","💜"][i]}</button>)}
        </div>
        <p className="helper-text">{popped.length}/4 balloons opened — tap each balloon for a video surprise</p>
        {activeVideo && <div className="surprise-video"><video key={activeVideo} src={activeVideo} controls playsInline /><button className="outline-btn" onClick={() => setActiveVideo(null)}>Close video ✕</button></div>}
        <button className="primary-btn" onClick={next}>Continue →</button>
      </section>}

      {page === 3 && <section className="screen center-screen cake-screen">
        <p className="eyebrow">MAKE A WISH</p><h2>One candle,<br/><em>a thousand wishes.</em></h2>
        <div className="cake" onClick={() => setCandle(v => !v)} role="button" tabIndex="0" onKeyDown={e => e.key === "Enter" && setCandle(v => !v)}>
          {candle && <span className="flame">🔥</span>}<div className="candle"></div><div className="cake-top">✿ ✿ ✿</div><div className="cake-body"><span>HAPPY</span><b>DEEPA</b></div><div className="cake-plate"></div>
        </div>
        <p className="helper-text">{candle ? "Tap the candle to make your wish ✨" : "Wish sent to the universe! 🌟"}</p>
        <button className="primary-btn" onClick={next}>Next Surprise →</button>
      </section>}

      {page === 4 && <section className="screen memory-screen">
        <p className="eyebrow">YOUR LITTLE PHOTO BOOK</p><h2>Every picture tells<br/><em>a sweet story.</em></h2>
        <div className="memory-layout">
          <img className="memory-main" src={photos[1]} alt="Deepa birthday portrait"/>
          <div className="memory-side"><img src={photos[2]} alt="Deepa portrait"/><img src={photos[3]} alt="Deepa portrait"/></div>
        </div>
        <p className="helper-text">Keep collecting moments that make you smile. ♡</p>
        <button className="primary-btn" onClick={next}>Read Your Letter →</button>
      </section>}

      {page === 5 && <section className="screen center-screen letter-screen">
        <p className="eyebrow">A LITTLE NOTE FOR YOU</p><h2>Something from<br/><em>the heart.</em></h2>
        <button className={`envelope ${letterOpen ? "opened" : ""}`} onClick={() => setLetterOpen(v => !v)} aria-label="Open birthday letter">
          <span className="envelope-heart">♡</span><span className="envelope-label">{letterOpen ? "With love" : "Open me"}</span>
        </button>
        {letterOpen && <div className="letter-note"><h3>Dear Deepa,</h3><p>May your days be filled with laughter, your dreams find their wings, and your heart always have a reason to smile. Keep being your wonderful self. Happy Birthday! 💗</p><b>With warm wishes ♡</b></div>}
        <p className="helper-text">{letterOpen ? "A little happiness, wrapped in words." : "Tap the envelope to open your letter."}</p>
        <button className="primary-btn" onClick={next}>One More Surprise →</button>
      </section>}

      {page === 6 && <section className="screen panda-screen">
        <p className="eyebrow">A SECRET SURPRISE JUST FOR YOU</p><h2>Little panda,<br/><em>big birthday hugs!</em></h2>
        <img src="/images/panda-birthday.png" alt="Baby and panda birthday surprise" className="panda-img"/>
        <p className="helper-text">A tiny friend came to make your day magical 🐼</p>
        <button className="primary-btn" onClick={next}>Open One More Surprise →</button>
      </section>}

      {page === 7 && <section className="screen photo-surprise-screen">
        <p className="eyebrow">ANOTHER SURPRISE FOR YOU</p><h2>Simply beautiful,<br/><em>just like you.</em></h2>
        <img src="/images/deepa-floral-poster.png" alt="Deepa special birthday portrait" className="photo-surprise-img"/>
        <p className="helper-text">May every day bring you colour, joy and lovely memories ♡</p>
        <button className="primary-btn" onClick={next}>See The Grand Finale →</button>
      </section>}

      {page === 8 && <section className="screen finale-screen">
        <div className="confetti">✦ ✧ ❀ ✦ ♡ ✧ ❀ ✦</div>
        <img src={photos[4]} alt="Happy Birthday Deepa" className="final-poster"/>
        <div className="final-copy"><p className="eyebrow">TODAY • TOMORROW • ALWAYS</p><h1>Happy Birthday<br/><em>Deepa!</em> ♡</h1><p>May your year be as lovely and bright as your smile.</p><button className="outline-btn" onClick={() => {setPage(0);setPopped([]);setActiveVideo(null);setCandle(true);setLetterOpen(false);}}>Replay the surprise ↻</button></div>
      </section>}

      <footer className="footer-nav">
        <button onClick={back} disabled={page === 0}>← Back</button>
        <span>{pages[page]}</span>
        <button onClick={next} disabled={page === 8}>Next →</button>
      </footer>
    </main>
  );
}
export default App;
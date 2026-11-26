"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

function PlayIcon({ className = "" }) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.8v12.4c0 .7.8 1.1 1.4.7l9-6.2a.9.9 0 0 0 0-1.4l-9-6.2c-.6-.4-1.4 0-1.4.7Z" fill="currentColor"/></svg>;
}

function SearchIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.6"/><path d="m16 16 4.2 4.2"/></svg>;
}

function StreamBoxLogo({ compact = false }) {
  return (
    <svg className={compact ? "streambox-symbol compact" : "streambox-symbol"} viewBox="0 0 48 48" role="img" aria-label="Stream Box logo">
      <defs><linearGradient id="streambox-gradient" x1="6" y1="4" x2="43" y2="45" gradientUnits="userSpaceOnUse"><stop stopColor="#ffaaaa"/><stop offset="1" stopColor="#d95d6a"/></linearGradient></defs>
      <rect x="2" y="2" width="44" height="44" rx="14" fill="#17191e" stroke="url(#streambox-gradient)" strokeWidth="1.5"/>
      <path d="M14 14.5h20v4H14zM14 22h20v4H14zM14 29.5h12v4H14z" fill="url(#streambox-gradient)"/>
      <path d="m29 29 7 4.5-7 4.5z" fill="#f1efe8"/>
    </svg>
  );
}

const films = [
  { title: "Metropolis", year: "1927", genre: "science fiction", alt: "Original poster for Fritz Lang\u2019s Metropolis, featuring an Art Deco robot and city", image: "https://www.cinematheque.qc.ca/cdn-cgi/image/format%3Dauto/workspace/uploads/films/vignette_metropolis-fr-1653510625.jpg", duration: "149 min", tag: "SILENT SCI-FI", tone: "amber" },
  { title: "The General", year: "1926", genre: "comedy", alt: "Vintage theatrical poster for Buster Keaton\u2019s The General", image: "https://frontpage.gcsu.edu/sites/default/files/uploadedimages/TheGeneral1926_MoviePoster.png", duration: "79 min", tag: "BUSTER KEATON", tone: "blue" },
  { title: "The Kid", year: "1921", genre: "drama", alt: "Vintage poster for Charlie Chaplin\u2019s The Kid", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/The_Kid_%281921%29_poster.jpg/500px-The_Kid_%281921%29_poster.jpg", duration: "68 min", tag: "CHARLIE CHAPLIN", tone: "amber" },
  { title: "Charade", year: "1963", genre: "mystery", alt: "Original theatrical poster for Charade starring Audrey Hepburn and Cary Grant", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Charade_%281963_poster%29.jpg/500px-Charade_%281963_poster%29.jpg", duration: "113 min", tag: "MYSTERY \u00b7 ROMANCE", tone: "violet" },
  { title: "His Girl Friday", year: "1940", genre: "comedy", alt: "Theatrical poster for His Girl Friday starring Rosalind Russell and Cary Grant", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/His_Girl_Friday_%281940_poster%29.jpg/500px-His_Girl_Friday_%281940_poster%29.jpg", duration: "92 min", tag: "SCREWBALL COMEDY", tone: "amber" },
  { title: "The Cabinet of Dr. Caligari", year: "1920", genre: "horror", alt: "Expressionist movie poster for The Cabinet of Dr. Caligari", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Das_Kabinett_des_Doktor_Caligari_1920_Poster.jpg/500px-Das_Kabinett_des_Doktor_Caligari_1920_Poster.jpg", duration: "76 min", tag: "EXPRESSIONIST HORROR", tone: "forest" },
  { title: "Night of the Living Dead", year: "1968", genre: "horror", alt: "Vintage poster for George Romero\u2019s Night of the Living Dead", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Night_Of_The_Living_Dead_%281968%29_-_Poster.jpg/500px-Night_Of_The_Living_Dead_%281968%29_-_Poster.jpg", duration: "96 min", tag: "HORROR CLASSIC", tone: "forest" },
  { title: "Plan 9 from Outer Space", year: "1959", genre: "science fiction", alt: "Original poster for Plan 9 from Outer Space, featuring a flying saucer and graveyard", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Plan_nine_from_outer_space.jpg/500px-Plan_nine_from_outer_space.jpg", duration: "79 min", tag: "CULT SCI-FI", tone: "blue" },
];

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedFilm, setSelectedFilm] = useState("this film");
  const [modal, setModal] = useState(null);
  const [saved, setSaved] = useState([]);
  const [toast, setToast] = useState("");
  const [message, setMessage] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useRef(null);
  const imageRef = useRef(null);
  const watchGuideArtRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(true);
  const shown = films.filter(f => (activeFilter === "all" || f.genre === activeFilter) && f.title.toLowerCase().includes(search.trim().toLowerCase()));
  const rows = [
    { title: "Featured classics", kicker: "START WITH A GREAT MOVIE", items: shown.slice(0, 4) },
    { title: "Mystery & science fiction", kicker: "OTHER WORLDS \u00b7 UNSOLVED CASES", items: shown.filter(f => f.genre === "science fiction" || f.genre === "mystery") },
    { title: "Comedy & drama", kicker: "CLASSIC STARS \u00b7 UNFORGETTABLE MOMENTS", items: shown.filter(f => f.genre === "drama" || f.genre === "comedy") },
    { title: "Horror after dark", kicker: "CLASSIC MONSTERS \u00b7 MIDNIGHT MOVIES", items: shown.filter(f => f.genre === "horror") },
  ].filter(row => row.items.length);

  useEffect(() => {
    if (!modal) return;
    const onKey = e => {
      if (e.key === "Escape") setModal(null);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); document.querySelector("#search-input")?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    document.querySelector(".modal.open .modal-close")?.focus();
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [modal]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(reduce);
    if (reduce || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("revealed"); observer.unobserve(entry.target); } }), { threshold: .12 });
    document.querySelectorAll(".shelf,.manifesto-grid,.quote-content,.newsletter-row").forEach(el => { el.classList.add("reveal"); observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const hero = heroRef.current, image = imageRef.current;
    if (!hero || !image || !window.matchMedia("(hover:hover) and (pointer:fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = e => { const rect = hero.getBoundingClientRect(), x = (e.clientX - rect.left) / rect.width - .5, y = (e.clientY - rect.top) / rect.height - .5; image.style.transform = `rotateY(${-7 + x * 5}deg) rotateX(${2 - y * 4}deg) translate3d(${x * -7}px,${y * -7}px,12px) scale(1.035)`; };
    const leave = () => { image.style.transform = "rotateY(-7deg) rotateX(2deg) scale(1)"; };
    hero.addEventListener("pointermove", move); hero.addEventListener("pointerleave", leave);
    return () => { hero.removeEventListener("pointermove", move); hero.removeEventListener("pointerleave", leave); };
  }, []);

  useEffect(() => {
    const scene = watchGuideArtRef.current;
    if (!scene || reducedMotion) return;
    let frame = 0;
    const updateScene = () => {
      frame = 0;
      const rect = scene.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      const centered = progress - 0.5;
      scene.style.setProperty("--scroll-tilt-x", `${centered * -12}deg`);
      scene.style.setProperty("--scroll-tilt-y", `${centered * 20}deg`);
      scene.style.setProperty("--scroll-lift", `${(0.5 - progress) * 42}px`);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScene);
    };
    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const cards = document.querySelectorAll(".poster-card");
    const move = e => { const card = e.currentTarget, rect = card.getBoundingClientRect(), x = (e.clientX - rect.left) / rect.width - .5, y = (e.clientY - rect.top) / rect.height - .5; card.style.setProperty("--tilt-x", `${y * -9}deg`); card.style.setProperty("--tilt-y", `${x * 11}deg`); card.style.setProperty("--lift", "-8px"); };
    const leave = e => { e.currentTarget.style.setProperty("--tilt-x", "0deg"); e.currentTarget.style.setProperty("--tilt-y", "0deg"); e.currentTarget.style.setProperty("--lift", "0px"); };
    cards.forEach(card => { card.addEventListener("pointermove", move); card.addEventListener("pointerleave", leave); });
    return () => cards.forEach(card => { card.removeEventListener("pointermove", move); card.removeEventListener("pointerleave", leave); });
  }, [shown.length, activeFilter, search, reducedMotion]);

  function notify(text) { setToast(text); window.setTimeout(() => setToast(""), 2100); }
  function openSignIn(title) { setSelectedFilm(title); setMessage(""); setModal("signin"); }
  function toggleSaved(title) { const isSaved = saved.includes(title); setSaved(current => isSaved ? current.filter(item => item !== title) : [...current, title]); notify(isSaved ? "Removed from your list" : "Added to your list"); }

  return (
    <>
      <header className="topbar"><a className="brand" href="#home" aria-label="Stream Box home"><StreamBoxLogo/><span>stream<span className="brand-box">box</span></span></a><nav className={`nav ${menuOpen ? "open" : ""}`}><a className="active" href="#home" onClick={() => setMenuOpen(false)}>Discover</a><a href="#collection" onClick={() => setMenuOpen(false)}>Films</a><a href="/our-story" onClick={() => setMenuOpen(false)}>Our story</a></nav><div className="nav-actions"><button className="signin" onClick={() => openSignIn("Stream Box")}>Sign in</button><button className="menu-btn" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}><span/><span/><span/></button></div></header>
      <main id="home" className="stream-home">
        <section className="hero stream-hero" ref={heroRef}>
          <div className="hero-backdrop"/>
          <div className="hero-bg"/>
          <div className="hero-grain"/>
          <div className="hero-content">
            <div className="eyebrow"><span className="eyebrow-line"/> FREE TO WATCH · NO SUBSCRIPTION</div>
            <div className="feature-mark"><span className="feature-mark-icon">S</span> CLASSIC MOVIE NIGHT</div>
            <h1>Metropolis</h1>
            <p className="hero-copy">Fritz Lang&rsquo;s groundbreaking vision of a future metropolis. Watch the silent sci-fi classic for free.</p>
            <div className="hero-ctas"><button className="primary-cta" onClick={() => openSignIn("Metropolis")}><PlayIcon className="button-play-icon"/> Play featured <span>↗</span></button><a href="#collection" className="secondary-cta">Explore films <span>↓</span></a></div>
            <div className="feature-details"><span>SCI-FI</span><i/> <span>149 MIN</span><i/> <span>1927</span><i/> <span className="feature-rating">ALL AUDIENCES</span></div>
            <div className="hero-foot"><div className="scroll-hint"><span className="scroll-line"/> DISCOVER SOMETHING GOOD</div><div className="hero-note">FREE STORIES · OPEN TO EVERYONE</div></div>
          </div>
          <div className="hero-image-wrap"><Image ref={imageRef} className="hero-image" src="https://www.cinematheque.qc.ca/cdn-cgi/image/format%3Dauto/workspace/uploads/films/vignette_metropolis-fr-1653510625.jpg" alt="Metropolis (1927) theatrical artwork" width={1500} height={1000} priority unoptimized/><div className="hero-image-shade"/><div className="hero-image-title"><span>NOW SHOWING</span><strong>METROPOLIS</strong><small>Fritz Lang&rsquo;s landmark vision of the future.</small></div><div className="image-caption"><span>01 / 08</span><span>NOW STREAMING</span></div></div>
          <div className="hero-index"><span>01</span><i/> 08</div><div className="hero-orb"/>
        </section>
        <section className="collection stream-collection" id="collection">
          <div className="collection-toolbar"><div><div className="section-label"><span>01</span> YOUR NEXT MOVIE NIGHT</div><h2>Stories worth <em>staying in for.</em></h2></div><div className="stream-tools"><div className="filters">{[["all","All movies"],["action","Action"],["adventure","Adventure"],["comedy","Comedy"],["romance","Romance"],["horror","Horror"],["thriller","Thriller"],["drama","Drama"],["science fiction","Science Fiction (Sci-Fi)"],["fantasy","Fantasy"],["mystery","Mystery"],["crime","Crime"],["documentary","Documentary"],["animation","Animation"],["family","Family"],["musical","Musical"],["war","War"],["historical","Historical"],["supernatural","Supernatural"],["sports","Sports"],["psychological thriller","Psychological Thriller"]].map(([genre,label]) => <button key={genre} className={`filter ${activeFilter === genre ? "active" : ""}`} onClick={() => setActiveFilter(genre)}>{label}</button>)}</div><label className="search-box"><span className="search-icon"><SearchIcon/></span><input id="search-input" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search titles" aria-label="Search films"/><kbd>⌘ K</kbd></label></div></div>
          {rows.map((row,rowIndex) => <section className="shelf" key={row.title}><div className="shelf-heading"><div><span className="shelf-kicker">{row.kicker}</span><h3>{row.title}</h3></div><div className="shelf-arrows"><button aria-label="Previous titles" onClick={event => event.currentTarget.closest(".shelf").querySelector(".poster-track").scrollBy({left:-500,behavior:"smooth"})}>‹</button><button aria-label="Next titles" onClick={event => event.currentTarget.closest(".shelf").querySelector(".poster-track").scrollBy({left:500,behavior:"smooth"})}>›</button></div></div><div className="poster-track">{row.items.map((film,index) => <article className="poster-card" key={film.title} style={{"--card-index":index,"--tone":`var(--tone-${film.tone})`}}><button className="poster-button watch-trigger" onClick={() => openSignIn(film.title)} aria-label={`Sign in to watch ${film.title}`}><div className="poster"><Image src={film.image} alt={film.alt} width={800} height={1000} loading="lazy" unoptimized/><span className="poster-gloss"/><span className="poster-number">0{films.indexOf(film)+1}</span><span className="poster-tag">{film.tag}</span><span className="poster-play"><PlayIcon/></span><span className="poster-overlay"><strong>{film.title}</strong><small>{film.genre === "science fiction" ? "Sci-fi" : film.genre[0].toUpperCase() + film.genre.slice(1)} · {film.duration}</small><span className="poster-cta">SIGN IN TO WATCH&nbsp; ↗</span></span></div></button><div className="film-meta"><div><h4>{film.title}</h4><p>{film.genre === "science fiction" ? "Sci-fi" : film.genre[0].toUpperCase() + film.genre.slice(1)} <span>·</span> {film.duration}</p></div><button className={`bookmark ${saved.includes(film.title) ? "saved" : ""}`} aria-label={`${saved.includes(film.title) ? "Remove" : "Save"} ${film.title}`} onClick={() => toggleSaved(film.title)}>{saved.includes(film.title) ? "✓" : "+"}</button></div></article>)}</div></section>)}
          {!shown.length && <div className="empty-state">No films found. Try another search.</div>}
          <div className="collection-bottom"><span>CURATED CINEMA · ALWAYS FREE</span><span>{shown.length} STORIES TO DISCOVER</span></div>
        </section>
        <section className="watch-guide" aria-labelledby="watch-guide-title">
          <div className="watch-guide-copy">
            <span className="section-label"><span>02</span> CLASSICS, WITHOUT THE COMPLICATIONS</span>
            <h2 id="watch-guide-title">A movie night,<br/><em>three steps away.</em></h2>
            <p>Find a classic, sign in to your free account, and settle in. No subscription, rental fee, or paywall between you and the story.</p>
            <a className="guide-link" href="#collection">Find your next movie <span aria-hidden="true">&#8599;</span></a>
            <ol className="watch-guide-steps">
              <li><span>01</span><div><strong>Pick a movie</strong><small>Browse timeless comedies, mysteries, sci-fi, and more.</small></div></li>
              <li><span>02</span><div><strong>Sign in for free</strong><small>Sign in or create an account when you are ready to watch.</small></div></li>
              <li><span>03</span><div><strong>Press play</strong><small>Enjoy the stories that made movie history.</small></div></li>
            </ol>
          </div>
          <div className="watch-guide-visual">
            <div className="watch-guide-orbit" aria-hidden="true"/>
            <div className="watch-guide-art" ref={watchGuideArtRef} aria-label="A 3D stack of classic movie posters">
              <div className="guide-poster guide-poster-back"><Image src="https://frontpage.gcsu.edu/sites/default/files/uploadedimages/TheGeneral1926_MoviePoster.png" alt="The General movie poster" width={500} height={700} unoptimized/></div>
              <div className="guide-poster guide-poster-mid"><Image src="https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Charade_%281963_poster%29.jpg/500px-Charade_%281963_poster%29.jpg" alt="Charade movie poster" width={500} height={700} unoptimized/></div>
              <div className="guide-poster guide-poster-front"><Image src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Plan_nine_from_outer_space.jpg/500px-Plan_nine_from_outer_space.jpg" alt="Plan 9 from Outer Space movie poster" width={500} height={700} unoptimized/></div>
            </div>
            <span className="guide-visual-caption">A SMALL COLLECTION. A WORLD OF STORIES.</span>
          </div>
        </section>        <section className="free-banner"><div className="free-banner-orbit"/><div className="free-banner-copy"><span className="section-label"><span>03</span> GOOD STORIES, ZERO PAYWALLS</span><h2>All the feeling.<br/><em>None of the fees.</em></h2><p>Stream Box is free to watch. Sign in with Google or create a free account to press play.</p><button className="primary-cta" onClick={() => openSignIn("Stream Box")}>Create your free account <span>↗</span></button></div><div className="free-banner-art"><div className="floating-poster poster-one"><Image src="https://frontpage.gcsu.edu/sites/default/files/uploadedimages/TheGeneral1926_MoviePoster.png" alt="The General movie poster" width={500} height={700} unoptimized/></div><div className="floating-poster poster-two"><Image src="https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Charade_%281963_poster%29.jpg/500px-Charade_%281963_poster%29.jpg" alt="Charade movie poster" width={500} height={700} unoptimized/></div><div className="floating-poster poster-three"><Image src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Plan_nine_from_outer_space.jpg/500px-Plan_nine_from_outer_space.jpg" alt="Plan 9 from Outer Space movie poster" width={500} height={700} unoptimized/></div></div></section>
      </main>
      <footer><a className="brand" href="#home" aria-label="Stream Box home"><StreamBoxLogo/><span>stream<span className="brand-box">box</span></span></a><span>INDEPENDENT CINEMA, OPEN TO ALL.</span><span>© 2025 STREAM BOX</span></footer>
      <div className={`modal-backdrop ${modal === "signin" ? "open" : ""}`} aria-hidden={modal !== "signin"} onMouseDown={event => { if (event.target === event.currentTarget) setModal(null); }}><section className="modal signin-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" aria-label="Close" onClick={() => setModal(null)}>×</button><div className="modal-logo"><StreamBoxLogo compact/></div><div className="section-label">A SEAT IS WAITING</div><h2 id="modal-title">The story starts<br/><em>with you.</em></h2><p>Create a free account or sign in to watch <strong>{selectedFilm}</strong>.</p><form onSubmit={event => { event.preventDefault(); setMessage("This demo is ready to connect to your sign-in service."); }}><label htmlFor="email">Email address</label><input id="email" type="email" placeholder="you@example.com" required/><label htmlFor="password">Password</label><input id="password" type="password" placeholder="At least 8 characters" minLength={8} required/><button className="primary-cta form-submit" type="submit">Continue <span>↗</span></button></form><div className="modal-terms">By continuing, you agree to our <a href="#">Terms</a> and <a href="#">Privacy Policy</a>.</div><div className="form-message" role="status">{message}</div></section></div>
      <div className={`modal-backdrop ${modal === "preview" ? "open" : ""}`} aria-hidden={modal !== "preview"} onMouseDown={event => { if (event.target === event.currentTarget) setModal(null); }}><section className="modal preview-modal" role="dialog" aria-modal="true" aria-label="Preview"><button className="modal-close" aria-label="Close" onClick={() => setModal(null)}>×</button><div className="preview-art"><div className="preview-art-inner">a<span>CLASSIC MOVIE NIGHT</span></div></div><div className="preview-caption"><span>THE STREAM BOX PREVIEW</span><p>A collection of stories that stay with you.</p></div></section></div>
      <div className={`toast ${toast ? "show" : ""}`} role="status">{toast}</div>
    </>
  );
}

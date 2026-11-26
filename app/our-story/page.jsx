import Image from "next/image";
import Link from "next/link";

function StreamBoxLogo() {
  return (
    <svg className="streambox-symbol" viewBox="0 0 48 48" role="img" aria-label="Stream Box logo">
      <defs><linearGradient id="story-logo-gradient" x1="6" y1="4" x2="43" y2="45" gradientUnits="userSpaceOnUse"><stop stopColor="#ffaaaa"/><stop offset="1" stopColor="#d95d6a"/></linearGradient></defs>
      <rect x="2" y="2" width="44" height="44" rx="14" fill="#17191e" stroke="url(#story-logo-gradient)" strokeWidth="1.5"/>
      <path d="M14 14.5h20v4H14zM14 22h20v4H14zM14 29.5h12v4H14z" fill="url(#story-logo-gradient)"/>
      <path d="m29 29 7 4.5-7 4.5z" fill="#f1efe8"/>
    </svg>
  );
}

export const metadata = {
  title: "Our Story — Stream Box",
  description: "Why Stream Box exists: a free, thoughtfully curated home for movies worth watching.",
};

export default function OurStoryPage() {
  return (
    <main className="story-page">
      <header className="topbar story-topbar">
        <Link className="brand" href="/" aria-label="Stream Box home"><StreamBoxLogo/><span>stream<span className="brand-box">box</span></span></Link>
        <nav className="nav story-nav" aria-label="Main navigation">
          <Link href="/#home">Discover</Link>
          <Link href="/#collection">Films</Link>
          <Link className="active" href="/our-story">Our story</Link>
        </nav>
        <Link className="signin story-browse" href="/#collection">Browse movies</Link>
      </header>

      <section className="story-hero">
        <div className="story-hero-image" aria-hidden="true"/>
        <div className="story-hero-shade" aria-hidden="true"/>
        <div className="story-hero-copy">
          <span className="story-eyebrow"><i/> THE STORY BEHIND STREAM BOX</span>
          <h1>Movies are better<br/>when <em>everyone</em><br/>gets a seat.</h1>
          <p>A free place to discover and watch remarkable movies. No subscription. No rental fees. Just sign in and press play.</p>
          <Link className="primary-cta" href="/#collection">Explore the collection <span>?</span></Link>
        </div>
        <div className="story-poster-stack" aria-label="Classic movie posters">
          <div className="story-poster story-poster-back"><Image src="https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Charade_%281963_poster%29.jpg/500px-Charade_%281963_poster%29.jpg" alt="Charade movie poster" width={500} height={770} unoptimized/></div>
          <div className="story-poster story-poster-front"><Image src="https://www.cinematheque.qc.ca/cdn-cgi/image/format%3Dauto/workspace/uploads/films/vignette_metropolis-fr-1653510625.jpg" alt="Metropolis movie poster" width={800} height={1100} unoptimized/><span>METROPOLIS · 1927</span></div>
        </div>
        <span className="story-hero-index">A FILM CLUB FOR EVERYONE&nbsp; / &nbsp;001</span>
      </section>

      <section className="story-intro">
        <div className="story-section-label"><span>01</span> WHY WE’RE HERE</div>
        <div className="story-intro-grid">
          <h2>There’s a whole world<br/>of movies <em>out there.</em></h2>
          <div><p>Finding them shouldn’t mean juggling subscriptions. Stream Box brings memorable movies together in one welcoming place, so more people can find something worth watching.</p><p>We’re building a focused collection of classics and independent discoveries—with a little context, a little care, and room for the next favorite.</p></div>
        </div>
      </section>

      <section className="story-principles">
        <div className="story-section-label"><span>02</span> THE STREAM BOX PROMISE</div>
        <h2>Simple by <em>design.</em></h2>
        <div className="story-principle-grid">
          <article><span>01</span><h3>Free to watch</h3><p>No paid plan, rental charge, or subscription. The movies in the collection are here to watch for free.</p></article>
          <article><span>02</span><h3>One free account</h3><p>Sign in with Google or create a free account before watching. Your account opens the door; it doesn’t start a subscription.</p></article>
          <article><span>03</span><h3>Chosen with care</h3><p>A movie collection should feel like a recommendation from a friend—not an endless wall of thumbnails.</p></article>
        </div>
      </section>

      <section className="story-last">
        <div className="story-last-art"><div className="story-last-ring"/><Image src="https://frontpage.gcsu.edu/sites/default/files/uploadedimages/TheGeneral1926_MoviePoster.png" alt="The General movie poster" width={500} height={800} unoptimized/></div>
        <div className="story-last-copy"><div className="story-section-label"><span>03</span> YOUR NEXT GREAT MOVIE</div><h2>Come for a classic.<br/><em>Stay for the feeling.</em></h2><p>Browse the collection, find a title that catches your eye, and sign in to start watching. That’s the whole idea.</p><Link className="primary-cta" href="/#collection">Find something to watch <span>?</span></Link></div>
      </section>

      <footer className="story-footer"><Link className="brand" href="/" aria-label="Stream Box home"><StreamBoxLogo/><span>stream<span className="brand-box">box</span></span></Link><span>INDEPENDENT CINEMA, OPEN TO ALL.</span><span>© 2025 STREAM BOX</span></footer>
    </main>
  );
}

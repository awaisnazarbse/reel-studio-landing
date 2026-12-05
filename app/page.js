import DownloadPanel from "./components/DownloadPanel";
import StudioPreview from "./components/StudioPreview";

const HIGHLIGHTS = [
  {
    title: "Built for Google Flow Clips",
    body: "Drop in one or multiple clips from Google Flow. Combine them into one vertical video, keep the original speech, or add a fresh voiceover.",
  },
  {
    title: "English, Urdu & Roman Urdu Captions",
    body: "Automatic word-by-word captions that actually look right — including proper right-to-left Urdu script and clean Roman Urdu you can edit in seconds.",
  },
  {
    title: "Natural AI Voiceovers Included",
    body: "Generate unlimited English and Pakistani Urdu voiceovers for free, or plug in your ElevenLabs key when you want studio-grade human narration.",
  },
  {
    title: "Zero Timelines or Editing Skills",
    body: "Pick your headline, accent color, and caption size while watching a live preview. Click Create Reel and your MP4 is ready to post.",
  },
];

export default function HomePage() {
  const downloadUrl = process.env.NEXT_PUBLIC_DOWNLOAD_URL || "";

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#" className="brand">
            <span className="rec-dot" />
            <span>Reel Studio</span>
          </a>

          <nav className="header-nav">
            <a href="#workflow">How It Works</a>
            <a href="#features">Features</a>
            <a href="#download">Download</a>
          </nav>

          <a href="#download" className="btn btn-primary btn-sm">
            Download App
          </a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <span className="eyebrow mono">
                Free Windows Desktop App · No Monthly Subscription
              </span>
              <h1>Create vertical reels without a video editor.</h1>
              <p className="hero-lead">
                Turn your scripts, voiceovers, or Google Flow AI clips into
                finished Reels and Shorts in minutes — with automatic English,
                Urdu, and Roman Urdu captions.
              </p>

              <div className="hero-actions">
                <a href="#download" className="btn btn-primary">
                  Download for Windows (375.7 MB)
                </a>
                <a href="#workflow" className="btn btn-secondary">
                  See How It Works
                </a>
              </div>

              <div className="hero-meta">
                <span>
                  Format: <strong>Reels, Shorts &amp; TikTok</strong>
                </span>
                <span>
                  Captions: <strong>English · اردو · Roman Urdu</strong>
                </span>
                <span>
                  Runs On: <strong>Your Windows PC</strong>
                </span>
              </div>
            </div>

            <StudioPreview />
          </div>
        </section>

        <section className="section" id="workflow">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker mono">Simple 3-Step Flow</span>
                <h2>From raw idea or clip to finished reel.</h2>
              </div>
              <p className="section-note">
                Designed so anyone can make clean, captioned vertical videos
                without touching complicated timelines.
              </p>
            </div>

            <div className="steps-grid">
              <div className="step-cell">
                <span className="step-num mono">STEP 01</span>
                <h3>Add your clip or script</h3>
                <p>
                  Upload a video from Google Flow, record or paste your script,
                  or let the app generate a Pakistani Urdu or English voiceover
                  for you.
                </p>
              </div>

              <div className="step-cell">
                <span className="step-num mono">STEP 02</span>
                <h3>Check your captions</h3>
                <p>
                  Captions are timed word-by-word automatically in English,
                  Urdu script, or Roman Urdu. Click any word to fix spelling in
                  seconds.
                </p>
              </div>

              <div className="step-cell">
                <span className="step-num mono">STEP 03</span>
                <h3>Pick colors &amp; download MP4</h3>
                <p>
                  Set your headline, highlight color, and text size using the
                  live phone preview, then save your finished reel to post
                  anywhere.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="features">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker mono">Why Creators Use It</span>
                <h2>Everything you need in one window.</h2>
              </div>
              <p className="section-note">
                No watermarks, no per-video fees, and your files never leave your
                computer.
              </p>
            </div>

            <div className="features-grid">
              {HIGHLIGHTS.map((item) => (
                <div className="feature-cell" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="download">
          <div className="container">
            <DownloadPanel downloadUrl={downloadUrl} />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>Reel Studio — Easy Vertical Video Automation</span>
          <span>Windows 10 / 11 · English, Urdu &amp; Roman Urdu</span>
        </div>
      </footer>
    </>
  );
}

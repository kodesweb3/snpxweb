import { useEffect, useRef } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CandlestickSeries, createChart } from "lightweight-charts";
import {
  ArrowUpRight,
  BadgeCheck,
  BellRing,
  Bot,
  Check,
  CircleDollarSign,
  Crosshair,
  Fingerprint,
  Gauge,
  GitBranch,
  LockKeyhole,
  RadioTower,
  ShieldCheck,
  Telescope,
  Trophy,
  UsersRound,
  Wallet,
} from "lucide-react";

const LAUNCHMYNFT_OWNER_ID = "51HRy1LwN7CaokzJNmqShR11Pv8E3w82rgFih4yUhJST";
const LAUNCHMYNFT_COLLECTION_ID = "tPytccagWwD81DF9IRJH";
const LAUNCHMYNFT_SCRIPT_SRC = "https://storage.googleapis.com/scriptslmt/0.1.3/solana.js";
const LAUNCHMYNFT_COLLECTION_URL = `https://www.launchmynft.io/collections/${LAUNCHMYNFT_OWNER_ID}/${LAUNCHMYNFT_COLLECTION_ID}`;

const links = {
  telegram: "https://t.me/sniperxprojectg",
  terminal: "https://sniperxproject.digital",
  nftCollection: LAUNCHMYNFT_COLLECTION_URL,
  magicEden: "https://magiceden.io/marketplace/9f8rgbP9tU2hwXj7ad2roQjkijUYqjEjNU3kfeBTyPs1",
  tensor: "https://www.tensor.trade/trade/9f8rgbP9tU2hwXj7ad2roQjkijUYqjEjNU3kfeBTyPs1",
};

const navItems = [
  { label: "Platform", href: "#platform", testId: "nav-platform-link" },
  { label: "Mini App", href: "#terminal", testId: "nav-mini-app-link" },
  { label: "NFT", href: "#nft", testId: "nav-nft-link" },
  { label: "Proof", href: "#proof", testId: "nav-proof-link" },
  { label: "Access", href: "#access", testId: "nav-access-link" },
];

const signalRows = [
  { token: "$VECTOR", reason: "smart wallet accumulation", score: "92", move: "+218%" },
  { token: "$PULSE", reason: "KOL cluster forming", score: "86", move: "+74%" },
  { token: "$ORBIT", reason: "runner lifecycle active", score: "89", move: "+132%" },
  { token: "$NOVA", reason: "momentum confirmed", score: "81", move: "+49%" },
];

const coreFeatures = [
  { title: "Smart money wallet monitoring", icon: Wallet },
  { title: "KOL scout & clustering alerts", icon: Telescope },
  { title: "Momentum validation & confirmation", icon: Gauge },
  { title: "Early runner detection", icon: Crosshair },
  { title: "Live PNL tracking", icon: CircleDollarSign },
  { title: "Wallet intelligence & behavior analysis", icon: Fingerprint },
  { title: "Runner lifecycle updates", icon: GitBranch },
  { title: "Referral rewards system", icon: UsersRound },
  { title: "NFT whitelist access", icon: BadgeCheck },
];

const miniAppItems = [
  { title: "Real-time live calls feed", icon: RadioTower },
  { title: "Secure wallet connection", icon: LockKeyhole },
  { title: "Referral dashboard", icon: UsersRound },
  { title: "Rewards & points tracking", icon: CircleDollarSign },
  { title: "NFT verification system", icon: ShieldCheck },
  { title: "Trading terminal integration", icon: Bot },
  { title: "Tier & ranking system", icon: Trophy },
];

const betaBenefits = [
  "Priority access to premium features",
  "Higher referral rewards",
  "Exclusive reward eligibility",
  "Better positioning for NFT whitelist",
  "Early feature rollout access",
  "Priority upgrades",
];

const chartData = [
  { time: "2026-01-01", open: 31.2, high: 33.1, low: 30.4, close: 32.8 },
  { time: "2026-01-02", open: 32.8, high: 34.6, low: 31.9, close: 33.7 },
  { time: "2026-01-03", open: 33.7, high: 36.2, low: 33.1, close: 35.8 },
  { time: "2026-01-04", open: 35.8, high: 37.0, low: 34.9, close: 35.1 },
  { time: "2026-01-05", open: 35.1, high: 39.4, low: 34.8, close: 38.9 },
  { time: "2026-01-06", open: 38.9, high: 43.6, low: 37.8, close: 42.1 },
  { time: "2026-01-07", open: 42.1, high: 44.8, low: 40.5, close: 41.7 },
  { time: "2026-01-08", open: 41.7, high: 47.6, low: 41.2, close: 46.8 },
  { time: "2026-01-09", open: 46.8, high: 53.2, low: 45.9, close: 51.6 },
  { time: "2026-01-10", open: 51.6, high: 56.4, low: 49.8, close: 54.9 },
  { time: "2026-01-11", open: 54.9, high: 59.8, low: 53.7, close: 58.2 },
  { time: "2026-01-12", open: 58.2, high: 62.1, low: 56.6, close: 60.7 },
];

const SectionLabel = ({ children, testId }) => <p className="pro-label" data-testid={testId}>{children}</p>;

const CTAButtons = ({ location }) => (
  <div className="pro-cta-row" data-testid={`${location}-cta-group`}>
    <a className="pro-btn pro-btn-primary" href={links.telegram} target="_blank" rel="noopener noreferrer" data-testid={`${location}-telegram-cta-link`}>
      Join Telegram <ArrowUpRight size={17} aria-hidden="true" />
    </a>
    <a className="pro-btn pro-btn-secondary" href={links.terminal} target="_blank" rel="noopener noreferrer" data-testid={`${location}-terminal-cta-link`}>
      Launch Terminal <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  </div>
);

const PriceChart = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return undefined;

    const chart = createChart(containerRef.current, {
      width: containerRef.current.clientWidth,
      height: 310,
      layout: { background: { color: "#0B0D0C" }, textColor: "#7F8B86" },
      grid: { vertLines: { color: "rgba(255,255,255,0.04)" }, horzLines: { color: "rgba(255,255,255,0.04)" } },
      rightPriceScale: { borderColor: "rgba(255,255,255,0.08)" },
      timeScale: { borderColor: "rgba(255,255,255,0.08)", timeVisible: true },
      crosshair: { mode: 0 },
      localization: { locale: "en-US" },
    });

    const series = chart.addSeries(CandlestickSeries, {
      upColor: "#42E66C",
      downColor: "#E45B5B",
      borderUpColor: "#42E66C",
      borderDownColor: "#E45B5B",
      wickUpColor: "#42E66C",
      wickDownColor: "#E45B5B",
    });
    series.setData(chartData);
    chart.timeScale().fitContent();

    const resizeObserver = new ResizeObserver(() => {
      if (containerRef.current) chart.applyOptions({ width: containerRef.current.clientWidth });
    });
    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
      chart.remove();
    };
  }, []);

  return <div className="pro-chart" ref={containerRef} data-testid="professional-tradingview-chart" />;
};

const Header = () => (
  <header className="pro-header" data-testid="site-header">
    <a className="pro-brand" href="#top" data-testid="brand-home-link" aria-label="SniperX home">
      <span data-testid="brand-mark">SX</span>
      <strong data-testid="brand-name">SniperX</strong>
    </a>
    <nav className="pro-nav" aria-label="Primary navigation" data-testid="desktop-navigation">
      {navItems.map((item) => <a key={item.href} href={item.href} data-testid={item.testId}>{item.label}</a>)}
    </nav>
    <a className="pro-header-link" href={links.terminal} target="_blank" rel="noopener noreferrer" data-testid="header-terminal-cta-link">
      Terminal <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  </header>
);

const ProductPreview = () => (
  <div className="pro-terminal" data-testid="hero-terminal-visual">
    <div className="pro-terminal-bar" data-testid="terminal-status-bar">
      <span data-testid="terminal-live-indicator">Live intelligence terminal</span>
      <span data-testid="terminal-network-label">SOL / Telegram</span>
    </div>
    <PriceChart />
    <div className="pro-signal-table" data-testid="terminal-signal-grid">
      {signalRows.map((row, index) => (
        <div className="pro-signal-row" key={row.token} data-testid={`terminal-signal-row-${index + 1}`}>
          <strong data-testid={`terminal-signal-token-${index + 1}`}>{row.token}</strong>
          <span data-testid={`terminal-signal-reason-${index + 1}`}>{row.reason}</span>
          <span data-testid={`terminal-signal-score-${index + 1}`}>Score {row.score}</span>
          <em data-testid={`terminal-signal-pnl-${index + 1}`}>{row.move}</em>
        </div>
      ))}
    </div>
  </div>
);

const Hero = () => (
  <section id="top" className="pro-hero" data-testid="hero-section">
    <div className="pro-shell pro-hero-grid">
      <div className="pro-hero-copy" data-testid="hero-copy-block">
        <SectionLabel testId="hero-eyebrow">Solana intelligence for traders who move early</SectionLabel>
        <h1 data-testid="hero-heading">Don’t chase the market. Snipe it.</h1>
        <p data-testid="hero-description">
          SniperX is a live intelligence terminal for Solana traders — combining wallet behavior,
          momentum confirmation, KOL coordination, and runner lifecycle tracking into one clean
          Telegram-first command center.
        </p>
        <CTAButtons location="hero" />
        <div className="pro-hero-stats" data-testid="hero-metrics-grid">
          <div data-testid="hero-metric-price"><strong data-testid="hero-metric-price-value">100%</strong><span data-testid="hero-metric-price-label">Free during active development</span></div>
          <div data-testid="hero-metric-proof"><strong data-testid="hero-metric-proof-value">Top 12</strong><span data-testid="hero-metric-proof-label">Frontier Hackathon via legends.fun</span></div>
          <div data-testid="hero-metric-platform"><strong data-testid="hero-metric-platform-value">Telegram</strong><span data-testid="hero-metric-platform-label">Built where traders operate</span></div>
        </div>
      </div>
      <ProductPreview />
    </div>
  </section>
);

const ProofBar = () => (
  <section id="proof" className="pro-proof" data-testid="proof-section">
    <div className="pro-shell pro-proof-grid">
      <div data-testid="proof-item-1"><Trophy size={20} aria-hidden="true" /><span data-testid="proof-label-1">Frontier Hackathon</span><strong data-testid="proof-value-1">Legends.fun Top 12</strong></div>
      <div data-testid="proof-item-2"><BadgeCheck size={20} aria-hidden="true" /><span data-testid="proof-label-2">Recognition</span><strong data-testid="proof-value-2">Product of the Week</strong></div>
      <div data-testid="proof-item-3"><BellRing size={20} aria-hidden="true" /><span data-testid="proof-label-3">Access</span><strong data-testid="proof-value-3">Free in active development</strong></div>
    </div>
  </section>
);

const NftMint = () => {
  useEffect(() => {
    // LaunchMyNFT reads these globals when its script initializes.
    window.ownerId = LAUNCHMYNFT_OWNER_ID;
    window.collectionId = LAUNCHMYNFT_COLLECTION_ID;

    // Load the mint script only after the #mint-button-container / #mint-counter
    // targets are in the DOM, so the widget reliably renders into them.
    const existing = document.querySelector(`script[src="${LAUNCHMYNFT_SCRIPT_SRC}"]`);
    if (existing) return undefined;

    const script = document.createElement("script");
    script.type = "module";
    script.src = LAUNCHMYNFT_SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);

    return undefined;
  }, []);

  return (
    <section id="nft" className="pro-section pro-nft" data-testid="nft-mint-section">
      <div className="pro-shell pro-nft-panel">
        <div className="pro-nft-copy" data-testid="nft-mint-copy-block">
          <SectionLabel testId="nft-mint-eyebrow">NFT collection</SectionLabel>
          <h2 data-testid="nft-mint-heading">Mint access for the SniperX network.</h2>
          <p data-testid="nft-mint-description">
            The SniperX NFT collection connects directly to whitelist positioning, reward eligibility,
            and future access layers as the Telegram terminal ecosystem expands.
          </p>
          <div className="pro-cta-row" data-testid="nft-marketplace-links">
            <a
              className="pro-btn pro-btn-secondary"
              href={links.nftCollection}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="nft-collection-link"
            >
              LaunchMyNFT <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              className="pro-btn pro-btn-secondary"
              href={links.magicEden}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="nft-magiceden-link"
            >
              Magic Eden <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              className="pro-btn pro-btn-secondary"
              href={links.tensor}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="nft-tensor-link"
            >
              Tensor <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="pro-nft-widget" data-testid="nft-mint-widget">
          <div className="pro-nft-widget-header" data-testid="nft-mint-widget-header">
            <span data-testid="nft-mint-widget-label">LaunchMyNFT</span>
            <strong data-testid="nft-mint-widget-title">SniperX Mint</strong>
          </div>
          <div className="pro-nft-mint" data-testid="nft-mint-body">
            <div id="mint-counter" data-testid="nft-mint-counter" />
            <div id="mint-button-container" data-testid="nft-mint-button-container" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Ecosystem = () => (
  <section id="platform" className="pro-section" data-testid="ecosystem-section">
    <div className="pro-shell">
      <div className="pro-section-heading" data-testid="ecosystem-heading-block">
        <SectionLabel testId="ecosystem-eyebrow">Platform</SectionLabel>
        <h2 data-testid="ecosystem-heading">A complete intelligence ecosystem, not another call bot.</h2>
        <p data-testid="ecosystem-description">SniperX prioritizes signal quality over volume, filtering the market through behavioral evidence instead of noise.</p>
      </div>
      <div className="pro-feature-grid" data-testid="core-features-grid">
        {coreFeatures.map((feature, index) => {
          const Icon = feature.icon;
          return <article className="pro-feature" key={feature.title} data-testid={`core-feature-card-${index + 1}`}><Icon size={20} aria-hidden="true" /><span data-testid={`core-feature-title-${index + 1}`}>{feature.title}</span></article>;
        })}
      </div>
    </div>
  </section>
);

const MiniApp = () => (
  <section id="terminal" className="pro-section pro-section-muted" data-testid="mini-app-section">
    <div className="pro-shell pro-two-col">
      <div className="pro-mobile-preview" data-testid="mini-app-visual-block">
        <div className="pro-phone" data-testid="mini-app-product-image">
          <div data-testid="mini-app-overlay-label">SniperX Mini App</div>
          <strong data-testid="mini-app-overlay-value">Live calls feed</strong>
          <span data-testid="mini-app-phone-row-1">Wallet connected · 7F9...QK2</span>
          <span data-testid="mini-app-phone-row-2">Referral tier · Rank 024</span>
          <span data-testid="mini-app-phone-row-3">NFT status · Eligible</span>
        </div>
      </div>
      <div data-testid="mini-app-copy-block">
        <SectionLabel testId="mini-app-eyebrow">Telegram mini app</SectionLabel>
        <h2 data-testid="mini-app-heading">Your personal command center inside Telegram.</h2>
        <p data-testid="mini-app-description">A focused interface for live calls, secure wallet connection, rewards, NFT verification, rankings, and trading terminal access.</p>
        <div className="pro-list-grid" data-testid="mini-app-capabilities-list">
          {miniAppItems.map((item, index) => {
            const Icon = item.icon;
            return <div key={item.title} data-testid={`mini-app-capability-${index + 1}`}><Icon size={18} aria-hidden="true" /><span data-testid={`mini-app-capability-text-${index + 1}`}>{item.title}</span></div>;
          })}
        </div>
      </div>
    </div>
  </section>
);

const EdgeSection = () => (
  <section className="pro-section" data-testid="edge-section">
    <div className="pro-shell pro-edge-panel">
      <div data-testid="edge-copy-block">
        <SectionLabel testId="edge-eyebrow">Quality over quantity</SectionLabel>
        <h2 data-testid="edge-heading">Cleaner, higher-conviction opportunities.</h2>
        <p data-testid="edge-description">Instead of flooding users with random calls, SniperX ranks wallet behavior, momentum confirmation, KOL clustering, and full runner lifecycle context. The result is fewer distractions and stronger decision support.</p>
      </div>
      <div className="pro-method" data-testid="edge-method-visual">
        {["Wallet behavior", "Momentum confirmation", "KOL coordination", "Runner lifecycle"].map((item, index) => <div key={item} data-testid={`edge-method-step-${index + 1}`}><span>{`0${index + 1}`}</span>{item}</div>)}
      </div>
    </div>
  </section>
);

const EarlyAccess = () => (
  <section id="access" className="pro-section pro-access" data-testid="early-access-section">
    <div className="pro-shell pro-two-col">
      <div data-testid="early-access-copy-block">
        <SectionLabel testId="early-access-eyebrow">Early access</SectionLabel>
        <h2 data-testid="early-access-heading">Currently free during active development.</h2>
        <p data-testid="early-access-description">Early users can build positioning while SniperX expands across the tactical bot, Telegram mini app, mobile app in development, and browser extension.</p>
        <CTAButtons location="access" />
      </div>
      <div className="pro-benefits" data-testid="early-access-benefits-panel">
        {betaBenefits.map((benefit, index) => <div key={benefit} data-testid={`early-access-benefit-${index + 1}`}><Check size={18} aria-hidden="true" /><span data-testid={`early-access-benefit-text-${index + 1}`}>{benefit}</span></div>)}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="pro-footer" data-testid="footer-section">
    <div className="pro-shell pro-footer-grid">
      <div data-testid="footer-brand-block"><h2 data-testid="footer-heading">SniperX</h2><p data-testid="footer-description">Built for speed. Built for Telegram. Built for Solana.</p></div>
      <div data-testid="footer-actions-block"><CTAButtons location="footer" /><p data-testid="footer-copyright">© 2026 SniperX Project. Don’t chase. Snipe.</p></div>
    </div>
  </footer>
);

const Home = () => (
  <main className="pro-page" data-testid="sniperx-landing-page">
    <Header />
    <Hero />
    <ProofBar />
    <NftMint />
    <Ecosystem />
    <MiniApp />
    <EdgeSection />
    <EarlyAccess />
    <Footer />
  </main>
);

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

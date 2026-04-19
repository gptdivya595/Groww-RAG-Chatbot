import {
  FormEvent,
  KeyboardEvent,
  MouseEvent,
  useCallback,
  useRef,
  useState
} from "react";
import { ChatDock, ChatTurn } from "./components/ChatDock";
import { MaterialIcon } from "./components/MaterialIcon";
import { askQuestion } from "./lib/api";

const HERO_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAEuITLhM-qDVzUIxcv5bClYY1iaiYbIl68GmsA9tIShP5bc9ZISdL9imcztXlHHss94o0iQSuo844c99A4IHchsWyb9B662gtCFg1tjLYlYvBGTRTpyJOvSV1EXVk2VWxhFZvjelhVNag_XvyHEkXZeZZEO8q8XN4sGEnEZuZKmUeNY0tB0WXhnBtNwV5Xnd-W4AshJf6tijpklUVEPy5zUOoXRZMYpfO9eoW6-65tMzs_rYcUJkDSma6S0VtJ0FU_8sZzdMIWflgj";

function App() {
  const [chatPanelOpen, setChatPanelOpen] = useState(false);
  const [composerText, setComposerText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const composerRef = useRef<HTMLInputElement>(null);

  async function submitQuestion(questionOverride?: string) {
    const raw = (questionOverride ?? composerText).trim();
    if (!raw || loading) {
      return;
    }

    if (!questionOverride) {
      setComposerText(raw);
    }
    setLoading(true);
    setError("");

    try {
      const result = await askQuestion(raw);
      const createdAt = Date.now();
      const turnId =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random()}`;
      setTurns((prev) => [...prev, { id: turnId, question: raw, response: result, createdAt }]);
      setComposerText("");
      queueMicrotask(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }));
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Something went wrong while contacting the backend."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleComposerSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await submitQuestion();
  }

  function handleComposerKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      void submitQuestion();
    }
  }

  const openChat = useCallback(() => setChatPanelOpen(true), []);
  const closeChat = useCallback(() => setChatPanelOpen(false), []);

  function handleNavAssistant(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    openChat();
  }

  return (
    <div className="app-root">
      <ChatDock
        open={chatPanelOpen}
        onOpen={openChat}
        onClose={closeChat}
        turns={turns}
        composerText={composerText}
        setComposerText={setComposerText}
        loading={loading}
        error={error}
        submitQuestion={submitQuestion}
        handleComposerSubmit={handleComposerSubmit}
        handleComposerKeyDown={handleComposerKeyDown}
        chatEndRef={chatEndRef}
        composerRef={composerRef}
      />

      <header className="top-bar top-bar--ref">
        <div className="top-bar__inner">
          <div className="top-bar__brand">
            <MaterialIcon name="account_balance_wallet" className="top-bar__logo-icon" />
            <span className="top-bar__title top-bar__title--groww">Groww</span>
          </div>
          <nav className="top-bar__nav top-bar__nav--ref" aria-label="Primary">
            <a className="top-bar__nav-link top-bar__nav-link--active" href="#">
              Explore Funds
            </a>
            <a className="top-bar__nav-link" href="#">
              Stocks
            </a>
            <a className="top-bar__nav-link" href="#">
              Direct MF
            </a>
            <a className="top-bar__nav-link" href="#">
              Calculators
            </a>
            <a
              className="top-bar__nav-link"
              href="/flowchart.html"
              target="_blank"
              rel="noreferrer"
            >
              RAG Flow
            </a>
            <a className="top-bar__nav-link" href="#assistant" onClick={handleNavAssistant}>
              Assistant
            </a>
          </nav>
          <button type="button" className="top-bar__login">
            Login/Register
          </button>
        </div>
      </header>

      <main className="groww-main" id="top">
        <section className="groww-hero">
          <div className="groww-hero__grid">
            <div className="groww-hero__copy">
              <div className="groww-hero__badge">
                <MaterialIcon name="verified" className="groww-hero__badge-icon" filled />
                Trusted by 40M+ Users
              </div>
              <h1 className="groww-hero__title">
                Smart Investing <br />
                <span className="groww-hero__title-accent">for Everyone.</span>
              </h1>
              <p className="groww-hero__lead">
                Experience editorial precision in financial growth. Our curated mutual funds selection
                helps you move from anxiety to informed confidence.
              </p>
              <div className="groww-hero__actions">
                <button type="button" className="groww-btn groww-btn--gradient">
                  Start Investing
                </button>
                <button type="button" className="groww-btn groww-btn--ghost">
                  How it works
                </button>
              </div>
              <div className="groww-hero__metrics">
                <div>
                  <p className="groww-hero__metric-val">₹500</p>
                  <p className="groww-hero__metric-label">Min. SIP Amount</p>
                </div>
                <div className="groww-hero__metric-divider" aria-hidden />
                <div>
                  <p className="groww-hero__metric-val">0</p>
                  <p className="groww-hero__metric-label">Account Opening Fee</p>
                </div>
              </div>
            </div>

            <div className="groww-hero__visual">
              <div className="groww-hero__image-shell">
                <img
                  src={HERO_IMG}
                  alt=""
                  className="groww-hero__image"
                  width={800}
                  height={800}
                />
              </div>
              <div className="groww-hero__floating">
                <div className="groww-hero__floating-icon">
                  <MaterialIcon name="trending_up" filled className="groww-hero__floating-mi" />
                </div>
                <div>
                  <p className="groww-hero__floating-k">Average Annual Return</p>
                  <p className="groww-hero__floating-v">18.4%</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="groww-funds">
          <div className="groww-funds__inner">
            <div className="groww-funds__head">
              <div>
                <h2 className="groww-funds__title">Top Rated Funds</h2>
                <p className="groww-funds__sub">
                  Expertly curated selections based on 5-year performance.
                </p>
              </div>
              <a className="groww-funds__link" href="#">
                View All Collections <MaterialIcon name="arrow_forward" />
              </a>
            </div>
            <div className="groww-funds__grid">
              <article className="groww-fund-card">
                <div className="groww-fund-card__top">
                  <div className="groww-fund-card__icon groww-fund-card__icon--leaf">
                    <MaterialIcon name="energy_savings_leaf" filled />
                  </div>
                  <span className="groww-fund-card__tag">Equity</span>
                </div>
                <h3 className="groww-fund-card__name">Quant Small Cap Fund</h3>
                <p className="groww-fund-card__plan">Direct Plan • Growth</p>
                <div className="groww-fund-card__foot">
                  <div>
                    <p className="groww-fund-card__k">3Y Returns</p>
                    <p className="groww-fund-card__pct">+38.2%</p>
                  </div>
                  <MaterialIcon name="add_circle" className="groww-fund-card__add" />
                </div>
              </article>
              <article className="groww-fund-card">
                <div className="groww-fund-card__top">
                  <div className="groww-fund-card__icon groww-fund-card__icon--orange">
                    <MaterialIcon name="corporate_fare" filled />
                  </div>
                  <span className="groww-fund-card__tag">Large Cap</span>
                </div>
                <h3 className="groww-fund-card__name">ICICI Pru Bluechip Fund</h3>
                <p className="groww-fund-card__plan">Direct Plan • Growth</p>
                <div className="groww-fund-card__foot">
                  <div>
                    <p className="groww-fund-card__k">3Y Returns</p>
                    <p className="groww-fund-card__pct">+24.5%</p>
                  </div>
                  <MaterialIcon name="add_circle" className="groww-fund-card__add" />
                </div>
              </article>
              <article className="groww-fund-card">
                <div className="groww-fund-card__top">
                  <div className="groww-fund-card__icon groww-fund-card__icon--blue">
                    <MaterialIcon name="token" filled />
                  </div>
                  <span className="groww-fund-card__tag">Index</span>
                </div>
                <h3 className="groww-fund-card__name">HDFC Index S&amp;P BSE Sensex</h3>
                <p className="groww-fund-card__plan">Direct Plan • Growth</p>
                <div className="groww-fund-card__foot">
                  <div>
                    <p className="groww-fund-card__k">3Y Returns</p>
                    <p className="groww-fund-card__pct">+19.8%</p>
                  </div>
                  <MaterialIcon name="add_circle" className="groww-fund-card__add" />
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="groww-sip">
          <div className="groww-sip__inner">
            <div className="groww-sip__copy">
              <div className="groww-sip__glow" aria-hidden />
              <h2 className="groww-sip__title">Wealth creation made effortless with SIP.</h2>
              <ul className="groww-sip__list">
                <li>
                  <span className="groww-sip__check">
                    <MaterialIcon name="check" />
                  </span>
                  <div>
                    <p className="groww-sip__li-title">Power of Compounding</p>
                    <p className="groww-sip__li-text">
                      Small regular investments grow into a substantial corpus over time.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="groww-sip__check">
                    <MaterialIcon name="check" />
                  </span>
                  <div>
                    <p className="groww-sip__li-title">Rupee Cost Averaging</p>
                    <p className="groww-sip__li-text">
                      Automatically buy more units when prices are low and fewer when high.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="groww-sip__check">
                    <MaterialIcon name="check" />
                  </span>
                  <div>
                    <p className="groww-sip__li-title">Discipline &amp; Flexibility</p>
                    <p className="groww-sip__li-text">
                      Automate your savings. Pause or stop anytime without penalties.
                    </p>
                  </div>
                </li>
              </ul>
              <button type="button" className="groww-btn groww-btn--solid">
                Setup Your SIP <MaterialIcon name="rocket_launch" />
              </button>
            </div>
            <div className="groww-sip-calc">
              <h3 className="groww-sip-calc__title">SIP Calculator</h3>
              <div className="groww-sip-calc__rows">
                <div className="groww-sip-calc__row">
                  <div className="groww-sip-calc__labels">
                    <span>Monthly Investment</span>
                    <span className="groww-sip-calc__val">₹5,000</span>
                  </div>
                  <div className="groww-sip-calc__track">
                    <div className="groww-sip-calc__fill groww-sip-calc__fill--40" />
                  </div>
                </div>
                <div className="groww-sip-calc__row">
                  <div className="groww-sip-calc__labels">
                    <span>Expected Return Rate (p.a)</span>
                    <span className="groww-sip-calc__val">12%</span>
                  </div>
                  <div className="groww-sip-calc__track">
                    <div className="groww-sip-calc__fill groww-sip-calc__fill--75" />
                  </div>
                </div>
                <div className="groww-sip-calc__row">
                  <div className="groww-sip-calc__labels">
                    <span>Time Period</span>
                    <span className="groww-sip-calc__val">10 Years</span>
                  </div>
                  <div className="groww-sip-calc__track">
                    <div className="groww-sip-calc__fill groww-sip-calc__fill--33" />
                  </div>
                </div>
              </div>
              <div className="groww-sip-calc__totals">
                <div>
                  <p className="groww-sip-calc__tk">Invested Amount</p>
                  <p className="groww-sip-calc__tv">₹6,00,000</p>
                </div>
                <div>
                  <p className="groww-sip-calc__tk">Est. Returns</p>
                  <p className="groww-sip-calc__tv groww-sip-calc__tv--mint">₹11,61,695</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="groww-footer">
        <div className="groww-footer__grid">
          <div className="groww-footer__col">
            <h3 className="groww-footer__brand">Groww</h3>
            <p className="groww-footer__desc">
              Making financial freedom accessible to every Indian through technology and transparency.
            </p>
          </div>
          <div className="groww-footer__col">
            <h4 className="groww-footer__h">Platform</h4>
            <ul className="groww-footer__ul">
              <li>
                <a href="#">Explore Funds</a>
              </li>
              <li>
                <a href="#">Direct Mutual Funds</a>
              </li>
              <li>
                <a href="#">SIP Calculator</a>
              </li>
            </ul>
          </div>
          <div className="groww-footer__col">
            <h4 className="groww-footer__h">Company</h4>
            <ul className="groww-footer__ul">
              <li>
                <a href="#">About Us</a>
              </li>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Terms of Service</a>
              </li>
              <li>
                <a href="/flowchart.html" target="_blank" rel="noreferrer">
                  RAG Flowchart
                </a>
              </li>
            </ul>
          </div>
          <div className="groww-footer__col">
            <h4 className="groww-footer__h">Support</h4>
            <ul className="groww-footer__ul">
              <li>
                <a href="#">Help &amp; Support</a>
              </li>
              <li>
                <a href="#">Contact Us</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="groww-footer__bottom">
          <p>
            © 2024 Groww. All rights reserved. Mutual fund investments are subject to market risks.
            Read all scheme related documents carefully before investing.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

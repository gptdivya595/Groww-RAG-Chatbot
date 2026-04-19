import {
  FormEvent,
  KeyboardEvent,
  useEffect,
  useMemo,
  type LegacyRef,
  type RefObject
} from "react";
import { MaterialIcon } from "./MaterialIcon";
import { ChatResponse } from "../lib/api";
import { LISSA_HEADSET_URL } from "../lissaIcon";

export type ChatTurn = {
  id: string;
  question: string;
  response: ChatResponse;
  createdAt: number;
};

const QUICK_QUESTIONS: { label: string; query: string }[] = [
  { label: "What is the expense ratio?", query: "What is the expense ratio of HDFC Flexi Cap Fund?" },
  { label: "ELSS lock-in period?", query: "What is the lock-in period for HDFC ELSS Tax Saver?" },
  { label: "How to download statements?", query: "How do I download a capital gains statement?" }
];

function formatClock(ts: number) {
  return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

type ChatDockProps = {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  turns: ChatTurn[];
  composerText: string;
  setComposerText: (value: string) => void;
  loading: boolean;
  error: string;
  submitQuestion: (questionOverride?: string) => void;
  handleComposerSubmit: (event: FormEvent<HTMLFormElement>) => void;
  handleComposerKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
  chatEndRef: RefObject<HTMLDivElement | null>;
  composerRef: RefObject<HTMLInputElement | null>;
};

export function ChatDock({
  open,
  onOpen,
  onClose,
  turns,
  composerText,
  setComposerText,
  loading,
  error,
  submitQuestion,
  handleComposerSubmit,
  handleComposerKeyDown,
  chatEndRef,
  composerRef
}: ChatDockProps) {
  const welcomeTime = useMemo(
    () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    []
  );

  useEffect(() => {
    if (!open) {
      return;
    }
    const id = requestAnimationFrame(() => {
      composerRef.current?.focus();
    });
    return () => cancelAnimationFrame(id);
  }, [open, composerRef]);

  return (
    <>
      {open ? (
        <div className="chat-overlay" aria-hidden={false}>
          <div className="chat-overlay__shell">
            <section
              className="chat-overlay__panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="chat-overlay-title"
            >
              <header className="chat-overlay__header">
                <div className="chat-overlay__header-main">
                  <div className="chat-overlay__header-avatar-wrap">
                    <img src={LISSA_HEADSET_URL} alt="" className="chat-overlay__header-avatar" />
                  </div>
                  <div>
                    <h2 id="chat-overlay-title" className="chat-overlay__title">
                      Lissa
                    </h2>
                    <div className="chat-overlay__status">
                      <span className="chat-overlay__pulse" aria-hidden />
                      <p className="chat-overlay__status-text">Online Assistant</p>
                    </div>
                  </div>
                </div>
                <button type="button" className="chat-overlay__close" onClick={onClose} aria-label="Close chat">
                  <MaterialIcon name="close" />
                </button>
              </header>

              <div className="chat-overlay__body">
                <div className="chat-overlay__messages">
                  <div className="chat-overlay__bot-row">
                    <div className="chat-overlay__thumb">
                      <img src={LISSA_HEADSET_URL} alt="" />
                    </div>
                    <div className="chat-overlay__bot-col">
                      <div className="chat-overlay__bubble chat-overlay__bubble--assistant">
                        <p className="chat-overlay__bubble-text">
                          Hello! I&apos;m Lissa, your Groww assistant. How can I help you grow your wealth
                          today?
                        </p>
                      </div>
                      <p className="chat-overlay__stamp">{welcomeTime}</p>
                    </div>
                  </div>

                  {turns.map(({ id, question, response, createdAt }) => (
                    <div key={id} className="chat-overlay__turn">
                      <div className="chat-overlay__user-row">
                        <div className="chat-overlay__bubble chat-overlay__bubble--user">
                          <p>{question}</p>
                        </div>
                        <p className="chat-overlay__stamp chat-overlay__stamp--user">
                          {formatClock(createdAt)}
                        </p>
                      </div>

                      <div className="chat-overlay__bot-row">
                        <div className="chat-overlay__thumb">
                          <img src={LISSA_HEADSET_URL} alt="" />
                        </div>
                        <div className="chat-overlay__bot-col">
                          <div className="chat-overlay__bubble chat-overlay__bubble--assistant">
                            <p className="chat-overlay__answer">{response.answer}</p>
                            <div className="chat-overlay__meta">
                              <a
                                className="chat-overlay__source"
                                href={response.source_url}
                                target="_blank"
                                rel="noreferrer"
                              >
                                <MaterialIcon name="link" className="chat-overlay__source-icon" />
                                Source: {response.source_label}
                              </a>
                              <p className="chat-overlay__updated">
                                Last updated from sources: {response.last_updated_from_sources}
                              </p>
                            </div>
                          </div>
                          <p className="chat-overlay__stamp">{formatClock(createdAt)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div ref={chatEndRef as LegacyRef<HTMLDivElement>} />
                </div>

                <div className="chat-overlay__quick">
                  <p className="chat-overlay__quick-label">Quick Questions</p>
                  <div className="chat-overlay__quick-list">
                    {QUICK_QUESTIONS.map(({ label, query }) => (
                      <button
                        key={label}
                        type="button"
                        className="chat-overlay__quick-btn"
                        onClick={() => void submitQuestion(query)}
                        disabled={loading}
                      >
                        <span>{label}</span>
                        <MaterialIcon name="chevron_right" className="chat-overlay__quick-chevron" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="chat-overlay__footer">
                <form className="chat-overlay__form" onSubmit={handleComposerSubmit}>
                  <div className="chat-overlay__field">
                    <input
                      ref={composerRef as LegacyRef<HTMLInputElement>}
                      type="text"
                      className="chat-overlay__input"
                      placeholder="Type your message..."
                      value={composerText}
                      onChange={(e) => setComposerText(e.target.value)}
                      onKeyDown={handleComposerKeyDown}
                      disabled={loading}
                      autoComplete="off"
                      aria-label="Type your message"
                    />
                    <button
                      type="submit"
                      className="chat-overlay__send"
                      disabled={loading || !composerText.trim()}
                      aria-label={loading ? "Sending" : "Send"}
                    >
                      <MaterialIcon name={loading ? "hourglass_empty" : "send"} className="chat-overlay__send-icon" />
                    </button>
                  </div>
                  {error ? <p className="chat-overlay__error">{error}</p> : null}
                </form>
              </div>
            </section>
          </div>
        </div>
      ) : null}

      <div className="chat-trigger">
        {!open ? (
          <div className="chat-trigger__bubble-wrap" aria-hidden>
            <div className="chat-trigger__bubble">
              <p className="chat-trigger__bubble-text">Hey there! I am Lissa. How can I help you?</p>
              <div className="chat-trigger__bubble-tail" />
            </div>
          </div>
        ) : null}
        <button
          type="button"
          className="chat-trigger__btn"
          onClick={() => (open ? onClose() : onOpen())}
          aria-label={open ? "Close chat" : "Open chat with Lissa"}
          aria-expanded={open}
        >
          <img src={LISSA_HEADSET_URL} alt="" className="chat-trigger__img" />
          <span className="chat-trigger__shine" aria-hidden />
        </button>
      </div>
    </>
  );
}

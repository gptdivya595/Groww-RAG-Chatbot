import { MaterialIcon } from "./MaterialIcon";

type ExampleQuestionsProps = {
  onPick: (question: string) => void;
};

const CARDS: { question: string; icon: string }[] = [
  { question: "What is the expense ratio of HDFC Flexi Cap Fund?", icon: "analytics" },
  { question: "How do I download a capital gains statement?", icon: "description" },
  { question: "What is the lock-in period for HDFC ELSS Tax Saver?", icon: "lock_clock" }
];

export function ExampleQuestions({ onPick }: ExampleQuestionsProps) {
  return (
    <section className="bento-grid" aria-label="Example questions">
      {CARDS.map(({ question, icon }) => (
        <button
          key={question}
          className="bento-card"
          type="button"
          onClick={() => onPick(question)}
        >
          <MaterialIcon name={icon} className="bento-card__icon" />
          <p className="bento-card__text">{question}</p>
        </button>
      ))}
    </section>
  );
}

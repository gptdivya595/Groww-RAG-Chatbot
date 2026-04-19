type StatusBadgeProps = {
  status: "answer" | "refusal" | "needs_scope";
};

const LABELS = {
  answer: "Facts-only answer",
  refusal: "Safe refusal",
  needs_scope: "Need scheme name"
} as const;

export function StatusBadge({ status }: StatusBadgeProps) {
  return <span className={`status-badge status-${status}`}>{LABELS[status]}</span>;
}


export interface TrackingStep {
  label: string;
  detail: string;
}

export interface TrackingTimelineProps {
  steps: TrackingStep[];
  currentStep: number;
}

export function TrackingTimeline({
  steps,
  currentStep,
}: TrackingTimelineProps) {
  return (
    <ol className="tracking-timeline" aria-label="Delivery progress">
      {steps.map((step, index) => {
        const state =
          index < currentStep
            ? "complete"
            : index === currentStep
              ? "current"
              : "upcoming";

        return (
          <li
            key={step.label}
            className={`tracking-timeline__step tracking-timeline__step--${state}`}
            aria-current={state === "current" ? "step" : undefined}
          >
            <span className="tracking-timeline__marker" aria-hidden="true">
              {state === "complete" ? "✓" : index + 1}
            </span>
            <span>
              <strong>{step.label}</strong>
              <small>{step.detail}</small>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

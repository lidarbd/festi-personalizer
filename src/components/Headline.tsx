interface HeadlineProps {
  headline: string;
  subheadline: string;
  accent: string;
}

export function Headline({ headline, subheadline, accent }: HeadlineProps) {
  return (
    <div className="mb-8 text-center">
      <h1 className="text-4xl font-bold mb-3">{headline}</h1>
      <p className="text-xl opacity-80" style={{ color: accent }}>
        {subheadline}
      </p>
    </div>
  );
}
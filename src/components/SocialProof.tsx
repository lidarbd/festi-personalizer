interface SocialProofProps {
  message: string;
  badge?: string;
  accent: string;
}

export function SocialProof({ message, badge, accent }: SocialProofProps) {
  return (
    <div className="text-center mt-8 space-y-3">
      {badge && (
        <span
          className="inline-block px-4 py-1 rounded-full text-sm font-semibold text-white"
          style={{ backgroundColor: accent }}
        >
          {badge}
        </span>
      )}
      <p className="text-sm opacity-70">{message}</p>
    </div>
  );
}
interface ThemeWrapperProps {
  background: string;
  text: string;
  children: React.ReactNode;
}

export function ThemeWrapper({ background, text, children }: ThemeWrapperProps) {
  return (
    <div
      className="min-h-[400px] rounded-2xl p-10 transition-all duration-500"
      style={{ backgroundColor: background, color: text }}
    >
      {children}
    </div>
  );
}
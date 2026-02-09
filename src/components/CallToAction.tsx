interface CallToActionProps {
  text: string;
  color: string;
}

export function CallToAction({ text, color }: CallToActionProps) {
  return (
    <div className="text-center mt-8">
      <button
        className="px-8 py-4 rounded-full text-white text-lg font-semibold 
                   shadow-lg hover:scale-105 transition-transform duration-200 cursor-pointer"
        style={{ backgroundColor: color }}
      >
        {text}
      </button>
    </div>
  );
}
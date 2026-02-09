interface HeroImageProps {
  keyword: string;
}

export function HeroImage({ keyword }: HeroImageProps) {
  const url = `https://source.unsplash.com/800x400/?${encodeURIComponent(keyword)}`;
  return (
    <div className="mb-8 rounded-xl overflow-hidden shadow-lg">
      <img
        src={url}
        alt={keyword}
        className="w-full h-48 object-cover"
      />
    </div>
  );
}
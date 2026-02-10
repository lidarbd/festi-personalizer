import { useState } from "react";

interface HeroImageProps {
  keyword: string;
}

export function HeroImage({ keyword }: HeroImageProps) {
  const [failed, setFailed] = useState(false);
  const url = `https://loremflickr.com/800/400/${encodeURIComponent(keyword)}`;

  return (
    <div className="mb-8 rounded-xl overflow-hidden shadow-lg">
      {failed ? (
        <div className="w-full h-48 bg-gradient-to-br from-purple-900 to-blue-900 flex items-center justify-center text-white/60 text-sm">
          {keyword}
        </div>
      ) : (
        <img
          src={url}
          alt={keyword}
          className="w-full h-48 object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
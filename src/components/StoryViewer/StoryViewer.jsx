import { useEffect, useState } from "react";
import ProgressBar from "../ProgressBar/ProgressBar";

function StoryViewer({ stories, activeStoryIndex, setActiveStoryIndex }) {
  const [progress, setProgress] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  
  // En az 50 piksellik bir kaydırma olmalı ki yanlışlıkla geçmesin
  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null); // Reset
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      // Sola kaydırdı -> Sonraki Story
      if (activeStoryIndex < stories.length - 1) {
        setActiveStoryIndex(activeStoryIndex + 1);
      } else {
        setActiveStoryIndex(null); // Sonuncuda ise kapat
      }
    }

    if (isRightSwipe) {
      // Sağa kaydırdı -> Önceki Story
      if (activeStoryIndex > 0) {
        setActiveStoryIndex(activeStoryIndex - 1);
      }
    }
  };

  useEffect(() => {
    if (activeStoryIndex === null || !stories || stories.length === 0) return;

    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => Math.min(p + 1, 100));
    }, 30); // 30ms * 100 = 3000ms (3 saniye) [cite: 92]

    return () => clearInterval(interval); // Cleanup [cite: 57]
  }, [activeStoryIndex, stories]);

  // 2️⃣ Progress %100 olunca sonraki story'ye geç [cite: 94, 95]
  useEffect(() => {
    if (progress < 100) return;

    setActiveStoryIndex((prev) => {
      if (prev >= stories.length - 1) return null; // Son story ise kapat [cite: 96]
      return prev + 1;
    });
  }, [progress, stories.length, setActiveStoryIndex]);

  if (!stories || stories.length === 0 || activeStoryIndex === null) return null;

  return (
  // z-50 ile her şeyin üstüne çıkmasını sağlıyoruz
  <div className="fixed inset-0 z-50 bg-purple-900 flex flex-col items-center justify-center overflow-hidden touch-none"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}>
    
    {/* Progress Bar Konumlandırma - Üstte Sabit  */}
    <div className="absolute top-0 left-0 right-0 z-50 pt-4 px-2 bg-gradient-to-b from-black/80 to-transparent pb-10">
      <ProgressBar
        stories={stories}
        activeIndex={activeStoryIndex}
        progress={progress}
      />
    </div>

    {/* Kapatma Butonu */}
    <button 
      onClick={() => setActiveStoryIndex(null)}
      className="absolute top-10 right-4 z-50 text-white text-4xl font-light hover:opacity-70"
    >
      ×
    </button>

    {/* Görsel Alanı - 1080x1920 oranına uygun [cite: 100] */}
    <div className="w-full h-full flex items-center justify-center">
      <img
        src={stories[activeStoryIndex].imageData}
        alt="story"
        className="max-w-full max-h-full object-contain shadow-2xl" 
      />
    </div>
  </div>
);
}

export default StoryViewer;
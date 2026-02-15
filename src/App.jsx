import { useState } from "react";
import { useStories } from "./hooks/useStories";
import StoryBar from "./components/StoryBar/StoryBar";
import StoryViewer from "./components/StoryViewer/StoryViewer";

function App() {
  const { stories, addStory } = useStories();
  const [activeStoryIndex, setActiveStoryIndex] = useState(null);

  return (
    // Arka planı koyulaştırıp içeriği merkeze alıyoruz [cite: 103, 104]
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-0 md:p-4">
      
      {/* Mobil Cihaz Çerçevesi  */}
      <div className="relative w-full max-w-[420px] h-screen md:h-[850px] bg-black md:rounded-[3rem] md:border-[8px] border-neutral-800 shadow-2xl overflow-hidden flex flex-col">
        
        {/* Üst Bar: Hikaye Listesi [cite: 80, 87] */}
        <div className="z-10">
          <StoryBar
            stories={stories}
            onStorySelect={setActiveStoryIndex}
            onAddStory={addStory}
          />
        </div>

        {/* Hikaye Görüntüleyici: Aktif olduğunda tüm çerçeveyi kaplar [cite: 88, 90] */}
        <StoryViewer
          stories={stories}
          activeStoryIndex={activeStoryIndex}
          setActiveStoryIndex={setActiveStoryIndex}
        />
        
        {/* Dekoratif Alt Çizgi */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/20 rounded-full" />
      </div>
    </div>
  );
}

// HATA BURADAYDI: Bu satırı mutlaka ekle!
export default App;
import StoryBubble from "../StoryBubble/StoryBubble";
import AddStoryButton from "../AddStoryButton/AddStoryButton";
import "./StoryBar.css";

function StoryBar({ stories, onStorySelect, onAddStory }) {
// StoryBar.jsx
return (
  <div className="flex items-center gap-4 p-4 overflow-x-auto no-scrollbar bg-black border-b border-white/10 w-full">
    <div className="flex-shrink-0">
      <AddStoryButton onAddStory={onAddStory} />
    </div>
    
    {stories.map((story, index) => (
      <div key={story.id} className="flex-shrink-0">
        <StoryBubble
          story={story}
          onClick={() => onStorySelect(index)}
        />
      </div>
    ))}
  </div>
);
}
export default StoryBar;
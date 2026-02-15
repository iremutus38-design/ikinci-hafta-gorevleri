import "./StoryBubble.css";

function StoryBubble({ story, onClick }) {

  return (

    <div className="storyBubble" onClick={onClick}>

      <img
        src={story.imageData}
        className="storyImage"
      />

    </div>

  );

}

export default StoryBubble;

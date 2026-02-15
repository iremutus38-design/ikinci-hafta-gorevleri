import "./ProgressBar.css";

function ProgressBar({ stories, activeIndex, progress }) {

  console.log("ProgressBar render", {
    storiesLength: stories?.length,
    activeIndex,
    progress,
  });

  return (
    <div className="progressContainer">
      {stories.map((_, index) => (
        <div key={index} className="progressTrack">
          <div
            className="progressFill"
            style={{
              width:
                index < activeIndex
                  ? "100%"
                  : index === activeIndex
                  ? `${progress}%`
                  : "0%",
            }}
          />
        </div>
      ))}
    </div>
  );
}

export default ProgressBar;

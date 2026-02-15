import { useRef } from "react";
import { createStory } from "../../models/story";
import "./AddStoryButton.css";

function AddStoryButton({ onAddStory }) {
  const inputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      const base64Image = reader.result;
      const newStory = createStory(base64Image);
      onAddStory(newStory);
    };

    reader.readAsDataURL(file);
  };

  return (
    <>
      <div
        className="addStoryButton"
        onClick={() => inputRef.current.click()}
      >
        +
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hiddenInput"
      />
    </>
  );
}

export default AddStoryButton;

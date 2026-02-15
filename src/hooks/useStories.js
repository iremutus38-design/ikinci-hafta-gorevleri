// src/hooks/useStories.js
import { useEffect, useState } from "react";

const STORAGE_KEY = "stories";
const ONE_DAY = 24 * 60 * 60 * 1000;

export function useStories() {
  const [stories, setStories] = useState([]);

  useEffect(() => {
    try {
      const storedStories = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      const now = Date.now();

      const validStories = storedStories.filter(
        (story) => now - story.createdAt < ONE_DAY
      );

      setStories(validStories);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(validStories));
    } catch (error) {
      console.error("Stories okunurken hata:", error);
      setStories([]);
    }
  }, []);

  const addStory = (newStory) => {
    setStories((prevStories) => {
      const updatedStories = [...prevStories, newStory];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedStories));
      return updatedStories;
    });
  };

  return {
    stories,
    addStory,
  };
}

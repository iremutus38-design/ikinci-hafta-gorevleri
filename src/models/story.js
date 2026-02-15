export const createStory = (imageData) => {
  return {
    id: crypto.randomUUID(),
    imageData,
    createdAt: Date.now()
  };
};

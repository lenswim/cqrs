export function getNextLikeState(previousLiked: boolean, currentLikes: number): {
  liked: boolean;
  likes: number;
} {
  const nextLiked = !previousLiked;
  return {
    liked: nextLiked,
    likes: Math.max(0, nextLiked ? currentLikes + 1 : currentLikes - 1),
  };
}

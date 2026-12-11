import { describe, expect, it } from "vitest";
import { getNextLikeState } from "./conversationLikes";

describe("conversation likes", () => {
  it("increments and marks a conversation liked", () => {
    expect(getNextLikeState(false, 4)).toEqual({ liked: true, likes: 5 });
  });

  it("unlikes and decrements without going below zero", () => {
    expect(getNextLikeState(true, 1)).toEqual({ liked: false, likes: 0 });
    expect(getNextLikeState(true, 0)).toEqual({ liked: false, likes: 0 });
  });
});

import { describe, expect, it } from "vitest";
import type { Conversation } from "../types/types";
import { sortConversations } from "./quoteSorting";

function conversation(id: string, date: string, likes: number): Conversation {
  return { id, conversationDate: date, createdOn: `${date}T10:00:00Z`, likes, lines: [] };
}

describe("quote sorting", () => {
  const conversations = [
    conversation("old", "2024-01-01", 1),
    conversation("new", "2026-01-01", 2),
    conversation("popular", "2025-01-01", 8),
  ];

  it("sorts newest first", () => {
    expect(sortConversations(conversations, "newest").map((item) => item.id)).toEqual(["new", "popular", "old"]);
  });

  it("sorts oldest first", () => {
    expect(sortConversations(conversations, "oldest").map((item) => item.id)).toEqual(["old", "popular", "new"]);
  });

  it("sorts most liked first", () => {
    expect(sortConversations(conversations, "most-liked").map((item) => item.id)).toEqual(["popular", "new", "old"]);
  });
});

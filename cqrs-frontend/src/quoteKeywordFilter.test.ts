import { describe, expect, it } from "vitest";
import type { Conversation } from "./types/types";
import {
  conversationMatchesKeyword,
  filterConversationsByKeyword,
  isValidKeyword,
} from "./util/quoteKeywordFilter";

const conversations: Conversation[] = [
  {
    id: "1",
    conversationDate: "2026-03-10",
    createdOn: "2026-03-10T12:00:00Z",
    likes: 0,
    lines: [{
      text: "The Lighthouse is Open",
      lineType: "CONTEXT",
      punchLine: false,
      participants: [{ name: "Ada Lovelace", victim: false }],
    }],
  },
  {
    id: "2",
    conversationDate: "2025-04-10",
    createdOn: "2025-04-10T12:00:00Z",
    likes: 0,
    lines: [{
      text: "Hello from the garden",
      lineType: "SPEECH",
      punchLine: true,
      participants: [{ name: "Grace Hopper", victim: false }],
    }],
  },
];

describe("quote keyword filter", () => {
  it("requires at least 3 trimmed characters", () => {
    expect(isValidKeyword("")).toBe(false);
    expect(isValidKeyword(" ab ")).toBe(false);
    expect(isValidKeyword(" ada ")).toBe(true);
  });

  it("matches line text and participant names case-insensitively", () => {
    expect(conversationMatchesKeyword(conversations[0], "LIGHTHOUSE")).toBe(true);
    expect(conversationMatchesKeyword(conversations[0], "ada LOVE")).toBe(true);
    expect(conversationMatchesKeyword(conversations[0], "lovelace")).toBe(true);
    expect(conversationMatchesKeyword(conversations[1], "GRACE")).toBe(true);
  });

  it("does not filter below the threshold and removes matches with no result", () => {
    expect(filterConversationsByKeyword(conversations, "ab")).toEqual(conversations);
    expect(filterConversationsByKeyword(conversations, "garden")).toEqual([conversations[1]]);
    expect(filterConversationsByKeyword(conversations, "unknown")).toEqual([]);
  });
});

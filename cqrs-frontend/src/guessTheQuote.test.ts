import { describe, expect, it, vi } from "vitest";
import type { Conversation, Line } from "./types/types";
import {
  getConversationParticipants,
  getEligibleQuoteCandidates,
  isWithinLast365Days,
  participantGuessMatches,
  selectRandomCandidate,
} from "./util/guessTheQuote";

function conversation(id: string, date: string, participants: string[], finalText = "Laatste zin") : Conversation {
  const lines: Line[] = [{
    text: finalText,
    punchLine: false,
    lineType: "SPEECH",
    participants: participants.map((name) => ({ name, victim: false })),
  }];

  return { id, conversationDate: date, createdOn: `${date}T10:00:00Z`, likes: 0, lines };
}

describe("guess the quote", () => {
  it("splits and deduplicates participants across a conversation", () => {
    const convo = conversation("1", "2026-11-20", ["Ada Lovelace en Grace Hopper", "ada lovelace"]);
    expect(getConversationParticipants(convo)).toEqual(["Ada Lovelace", "Grace Hopper"]);
  });

  it("includes the rolling 365-day boundary", () => {
    const now = new Date(2026, 10, 29);
    expect(isWithinLast365Days("2025-11-29", now)).toBe(true);
    expect(isWithinLast365Days("2025-11-28", now)).toBe(false);
  });

  it("excludes conversations with zero or more than two participants", () => {
    const eligible = getEligibleQuoteCandidates([
      conversation("0", "2026-11-20", []),
      conversation("3", "2026-11-20", ["Ada", "Grace", "Linus"]),
    ], new Date(2026, 10, 29));
    expect(eligible).toEqual([]);
  });

  it("pre-fills a random participant and uses the other as the answer", () => {
    vi.spyOn(Math, "random").mockReturnValueOnce(0);
    const candidates = getEligibleQuoteCandidates([
      conversation("2", "2026-11-20", ["Ada Lovelace", "Grace Hopper"]),
    ], new Date(2026, 10, 29));

    expect(candidates).toHaveLength(1);
    expect(candidates[0].prefilledParticipant).toBe("Ada Lovelace");
    expect(candidates[0].answerParticipant).toBe("Grace Hopper");
    vi.restoreAllMocks();
  });

  it("matches only normalized missing participant names", () => {
    expect(participantGuessMatches("  grace hopper ", "Grace Hopper")).toBe(true);
    expect(participantGuessMatches("Ada Lovelace", "Grace Hopper")).toBe(false);
  });

  it("selects a random candidate from the eligible list", () => {
    const candidates = getEligibleQuoteCandidates([
      conversation("1", "2026-11-20", ["Ada Lovelace"]),
      conversation("2", "2026-11-21", ["Grace Hopper"]),
    ], new Date(2026, 10, 29));

    expect(selectRandomCandidate(candidates, () => 0.99)?.participants).toHaveLength(1);
  });
});

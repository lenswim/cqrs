import { describe, expect, it, vi } from "vitest";
import type { Conversation, Line } from "./types/types";
import {
  getConversationParticipants,
  getEligibleQuoteCandidates,
  getLineParticipantNames,
  getPlayableConversationLines,
  getVisibleLineParticipantNames,
  isWithinLast500Days,
  participantGuessMatches,
  selectRandomCandidate,
} from "./util/guessTheQuote";

function conversation(id: string, date: string, participants: string[], finalText = "Laatste zin", extraLines: Line[] = []): Conversation {
  const lines: Line[] = [{
    text: finalText,
    punchLine: false,
    lineType: "SPEECH",
    participants: participants.map((name) => ({ name, victim: false })),
  }, ...extraLines];

  return { id, conversationDate: date, createdOn: `${date}T10:00:00Z`, likes: 0, lines };
}

describe("guess the quote", () => {
  it("splits and deduplicates participants across a conversation", () => {
    const convo = conversation("1", "2026-11-20", ["Ada Lovelace en Grace Hopper", "ada lovelace"]);
    expect(getConversationParticipants(convo)).toEqual(["Ada Lovelace", "Grace Hopper"]);
  });

  it("includes the rolling 365-day boundary", () => {
    const now = new Date(2026, 10, 29);
    expect(isWithinLast500Days("2025-11-29", now)).toBe(true);
    expect(isWithinLast500Days("2025-11-28", now)).toBe(false);
  });

  it("requires at least one non-empty line", () => {
    const eligible = getEligibleQuoteCandidates([
      conversation("empty", "2026-11-20", ["Ada"], "   "),
      conversation("valid", "2026-11-20", ["Ada"], "Zichtbare zin"),
    ], new Date(2026, 10, 29));

    expect(eligible).toHaveLength(1);
    expect(eligible[0].conversation.id).toBe("valid");
  });

  it("hides a random participant and uses that participant as the answer", () => {
    vi.spyOn(Math, "random").mockReturnValueOnce(0);
    const candidates = getEligibleQuoteCandidates([
      conversation("2", "2026-11-20", ["Ada Lovelace", "Grace Hopper"]),
    ], new Date(2026, 10, 29));

    expect(candidates).toHaveLength(1);
    expect(candidates[0].hiddenParticipant).toBe("Ada Lovelace");
    expect(candidates[0].visibleParticipant).toBe("Grace Hopper");
    expect(candidates[0].answerParticipant).toBe("Ada Lovelace");
    vi.restoreAllMocks();
  });

  it("hides the sole participant and uses it as the answer", () => {
    const candidates = getEligibleQuoteCandidates([
      conversation("solo", "2026-11-20", ["Ada Lovelace"]),
    ], new Date(2026, 10, 29));

    expect(candidates).toHaveLength(1);
    expect(candidates[0].hiddenParticipant).toBe("Ada Lovelace");
    expect(candidates[0].visibleParticipant).toBeNull();
    expect(candidates[0].answerParticipant).toBe("Ada Lovelace");
    expect(getVisibleLineParticipantNames(candidates[0].conversation.lines[0], candidates[0].hiddenParticipant)).toEqual([]);
  });

  it("splits line participant names and removes the hidden participant", () => {
    const line: Line = {
      text: "Samenwerken",
      punchLine: false,
      lineType: "SPEECH",
      participants: [{ name: "Ada Lovelace en Grace Hopper", victim: false }],
    };

    expect(getLineParticipantNames(line)).toEqual(["Ada Lovelace", "Grace Hopper"]);
    expect(getVisibleLineParticipantNames(line, "Grace Hopper")).toEqual(["Ada Lovelace"]);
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

  it("excludes context lines and keeps speech lines in order", () => {
    const convo = conversation(
      "context",
      "2026-11-20",
      ["Ada Lovelace", "Grace Hopper"],
      "Eerste zin",
      [
        { text: "Ada en Grace zijn samen", punchLine: false, lineType: "CONTEXT", participants: [] },
        { text: "Tweede zin", punchLine: false, lineType: "SPEECH", participants: [{ name: "Ada Lovelace", victim: false }] },
        { text: "   ", punchLine: false, lineType: "SPEECH", participants: [] },
      ],
    );

    expect(getPlayableConversationLines(convo).map((line) => line.text)).toEqual(["Eerste zin", "Tweede zin"]);
  });

  it("excludes a context-only conversation from eligibility", () => {
    const contextOnly = conversation("context-only", "2026-11-20", ["Ada Lovelace"], "Ada en Grace zitten hier");
    contextOnly.lines[0].lineType = "CONTEXT";

    expect(getEligibleQuoteCandidates([contextOnly], new Date(2026, 10, 29))).toEqual([]);
  });

  it("excludes zero-participant conversations and includes multi-participant conversations", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    const eligible = getEligibleQuoteCandidates([
      conversation("0", "2026-11-20", []),
      conversation("3", "2026-11-20", ["Ada", "Grace", "Linus"]),
    ], new Date(2026, 10, 29));
    expect(eligible).toHaveLength(1);
    expect(eligible[0].conversation.id).toBe("3");
    expect(eligible[0].participants).toEqual(["Ada", "Grace", "Linus"]);
    expect(eligible[0].hiddenParticipant).toBe("Ada");
    vi.restoreAllMocks();
  });
});

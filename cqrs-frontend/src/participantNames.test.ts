import { describe, expect, it } from "vitest";
import { filterParticipantNames, getUniqueParticipantNames, normalizeParticipantName } from "./util/participantNames";
import conversationSchema from "./schemas/conversationSchema";

describe("participant names", () => {
  it("normalizes whitespace and capitalization", () => {
    expect(normalizeParticipantName("  Ada Lovelace ")).toBe("ada lovelace");
  });

  it("deduplicates existing names case-insensitively and filters suggestions", () => {
    const conversations = [{
      id: "1", conversationDate: "2026-01-01", createdOn: "2026-01-01", likes: 0,
      lines: [
        { text: "Hello", lineType: "SPEECH" as const, punchLine: false, participants: [{ name: " Ada Lovelace ", victim: false }, { name: "Grace Hopper", victim: false }] },
        { text: "Hi", lineType: "SPEECH" as const, punchLine: false, participants: [{ name: "ada lovelace", victim: false }] },
      ],
    }];

    const names = getUniqueParticipantNames(conversations);
    expect(names).toEqual(["Ada Lovelace", "Grace Hopper"]);
    expect(filterParticipantNames(names, "love")).toEqual(["Ada Lovelace"]);
    expect(filterParticipantNames(names, "unknown")).toEqual([]);
  });

  it("rejects duplicate participant names in a submitted speech line", () => {
    const result = conversationSchema.safeParse({
      id: "550e8400-e29b-41d4-a716-446655440000",
      conversationDate: "2026-01-01",
      createdOn: "2026-01-01T00:00:00Z",
      lines: [{
        text: "Hello",
        lineType: "SPEECH",
        punchLine: false,
        participants: [{ name: "Ada Lovelace", victim: false }, { name: " ada lovelace ", victim: false }],
      }],
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((issue) => issue.message.includes("Duplicate participant"))).toBe(true);
    }
  });

  it("allows a previously unknown participant name", () => {
    const existingNames = ["Ada Lovelace"];
    const enteredName = "Grace Hopper";
    expect(existingNames.some((name) => normalizeParticipantName(name) === normalizeParticipantName(enteredName))).toBe(false);
  });
});

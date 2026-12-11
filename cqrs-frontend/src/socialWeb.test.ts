import { describe, expect, it } from "vitest";
import type { Conversation } from "./types/types";
import { buildSocialWeb } from "./hooks/useSocialWeb";

function conversation(id: string, isNsfw: boolean, participantNames: string[]): Conversation {
  return {
    id,
    conversationDate: "2026-11-20",
    createdOn: "2026-11-20T10:00:00Z",
    likes: 0,
    isNsfw,
    lines: [{
      text: "Zin",
      punchLine: false,
      lineType: "SPEECH",
      participants: participantNames.map((name) => ({ name, victim: false })),
    }],
  };
}

describe("Social Web", () => {
  it("includes NSFW-only nodes and relationships", () => {
    const result = buildSocialWeb([
      conversation("nsfw", true, ["Ada Lovelace en Grace Hopper"]),
    ]);

    expect(result.nodes.map((node) => node.id).sort()).toEqual(["Ada Lovelace", "Grace Hopper"]);
    expect(result.links).toEqual([{ source: "Ada Lovelace", target: "Grace Hopper", count: 1 }]);
  });

  it("combines repeated relationships from general and NSFW conversations", () => {
    const result = buildSocialWeb([
      conversation("general", false, ["Ada Lovelace", "Grace Hopper"]),
      conversation("nsfw", true, ["Ada Lovelace", "Grace Hopper"]),
    ]);

    expect(result.nodes).toHaveLength(2);
    expect(result.links).toEqual([{ source: "Ada Lovelace", target: "Grace Hopper", count: 2 }]);
  });
});

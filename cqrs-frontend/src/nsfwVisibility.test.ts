import { describe, expect, it } from "vitest";
import conversationSchema from "./schemas/conversationSchema";
import type { Conversation } from "./types/types";
import { getGeneralPunchlines, isNsfwConversation, partitionConversations } from "./util/conversationVisibility";
import { getEligibleQuoteCandidates } from "./util/guessTheQuote";
import { conversationMatchesKeyword } from "./util/quoteKeywordFilter";

const conversation = (id: string, isNsfw?: boolean): Conversation => ({
  id,
  conversationDate: "2026-12-01",
  createdOn: "2026-12-01T10:00:00Z",
  likes: 0,
  isNsfw,
  lines: [{
    text: "Hallo",
    punchLine: false,
    lineType: "SPEECH",
    participants: [{ name: "Ada Lovelace", victim: false }],
  }],
});

describe("NSFW conversation visibility", () => {
  it("defaults missing isNsfw validation to false", () => {
    const payload = {
      id: "550e8400-e29b-41d4-a716-446655440000",
      lines: [],
      createdOn: "2026-12-01T10:00:00Z",
      conversationDate: "2026-12-01",
    };
    const result = conversationSchema.parse(payload);
    expect(result.isNsfw).toBe(false);
  });

  it("partitions true, false, and missing flags", () => {
    const partitioned = partitionConversations([
      conversation("nsfw", true),
      conversation("normal-false", false),
      conversation("normal-missing"),
    ]);

    expect(partitioned.nsfw.map((item) => item.id)).toEqual(["nsfw"]);
    expect(partitioned.general.map((item) => item.id)).toEqual(["normal-false", "normal-missing"]);
  });

  it("treats only strict true as NSFW", () => {
    expect(isNsfwConversation(conversation("nsfw", true))).toBe(true);
    expect(isNsfwConversation(conversation("false", false))).toBe(false);
    expect(isNsfwConversation(conversation("missing"))).toBe(false);
  });

  it("excludes NSFW conversations from Guess the Quote candidates", () => {
    const now = new Date(2026, 11, 6);
    const candidates = getEligibleQuoteCandidates([
      conversation("nsfw", true),
      conversation("normal-false", false),
      conversation("normal-missing"),
    ], now);

    expect(candidates.map((candidate) => candidate.conversation.id)).toEqual([
      "normal-false",
      "normal-missing",
    ]);
  });

  it("excludes NSFW punchlines from home-page derivation", () => {
    const nsfw = conversation("nsfw", true);
    nsfw.lines = [{
      text: "Geheim punchline",
      punchLine: true,
      lineType: "SPEECH",
      participants: [{ name: "Grace Hopper", victim: false }],
    }];

    const normal = conversation("normal", false);
    normal.lines = [{
      text: "Publieke punchline",
      punchLine: true,
      lineType: "SPEECH",
      participants: [{ name: "Ada Lovelace", victim: false }],
    }];

    expect(getGeneralPunchlines([nsfw, normal])).toEqual([
      { text: "Publieke punchline", author: "Ada Lovelace" },
    ]);
  });

  it("filters only the NSFW partition with keyword matching", () => {
    const partitioned = partitionConversations([
      { ...conversation("nsfw", true), lines: [{ text: "Geheim Ada verhaal", punchLine: false, lineType: "SPEECH", participants: [{ name: "Ada Lovelace", victim: false }] }] },
      { ...conversation("normal", false), lines: [{ text: "Publiek Ada verhaal", punchLine: false, lineType: "SPEECH", participants: [{ name: "Ada Lovelace", victim: false }] }] },
    ]);

    expect(partitioned.nsfw.filter((item) => conversationMatchesKeyword(item, "geheim"))).toHaveLength(1);
    expect(partitioned.nsfw.filter((item) => conversationMatchesKeyword(item, "publiek"))).toHaveLength(0);
  });
});

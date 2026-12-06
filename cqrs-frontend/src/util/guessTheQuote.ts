import type { Conversation, Line } from "../types/types";
import { normalizeParticipantName, splitParticipantNames } from "./participantNames";
import { isNsfwConversation } from "./conversationVisibility";

export interface QuoteCandidate {
  conversation: Conversation;
  participants: string[];
  hiddenParticipant: string | null;
  visibleParticipant: string | null;
  answerParticipant: string;
}

export function normalizeConversation(conversation: Conversation): Conversation {
  return {
    ...conversation,
    isNsfw: conversation.isNsfw === true,
    lines: typeof conversation.lines === "string"
      ? JSON.parse(conversation.lines)
      : conversation.lines,
  };
}

export function getConversationParticipants(conversation: Conversation): string[] {
  const names = new Map<string, string>();

  conversation.lines?.forEach((line) => {
    if (line.lineType === "CONTEXT") return;
    line.participants?.forEach((participant) => {
      splitParticipantNames(participant.name).forEach((name) => {
        const trimmed = name.trim();
        const key = normalizeParticipantName(trimmed);
        if (trimmed && !names.has(key)) names.set(key, trimmed);
      });
    });
  });

  return Array.from(names.values()).sort((a, b) => a.localeCompare(b));
}

export function getLineParticipantNames(line: Line): string[] {
  const names = new Map<string, string>();

  line.participants?.forEach((participant) => {
    splitParticipantNames(participant.name).forEach((name) => {
      const trimmed = name.trim();
      const key = normalizeParticipantName(trimmed);
      if (trimmed && !names.has(key)) names.set(key, trimmed);
    });
  });

  return Array.from(names.values());
}

export function getVisibleLineParticipantNames(line: Line, hiddenParticipant: string | null): string[] {
  if (!hiddenParticipant) return getLineParticipantNames(line);
  return getLineParticipantNames(line).filter(
    (name) => normalizeParticipantName(name) !== normalizeParticipantName(hiddenParticipant),
  );
}

export function isWithinLast500Days(conversationDate: string, now = new Date()): boolean {
  const date = new Date(`${conversationDate.slice(0, 10)}T00:00:00`);
  if (Number.isNaN(date.getTime())) return false;

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const lowerBound = new Date(today);
  lowerBound.setDate(lowerBound.getDate() - 365);
  return date >= lowerBound && date <= today;
}

export function getEligibleQuoteCandidates(
  conversations: Conversation[],
  now = new Date(),
): QuoteCandidate[] {
  const candidates: QuoteCandidate[] = [];

  conversations.forEach((conversation) => {
    if (isNsfwConversation(conversation)) return;
    if (!isWithinLast500Days(conversation.conversationDate, now)) return;

    const lines = conversation.lines;
    if (!lines?.some((line) => line.lineType === "SPEECH" && line.text?.trim().length > 0)) return;

    const participants = getConversationParticipants(conversation);
    if (participants.length !== 1 && participants.length !== 2) return;

    if (participants.length === 1) {
      candidates.push({
        conversation,
        participants,
        hiddenParticipant: participants[0],
        visibleParticipant: null,
        answerParticipant: participants[0],
      });
      return;
    }

    const hiddenIndex = Math.floor(Math.random() * 2);
    const hiddenParticipant = participants[hiddenIndex];
    const visibleParticipant = participants.find((name) => name !== hiddenParticipant)!;

    candidates.push({
      conversation,
      participants,
      hiddenParticipant,
      visibleParticipant,
      answerParticipant: hiddenParticipant,
    });
  });

  return candidates;
}

export function selectRandomCandidate(
  candidates: QuoteCandidate[],
  random = Math.random,
): QuoteCandidate | null {
  if (candidates.length === 0) return null;
  return candidates[Math.floor(random() * candidates.length)] ?? null;
}

export function participantGuessMatches(guess: string, answer: string): boolean {
  return normalizeParticipantName(guess) === normalizeParticipantName(answer);
}

export function getPlayableConversationLines(conversation: Conversation): Line[] {
  return conversation.lines?.filter(
    (line) => line.lineType !== "CONTEXT" && line.text?.trim().length > 0,
  ) ?? [];
}

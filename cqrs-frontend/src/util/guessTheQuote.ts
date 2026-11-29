import type { Conversation, Line } from "../types/types";
import { normalizeParticipantName, splitParticipantNames } from "./participantNames";

export interface QuoteCandidate {
  conversation: Conversation;
  finalLine: Line;
  participants: string[];
  prefilledParticipant: string | null;
  answerParticipant: string;
}

export function normalizeConversation(conversation: Conversation): Conversation {
  return {
    ...conversation,
    lines: typeof conversation.lines === "string"
      ? JSON.parse(conversation.lines)
      : conversation.lines,
  };
}

export function getConversationParticipants(conversation: Conversation): string[] {
  const names = new Map<string, string>();

  conversation.lines?.forEach((line) => {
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

export function isWithinLast365Days(conversationDate: string, now = new Date()): boolean {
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
    if (!isWithinLast365Days(conversation.conversationDate, now)) return;

    const lines = conversation.lines;
    const finalLine = lines?.[lines.length - 1];
    if (!finalLine || finalLine.text.trim().length === 0) return;

    const participants = getConversationParticipants(conversation);
    if (participants.length !== 1 && participants.length !== 2) return;

    if (participants.length === 1) {
      candidates.push({
        conversation,
        finalLine,
        participants,
        prefilledParticipant: null,
        answerParticipant: participants[0],
      });
      return;
    }

    const prefilledIndex = Math.floor(Math.random() * 2);
    const prefilledParticipant = participants[prefilledIndex];
    const answerParticipant = participants.find((name) => name !== prefilledParticipant)!;

    candidates.push({
      conversation,
      finalLine,
      participants,
      prefilledParticipant,
      answerParticipant,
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

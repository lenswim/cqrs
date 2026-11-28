import type { Conversation } from "../types/types";

export function normalizeParticipantName(name: string): string {
  return name.trim().toLowerCase();
}

export function getUniqueParticipantNames(conversations: Conversation[]): string[] {
  const names = new Map<string, string>();

  conversations.forEach((conversation) => {
    conversation.lines.forEach((line) => {
      line.participants?.forEach((participant) => {
        const trimmed = participant.name.trim();
        const key = normalizeParticipantName(trimmed);
        if (trimmed && !names.has(key)) names.set(key, trimmed);
      });
    });
  });

  return Array.from(names.values()).sort((a, b) => a.localeCompare(b));
}

export function filterParticipantNames(names: string[], query: string): string[] {
  const normalizedQuery = normalizeParticipantName(query);
  if (!normalizedQuery) return [];
  return names.filter((name) => normalizeParticipantName(name).includes(normalizedQuery));
}

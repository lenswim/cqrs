import type { Conversation } from "../types/types";

export function normalizeKeyword(keyword: string): string {
  return keyword.trim().toLocaleLowerCase();
}

export function isValidKeyword(keyword: string): boolean {
  return normalizeKeyword(keyword).length >= 3;
}

export function conversationMatchesKeyword(conversation: Conversation, keyword: string): boolean {
  const normalizedKeyword = normalizeKeyword(keyword);
  if (normalizedKeyword.length < 3) return true;

  return conversation.lines.some((line) => {
    if (line.text?.toLocaleLowerCase().includes(normalizedKeyword)) return true;

    return line.participants?.some((participant) =>
      participant.name?.toLocaleLowerCase().includes(normalizedKeyword)
    ) ?? false;
  });
}

export function filterConversationsByKeyword(
  conversations: Conversation[],
  keyword: string,
): Conversation[] {
  if (!isValidKeyword(keyword)) return conversations;
  return conversations.filter((conversation) => conversationMatchesKeyword(conversation, keyword));
}

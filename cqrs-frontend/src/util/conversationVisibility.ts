import type { Conversation, Punchline } from "../types/types";

export function normalizeConversationVisibility(conversation: Conversation): Conversation {
  return {
    ...conversation,
    isNsfw: conversation.isNsfw === true,
  };
}

export function isNsfwConversation(conversation: Conversation): boolean {
  return conversation.isNsfw === true;
}

export function partitionConversations(conversations: Conversation[]): {
  general: Conversation[];
  nsfw: Conversation[];
} {
  const general: Conversation[] = [];
  const nsfw: Conversation[] = [];

  for (const conversation of conversations) {
    if (isNsfwConversation(conversation)) nsfw.push(normalizeConversationVisibility(conversation));
    else general.push(normalizeConversationVisibility(conversation));
  }

  return { general, nsfw };
}

export function getGeneralPunchlines(conversations: Conversation[]): Punchline[] {
  const { general } = partitionConversations(conversations);

  return general.flatMap((conversation) =>
    conversation.lines
      .filter((line) => line.punchLine)
      .map((line) => ({
        text: line.text,
        author: line.participants?.[0]?.name ?? "",
      }))
  );
}

import type { Conversation } from "../types/types";

export type QuoteSortOption = "newest" | "oldest" | "most-liked";

export const QUOTE_SORT_OPTIONS: Array<{ value: QuoteSortOption; label: string }> = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "most-liked", label: "Most liked" },
];

function getSortTimestamp(conversation: Conversation): number {
  const conversationDate = new Date(`${conversation.conversationDate.slice(0, 10)}T00:00:00`).getTime();
  if (!Number.isNaN(conversationDate)) return conversationDate;

  const createdOn = new Date(conversation.createdOn).getTime();
  return Number.isNaN(createdOn) ? 0 : createdOn;
}

export function sortConversations(conversations: Conversation[], sortOption: QuoteSortOption): Conversation[] {
  return [...conversations].sort((a, b) => {
    if (sortOption === "most-liked") {
      const likesDifference = Number(b.likes ?? 0) - Number(a.likes ?? 0);
      if (likesDifference !== 0) return likesDifference;
      return getSortTimestamp(b) - getSortTimestamp(a);
    }

    const timestampDifference = getSortTimestamp(b) - getSortTimestamp(a);
    return sortOption === "oldest" ? -timestampDifference : timestampDifference;
  });
}

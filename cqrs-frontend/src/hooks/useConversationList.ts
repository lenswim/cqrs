import { useState, useEffect } from "react";
import type {Conversation, Punchline} from "../types/types";
import { supabase } from "../util/supabase";
import { participantNameMatches, splitParticipantNames } from "../util/participantNames";
import { getGeneralPunchlines, partitionConversations } from "../util/conversationVisibility";
import { conversationMatchesKeyword, normalizeKeyword } from "../util/quoteKeywordFilter";
import { sortConversations, type QuoteSortOption } from "../util/quoteSorting";
import { getNextLikeState } from "../util/conversationLikes";

const LIKED_CONVERSATIONS_KEY = "cqrs-liked-conversations";

function readPersistedLikedIds(): Set<string> {
  try {
    const raw = localStorage.getItem(LIKED_CONVERSATIONS_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return new Set(Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : []);
  } catch {
    return new Set();
  }
}

export type ConversationCollection = "general" | "nsfw" | "all";

export interface UseConversationListOptions {
  initialParticipant?: string | null;
  collection?: ConversationCollection;
}

export function useConversationList(
  initialParticipantOrOptions?: string | null | UseConversationListOptions,
) {
  const options: UseConversationListOptions = typeof initialParticipantOrOptions === "string" || initialParticipantOrOptions == null
    ? { initialParticipant: initialParticipantOrOptions }
    : initialParticipantOrOptions;
  const initialParticipant = options.initialParticipant;
  const collection = options.collection ?? "general";

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedParticipants, setSelectedParticipants] = useState<string[]>(
    initialParticipant?.trim() ? [initialParticipant.trim()] : []
  );
  const [selectedYears, setSelectedYears] = useState<number[]>([]);
  const [likedIds, setLikedIds] = useState<Set<string>>(readPersistedLikedIds);
  const [pendingLikeIds, setPendingLikeIds] = useState<Set<string>>(new Set());
  const [keyword, setKeyword] = useState<string>("");
  const [sortOption, setSortOption] = useState<QuoteSortOption>("newest");

  useEffect(() => {
    localStorage.setItem(LIKED_CONVERSATIONS_KEY, JSON.stringify([...likedIds]));
  }, [likedIds]);

  const toggleLike = async (conversationId: string) => {
    if (pendingLikeIds.has(conversationId)) {
      return;
    }

    setPendingLikeIds((prev) => new Set(prev).add(conversationId));

    const target = conversations.find((conversation) => conversation.id === conversationId);
    if (!target) {
      setPendingLikeIds((prev) => {
        const next = new Set(prev);
        next.delete(conversationId);
        return next;
      });
      return;
    }

    const previouslyLiked = likedIds.has(conversationId);
    const currentLikes = Number(target.likes ?? 0);
    const { liked: nextLiked, likes: nextLikes } = getNextLikeState(previouslyLiked, currentLikes);

    setLikedIds((prev) => {
      const next = new Set(prev);
      if (nextLiked) next.add(conversationId);
      else next.delete(conversationId);
      return next;
    });

    setConversations((prev) =>
      prev.map((conversation) =>
        conversation.id === conversationId
          ? { ...conversation, likes: nextLikes }
          : conversation
      )
    );

    try {
      const { data: row, error: rowError } = await supabase
        .from("conversations")
        .select("conversation")
        .eq("conversation->>id", conversationId)
        .maybeSingle();

      if (rowError) {
        throw rowError;
      }

      const persistedConversation = row?.conversation ?? target;
      const { error } = await supabase
        .from("conversations")
        .update({ conversation: { ...persistedConversation, likes: nextLikes } })
        .eq("conversation->>id", conversationId);

      if (error) {
        throw error;
      }
    } catch {
      setLikedIds((prev) => {
        const next = new Set(prev);
        if (previouslyLiked) next.add(conversationId);
        else next.delete(conversationId);
        return next;
      });
      setConversations((prev) =>
        prev.map((conversation) =>
          conversation.id === conversationId
            ? { ...conversation, likes: currentLikes }
            : conversation
        )
      );
    } finally {
      setPendingLikeIds((prev) => {
        const next = new Set(prev);
        next.delete(conversationId);
        return next;
      });
    }
  };

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const trimmed = initialParticipant?.trim();
    setSelectedParticipants(trimmed ? [trimmed] : []);
  }, [initialParticipant]);

  const allParticipants = Array.from(
    new Set(
      conversations.flatMap(convo =>
        convo.lines.flatMap(line =>
          line.participants?.flatMap(p => splitParticipantNames(p.name)) || []
        )
      )
    )
  ).sort((a, b) => a.localeCompare(b));

  const allPunchlines: Punchline[] = getGeneralPunchlines(conversations);

  const allYears = Array.from(
    new Set(
      conversations.map(convo =>
        new Date(convo.conversationDate).getFullYear()
      )
    )
  ).sort((a, b) => b - a);

  const filteredConversations = conversations.filter(convo => {
    const participantMatch = selectedParticipants.length === 0 ||
      convo.lines.some(line =>
        line.participants?.some(p =>
          selectedParticipants.some(selectedName =>
            selectedName === p.name || participantNameMatches(p.name, selectedName)
          )
        )
      );

    const yearMatch = selectedYears.length === 0 ||
      selectedYears.includes(new Date(convo.conversationDate).getFullYear());

    const keywordMatch = normalizeKeyword(keyword).length < 3 ||
      conversationMatchesKeyword(convo, keyword);

    return participantMatch && yearMatch && keywordMatch;
  });

  const sortedConversations = sortConversations(filteredConversations, sortOption);

  const toggleParticipantFilter = (name: string, isChecked: boolean) => {
    if (isChecked) {
      setSelectedParticipants([...selectedParticipants, name]);
    } else {
      setSelectedParticipants(selectedParticipants.filter(p => p !== name));
    }
  };

  const toggleYearFilter = (year: number, isChecked: boolean) => {
    if (isChecked) {
      setSelectedYears([...selectedYears, year]);
    } else {
      setSelectedYears(selectedYears.filter(y => y !== year));
    }
  };

  const clearFilters = () => {
    setSelectedParticipants([]);
    setSelectedYears([]);
    setKeyword("");
  };

  useEffect(() => {
    let mounted = true;

    const fetchAll = async () => {
      setError(null);
      const { data, error } = await supabase
        .from("conversations")
        .select("*")
        .order("conversation->createdOn", { ascending: false })
        .overrideTypes<Conversation[]>();

      if (!mounted) return;
      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      const normalized = (data ?? []).map((item) => {
        const convo = item.conversation ?? item;
        return {
          ...convo,
          isNsfw: convo.isNsfw === true,
          likes: Number(convo.likes ?? 0),
          lines: typeof convo.lines === "string" ? JSON.parse(convo.lines) : convo.lines,
        };
      });

      const { general, nsfw } = partitionConversations(normalized);
      const selectedCollection = collection === "nsfw" ? nsfw : collection === "all" ? normalized : general;

      setConversations(selectedCollection);
      setLikedIds(() => {
        const persisted = readPersistedLikedIds();
        const next = new Set<string>();
        selectedCollection.forEach((conversation) => {
          if (persisted.has(conversation.id)) next.add(conversation.id);
        });
        return next;
      });
      setLoading(false);
    };

    void fetchAll();

    const subscription = supabase
      .channel(`realtime-conversations-${collection}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "conversations" }, async () => {
        if (!mounted) return;
        setLoading(true);
        await fetchAll();
      })
      .subscribe();

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [collection]);

  return {
    conversations: sortedConversations,
    allParticipants,
    allYears,
    selectedParticipants,
    selectedYears,
    keyword,
    setKeyword,
    toggleParticipantFilter,
    toggleYearFilter,
    clearFilters,
    sortOption,
    setSortOption,
    allPunchlines,
    loading,
    error,
    toggleLike,
    likedIds,
    pendingLikeIds,
  };
}

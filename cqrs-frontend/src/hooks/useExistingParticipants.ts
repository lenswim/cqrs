import { useEffect, useState } from "react";
import type { Conversation } from "../types/types";
import { supabase } from "../util/supabase";
import { getUniqueParticipantNames } from "../util/participantNames";

export function useExistingParticipants() {
  const [names, setNames] = useState<string[]>([]);

  useEffect(() => {
    let mounted = true;

    const fetchParticipants = async () => {
      const { data, error } = await supabase
        .from("conversations")
        .select("conversation")
        .overrideTypes<{ conversation: Conversation }[]>();

      if (!mounted || error) return;

      const conversations = (data ?? []).map((item) => {
        const conversation = item.conversation;
        return {
          ...conversation,
          lines: typeof conversation.lines === "string"
            ? JSON.parse(conversation.lines)
            : conversation.lines,
        };
      });

      setNames(getUniqueParticipantNames(conversations));
    };

    fetchParticipants();

    return () => {
      mounted = false;
    };
  }, []);

  return names;
}

import { useEffect, useState } from "react";
import { Box, Text, VStack } from "@chakra-ui/react";
import { useTheme } from "../contexts/ThemeContext";
import { lightTheme, darkTheme, stylePresets } from "../styles/theme";
import { ConversationCard } from "../components/conversation";
import type { Conversation } from "../types/types";
import { partitionConversations } from "../util/conversationVisibility";
import { supabase } from "../util/supabase";

export default function Nsfw() {
  const { mode } = useTheme();
  const theme = mode === "light" ? lightTheme : darkTheme;
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const fetchNsfw = async () => {
      const { data, error } = await supabase
        .from("conversations")
        .select("conversation")
        .overrideTypes<{ conversation: Conversation }[]>();

      if (!mounted) return;
      if (error) {
        setConversations([]);
        setLoading(false);
        return;
      }

      const normalized = (data ?? []).map((item) => ({
        ...item.conversation,
        isNsfw: item.conversation.isNsfw === true,
        likes: Number(item.conversation.likes ?? 0),
        lines: typeof item.conversation.lines === "string"
          ? JSON.parse(item.conversation.lines)
          : item.conversation.lines,
      }));
      const { nsfw } = partitionConversations(normalized);
      setConversations(nsfw);
      setLoading(false);
    };

    void fetchNsfw();
    return () => { mounted = false; };
  }, []);

  return (
    <Box {...stylePresets.pageContainer}>
      <Box textAlign="center" mb="24px">
        <Text fontSize="40px" fontWeight="800" color={theme.text.primary}>NSFW</Text>
      </Box>
      {loading ? (
        <Text textAlign="center" color={theme.text.secondary}>Gesprekken laden…</Text>
      ) : conversations.length === 0 ? (
        <Text textAlign="center" color={theme.text.secondary}>Geen NSFW-gesprekken gevonden.</Text>
      ) : (
        <VStack align="stretch" gap="16px">
          {conversations.map((conversation) => (
            <ConversationCard key={conversation.id} conversation={conversation} />
          ))}
        </VStack>
      )}
    </Box>
  );
}

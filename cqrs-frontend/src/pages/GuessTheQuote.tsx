import { useEffect, useMemo, useState } from "react";
import { Box, Button, Flex, Input, Text, VStack } from "@chakra-ui/react";
import { useTheme } from "../contexts/ThemeContext";
import { darkTheme, lightTheme, stylePresets } from "../styles/theme";
import { supabase } from "../util/supabase";
import type { Conversation } from "../types/types";
import {
  getEligibleQuoteCandidates,
  getPlayableConversationLines,
  getVisibleLineParticipantNames,
  normalizeConversation,
  participantGuessMatches,
  selectRandomCandidate,
  type QuoteCandidate,
} from "../util/guessTheQuote";
import { filterParticipantNames, getUniqueParticipantNames, normalizeParticipantName } from "../util/participantNames";
import { partitionConversations } from "../util/conversationVisibility";

const CONFETTI_COLORS = ["#FF5C8A", "#FFD166", "#06D6A0", "#4D96FF", "#9B5DE5"];

export default function GuessTheQuote() {
  const { mode } = useTheme();
  const theme = mode === "light" ? lightTheme : darkTheme;
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [candidate, setCandidate] = useState<QuoteCandidate | null>(null);
  const [loading, setLoading] = useState(true);
  const [guess, setGuess] = useState("");
  const [attempts, setAttempts] = useState<string[]>([]);
  const [status, setStatus] = useState<"playing" | "won" | "lost">("playing");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let mounted = true;

    const fetchConversations = async () => {
      const { data, error } = await supabase
        .from("conversations")
        .select("conversation")
        .overrideTypes<{ conversation: Conversation }[]>();

      if (!mounted) return;
      if (error) {
        setLoading(false);
        setCandidate(null);
        return;
      }

      const normalized = (data ?? []).map((item) => normalizeConversation(item.conversation));
      const { general } = partitionConversations(normalized);
      setConversations(general);

      const eligible = getEligibleQuoteCandidates(general);
      setCandidate(selectRandomCandidate(eligible));
      setLoading(false);
    };

    fetchConversations();
    return () => { mounted = false; };
  }, []);

  const participantNames = useMemo(() => getUniqueParticipantNames(conversations), [conversations]);
  const suggestions = useMemo(() => {
    if (!guess.trim()) return [];
    return filterParticipantNames(participantNames, guess).slice(0, 8);
  }, [participantNames, guess]);

  const submitGuess = () => {
    const trimmedGuess = guess.trim();
    if (!candidate || status !== "playing" || !trimmedGuess) {
      setMessage(!trimmedGuess ? "Vul eerst een naam in." : "");
      return;
    }

    if (attempts.some((attempt) => normalizeParticipantName(attempt) === normalizeParticipantName(trimmedGuess))) {
      setMessage("Je hebt deze naam al geprobeerd.");
      return;
    }

    const nextAttempts = [...attempts, trimmedGuess];
    setAttempts(nextAttempts);

    if (participantGuessMatches(trimmedGuess, candidate.answerParticipant)) {
      setStatus("won");
      setMessage("Proficiat! Je kent je collega's.");
      setGuess("");
      return;
    }

    if (nextAttempts.length >= 3) {
      setStatus("lost");
      setGuess("");
      setMessage("Je kent je collega's niet!");
      return;
    }

    setGuess("");
    setMessage(`Niet goed. Nog ${3 - nextAttempts.length} poging${3 - nextAttempts.length === 1 ? "" : "en"}.`);
  };

  const resetGame = () => {
    const eligible = getEligibleQuoteCandidates(conversations);
    setCandidate(selectRandomCandidate(eligible));
    setGuess("");
    setAttempts([]);
    setStatus("playing");
    setMessage("");
  };

  if (loading) {
    return <Text color={theme.text.secondary}>Quote laden…</Text>;
  }

  if (!candidate) {
    return (
      <VStack maxW="720px" mx="auto" gap={4} py={12} textAlign="center">
        <Text fontSize="48px">🤷</Text>
        <Text {...stylePresets.pageTitle} color={theme.text.primary}>Geen recente quote beschikbaar</Text>
        <Text color={theme.text.secondary}>Er zijn geen gesprekken uit de laatste 365 dagen met één of twee unieke deelnemers.</Text>
      </VStack>
    );
  }

  const confetti = Array.from({ length: 90 }, (_, index) => index);
  const poop = Array.from({ length: 64 }, (_, index) => index);

  return (
    <Box position="relative" maxW="820px" mx="auto" minH="520px">
      {status === "won" && confetti.map((index) => (
        <Box
          key={index}
          position="fixed"
          left={`${(index * 37) % 100}%`}
          top="-20px"
          zIndex={200}
          pointerEvents="none"
          w="10px"
          h="16px"
          borderRadius="2px"
          bg={CONFETTI_COLORS[index % CONFETTI_COLORS.length]}
          style={{
            animation: `guess-confetti ${2 + (index % 5) * 0.25}s linear ${(index % 12) * 0.08}s infinite`,
            transform: `rotate(${index * 23}deg)`,
          }}
        />
      ))}

      {status === "lost" && poop.map((index) => (
        <Text
          key={index}
          position="fixed"
          left={`${(index * 29) % 100}%`}
          top={`${(index * 43) % 100}%`}
          zIndex={150}
          pointerEvents="none"
          fontSize={`${22 + (index % 4) * 8}px`}
          style={{ transform: `rotate(${index * 31}deg)` }}
        >
          💩
        </Text>
      ))}

      <style>{`
        @keyframes guess-confetti {
          0% { translate: 0 -20px; opacity: 1; }
          100% { translate: 30px 110vh; opacity: 0.15; }
        }
      `}</style>

      <VStack align="stretch" gap={6}>
        <Box textAlign="center">
          <Text {...stylePresets.pageTitle} color={theme.text.primary}>Guess the Quote</Text>
          <Text color={theme.text.secondary}>Raad welke deelnemer ontbreekt in dit gesprek.</Text>
        </Box>

        <Box
          bg={theme.background.card}
          border="1px solid"
          borderColor={theme.border.light}
          borderRadius="12px"
          p={{ base: 4, md: 6 }}
          boxShadow={theme.shadow.md}
        >
          <VStack align="stretch" gap={3}>
            {getPlayableConversationLines(candidate.conversation)
              .map((line, index) => {
                const visibleNames = getVisibleLineParticipantNames(line, candidate.hiddenParticipant);
                const isHiddenLine = candidate.hiddenParticipant !== null && visibleNames.length === 0;

                return (
                  <Flex
                    key={`${index}-${line.text}`}
                    align="start"
                    gap={3}
                    direction={index % 2 === 0 ? "row" : "row-reverse"}
                  >
                    <Box
                      maxW="78%"
                      ml={index % 2 === 0 ? 0 : "auto"}
                      mr={index % 2 === 0 ? "auto" : 0}
                      px={4}
                      py={3}
                      borderRadius="12px"
                      bg={theme.background.tertiary}
                    >
                      <Text fontSize="12px" fontWeight="700" color={theme.text.accent} mb={1}>
                        {isHiddenLine ? "Deelnemer verborgen" : visibleNames.join(" & ") || "Gesprek"}
                      </Text>
                      <Text color={theme.text.primary} lineHeight="1.5">
                        {line.text}
                      </Text>
                    </Box>
                  </Flex>
                );
              })}
          </VStack>
        </Box>

        {status === "playing" ? (
          <Box>
            <Flex gap={3} align="start">
              <Box flex="1" position="relative">
                <Input
                  value={guess}
                  onChange={(event) => { setGuess(event.target.value); setMessage(""); }}
                  onKeyDown={(event) => { if (event.key === "Enter") submitGuess(); }}
                  placeholder="Typ een naam…"
                  aria-label="Naam van deelnemer"
                  size="lg"
                  bg={theme.background.card}
                  color={theme.text.primary}
                  borderColor={theme.border.dark}
                  _focus={{ borderColor: theme.text.accent, boxShadow: `0 0 0 1px ${theme.text.accent}` }}
                />
                {suggestions.length > 0 && (
                  <VStack
                    position="absolute"
                    top="calc(100% + 4px)"
                    left={0}
                    right={0}
                    zIndex={20}
                    align="stretch"
                    gap={0}
                    bg={theme.background.card}
                    border="1px solid"
                    borderColor={theme.border.light}
                    borderRadius="8px"
                    boxShadow={theme.shadow.md}
                    overflow="hidden"
                  >
                    {suggestions.map((name) => (
                      <Box
                        key={name}
                        px={4}
                        py={3}
                        cursor="pointer"
                        color={theme.text.primary}
                        _hover={{ bg: theme.background.tertiary }}
                        onClick={() => { setGuess(name); setMessage(""); }}
                      >
                        {name}
                      </Box>
                    ))}
                  </VStack>
                )}
              </Box>
              <Button size="lg" onClick={submitGuess} colorScheme="blue" px={6}>Raden</Button>
            </Flex>

            <Flex justify="space-between" mt={4}>
              <Text color={theme.text.secondary}>Pogingen: {attempts.length}/3</Text>
              {attempts.map((attempt, index) => (
                <Text key={`${attempt}-${index}`} color={theme.text.secondary}>• {attempt}</Text>
              ))}
            </Flex>
          </Box>
        ) : (
          <VStack
            position="relative"
            zIndex={160}
            bg={theme.background.card}
            border="2px solid"
            borderColor={status === "won" ? "green.400" : "red.400"}
            borderRadius="12px"
            p={8}
            textAlign="center"
          >
            <Text fontSize="64px">{status === "won" ? "🎉" : "💩"}</Text>
            <Text fontSize="28px" fontWeight="800" color={theme.text.primary}>{message}</Text>
            {status === "lost" && (
              <Text color={theme.text.secondary}>Het juiste antwoord was: {candidate.answerParticipant}</Text>
            )}
            <Button mt={2} onClick={resetGame} size="lg">Nog een quote</Button>
          </VStack>
        )}

        {message && status === "playing" && (
          <Text textAlign="center" color={theme.text.secondary}>{message}</Text>
        )}
      </VStack>
    </Box>
  );
}

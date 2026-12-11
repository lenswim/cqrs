import { useEffect, useState } from "react";
import { Box, Flex, Input, Text, VStack } from "@chakra-ui/react";
import { useTheme } from "../contexts/ThemeContext";
import { lightTheme, darkTheme, stylePresets, responsiveSpacing } from "../styles/theme";
import { ConversationCard } from "../components/conversation";
import { useConversationList } from "../hooks";
import { QUOTE_SORT_OPTIONS } from "../util/quoteSorting";

export default function Nsfw() {
  const { mode } = useTheme();
  const theme = mode === "light" ? lightTheme : darkTheme;
  const {
    conversations,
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
    loading,
    toggleLike,
    likedIds,
    pendingLikeIds,
  } = useConversationList({ collection: "nsfw" });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;
  const totalPages = Math.ceil(conversations.length / itemsPerPage);
  const paginatedConversations = conversations.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const trimmedKeyword = keyword.trim();
  const hasKeywordValidationError = trimmedKeyword.length > 0 && trimmedKeyword.length < 3;

  useEffect(() => {
    queueMicrotask(() => setCurrentPage(1));
  }, [selectedParticipants, selectedYears, keyword, sortOption]);

  return (
    <Box {...stylePresets.pageContainer}>
      <Flex justify="space-between" align="center" mb={8}>
        <Box>
          <Text {...stylePresets.pageTitle} color={theme.text.primary}>NSFW</Text>
          <Text fontSize="14px" color={theme.text.secondary}>{conversations.length} conversation{conversations.length === 1 ? "" : "s"} found</Text>
        </Box>
        <select
          value={sortOption}
          onChange={(event) => setSortOption(event.target.value as typeof sortOption)}
          aria-label="Sort NSFW quotes"
          style={{ padding: "8px", borderRadius: "6px", background: theme.background.secondary, color: theme.text.primary, border: `1px solid ${theme.border.dark}` }}
        >
          {QUOTE_SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </Flex>

      <Flex gap={6} align="start">
        <Box w={{ base: "35%", md: "220px" }} flexShrink={0}>
          <Text fontSize="13px" fontWeight="700" color={theme.text.primary} mb={2}>🔍 Keyword</Text>
          <Input
            aria-label="Search NSFW quotes by keyword"
            type="search"
            placeholder="Search quotes..."
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            size="sm"
            mb={hasKeywordValidationError ? 1 : 4}
          />
          {hasKeywordValidationError && <Text role="alert" fontSize="12px" color={theme.text.accent} mb={4}>Enter at least 3 characters to search.</Text>}

          <Text fontSize="13px" fontWeight="700" color={theme.text.primary} mb={2}>👥 Participants</Text>
          <VStack align="stretch" gap={1} mb={4} maxH="300px" overflowY="auto">
            {allParticipants.map((participant) => (
              <label key={participant} style={{ display: "flex", gap: "8px", color: theme.text.primary, cursor: "pointer" }}>
                <input type="checkbox" checked={selectedParticipants.includes(participant)} onChange={(event) => toggleParticipantFilter(participant, event.target.checked)} />
                {participant}
              </label>
            ))}
          </VStack>

          <Text fontSize="13px" fontWeight="700" color={theme.text.primary} mb={2}>📅 Years</Text>
          <VStack align="stretch" gap={1}>
            {allYears.map((year) => (
              <label key={year} style={{ display: "flex", gap: "8px", color: theme.text.primary, cursor: "pointer" }}>
                <input type="checkbox" checked={selectedYears.includes(year)} onChange={(event) => toggleYearFilter(year, event.target.checked)} />
                {year}
              </label>
            ))}
          </VStack>

          {(selectedParticipants.length > 0 || selectedYears.length > 0 || trimmedKeyword.length >= 3) && (
            <Text mt={4} cursor="pointer" color={theme.text.accent} onClick={clearFilters}>Clear Filters</Text>
          )}
        </Box>

        <Box flex="1">
          {loading ? (
            <Text textAlign="center" color={theme.text.secondary}>Gesprekken laden…</Text>
          ) : paginatedConversations.length === 0 ? (
            <Text textAlign="center" color={theme.text.secondary}>Geen NSFW-gesprekken gevonden.</Text>
          ) : (
            <VStack align="stretch" gap={{ base: responsiveSpacing.mobile, md: responsiveSpacing.tablet }}>
              {paginatedConversations.map((conversation) => (
                <ConversationCard
                  key={conversation.id}
                  conversation={conversation}
                  liked={likedIds.has(conversation.id)}
                  pendingLike={pendingLikeIds.has(conversation.id)}
                  onToggleLike={toggleLike}
                />
              ))}
            </VStack>
          )}
        </Box>
      </Flex>

      {totalPages > 1 && (
        <Flex justify="center" gap={2} mt={6}>
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <Box key={page} as="button" onClick={() => setCurrentPage(page)} px={3} py={1} borderRadius="4px" border="1px solid" borderColor={theme.border.dark} bg={page === currentPage ? theme.background.tertiary : theme.background.secondary}>
              {page}
            </Box>
          ))}
        </Flex>
      )}
    </Box>
  );
}

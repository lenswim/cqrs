import { Box, Text } from "@chakra-ui/react";
import { useTheme } from "../contexts/ThemeContext";
import { lightTheme, darkTheme, stylePresets } from "../styles/theme";

export default function Nsfw() {
  const { mode } = useTheme();
  const theme = mode === "light" ? lightTheme : darkTheme;

  return (
    <Box {...stylePresets.pageContainer}>
      <Box textAlign="center" py={12}>
        <Text fontSize="40px" fontWeight="800" color={theme.text.primary}>
          NSFW
        </Text>
        <Text mt={3} color={theme.text.secondary}>
          Deze pagina is alleen zichtbaar voor ingelogde gebruikers.
        </Text>
      </Box>
    </Box>
  );
}

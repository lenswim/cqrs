import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, Input, Text } from "@chakra-ui/react";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import { darkTheme, lightTheme, stylePresets, transitions } from "../styles/theme";
import { getResetPasswordDecision, updateResetPassword, validateResetPassword } from "../util/auth";

export default function ResetPassword() {
  const navigate = useNavigate();
  const { isLoading, isAuthenticated } = useAuth();
  const { mode } = useTheme();
  const theme = mode === "light" ? lightTheme : darkTheme;
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const decision = getResetPasswordDecision(isLoading, isAuthenticated);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");

    const validationError = validateResetPassword(password, confirmation);
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    const updateError = await updateResetPassword(password, () => {
      navigate("/nsfw", { replace: true });
    });
    setSubmitting(false);

    if (updateError) {
      setError("Het wachtwoord kon niet worden ingesteld. Vraag een nieuwe uitnodiging aan.");
    }
  };

  if (decision === "loading") {
    return (
      <Box {...stylePresets.pageContainer}>
        <Text color={theme.text.secondary}>Wachtwoordinstelling wordt geladen…</Text>
      </Box>
    );
  }

  if (decision === "invalid") {
    return (
      <Box {...stylePresets.pageContainer}>
        <Box maxW="420px" mx="auto" textAlign="center" py="48px">
          <Text fontSize="24px" fontWeight="700" color={theme.text.primary} mb="12px">
            Ongeldige uitnodigingslink
          </Text>
          <Text color="gray.500">
            Deze link is ongeldig of verlopen. Vraag een nieuwe uitnodiging aan.
          </Text>
        </Box>
      </Box>
    );
  }

  return (
    <Box {...stylePresets.pageContainer}>
      <Box
        as="form"
        onSubmit={handleSubmit}
        maxW="420px"
        mx="auto"
        mt="32px"
        p="24px"
        borderRadius="12px"
        border="1px solid"
        borderColor={theme.border.medium}
        bg={theme.background.card}
        boxShadow={theme.shadow.md}
      >
        <Text fontSize="24px" fontWeight="700" color={theme.text.primary} mb="16px">
          Stel je wachtwoord in
        </Text>
        <Input
          aria-label="Nieuw wachtwoord"
          type="password"
          placeholder="Nieuw wachtwoord"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          mb="12px"
          bg={theme.background.primary}
          autoComplete="new-password"
        />
        <Input
          aria-label="Bevestig nieuw wachtwoord"
          type="password"
          placeholder="Bevestig nieuw wachtwoord"
          value={confirmation}
          onChange={(event) => setConfirmation(event.target.value)}
          mb="12px"
          bg={theme.background.primary}
          autoComplete="new-password"
        />
        {error && (
          <Text color={theme.accent.danger} fontSize="14px" mb="12px">
            {error}
          </Text>
        )}
        <Button
          type="submit"
          width="100%"
          loading={submitting}
          transition={transitions.fast}
        >
          Wachtwoord instellen
        </Button>
      </Box>
    </Box>
  );
}

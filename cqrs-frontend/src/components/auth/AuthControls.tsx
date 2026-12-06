import { useState, type FormEvent } from "react";
import { Box, Button, Input, Text } from "@chakra-ui/react";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import { lightTheme, darkTheme, transitions } from "../../styles/theme";
import { validateCredentials } from "../../util/auth";

export function AuthControls() {
  const { isLoading, isAuthenticated, user, signIn, signOut } = useAuth();
  const { mode } = useTheme();
  const theme = mode === "light" ? lightTheme : darkTheme;
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Vul je e-mailadres en wachtwoord in.");
      return;
    }

    const validationError = validateCredentials(email, password);

    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    const result = await signIn(email.trim(), password);
    setSubmitting(false);

    if (result.error) {
      setError("Aanmelden mislukt. Controleer je gegevens.");
      return;
    }

    setPassword("");
    setOpen(false);
  };

  if (isLoading) return null;

  if (isAuthenticated) {
    return (
      <Box display="flex" alignItems="center" gap="8px">
        <Text fontSize="12px" color={theme.text.primary} display={{ base: "none", lg: "block" }}>
          {user?.email}
        </Text>
        <Button size="sm" variant="outline" onClick={() => void signOut()}>
          Uitloggen
        </Button>
      </Box>
    );
  }

  return (
    <Box position="relative">
      <Button size="sm" onClick={() => setOpen((value) => !value)}>
        Inloggen
      </Button>
      {open && (
        <Box
          as="form"
          onSubmit={handleSubmit}
          position="fixed"
          right={{ base: "12px", md: "16px" }}
          top="56px"
          w={{ base: "calc(100vw - 24px)", sm: "280px" }}
          bg={theme.background.card}
          border="1px solid"
          borderColor={theme.border.medium}
          borderRadius="10px"
          boxShadow={theme.shadow.md}
          p="12px"
          zIndex={200}
        >
          <Input
            aria-label="E-mailadres"
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            mb="8px"
            bg={theme.background.primary}
            color={theme.text.primary}
            _placeholder={{ color: theme.text.secondary }}
          />
          <Input
            aria-label="Wachtwoord"
            type="password"
            placeholder="Wachtwoord"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            mb="8px"
            bg={theme.background.primary}
            color={theme.text.primary}
            _placeholder={{ color: theme.text.secondary }}
          />
          {error && <Text color="red.500" fontSize="12px" mb="8px">{error}</Text>}
          <Button type="submit" width="100%" loading={submitting} transition={transitions.fast}>
            Aanmelden
          </Button>
        </Box>
      )}
    </Box>
  );
}

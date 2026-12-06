export type ProtectedRouteDecision = "loading" | "allowed" | "redirect";

export function getProtectedRouteDecision(isLoading: boolean, isAuthenticated: boolean): ProtectedRouteDecision {
  if (isLoading) return "loading";
  return isAuthenticated ? "allowed" : "redirect";
}

export function shouldShowNsfwNavigation(isLoading: boolean, isAuthenticated: boolean): boolean {
  return !isLoading && isAuthenticated;
}

export function validateCredentials(email: string, password: string): string | null {
  if (!email.trim() || !password) return "Vul je e-mailadres en wachtwoord in.";
  if (!email.includes("@")) return "Vul een geldig e-mailadres in.";
  return null;
}

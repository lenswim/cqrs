import { supabase } from "./supabase";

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

export type ResetPasswordDecision = "loading" | "form" | "invalid";

export function getResetPasswordDecision(isLoading: boolean, isAuthenticated: boolean): ResetPasswordDecision {
  if (isLoading) return "loading";
  return isAuthenticated ? "form" : "invalid";
}

export function validateResetPassword(password: string, confirmation: string): string | null {
  if (!password || !confirmation) return "Vul twee keer een nieuw wachtwoord in.";
  if (password.length < 6) return "Het wachtwoord moet minimaal 6 tekens lang zijn.";
  if (password !== confirmation) return "De wachtwoorden komen niet overeen.";
  return null;
}

export async function updateResetPassword(password: string, onSuccess: () => void): Promise<string | null> {
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return error.message;
  onSuccess();
  return null;
}

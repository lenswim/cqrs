import { describe, expect, it } from "vitest";
import {
  getProtectedRouteDecision,
  shouldShowNsfwNavigation,
  validateCredentials,
} from "./util/auth";

describe("authentication behavior", () => {
  it("waits while the Supabase session is initializing", () => {
    expect(getProtectedRouteDecision(true, false)).toBe("loading");
  });

  it("allows protected routes only for active sessions", () => {
    expect(getProtectedRouteDecision(false, true)).toBe("allowed");
    expect(getProtectedRouteDecision(false, false)).toBe("redirect");
  });

  it("removes protected navigation when signed out or session state is unresolved", () => {
    expect(shouldShowNsfwNavigation(false, true)).toBe(true);
    expect(shouldShowNsfwNavigation(false, false)).toBe(false);
    expect(shouldShowNsfwNavigation(true, true)).toBe(false);
  });

  it("validates login credentials before calling Supabase", () => {
    expect(validateCredentials("", "secret")).not.toBeNull();
    expect(validateCredentials("not-an-email", "secret")).not.toBeNull();
    expect(validateCredentials("user@example.com", "secret")).toBeNull();
  });
});

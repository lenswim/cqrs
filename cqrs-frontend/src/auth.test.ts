import { describe, expect, it, vi } from "vitest";
import { supabase } from "./util/supabase";
import {
  getProtectedRouteDecision,
  getResetPasswordDecision,
  shouldShowNsfwNavigation,
  updateResetPassword,
  validateCredentials,
  validateResetPassword,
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

  it("validates reset password data", () => {
    expect(validateResetPassword("", "new-password")).not.toBeNull();
    expect(validateResetPassword("short", "short")).not.toBeNull();
    expect(validateResetPassword("validpassword", "differentpassword")).not.toBeNull();
    expect(validateResetPassword("validpassword", "validpassword")).toBeNull();
  });

  it("decides when to show the reset password page", () => {
    expect(getResetPasswordDecision(true, false)).toBe("loading");
    expect(getResetPasswordDecision(false, true)).toBe("form");
    expect(getResetPasswordDecision(false, false)).toBe("invalid");
  });

  it("updates the password and invokes success only after Supabase succeeds", async () => {
    const supabaseSpy = vi.spyOn(supabase.auth, "updateUser");
    supabaseSpy.mockResolvedValue({ data: { user: null }, error: null } as never);
    const onSuccess = vi.fn();

    const updateError = await updateResetPassword("new-valid-password", onSuccess);

    expect(supabaseSpy).toHaveBeenCalledWith({ password: "new-valid-password" });
    expect(updateError).toBeNull();
    expect(onSuccess).toHaveBeenCalledOnce();
  });

  it("keeps the reset page in place when password update fails", async () => {
    const supabaseSpy = vi.spyOn(supabase.auth, "updateUser");
    supabaseSpy.mockResolvedValue({ data: { user: null }, error: { message: "Update failed" } } as never);
    const onSuccess = vi.fn();

    const updateError = await updateResetPassword("new-valid-password", onSuccess);

    expect(supabaseSpy).toHaveBeenCalledWith({ password: "new-valid-password" });
    expect(updateError).toBe("Update failed");
    expect(onSuccess).not.toHaveBeenCalled();
  });
});

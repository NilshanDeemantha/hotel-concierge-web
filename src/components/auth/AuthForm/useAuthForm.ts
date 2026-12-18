import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "react-toastify";
import { defaultStaffLandingRoute } from "@/constants/permissions";
import { ROUTES } from "@/constants/routes";
import { AUTH_TEXT } from "@/content/auth";
import { useAuth } from "@/providers/AuthProvider";
import { registerAccount, resolveStaffClaims, signInWithEmail } from "@/services/auth.service";
import type { AuthMode } from "@/types/auth";
import { getErrorMessage } from "@/utils/errors";

/** Encapsulates field state, validation submission, and post-auth routing for login and signup. */
export function useAuthForm(mode: AuthMode, invite = "", staffInvite = "", invitedEmail = "") {
  const router = useRouter();
  const { user, isAdmin, isRestaurant, isRoomService, permissions } = useAuth();
  const [email, setEmail] = useState(invitedEmail);
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);

    try {
      if (mode === "signup") {
        await registerAccount({
          name,
          phone,
          email,
          password,
          ...(invite ? { invite } : {}),
          ...(staffInvite ? { staffInvite } : {}),
        });
      }
      const signedInUser = await signInWithEmail(email, password);
      // Fresh sign-in tokens already include current claims; redirect staff to their assigned portal.
      const claims = await resolveStaffClaims(signedInUser, false);
      const staffRoute = defaultStaffLandingRoute(claims);
      if (staffRoute) router.replace(staffRoute);
      else router.push(ROUTES.home);
      toast.success(mode === "signup" ? AUTH_TEXT.signedUp : AUTH_TEXT.signedIn);
      setPassword("");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return {
    user,
    isAdmin,
    isRestaurant,
    isRoomService,
    permissions,
    values: { email, password, name, phone },
    setters: { setEmail, setPassword, setName, setPhone },
    busy,
    handleSubmit,
  };
}

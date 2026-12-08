import { request, requestLoginForm } from "./client";
import { setAccessToken, setRefreshToken } from "./tokens";
import type { Role, User } from "@/dashboard/types";

/** Raw shape of UserOut, exactly as the backend returns it. */
interface UserOutDto {
  full_name: string;
  email: string;
  phone_number: string | null;
  site: string | null;
  id: string;
  role: Role;
  is_active: boolean;
  created_at: string;
}

export function mapUser(dto: UserOutDto): User {
  return {
    id: dto.id,
    fullName: dto.full_name,
    email: dto.email,
    phoneNumber: dto.phone_number,
    site: dto.site,
    role: dto.role,
    isActive: dto.is_active,
    createdAt: dto.created_at,
  };
}

/** Logs in, stores both tokens, and returns the signed-in user. Throws ApiError on bad credentials. */
export async function login(email: string, password: string): Promise<User> {
  const token = await requestLoginForm(email, password);
  setAccessToken(token.access_token);
  setRefreshToken(token.refresh_token);
  return me();
}

export async function me(): Promise<User> {
  const dto = await request<UserOutDto>("/api/v1/auth/me");
  return mapUser(dto);
}

export async function forgotPassword(email: string): Promise<void> {
  await request<void>("/api/v1/auth/forgot-password", {
    method: "POST",
    body: { email },
  });
}

export async function resetPassword(
  token: string,
  newPassword: string,
): Promise<void> {
  await request<void>("/api/v1/auth/reset-password", {
    method: "POST",
    body: { token, new_password: newPassword },
  });
}

/**
 * Changes the signed-in user's own password. Requires their current
 * password as proof of identity (distinct from reset-password, which is for
 * someone who is signed OUT and relies on an emailed token instead).
 *
 * NOTE: this hits a backend route that does not exist yet
 * (`/api/v1/auth/change-password`) — see the note left for it alongside
 * this call in Settings.tsx.
 */
export async function changePassword(
  currentPassword: string,
  newPassword: string,
): Promise<void> {
  await request<void>("/api/v1/auth/change-password", {
    method: "POST",
    body: { current_password: currentPassword, new_password: newPassword },
  });
}
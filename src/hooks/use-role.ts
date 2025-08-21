"use client";

import { useAuth } from '@/contexts/auth-context';
import type { UserProfile } from '@/types';

type UseRoleOutput = {
  role: UserProfile['role'] | null | undefined;
  loading: boolean;
  userProfile: UserProfile | null;
};

/**
 * A custom hook to get the current user's role and authentication status.
 * This is a convenience wrapper around the more comprehensive useAuth hook.
 *
 * @returns {UseRoleOutput} An object containing the user's role, the loading state, and the full user profile.
 */
export function useRole(): UseRoleOutput {
  const { userProfile, loading } = useAuth();

  return { role: userProfile?.role, loading, userProfile };
}

// utils/auth.ts
import { auth } from "@/app/Firebase/config"; // your firebase config

// Get current logged-in user's UID
export const getCurrentUserUID = (): string | null => {
  if (auth.currentUser) {
    return auth.currentUser.uid; // return UID
  }
  return null; // not logged in
};

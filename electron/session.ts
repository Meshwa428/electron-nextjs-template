// Simple in-memory session store for the main process
let currentUser: { userId: number; username: string } | null = null;

export const SessionManager = {
  setUser: (user: { userId: number; username: string }) => {
    currentUser = user;
    console.log(`[Session] User set to: ${user.username} (${user.userId})`);
  },

  clearUser: () => {
    console.log(`[Session] User cleared (was: ${currentUser?.username})`);
    currentUser = null;
  },

  getUser: () => currentUser,

  /**
   * Returns the current logged-in user ID.
   * Throws an error if no user is authenticated to prevent data contamination.
   */
  getUserId: (): number => {
    if (!currentUser) {
      throw new Error("Unauthorized access: No active session. Please log in.");
    }
    return currentUser.userId;
  }
};
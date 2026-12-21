import { fetchWithRetry } from "../client/http";
import { validateUserId } from "../client/validate";

/**
 * Expected shape of the Roblox User API response
 */
interface UserData {
  id: number;
  name: string;
  displayName: string;
  created: string;
}

/**
 * Fetches detailed user data from Roblox by ID
 *
 * @param userId - String representation of numeric user ID
 * @returns Parsed UserData object or null if not found
 */
export async function getUser(userId: string): Promise<UserData | null> {
  validateUserId(userId);

  const url = `https://users.roblox.com/v1/users/${userId}`;
  const json = await fetchWithRetry(url);

  if (!json) return null;

  return {
    id: json.id,
    name: json.name,
    displayName: json.displayName,
    created: json.created,
  };
}
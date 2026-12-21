import { fetchWithRetry } from "../client/http";
import { validateGroupId } from "../client/validate";

interface GroupData {
  id: number;
  name: string;
  description: string;
  owner?: {
    userId: number;
    username: string;
  };
  created: string;
  memberCount: number;
}

export async function getGroup(groupId: string): Promise<GroupData | null> {
  validateGroupId(groupId);

  const url = `https://groups.roblox.com/v1/groups/${groupId}`;
  const json = await fetchWithRetry(url);

  if (!json) return null;

  return {
    id: json.id,
    name: json.name,
    description: json.description,
    owner: json.owner && {
      userId: json.owner.userId,
      username: json.owner.username,
    },
    created: json.created,
    memberCount: json.memberCount,
  };
}
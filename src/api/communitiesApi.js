const KEY = "communities";

// NEW: who is using the app. Req 1 (login) will replace this later.
export const CURRENT_USER = "guest";

export function getCommunities() {
  const saved = localStorage.getItem(KEY);
  return saved ? JSON.parse(saved) : [];
}

// NEW: find one community by its name (case-insensitive)
export function getCommunityByName(name) {
  return getCommunities().find(
    (c) => c.name.toLowerCase() === name.toLowerCase()
  );
}

// NEW: only the communities the current user is a member of
export function getJoinedCommunities() {
  return getCommunities().filter((c) => c.members.includes(CURRENT_USER));
}

export function createCommunity({ name, description }) {
  const communities = getCommunities();

  const taken = communities.some(
    (c) => c.name.toLowerCase() === name.toLowerCase()
  );
  if (taken) {
    throw new Error(`r/${name} is already taken`);
  }

  const community = {
    id: Date.now(),
    name,
    description,
    creator: CURRENT_USER,
    members: [CURRENT_USER],
    createdAt: new Date().toISOString(),
  };

  localStorage.setItem(KEY, JSON.stringify([community, ...communities]));
  return community;
}

// NEW: change the members list of one community, then save everything
function updateMembers(name, change) {
  const updated = getCommunities().map((c) => {
    if (c.name.toLowerCase() !== name.toLowerCase()) return c;
    return { ...c, members: change(c.members) };
  });
  localStorage.setItem(KEY, JSON.stringify(updated));
}

// NEW
export function joinCommunity(name) {
  updateMembers(name, (members) =>
    members.includes(CURRENT_USER) ? members : [...members, CURRENT_USER]
  );
}

// NEW
export function leaveCommunity(name) {
  updateMembers(name, (members) => members.filter((m) => m !== CURRENT_USER));
}
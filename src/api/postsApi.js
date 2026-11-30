let posts = [];
import { getCommunityByName } from "./communitiesApi";
export function getPosts() {
  return posts;
}

export function createPost({ community, title, body }) {
  const post = {
  id: Date.now(),
  community,
  title,
  body,
  author: "guest",
  votes: 0,
  userVote: 1,
  createdAt: new Date().toISOString(),
};

  posts = [post, ...posts];
  return post;
}
export function getPostById(id) {
  return posts.find((p) => p.id === Number(id));
}

export function votePost(id, userVote) {
  const post = posts.find((p) => p.id === Number(id));
  if (post) post.userVote = userVote;
}
export function getPostByCommunity(community) {
  return posts.filter((p) => p.community === (getCommunityByName(community)?.name)??community);
}
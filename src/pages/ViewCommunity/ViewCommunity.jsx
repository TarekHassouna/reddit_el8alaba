import "./ViewCommunity.css";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { getPostByCommunity } from "../../api/postsApi";
import { getCommunityByName } from "../../api/communitiesApi.js";
import Post from "../../components/Post/Post";
import JoinButton from "../../components/JoinButton/JoinButton.jsx";
import ProfilePic from "../../assets/ProfilePic.png";

function ViewCommunity() {
  const { community: name } = useParams();
  const [, setRefresh] = useState(0);

  const community = getCommunityByName(name);
  const posts = getPostByCommunity(name);

  return (
    <div className="community-page">
      <div className="community-banner">
        <img className="community-icon" src={ProfilePic} alt="" />
        <h1 className="community-name">r/{name}</h1>
        {community && (
          <JoinButton
            community={community}
            onChange={() => setRefresh((n) => n + 1)}
          />
        )}
      </div>

      {posts.length === 0 ? (
        <h2 className="community-empty">No posts in this community yet</h2>
      ) : (
        posts.map((post) => <Post key={post.id} post={post} />)
      )}
    </div>
  );
}
export default ViewCommunity;
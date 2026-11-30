import "./ViewCommunity.css";
import { useParams } from "react-router-dom";
import { getPostsByCommunity } from "../../api/postsApi";
import Post from "../../components/Post/Post";
import ProfilePic from "../../assets/ProfilePic.png";

function ViewCommunity() {
  const { community } = useParams();
  const posts = getPostsByCommunity(community);

  return (
    <div className="community-page">
      <div className="community-banner">
        <img className="community-icon" src={ProfilePic} alt="" />
        <h1 className="community-name">r/{community}</h1>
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
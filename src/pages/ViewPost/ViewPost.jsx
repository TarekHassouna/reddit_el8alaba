import "./ViewPost.css";
import { useParams, useNavigate } from "react-router-dom";
import { getPostById } from "../../api/postsApi";
import Post from "../../components/Post/Post";


function ViewPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = getPostById(id);

  if (!post) return <h2 className="view-empty">Post not found</h2>;

  return (
  <div className="view-page">
    <div className="view-top">
      <button className="view-back" onClick={() => navigate(-1)}>←</button>
      <div className="view-post">
        <Post post={post} showAuthor />
      </div>
    </div>

    <div className="view-comments">
      <p className="view-comments-title">Comments</p>
      <p className="view-comments-empty">No comments yet</p>
    </div>
  </div>
);
}
export default ViewPost;
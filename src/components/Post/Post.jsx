import "./Posts.css";
import Arrows from "../arrows/arrows.jsx";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { votePost } from "../../api/postsApi";
import ProfilePic from "../../assets/ProfilePic.png";

function timeAgo(dateString) {
  const seconds = Math.floor((Date.now() - new Date(dateString)) / 1000);

  if (seconds < 60) return "just now";

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min. ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr. ago`;

  const days = Math.floor(hours / 24);
  return `${days} d. ago`;
}

function Post({ post, showAuthor = false }) {
  const navigate = useNavigate();
  const [countVotes] = useState(post.votes ?? 0);
  const [userVote, setUserVote] = useState(post.userVote ?? 0);

  function handleVote(value) {
    const next = userVote === value ? 0 : value;
    setUserVote(next);
    votePost(post.id, next);
  }

  const arrows = (
    <Arrows
      onUpvote={() => handleVote(1)}
      onDownvote={() => handleVote(-1)}
      votes={countVotes + userVote}
      userVote={userVote}
    />
  );

  // View page layout
  if (showAuthor) {
    return (
      <div className="post-view">
        <div className="post-header-view">
          <img className="post-avatar" src={ProfilePic} alt="Profile" />

          <div>
            <div className="post-line">
              <span className="community-view" onClick={(e) => {
                 e.stopPropagation();
                navigate(`/r/${post.community}`)}}>
                r/{post.community}
              </span>
              <span className="time">{timeAgo(post.createdAt)}</span>
            </div>
            <span className="author">u/{post.author}</span>
          </div>
        </div>

        <h2 className="title-view">{post.title}</h2>
        <p className="body-view">{post.body}</p>

        <div className="post-actions">{arrows}</div>
      </div>
    );
  }

  // Feed card layout
  return (
    <div
      className="post-card"
      onClick={() => navigate(`/post/${post.id}`)}
    >
      <div className="post-header">
        <span className="community" onClick={(e) => {
           e.stopPropagation();
                navigate(`/r/${post.community}`)}}>r/{post.community}</span>
        <span className="time">{timeAgo(post.createdAt)}</span>
      </div>

      <h2 className="title">{post.title}</h2>
      <p className="body">{post.body}</p>

      <div className="post-actions">{arrows}</div>
    </div>
  );
}
export default Post;
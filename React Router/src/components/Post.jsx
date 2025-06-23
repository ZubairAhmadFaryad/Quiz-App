import { AiFillDelete } from "react-icons/ai";
import "bootstrap/dist/css/bootstrap.min.css";
import { useContext } from "react";
import { PostList } from "../store/post-list-store";

const Post = ({ post }) => {
  const { deletePost } = useContext(PostList);

  return (
    <div className="card post-card" style={{ width: "30rem" }}>
      <div className="card-body">
        <h5 className="card-title position-relative">
          {post.title}
          <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            role="button"
            onClick={() => deletePost(post.id)}
          >
            <AiFillDelete />
          </span>
        </h5>

        <p className="card-text">{post.body}</p>

        {post.tags &&
          post.tags.map((tag) => (
            <span key={tag} className="badge text-bg-primary hashtag me-1">
              {tag}
            </span>
          ))}

        <div className="alert alert-success reactions" role="alert">
          👍 Likes: {post.reactions?.likes || 0} | 👎 Dislikes:{" "}
          {post.reactions?.dislikes || 0}
        </div>
      </div>
    </div>
  );
};

export default Post;

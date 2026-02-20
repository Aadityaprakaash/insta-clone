function Post({ post }) {
  return (
    <div style={{ textAlign: "center", margin: "20px" }}>
      <img src={post.image} width="200" />
      <p>{post.caption}</p>
    </div>
  );
}

export default Post;
import { useEffect, useState } from "react";

function Reviews() {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/1/comments")
      .then((response) => response.json())
      .then((data) => {
        setComments(data);
      })
      .catch((error) => {
        console.error("Помилка:", error);
      });
  }, []);

  return (
    <section>
      <h2>Відгуки роботодавців</h2>

      {comments.length === 0 ? (
        <p>Завантаження...</p>
      ) : (
        comments.slice(0, 5).map((comment) => (
          <div
            key={comment.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              margin: "10px 0",
              borderRadius: "8px",
            }}
          >
            <h4>{comment.name}</h4>
            <small>{comment.email}</small>
            <p>{comment.body}</p>
          </div>
        ))
      )}
    </section>
  );
}

export default Reviews;
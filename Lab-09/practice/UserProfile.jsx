import { useParams, Link } from "react-router-dom";
import { users } from "./users";

export default function UserProfile() {
  const { id } = useParams();
  const user = users.find((u) => u.id === id);

  if (!user) {
    return (
      <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
        <h2>User Not Found</h2>
        <p>The user with ID &quot;{id}&quot; does not exist.</p>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>{user.name}</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Bio:</strong> {user.bio}</p>
      <Link to="/">Back to Home</Link>
    </div>
  );
}

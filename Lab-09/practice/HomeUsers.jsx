import { Link } from "react-router-dom";
import { users } from "./users";

export default function HomeUsers() {
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>User Directory</h2>
      <p>Click on a user's name to view their profile:</p>
      <ul>
        {users.map((user) => (
          <li key={user.id} style={{ margin: "8px 0" }}>
            <Link to={`/users/${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

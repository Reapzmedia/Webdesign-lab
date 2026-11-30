import ProfileCard from "./ProfileCard";

function App() {
  return (
    <div className="app">
      <h1>Welcome to Web Development Lab</h1>
      <p>This is my first React component.</p>

      <div className="cards">
        <ProfileCard name="Sarim Khan" role="Frontend Developer" />
        <ProfileCard name="Bilal Ahmed" role="Backend Developer" />
        <ProfileCard name="Sara Ameen" role="UI/UX Designer" />
      </div>
    </div>
  );
}

export default App;

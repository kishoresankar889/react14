import { useState } from "react";
import "./App.css";

function App() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    bio: "",
  });

  return (
    <div>
      <h1>Live Preview Form</h1>
      <div style={{ display: "flex", gap: "20px" }}>
        <UserForm user={user} setUser={setUser} />
        <PreviewCard user={user} />
      </div>
    </div>
  );
}
function UserForm({ user, setUser }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  return (
    <div>
      <h2>Enter your details:</h2>
      <div>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={user.name}
          onChange={handleChange}
          style={{ display: "block", marginBottom: "10px", padding: "5px" }}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={user.email}
          onChange={handleChange}
          style={{ display: "block", marginBottom: "10px", padding: "5px" }}
        />
        <textarea
          name="bio"
          placeholder="Bio"
          value={user.bio}
          onChange={handleChange}
          rows="4"
          
        ></textarea>
        <button
          onClick={() => setUser({ name: "", email: "", bio: "" })}>
          Clear
        </button>
      </div>
    </div>
  );
}
function PreviewCard({ user }) {
  return (
    <div id="card">
      <h2>{user.name || "Your Name"}</h2>
      <p>{user.email || "your@email.com"}</p>
      <p>{user.bio || "Your bio will appear here"}</p>
    </div>
  );
}
export default App;
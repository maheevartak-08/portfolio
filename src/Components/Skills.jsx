export default function Skills() {
  return (
    <section style={{ padding: "40px" }}>
      <h1>Skills</h1>

      <div style={{ marginTop: "20px", display: "grid", gap: "20px" }}>

        {/* Frontend */}
        <div style={cardStyle}>
          <h2>🎨 Frontend Development</h2>
          <p>HTML, CSS, JavaScript</p>
          <p>React.js (Components, Props, Hooks basics)</p>
          <p>Responsive UI Design</p>
        </div>

        {/* Backend */}
        <div style={cardStyle}>
          <h2>⚙️ Backend Basics</h2>
          <p>Node.js (basic understanding)</p>
          <p>Express.js (API basics)</p>
          <p>REST API concepts</p>
        </div>

        {/* Tools */}
        <div style={cardStyle}>
          <h2>🛠 Tools & Platforms</h2>
          <p>Git & GitHub</p>
          <p>VS Code</p>
          <p>Vite (React setup)</p>
        </div>

        {/* Other Skills */}
        <div style={cardStyle}>
          <h2>🚀 Other Skills</h2>
          <p>Problem Solving</p>
          <p>UI Thinking</p>
          <p>Project Building Mindset</p>
        </div>
      </div>
    </section>
  )
}

const cardStyle = {
  padding: "20px",
  border: "1px solid #ddd",
  borderRadius: "10px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
}
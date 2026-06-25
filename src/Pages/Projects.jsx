export default function Projects() {
  return (
    <section style={{ padding: "40px" }}>
      <h1>My Projects</h1>

      <div style={{ display: "grid", gap: "20px", marginTop: "20px" }}>

        {/* Project 1 */}
        <div style={cardStyle}>
          <h2>🛒 Commerce Website</h2>
          <p>
            A modern e-commerce website with product listing, cart system,
            and clean UI design.
          </p>
        </div>

        {/* Project 2 */}
        <div style={cardStyle}>
          <h2>🦈 Shark Tank Pitch Project</h2>
          <p>
            A presentation-style web project where startup ideas are displayed
            like a Shark Tank pitch with problem, solution, and investment idea.
          </p>
        </div>

        {/* Project 3 */}
        <div style={cardStyle}>
          <h2>🎮 AI Quiz Game (Creative Project)</h2>
          <p>
            A fun interactive quiz app where users answer questions and get
            instant scores with a modern UI experience.
          </p>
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
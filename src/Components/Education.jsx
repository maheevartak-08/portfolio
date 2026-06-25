export default function Education() {
  return (
    <section style={{ padding: "40px" }}>
      <h1>Education</h1>

      <div style={{ marginTop: "20px", display: "grid", gap: "20px" }}>

        {/* Current Education */}
        <div style={cardStyle}>
          <h2>🎓 Diploma in Computer Engineering</h2>
          <p>
            Currently pursuing Diploma in Computer Engineering (MSBTE).
          </p>
          <p>
            I am learning programming fundamentals, web development,
            database systems, and software engineering concepts.
          </p>
          <p>
            Focus: <b>React, JavaScript, HTML, CSS, Backend Basics</b>
          </p>
        </div>

        {/* Goal */}
        <div style={cardStyle}>
          <h2>🚀 Career Goal</h2>
          <p>
            My goal is to become a Full Stack Developer and work on scalable
            web applications.
          </p>
          <p>
            I aim to improve my skills in frontend, backend, and UI/UX design
            to build industry-level projects.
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
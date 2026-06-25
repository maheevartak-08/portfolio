export default function Hero() {
  return (
    <section style={heroStyle}>
      <h1>👋 Hi, I'm a Mahee</h1>

      <p>
        I am a Computer Engineering student passionate about building
        modern web applications using React and JavaScript.
      </p>

    </section>
  );
}

const heroStyle = {
  textAlign: "center",
  padding: "80px 20px",
};

const buttonStyle = {
  marginTop: "20px",
  padding: "10px 20px",
  fontSize: "16px",
  background: "#111",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};
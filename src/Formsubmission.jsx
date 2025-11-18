import { useState } from "react";

function FormSubmissionExample() {
  // Step 1: Create state variables for form fields
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  // Step 2: Define handleSubmit function
  function handleSubmit(event) {
    event.preventDefault(); // Prevents page reload
    alert(`Form Submitted!\nName: ${username}\nEmail: ${email}`);

    // Optional: clear input fields after submit
    setUsername("");
    setEmail("");
  }

  // Step 3: Return JSX (UI)
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>React Form Submission Example 📝</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Enter your name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ padding: "8px", margin: "10px" }}
          />
        </div>

        <div>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: "8px", margin: "10px" }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: "8px 16px",
            backgroundColor: "#007BFF",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </form>

      {/* Optional live preview */}
      <p style={{ marginTop: "20px" }}>
        👩‍💻 Live Preview: {username ? username : "Guest"} ({email})
      </p>
       <hr></hr>
    </div>
  );
}

export default FormSubmissionExample;

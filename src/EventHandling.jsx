import { useState } from "react";

function EventHandlingExample() {
  const [name, setName] = useState(" ");

  // Handle button click event
  function handleClick() {
    alert("Button was clicked! 👍");
  }

  // Handle input change event
  function handleChange(event) {
    setName(event.target.value);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>React Event Handling Example ⚡</h2>

      {/* Button click event */}
      <button onClick={handleClick}>Click Me</button>

      

      {/* Input change event */}
      <input type="text" placeholder="Type your name" value={name} onChange={handleChange}
      />
      <p>Hello, {name || "Guest"} 👋</p>
       <hr></hr>
    </div>
  );
}

export default EventHandlingExample;

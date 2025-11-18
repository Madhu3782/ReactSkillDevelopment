import { useState } from "react";

function ShowHideApp() {
  const [visible, setVisible] = useState(true);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Show / Hide Example</h1>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Hide" : "Show"} Message
      </button>
      {visible && <p>Hello React Learners! 👋</p>}
       <hr></hr>
    </div>
   
  );
}

export default ShowHideApp;

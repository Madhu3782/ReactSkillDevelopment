import { useState } from "react";

function QuoteApp() {
  const quotes = [
    "Believe you can and you're halfway there.",
    "Dream big. Start small. Act now.",
    "Success is not final; failure is not fatal.",
    "Your limitation—it's only your imagination.",
  ];

  const [quote, setQuote] = useState("Click the button for a quote!");

  const newQuote = () => {
    const random = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[random]);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Random Quote Generator</h2>
      <p style={{ fontStyle: "italic" }}>{quote}</p>
      <button onClick={newQuote}>Get Quote</button>
       <hr></hr>
    </div>
    
  );
}

export default QuoteApp;

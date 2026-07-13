import { useState } from "react";
import "./App.css";

export default function App() {
  const [status, setStatus] = useState("idle");

  const handleClick = () => {
    setStatus("loading");

    setTimeout(() => {
      const success = Math.random() > 0.2;

      if (success) {
        setStatus("success");
      } else {
        setStatus("error");
      }

      setTimeout(() => {
        setStatus("idle");
      }, 1500);
    }, 2000);
  };

  return (
    <div className="container">
      <button
        className={`btn ${status}`}
        onClick={handleClick}
        disabled={status === "loading"}
      >
        {status === "idle" && "Send"}
        {status === "loading" && "Loading..."}
        {status === "success" && "✓ Sent"}
        {status === "error" && "Retry"}
      </button>
    </div>
  );
}

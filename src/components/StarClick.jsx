import { useState } from "react";

export default function StarClick() {

  const starMessages = [
    "Stay healthy.",
    "I hope you achieve your dreams.",
    "Be happy."
  ];

  const [message, setMessage] = useState("");

  return (

    <div className="stars">

      {starMessages.map((msg, i) => (

        <span
          key={i}
          className="star"
          onClick={() => setMessage(msg)}
        >
          ⭐
        </span>

      ))}

      {message && (
        <div className="popup">
          {message}
        </div>
      )}

    </div>
  );
}
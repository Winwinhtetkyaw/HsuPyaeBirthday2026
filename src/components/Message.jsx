import { useState, useEffect } from "react";

export default function Message() {

  const messages = [

`Some people are like stars.

Even when they are far away,
they still shine in your life.`,

`This star is for you.

Even if distance grows,
my good wishes are always with you.`,

`Happy Birthday

Wherever you are,
I hope you are smiling everyday.`,

`Take care of yourself.

Someone far away
is wishing you happiness.`

  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {

    const timer = setInterval(() => {

      setIndex((prev) => (prev + 1) % messages.length);

    }, 6000);

    return () => clearInterval(timer);

  }, []);

  return (
    <div className="message-container">

      <h1 className="title">✨ Nyimaly Hsu Pyae ✨</h1>

      <div className="message">
        <pre>{messages[index]}</pre>
      </div>

    </div>
  );
}
import { useState } from "react";

export default function GuessNumber() {
  const [secret, setSecret] = useState(Math.floor(Math.random() * 10) + 1);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");

  function check() {
    const g = Number(guess);
    if (!g) return;

    if (g === secret) setMessage("Угадал!!!!!");
    else if (g < secret) setMessage("Больше!");
    else setMessage("Меньше!");
  }

  function reset() {
    setSecret(Math.floor(Math.random() * 10) + 1);
    setGuess("");
    setMessage("");
  }

  return (
    <div>
      <input
        type="number"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        placeholder="1...10"
      />
      <button onClick={check}>check</button>
      <p>{message}</p>
      <button onClick={reset}>reset</button>
    </div>
  );
}

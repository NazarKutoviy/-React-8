import { useState } from "react";

export default function SimpleTicToe() {
  const [cells, setCells] = useState(Array(9).fill(""));
  const [turn, setTurn] = useState("X");

  function clickCell(i) {
    if (cells[i]) return;

    const copy = [...cells];
    copy[i] = turn;
    setCells(copy);
    setTurn(turn === "X" ? "O" : "X");
  }

  return (
    <div>
      <h3>Ход {turn}</h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 50px)",
          gap: "5px",
        }}
      >
        {cells.map((c, i) => (
          <button
            key={i}
            onClick={() => clickCell(i)}
            style={{ height: 50, fontSize: 20 }}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}

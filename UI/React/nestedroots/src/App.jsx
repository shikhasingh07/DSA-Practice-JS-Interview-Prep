import { useRef, useState } from "react";
import "./App.css";
// import NestedRoots from "./Components/NestedRoots";
// import ReactHooksExamples from "./Components/ReactHooksExamples";
// import Stock from "./Stock/Stock";
// import GridHighLight from "./Components/GridHighLight";

function App() {

  const [resturnat, setResturnat] = useState([
    { id: 1, name: "pizza", votes: 0 },
    { id: 2, name: "burger", votes: 0 },
    { id: 3, name: "pasta", votes: 0 },
    { id: 4, name: "momo", votes: 0 },
  ]);

  const [votedId, setVotedId] = useState(null);

  const total = resturnat.reduce((sum, item) => sum + item.votes, 0);

  const handleVote = (item) => {
    // if (votedId !== null) return;
    setResturnat((prev) =>
      prev.map((opt) =>
        opt.id === item.id ? { ...opt, votes: opt.votes + 1 } : opt
      )
    );
    setVotedId(item.id);
  }
  return (
    <>{resturnat.map((item) => {
      // fix: 0/0 = NaN aata hai, isliye total 0 ho toh 0%
      const percent =
        total === 0 ? 0 : Math.round((item.votes / total) * 100);

      return (
        // fix: <p> ki jagah <button>, keyboard aur screen reader ke liye (bug 6)
        // fix: key prop add kiya (bug 5)
        <button
          key={item.id}
          onClick={() => handleVote(item)}
          // disabled={votedId !== null}
          aria-pressed={votedId === item.id}
          style={{ display: "block", width: 300, margin: 8, textAlign: "left" }}
        >
          {/* fix: object ki jagah string render ki, braces ke andar (bug 2, 3) */}
          {item.name} : {percent}% ({item.votes})
          <span
            style={{
              display: "block",
              height: 8,
              width: `${percent}%`, // bar ki width = %
              background: "teal",
              transition: "width 0.3s",
            }}
          />
        </button>
      );
    })}
      <p aria-live="polite">Total votes: {total}</p></>
  );
}

export default App;
import React from "react";

export default function App() {

  const [score, setScore] = React.useState(0);

  const handleScoreChange = (event) => {
    const newScore = parseInt(event.target.value);
    setScore(newScore);
  };

  const getScoreBarStyle = () => {
    // 1- Compute width
    const scoreWidth = `${score * 10}%`;

    // 2- Compute color (optional)
    let scoreColor = `#f3bc47`;
    if (score >= 8) {
      scoreColor = `#4caf50`; 
    } else if (score >= 5) {
      scoreColor = `#ffeb3b`; 
    } else {
      scoreColor = `#f44336`; 
    }

    // 3 - Return the style object
    return {
      width: scoreWidth,
      backgroundColor: scoreColor,
    };
  };

  return (
    <>
      <div className="score-panel">
        <h1>My Score in React</h1>

        <small>Enter a score (0 to 10): </small>
        <input type="number" min="0" max="10" onChange={handleScoreChange}></input>

        <div className="score-bar">
          <div className="score-bar-value" style={getScoreBarStyle()}></div>
        </div>
      </div>
    </>
  );
}

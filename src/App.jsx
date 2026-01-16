import { useState, useRef } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";
import RotatingHexagon from "./hexagon.jsx";
import gsap from "gsap";
import "./App.css";

function App() {
  const [running, setRunning] = useState(false);
  const[time, setTime] = useState(0);

  const start = () => {
    gsap.globalTimeline.play();
    setRunning(true);
  };

  const stop = () => {
    gsap.globalTimeline.pause();
    setRunning(true);
  };

  const restart = () => {
    gsap.globalTimeline.restart();
    setRunning(true);
  };

  return (
    <div className="card">
      <h1 className="timer">{time}</h1>
      <h2 className="status">status</h2>

      <div className="btns">
        <button className="button" title="Play">
          <RotatingHexagon icon={Play} onClick={start} />
          </button>
        <button className="button" title="Pause">
          <RotatingHexagon icon={Pause} onClick={stop} />
          </button>
        <button className="button" title="Restart">
          <RotatingHexagon icon={RotateCcw} onClick={restart} />
          </button>
      </div>
    </div>
  );
}

export default App;

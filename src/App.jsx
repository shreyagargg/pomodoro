import { useState, useRef, useEffect } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";
import RotatingHexagon from "./hexagon.jsx";
import gsap from "gsap";
import "./App.css";

const STAGES = {
  focus: 25 * 60,
  short: 5 * 60,
  long: 15 * 60,
};

function App() {
  const [stage, setStage] = useState("focus");
  const [time, setTime] = useState(STAGES.focus);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);
  const alarm = useRef(null)
  const [showAlarmOverlay, setShowAlarmOverlay] = useState(false);


  useEffect(() => {
  alarm.current = new Audio("/morning_alarm.mp3");
}, []);

  // ✅ Correct countdown logic
  useEffect(() => {

    if (!running) return;

    intervalRef.current = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          setRunning(false);
          gsap.globalTimeline.pause();
          alarm.current?.play();
          setShowAlarmOverlay(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [running]);

  const start = () => {
    if (time === 0) return;
    gsap.globalTimeline.play();
    setRunning(true);
  };

  const stop = () => {
    gsap.globalTimeline.pause();
    setRunning(false);
  };

  const restart = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setTime(STAGES[stage]);
    gsap.globalTimeline.restart();
  };

  const selectStage = (newStage) => {
    if (running) return; // ❌ running me change nahi
    setStage(newStage);
    setTime(STAGES[newStage]);
    gsap.globalTimeline.restart();
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="App">
{showAlarmOverlay && (
  <div
    className="alarm-overlay"
    onClick={() => {
      alarm.current.pause();
      alarm.current.currentTime = 0;
      setShowAlarmOverlay(false);
    }}
  >
    <div className="alarm-message">
      Tap anywhere to stop alarm
    </div>
  </div>
)}

    <div className="card">
      <h1 className="timer">{formatTime(time)}</h1>

      <div className="chips">
        <button
          disabled={running}
          className={`chip ${stage === "focus" ? "active" : ""}`}
          onClick={() => selectStage("focus")}
        >
          Focus
        </button>

        <button
          disabled={running}
          className={`chip ${stage === "short" ? "active" : ""}`}
          onClick={() => selectStage("short")}
        >
          Short
        </button>

        <button
          disabled={running}
          className={`chip ${stage === "long" ? "active" : ""}`}
          onClick={() => selectStage("long")}
        >
          Long
        </button>
      </div>

      <div className="btns">
        <button className="btn" onClick={start}>
          <RotatingHexagon icon={Play} />
        </button>

        <button className="btn" onClick={stop}>
          <RotatingHexagon icon={Pause} />
        </button>

        <button className="btn" onClick={restart}>
          <RotatingHexagon icon={RotateCcw} />
        </button>
      </div>

    </div>
    </div>
  );
}

export default App;

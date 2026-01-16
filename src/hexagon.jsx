import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./App.css";

function RotatingHexagon({ icon: Icon, onClick, animate = true }) {
  const hexRef = useRef(null);
  const tlRef = useRef(null);

  useEffect(() => {
    if (!animate) return;

    const ctx = gsap.context(() => {
      tlRef.current = gsap.timeline({ repeat: -1, paused: false })
        .to(hexRef.current, {
          rotation: 360,
          duration: 2,
          ease: "power1.inOut"
        })
        .to({}, { duration: 1 })
        .to(hexRef.current, {
          rotation: 0,
          duration: 1,
          ease: "power1.inOut"
        })
        .to({}, { duration: 1 });
    }, hexRef);

    return () => ctx.revert();
  }, [animate]);

  return (
    <button
      ref={hexRef}
      className="hexagon"
      onClick={onClick}
      aria-label="hex-button"
    >
      <Icon size={28} color="beige" className="hex-icon" />
    </button>
  );
}

export default RotatingHexagon;

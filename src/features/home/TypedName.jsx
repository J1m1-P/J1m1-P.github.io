import { useEffect, useState } from "react";
import "./typed-name.css";

// Milliseconds from loader dismissal.
const keystrokes = [1080, 1265, 1400, 1560, 1685, 1850];

const TypedName = ({ loading, name }) => {
  // Only the homepage mounted under the initial loader gets the animation.
  const [animating, setAnimating] = useState(
    () => loading && !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [length, setLength] = useState(0);

  useEffect(() => {
    if (loading || !animating) return;

    const timers = keystrokes.map((delay, index) =>
      window.setTimeout(() => setLength(index + 1), delay),
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [loading, animating]);

  if (!animating) return name;

  return (
    <>
      <span className="name-reserve">{name}</span>
      <span className="name-entry" aria-hidden="true">
        <span className={`name-placeholder${length ? " is-typing" : ""}`}>
          Please Enter Your Name
        </span>
        <span className="name-typed">
          {name.slice(0, length)}
          {!loading && (
            <span
              className={`name-caret${length === name.length ? " is-complete" : ""}`}
              onAnimationEnd={(event) => {
                if (event.animationName === "caret-dismiss") setAnimating(false);
              }}
            />
          )}
        </span>
      </span>
    </>
  );
};

export default TypedName;

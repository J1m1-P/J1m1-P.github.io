import { useEffect, useState } from "react";
import { site } from "../../content/site.js";
import { preloadSiteImages } from "../../utils/siteImagePreloader.js";

const LOADING_TIMINGS = {
  // Milliseconds, including the exit fade.
  duration: 1900,
  fadeIn: 470,
  barTransition: 39,
  reducedMotion: {
    exitDelay: 39, // Time before the reduced-motion screen starts fading out.
    cleanupDelay: 68, // Time before the reduced-motion screen is removed.
  },
  progress: {
    // Relative timing weights for the progress animation.
    initialDelay: 41,
    phases: [
      // `until` is a progress percentage; `step` is percentage points;
      // `delay` is the random wait between progress updates.
      { until: 60, step: [6, 12], delay: [23, 42] },
      { until: 85, step: [3, 6], delay: [37, 67] },
      { until: 95, step: [1, 3], delay: [52, 94] },
      { until: 99, step: [1, 1], delay: [94, 131] },
    ],
  },
  completion: {
    holdAt99: 385,
    readyDuration: 61, // Time at 100% before the fade.
    fadeDuration: 270,
  },
};

const randomBetween = ([minimum, maximum]) =>
  minimum + Math.random() * (maximum - minimum + 1);

const LoadingScreen = () => {
  const [isExiting, setIsExiting] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const timers = [];
    const schedule = (callback, delay) => {
      const timer = window.setTimeout(callback, delay);
      timers.push(timer);
    };

    document.body.style.overflow = "hidden";
    // RouteImagePreloader prioritizes the active page. All requests can
    // continue in the background after the animation ends.
    preloadSiteImages();

    const { duration, progress, completion, reducedMotion: reduced } = LOADING_TIMINGS;
    const finish = () => {
      document.body.style.overflow = previousOverflow;
      setIsVisible(false);
    };

    if (reducedMotion) {
      schedule(() => setProgress(100), 0);
      schedule(() => setIsExiting(true), reduced.exitDelay);
      schedule(finish, reduced.cleanupDelay);
    } else {
      const exitAt = duration - completion.fadeDuration;
      const readyAt = exitAt - completion.readyDuration;
      const progressDuration = readyAt - completion.holdAt99;

      // Fit the random nonlinear steps to the available time without
      // accumulating drift from chained timers.
      const steps = [];
      let elapsed = progress.initialDelay;
      let value = 0;
      for (const phase of progress.phases) {
        while (value < phase.until) {
          value = Math.min(progress.phases.at(-1).until, value + Math.floor(randomBetween(phase.step)));
          steps.push({ value, at: elapsed });
          elapsed += randomBetween(phase.delay);
        }
      }

      const lastStep = steps.at(-1).at;
      for (const step of steps) {
        schedule(() => setProgress(step.value), progressDuration * step.at / lastStep);
      }
      schedule(() => setProgress(100), readyAt);
      schedule(() => setIsExiting(true), exitAt);
      schedule(finish, duration);
    }

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`loading-screen ${isExiting ? "is-exiting" : ""}`}
      style={{
        "--loading-fade-in": `${LOADING_TIMINGS.fadeIn}ms`,
        "--loading-fade-out": `${LOADING_TIMINGS.completion.fadeDuration}ms`,
        "--loading-bar": `${LOADING_TIMINGS.barTransition}ms`,
      }}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="loading-content">
        <p className="loading-command">
          <span>J1m1@Terminal</span>:~$ reboot
        </p>
        <p className="loading-name">{site.name}</p>
        <div
          className="loading-track"
          role="progressbar"
          aria-label="Loading progress"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow={progress}
        >
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
        <p className="loading-status">
          <span>
            {progress === 100
              ? "Ready"
              : progress >= 95
                ? "Finalizing..."
                : "Loading portfolio..."}
          </span>
          <span aria-hidden="true">{progress}%</span>
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;

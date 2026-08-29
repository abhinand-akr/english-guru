import { useEffect, useState } from "react";
import { Lottie } from "lottie-react";
import logo from "../assets/logo.png";
import "./Loadingscreen.css";

const LOADING_ANIMATION = "https://assets10.lottiefiles.com/packages/lf20_jcikwtux.json";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let interval = 0;
    const duration = 1800; // 1.8 seconds
    const steps = 60;
    const stepTime = duration / steps;

    const timer = setInterval(() => {
      interval += stepTime;
      const p = Math.min(100, (interval / duration) * 100);
      setProgress(p);
      if (p >= 100) {
        clearInterval(timer);
        setTimeout(() => setLoaded(true), 200);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (loaded && onComplete) {
      onComplete();
    }
  }, [loaded, onComplete]);

  return (
    <div className="loading-screen" role="status" aria-label="Loading English Guru">
      <div className="loading-inner">
        <div className="loading-animation">
          <Lottie
            path={LOADING_ANIMATION}
            style={{ width: 120, height: 120 }}
            loop
            autoplay
            renderer="svg"
            aria-hidden="true"
          />
        </div>
        <div className="loading-name">English<span>Guru</span></div>
        <div className="loading-tagline">Learn • Practice • Master</div>
        <div className="loading-bar" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div className="loading-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="loading-percent">{Math.round(progress)}%</div>
      </div>
    </div>
  );
}
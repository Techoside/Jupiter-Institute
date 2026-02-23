import React, { useEffect } from "react";
import { formatTime } from "../utils/helpers";
import "../styles/components.css";

const Timer = ({ seconds, onTimeUp, warning = 300, danger = 60 }) => {
  const [timeLeft, setTimeLeft] = React.useState(seconds);

  useEffect(() => {
    setTimeLeft(seconds);
  }, [seconds]);

  useEffect(() => {
    if (timeLeft <= 0) {
      if (onTimeUp) onTimeUp();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (onTimeUp) onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onTimeUp]);

  const getClassName = () => {
    if (timeLeft <= danger) return "timer danger";
    if (timeLeft <= warning) return "timer warning";
    return "timer";
  };

  return (
    <div className={getClassName()}>
      <span>⏱️</span>
      <span>{formatTime(timeLeft)}</span>
    </div>
  );
};

export default Timer;

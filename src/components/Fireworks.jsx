
import React, { useEffect, useRef, useState } from "react";
import { Fireworks as FireworksEngine } from "fireworks-js";
import "./Fireworks.css";

export default function Fireworks() {
  const containerRef = useRef(null);
  const engineRef = useRef(null);
  const launchSoundRef = useRef(null);
  const explosionSoundRef = useRef(null);
  const soundTimerRef = useRef(null);
  const [active, setActive] = useState(false);


  useEffect(() => {
    const launch = new Audio("/sounds/firework-launch.mp3");
    const explosion = new Audio("/sounds/firework-explosion.mp3");

    launch.volume = 0.4;
    explosion.volume = 0.35;
    explosion.loop = true;

    launchSoundRef.current = launch;
    explosionSoundRef.current = explosion;

    return () => {
        clearTimeout(soundTimerRef.current);
        launch.pause();
        explosion.pause();
    };
    }, []);

    const toggleFireworks = () => {
  if (!active) {
    // Play launch sound
    launchSoundRef.current.currentTime = 0;
    launchSoundRef.current.play().catch(console.error);

    // Start explosion sounds shortly after launch
    soundTimerRef.current = setTimeout(() => {
      explosionSoundRef.current.play().catch(console.error);
    }, 900);

    setActive(true);
  } else {
    // Stop sounds
    clearTimeout(soundTimerRef.current);

    launchSoundRef.current.pause();
    explosionSoundRef.current.pause();

    launchSoundRef.current.currentTime = 0;
    explosionSoundRef.current.currentTime = 0;

    setActive(false);
  }
};

  useEffect(() => {
    if (!active || !containerRef.current) return;

    const fireworks = new FireworksEngine(
      containerRef.current,
      {
        autoresize: true,
        opacity: 0.9,
        acceleration: 1.04,
        friction: 0.96,
        gravity: 1.5,

        particles: 90,
        explosion: 6,
        intensity: 35,

        flickering: 55,
        traceLength: 5,
        traceSpeed: 10,

        lineWidth: {
          explosion: {
            min: 1,
            max: 3
          },
          trace: {
            min: 1,
            max: 2
          }
        },

        hue: {
          min: 0,
          max: 360
        },

        delay: {
          min: 20,
          max: 45
        },

        rocketsPoint: {
          min: 10,
          max: 90
        },

        brightness: {
          min: 60,
          max: 90
        },

        decay: {
          min: 0.015,
          max: 0.025
        },

        mouse: {
          click: false,
          move: false,
          max: 1
        }
      }
    );

    engineRef.current = fireworks;
    fireworks.start();

    return () => {
      fireworks.stop(true);
      engineRef.current = null;
    };
  }, [active]);

  return (
    <>
      <div
        ref={containerRef}
        className={`fireworks-stage ${
          active ? "show-fireworks" : ""
        }`}
      />

      {active && (
        <div className="celebration-overlay" />
      )}

      <button
        className="new-year-button"
        onClick={toggleFireworks}
      >
        <span>Happy</span>
        <span>New Year</span>
        <strong>2027</strong>
      </button>
    </>
  );
}

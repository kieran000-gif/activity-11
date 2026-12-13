import { useCallback, useEffect, useRef, useState } from 'react';

// TODO 1: Build a workout timer that can pause and never double-counts.
//
// Outcome: useWorkoutTimer() returns { status, elapsedMs, start, pause, resume, stop }.
//          status is 'idle', 'running' or 'paused'. While running, elapsedMs updates about four times
//          a second; while paused it holds still; resuming carries on from the same second. Calling
//          start while running, or resume while not paused, changes nothing. stop() returns
//          { startTime, endTime, activeMs } (two Dates and the milliseconds spent running, pauses
//          excluded), resets the timer to idle at zero, and returns null if there was no workout.
// Verify:  start, wait 5 s, pause for a minute, resume, wait 3 s, finish: activeMs is about 8000.
//          Tap Start twice quickly: the time does not jump.
// Reflect (in your Notes doc): why does counting ticks drift, and what do you measure instead?
//
// Your code below ↓
export function useWorkoutTimer() {
  const [status, setStatus] = useState('idle');
  const [elapsedMs, setElapsedMs] = useState(0);
  const startTime = useRef(null);
  const runningSince = useRef(null);
  const total = useRef(0);

  useEffect(() => {
    if (status !== 'running') return;
    const id = setInterval(() => {
      setElapsedMs(total.current + Date.now() - runningSince.current);
    }, 250);
    return () => clearInterval(id);
  }, [status]);

  const start = useCallback(() => {
    if (status !== 'idle') return;
    const now = Date.now();
    startTime.current = runningSince.current = now;
    total.current = 0;
    setElapsedMs(0);
    setStatus('running');
  }, [status]);

  const pause = useCallback(() => {
    if (status !== 'running') return;
    total.current += Date.now() - runningSince.current;
    runningSince.current = null;
    setElapsedMs(total.current);
    setStatus('paused');
  }, [status]);

  const resume = useCallback(() => {
    if (status !== 'paused') return;
    runningSince.current = Date.now();
    setStatus('running');
  }, [status]);

  const stop = useCallback(() => {
    if (startTime.current === null) return null;
    const now = Date.now();
    const result = {
      startTime: new Date(startTime.current),
      endTime: new Date(now),
      activeMs: total.current +
        (runningSince.current ? now - runningSince.current : 0),
    };
    startTime.current = runningSince.current = null;
    total.current = 0;
    setElapsedMs(0);
    setStatus('idle');
    return result;
  }, []);

  return { status, elapsedMs, start, pause, resume, stop };
}

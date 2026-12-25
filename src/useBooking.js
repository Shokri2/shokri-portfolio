import { useEffect, useRef, useState } from "react";

const STEP = 650;

// Plays one booking request: button, API, database, then the answer.
export function useBooking(takenAtStart) {
  const [taken, setTaken] = useState(takenAtStart);
  const [request, setRequest] = useState({ step: "idle" });
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const book = (time) => {
    const refused = taken.includes(time);
    const later = (count, action) => timers.current.push(setTimeout(action, STEP * count));

    setRequest({ step: "button", time });
    later(1, () => setRequest({ step: "api", time }));
    later(2, () => {
      setRequest({ step: "database", time, refused });
      if (!refused) setTaken((times) => [...times, time]);
    });
    later(3.2, () => setRequest({ step: "done", time, refused }));
  };

  const busy = !["idle", "done"].includes(request.step);

  return { taken, request, busy, book };
}

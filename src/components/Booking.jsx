import { useState } from "react";
import { useBooking } from "../useBooking.js";
import Stack from "./Stack.jsx";

const TIMES = ["9:00", "9:30", "10:00", "10:30", "11:00", "11:30"];

function message({ step, time, refused }) {
  if (step === "button") return `Sending your request for ${time}.`;
  if (step === "api") return "The API checks who you are and what you sent.";
  if (step === "database") return refused ? `${time} already has a booking.` : `Saving ${time}.`;
  if (step === "done") {
    return refused
      ? `Refused. ${time} is taken, so nobody gets booked twice.`
      : `Booked for ${time}. Now try to book it again.`;
  }
  return "Pick a time and follow the request down to the database.";
}

export default function Booking() {
  const [time, setTime] = useState("10:30");
  const { taken, request, busy, book } = useBooking(["9:30"]);

  return (
    <div className="booking">
      <Stack times={TIMES} taken={taken} request={request} />

      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (!busy) book(time);
        }}
      >
        <fieldset>
          <legend>Book a clinic visit</legend>
          {TIMES.map((slot) => (
            <label key={slot}>
              <input
                type="radio"
                name="time"
                value={slot}
                checked={slot === time}
                disabled={busy}
                onChange={() => setTime(slot)}
              />
              <span>{slot}</span>
            </label>
          ))}
        </fieldset>
        <button type="submit" aria-disabled={busy}>
          Book {time}
        </button>
        <p role="status" className={request.step === "done" && request.refused ? "refused" : undefined}>
          {message(request)}
        </p>
      </form>
    </div>
  );
}

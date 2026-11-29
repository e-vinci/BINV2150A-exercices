import { useState } from "react";
import Clock from "./Clock";

const ClockSection = () => {
  const [showClock, setShowClock] = useState(true);

  return (
    <section>
      <h2>Horloge</h2>
      {showClock && <Clock />}
      <button onClick={() => setShowClock((prev) => !prev)}>
        {showClock ? "Masquer" : "Afficher"}
      </button>
    </section>
  );
};

export default ClockSection;
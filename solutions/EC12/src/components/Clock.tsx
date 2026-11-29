import { useEffect, useState } from "react";

const Clock = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      console.log("tick");
      setNow(new Date());
    }, 1000);
    return () => clearInterval(intervalId);
  }, []);

  return <p>{now.toLocaleTimeString()}</p>;
};

export default Clock;
import { useEffect, useState } from "react";

let CurrentTime = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return (
    <p className="lead">
      THis is the curent Time:
      {time.toLocaleTimeString()} - {""}
      {time.toLocaleDateString()}
    </p>
  );
};

export default CurrentTime;

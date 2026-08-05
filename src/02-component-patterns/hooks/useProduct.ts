import { useState } from "react";

export const useProduct = () => {
  const [counter, setCounter] = useState(0);

  const increaseBy = (value: number) => {
    setCounter((prev) => Math.max(prev + value, 0)); // Ensure counter doesn't go below 0
  };

  return {
    counter,
    increaseBy,
  };
};

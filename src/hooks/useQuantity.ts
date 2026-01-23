import { useState } from "react";

export default function useQuantity(initial: number = 1, maximum: number = 10) {
  const [quantity, setQuantity] = useState<number>(initial);

  // Increase quantity
  const increase = () =>
    setQuantity((prev) => (prev < maximum ? prev + 1 : prev));
  // Decrease quantity (never below 1)
  const decrease = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  // Reset quantity
  const reset = (value: number = 1) => setQuantity(value);

  return {
    quantity,
    increase,
    decrease,
    reset,
    setQuantity, 
  };
}

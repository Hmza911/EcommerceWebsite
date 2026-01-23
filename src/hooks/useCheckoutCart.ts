import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { useMemo } from "react";

export default function useCheckoutCart() {
  const cartItems = useSelector((state: RootState) => state.cart.cartItems);

  const subtotal = useMemo(() => {
    return cartItems.reduce(
      (acc, item) => acc + item.price * (item.quantity || 0),
      0,
    );
  }, [cartItems]);

  return {
    cartItems,
    subtotal,
    isCartEmpty: cartItems.length === 0,
  };
}

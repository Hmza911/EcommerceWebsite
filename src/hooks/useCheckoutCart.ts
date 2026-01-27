import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { useMemo } from "react";
import { CartItem } from "@/redux/slice";

export default function useCheckoutCart() {
  const cartItems = useSelector((state: RootState) => state.cart.cartItems);
  const currentUser = useSelector((state: RootState) => state.auth.user);

  // Filter cart items to only show current user's items
  const userCartItems = useMemo(() => {
    if (!currentUser?.uid) return [];
    return cartItems.filter((item: CartItem) => item.uid === currentUser.uid);
  }, [cartItems, currentUser?.uid]);

  const subtotal = useMemo(() => {
    return userCartItems.reduce(
      (acc, item) => acc + item.price * (item.quantity || 0),
      0,
    );
  }, [userCartItems]);

  return {
    cartItems: userCartItems,
    subtotal,
    isCartEmpty: userCartItems.length === 0,
  };
}

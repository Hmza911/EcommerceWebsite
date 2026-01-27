import { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decreaseQuantity, increaseQuantity } from "@/redux/slice";
import { RootState } from "@/redux/store";
import { CartItem } from "@/redux/slice";
import toast from "react-hot-toast";

export default function useCart() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.cartItems);
  const currentUser = useSelector((state: RootState) => state.auth.user);

  // Filter cart items to only show current user's items
  const userCartItems = useMemo(() => {
    if (!currentUser?.uid) return [];
    return cartItems.filter((item: CartItem) => item.uid === currentUser.uid);
  }, [cartItems, currentUser?.uid]);

  // total price (memoized)
  const totalPrice = useMemo(() => {
    return userCartItems.reduce(
      (total, item) => total + item.price * (item.quantity || 0),
      0,
    );
  }, [userCartItems]);

  // increase quantity
  const handleIncrease = (item: CartItem) => {
    if (!currentUser?.uid) {
      toast.error("Please login first");
      return;
    }
    dispatch(increaseQuantity({ id: item.id, uid: currentUser.uid }));
    toast.success("Quantity increased ➕");
  };

  // decrease quantity
  const handleDecrease = (item: CartItem) => {
    if (!currentUser?.uid) {
      toast.error("Please login first");
      return;
    }
    if (item.quantity === 1) {
      dispatch(decreaseQuantity({ id: item.id, uid: currentUser.uid }));
      toast.error("Item removed from cart 🗑️");
    } else {
      dispatch(decreaseQuantity({ id: item.id, uid: currentUser.uid }));
      toast("Quantity decreased ➖", { icon: "➖" });
    }
  };

  return {
    cartItems: userCartItems,
    totalPrice,
    handleIncrease,
    handleDecrease,
  };
}

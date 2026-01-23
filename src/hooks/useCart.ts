import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decreaseQuantity, increaseQuantity, setCart } from "@/redux/slice";
import { Product } from "@/app/types/product";
import api from "@/lib/axios";
import toast from "react-hot-toast";


type RootState = {
  cart: {
    cartItems: Product[];
  };
};

export default function useCart() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.cartItems);

  // total price (memoized )
  const totalPrice = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + item.price * (item.quantity || 0),
      0,
    );
  }, [cartItems]);

  // increase quantity
  const handleIncrease = (item: Product) => {
    dispatch(increaseQuantity(item.id));
    toast.success("Quantity increased ➕");
  };

  // decrease quantity
  const handleDecrease = (item: Product) => {
    if (item.quantity === 1) {
      dispatch(decreaseQuantity(item.id));
      toast.error("Item removed from cart 🗑️");
    } else {
      dispatch(decreaseQuantity(item.id));
      toast("Quantity decreased ➖", { icon: "➖" });
    }
  };

  // fetch cart items
  useEffect(() => {
    const fetchCartItems = async () => {
      try {
        const res = await api.get("/cart");
        dispatch(setCart(res.data));
      } catch (error) {
        console.error("Failed to fetch cart items:", error);
      }
    };

    fetchCartItems();
  }, [dispatch]);

  return {
    cartItems,
    totalPrice,
    handleIncrease,
    handleDecrease,
  };
}

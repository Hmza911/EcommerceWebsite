import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { addItem } from "@/redux/slice";
import { Product } from "@/app/types/product";

export default function useAddToCart() {
  const dispatch = useDispatch();
  const router = useRouter();

  // Add product to cart
  const addToCart = (product: Product, quantity: number = 1) => {
    dispatch(addItem({ ...product, quantity }));
    router.push("/cart");
  };

  return addToCart;
}
